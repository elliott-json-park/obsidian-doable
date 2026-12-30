/*
 * The review: the tasks that need a decision, one at a time. Two kinds of task
 * quietly go bad in a vault. Dated ones fall behind and pile up as overdue;
 * undated ones are written in a meeting note or a daily note and never looked
 * at again. The review collects both, so each gets a decision: today, another
 * day, someday, done or dropped.
 *
 * Everything here is plain data, so it can be tested without the app. The only
 * thing kept outside the notes is which undated tasks were put off ("someday")
 * and until when, because the Tasks format has no field for that.
 */

import { addDays, Day, diffDays } from './dates';
import type { Item } from './index';
import { nextOccurrence, Occurrence, referenceOf } from './recur';
import { whenOf } from './task';

/** Why a task is in the review. */
export type Why = 'late' | 'slipped' | 'inbox' | 'forgotten';

export interface Card {
  item: Item;
  why: Why;
  /** For a forgotten task: when its note was last edited, in ms. */
  edited?: number;
}

export interface QueueContext {
  today: Day;
  /** The note quick add writes to: its undated tasks are waiting to be sorted. */
  inbox: string;
  /** Undated tasks put off until a day, by restKey. */
  rested: Record<string, Day>;
  /** When a note was last edited, in ms, or null when unknown. */
  edited: (path: string) => number | null;
  /** Now, in ms. */
  now: number;
}

/** How long "someday" keeps an undated task out of the review. */
export const REST_DAYS = 30;
/** An undated task counts as forgotten once its note has been left alone this long. */
export const QUIET_DAYS = 3;
/** Cards in one sitting: about a minute. */
export const SESSION = 10;

const DAY_MS = 86_400_000;

/** Identifies an undated task across sessions: its note and its exact text. */
export function restKey(i: { path: string; text: string }): string {
  return `${i.path}\u0000${i.text}`;
}

function open(i: Item): boolean {
  return i.status === 'todo' || i.status === 'doing';
}

/**
 * Every task that needs a decision, in the order they are asked about:
 * overdue (oldest first), planned days that passed, the inbox, then undated
 * tasks in notes nobody has touched for a while (the most recently touched
 * note first, as those are the likeliest still to matter).
 */
export function reviewQueue(items: Item[], c: QueueContext): Card[] {
  const late: Card[] = [];
  const slipped: Card[] = [];
  const inbox: Card[] = [];
  const forgotten: Array<Card & { at: number }> = [];
  for (const item of items) {
    if (!open(item)) continue;
    if (item.due !== null) {
      if (item.due < c.today) late.push({ item, why: 'late' });
      continue;
    }
    if (item.scheduled !== null) {
      if (item.scheduled < c.today) slipped.push({ item, why: 'slipped' });
      continue;
    }
    if (whenOf(item) !== null) continue;
    /* Started is still under way: not forgotten. */
    if (item.status === 'doing') continue;
    const until = c.rested[restKey(item)];
    if (until !== undefined && until > c.today) continue;
    if (item.path === c.inbox) { inbox.push({ item, why: 'inbox' }); continue; }
    const at = c.edited(item.path);
    if (at === null || c.now - at < QUIET_DAYS * DAY_MS) continue;
    forgotten.push({ item, why: 'forgotten', at });
  }
  const byLine = (a: Card, b: Card) => a.item.path.localeCompare(b.item.path) || a.item.line - b.item.line;
  late.sort((a, b) => (a.item.due ?? '').localeCompare(b.item.due ?? '') || byLine(a, b));
  slipped.sort((a, b) => (a.item.scheduled ?? '').localeCompare(b.item.scheduled ?? '') || byLine(a, b));
  inbox.sort(byLine);
  forgotten.sort((a, b) => b.at - a.at || byLine(a, b));
  return [...late, ...slipped, ...inbox, ...forgotten.map(({ item, why, at }) => ({ item, why, edited: at }))];
}

/** How many of each kind, for the line that invites a review. */
export function counts(cards: Card[]): { late: number; forgotten: number } {
  let late = 0;
  for (const c of cards) if (c.why === 'late' || c.why === 'slipped') late++;
  return { late, forgotten: cards.length - late };
}

/**
 * Drops what no longer needs remembering: rests that ran out and tasks that
 * are gone or changed. Returns null when nothing was dropped.
 */
export function pruneRested(rested: Record<string, Day>, items: Item[], today: Day): Record<string, Day> | null {
  const live = new Set(items.map(restKey));
  const out: Record<string, Day> = {};
  let dropped = false;
  for (const [key, until] of Object.entries(rested)) {
    if (until > today && live.has(key)) out[key] = until;
    else dropped = true;
  }
  return dropped ? out : null;
}

/** The day a put-off task comes back. */
export function restUntil(today: Day): Day {
  return addDays(today, REST_DAYS);
}

/**
 * For a repeating task that fell behind: the dates of its first occurrence on
 * or after today, skipping the ones that were missed, without completing
 * anything. Null when the rule cannot be read or the task has no date.
 */
export function skipAhead(rule: string, dates: Occurrence, today: Day): Occurrence | null {
  let o: Occurrence = { start: dates.start, scheduled: dates.scheduled, due: dates.due };
  const first = referenceOf(o);
  if (first === null) return null;
  for (let i = 0; i < 2000; i++) {
    const next = nextOccurrence(rule, o, today);
    const ref = next ? referenceOf(next) : null;
    if (!next || ref === null || ref <= (referenceOf(o) ?? ref)) return null;
    o = next;
    if (ref >= today) return o;
  }
  return null;
}

/** How long ago a note was edited, as a number and a unit for Intl.RelativeTimeFormat. */
export function ago(then: number, now: number): { n: number; unit: 'day' | 'week' | 'month' | 'year' } {
  const days = Math.max(0, Math.floor((now - then) / DAY_MS));
  if (days < 14) return { n: days, unit: 'day' };
  if (days < 60) return { n: Math.floor(days / 7), unit: 'week' };
  if (days < 730) return { n: Math.floor(days / 30), unit: 'month' };
  return { n: Math.floor(days / 365), unit: 'year' };
}

/** Days a late task is behind. */
export function behind(item: Item, today: Day): number {
  const d = item.due ?? item.scheduled;
  return d ? diffDays(d, today) : 0;
}

/** The end screen says all clear only when nothing was skipped and nothing is still waiting. */
export function endTitle(left: number, skipped: number): 'review.clear' | 'review.pause' {
  return left > 0 || skipped > 0 ? 'review.pause' : 'review.clear';
}
