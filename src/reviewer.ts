/*
 * The review, drawn inside the agenda: one task at a time, with the note it
 * came from, and a row of decisions. Each decision is an ordinary edit in the
 * Tasks format (a date, a completion, a cancellation) and Back takes it back.
 */

import { Notice, Platform, setIcon } from 'obsidian';
import { addDays, Day, today } from './dates';
import type { Item } from './index';
import { locale, t, StringKey } from './i18n';
import type DoablePlugin from './main';
import { DatePicker } from './picker';
import { ago, Card, restKey, restUntil, skipAhead, SESSION } from './review';
import { noteName, renderText } from './rows';
import { whenField, whenOf } from './task';
import { dayLabel } from './words';
import { describeError, Outcome, Undo } from './actions';

type Tally = 'today' | 'later' | 'someday' | 'done' | 'dropped';

interface Step {
  at: number;
  tally: Tally | null;
  undo: () => Promise<void>;
}

export class Reviewer {
  private at = 0;
  private steps: Step[] = [];
  private busy = false;
  private root: HTMLElement;
  private cards: Card[];

  constructor(
    parent: HTMLElement,
    private plugin: DoablePlugin,
    /** The whole queue: a sitting takes the first SESSION of it. */
    private queue: Card[],
    private done: (more: boolean) => void,
  ) {
    this.cards = queue.slice(0, SESSION);
    this.root = parent.createDiv({ cls: 'dbl-review', attr: { tabindex: '-1' } });
    this.root.addEventListener('keydown', e => this.keys(e));
    this.draw();
  }

  focus(): void {
    this.root.focus({ preventScroll: true });
  }

  /* --------------------------------------------------------------- draw */

  private draw(): void {
    const r = this.root;
    r.empty();
    const head = r.createDiv({ cls: 'dbl-review-head' });
    head.createSpan({ cls: 'dbl-review-title', text: t('review.title') });
    if (this.at < this.cards.length) {
      head.createSpan({ cls: 'dbl-review-count', text: t('review.progress', { i: this.at + 1, n: this.cards.length }) });
    }
    const close = head.createEl('button', { cls: 'dbl-icon clickable-icon', attr: { 'aria-label': t('review.close') } });
    setIcon(close, 'x');
    close.addEventListener('click', () => this.finish(false));

    const bar = r.createDiv({ cls: 'dbl-review-bar' });
    const fill = bar.createDiv({ cls: 'dbl-review-fill' });
    fill.style.setProperty('--dbl-progress', String(this.cards.length ? Math.min(this.at, this.cards.length) / this.cards.length : 1));

    if (this.at >= this.cards.length) { this.drawEnd(); return; }
    const card = this.cards[this.at];
    const item = this.current(card);

    const box = r.createDiv({ cls: `dbl-card is-${card.why}` });
    box.createDiv({ cls: 'dbl-card-why', text: this.why(card, item) });
    const text = box.createDiv({ cls: 'dbl-card-text' });
    renderText(text, item.description || ' ', this.plugin.app, item.path);
    const where = box.createEl('button', { cls: 'dbl-card-where', attr: { 'aria-label': t('review.open') } });
    setIcon(where.createSpan({ cls: 'dbl-card-where-icon' }), 'file-text');
    where.createSpan({ text: item.heading ? `${noteName(item.path)} › ${item.heading}` : noteName(item.path) });
    where.addEventListener('click', () => this.plugin.open(item));

    const choices = r.createDiv({ cls: 'dbl-choices' });
    const repeating = !!item.recurrence && whenOf(item) !== null;
    const skipTo = repeating ? skipAhead(item.recurrence ?? '', item, today()) : null;
    const add = (key: string, label: string, icon: string, cls: string, run: (b: HTMLElement) => void, hint?: string, sub?: string) => {
      const b = choices.createEl('button', { cls: `dbl-choice ${cls}` });
      setIcon(b.createSpan({ cls: 'dbl-choice-icon' }), icon);
      b.createSpan({ cls: 'dbl-choice-label', text: label });
      if (sub) b.createSpan({ cls: 'dbl-choice-sub', text: sub });
      if (!Platform.isMobile) b.createSpan({ cls: 'dbl-choice-key', text: key });
      if (hint) b.setAttr('aria-label', hint);
      b.dataset.key = key;
      b.addEventListener('click', () => run(b));
    };
    add('1', t('review.today'), 'sun', 'is-today', () => { void this.move(item, today(), 'today'); });
    add('2', t('review.tomorrow'), 'sunrise', '', () => { void this.move(item, addDays(today(), 1), 'later'); });
    add('3', t('review.pick'), 'calendar', '', b => this.pick(item, b));
    if (skipTo) {
      const date = dayLabel(skipTo.due ?? skipTo.scheduled ?? skipTo.start ?? today());
      add('4', t('review.skipTo'), 'skip-forward', '', () => { void this.apply(this.plugin.actions.setFields(item, skipTo), 'later'); }, t('review.skipHint', { date }), date);
    } else {
      add('4', t('review.someday'), 'moon', '', () => { void this.someday(item); }, t('review.somedayHint'));
    }
    add('5', t('review.done'), 'check', 'is-done', () => { void this.complete(item); });
    add('6', t('review.drop'), 'x', 'is-drop', () => { void this.apply(this.plugin.actions.cancel(item), 'dropped'); }, t('review.dropHint'));

    const foot = r.createDiv({ cls: 'dbl-review-foot' });
    const back = foot.createEl('button', { cls: 'dbl-review-link', text: t('review.back') });
    back.disabled = this.steps.length === 0;
    back.addEventListener('click', () => { void this.back(); });
    const skip = foot.createEl('button', { cls: 'dbl-review-link', text: t('review.skip') });
    skip.addEventListener('click', () => this.skip());
  }

  private drawEnd(): void {
    const r = this.root;
    const end = r.createDiv({ cls: 'dbl-review-end' });
    setIcon(end.createDiv({ cls: 'dbl-review-end-icon' }), 'circle-check-big');
    end.createDiv({ cls: 'dbl-review-end-title', text: t('review.clear') });
    const tally = new Map<Tally, number>();
    for (const s of this.steps) if (s.tally) tally.set(s.tally, (tally.get(s.tally) ?? 0) + 1);
    const parts: string[] = [];
    for (const k of ['today', 'later', 'someday', 'done', 'dropped'] as Tally[]) {
      const n = tally.get(k);
      if (n) parts.push(t(`review.tally.${k}` as StringKey, { n }));
    }
    end.createDiv({ cls: 'dbl-review-end-body', text: parts.length ? parts.join(' · ') : this.cards.length ? t('review.nothing') : t('review.empty') });
    const left = this.queue.length - this.cards.length;
    const actions = end.createDiv({ cls: 'dbl-review-end-actions' });
    const list = actions.createEl('button', { cls: 'mod-cta dbl-review-cta', text: t('review.toList') });
    list.addEventListener('click', () => this.finish(false));
    if (left > 0) {
      const more = actions.createEl('button', { cls: 'dbl-review-link', text: t('review.more', { n: Math.min(left, SESSION) }) });
      more.addEventListener('click', () => this.finish(true));
    }
    window.setTimeout(() => list.focus(), 0);
  }

  private why(card: Card, item: Item): string {
    switch (card.why) {
      case 'late': return t('review.why.late', { date: dayLabel(item.due ?? today()) });
      case 'slipped': return t('review.why.slipped', { date: dayLabel(item.scheduled ?? today()) });
      case 'inbox': return t('review.why.inbox');
      default: {
        const at = card.edited ?? this.plugin.edited(item.path);
        if (at === null) return t('review.why.inbox');
        const a = ago(at, Date.now());
        let said = '';
        try { said = new Intl.RelativeTimeFormat(locale(), { numeric: 'auto' }).format(-a.n, a.unit); } catch { said = `${a.n} ${a.unit}`; }
        return t('review.why.forgotten', { ago: said });
      }
    }
  }

  /** The card's task as the index has it now: earlier decisions may have moved its line. */
  private current(card: Card): Item {
    const same = this.plugin.index.all().filter(i => i.path === card.item.path && i.text === card.item.text);
    if (!same.length) return card.item;
    return same.reduce((a, b) => (Math.abs(a.line - card.item.line) <= Math.abs(b.line - card.item.line) ? a : b));
  }

  /* ---------------------------------------------------------- decisions */

  private async apply(p: Promise<Outcome>, tally: Tally): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    try {
      const out = await p;
      if (!out.ok) { new Notice(describeError(out.reason)); return; }
      const u: Undo | null = out.undo;
      this.next({ at: this.at, tally, undo: async () => { if (u) await this.plugin.actions.undo(u); } });
    } finally {
      this.busy = false;
    }
  }

  private move(item: Item, day: Day, tally: Tally): Promise<void> {
    return this.apply(this.plugin.actions.reschedule(item, whenField(item), day), tally);
  }

  private complete(item: Item): Promise<void> {
    return this.apply(this.plugin.actions.toggle(item), 'done');
  }

  /** No date, and out of the review for a while. Undated tasks are only remembered, not edited. */
  private async someday(item: Item): Promise<void> {
    if (whenOf(item) !== null) {
      await this.apply(this.plugin.actions.setFields(item, { due: null, scheduled: null, start: null }), 'someday');
      return;
    }
    const key = restKey(item);
    const had = this.plugin.settings.rested[key];
    this.plugin.settings.rested[key] = restUntil(today());
    void this.plugin.saveSettings();
    this.next({
      at: this.at, tally: 'someday', undo: async () => {
        if (had === undefined) delete this.plugin.settings.rested[key];
        else this.plugin.settings.rested[key] = had;
        await this.plugin.saveSettings();
      },
    });
  }

  private pick(item: Item, anchor: HTMLElement): void {
    DatePicker.show(anchor, {
      day: whenOf(item),
      repeat: item.recurrence,
      weekStart: this.plugin.weekStart(),
      onPick: r => {
        if (r.repeat !== undefined) {
          const change = r.repeat && !whenOf(item) ? { recurrence: r.repeat, due: today() } : { recurrence: r.repeat };
          void this.apply(this.plugin.actions.setFields(item, change), 'later');
          return;
        }
        if (r.day === null) { void this.someday(item); return; }
        if (r.day !== undefined) void this.move(item, r.day, r.day <= today() ? 'today' : 'later');
      },
    });
  }

  /** Leaves the task as it is; it comes back next time. Back returns to it. */
  private skip(): void {
    this.next({ at: this.at, tally: null, undo: () => Promise.resolve() });
  }

  private next(step: Step): void {
    this.steps.push(step);
    this.at++;
    this.slide(1);
  }

  private async back(): Promise<void> {
    if (this.busy) return;
    const last = this.steps.pop();
    if (!last) return;
    this.busy = true;
    try { await last.undo(); } finally { this.busy = false; }
    this.at = last.at;
    this.slide(-1);
  }

  private slide(dir: 1 | -1): void {
    /* Let the index catch up with the edit before the next card reads it. */
    window.setTimeout(() => {
      this.draw();
      this.focus();
      const card = this.root.querySelector<HTMLElement>('.dbl-card, .dbl-review-end');
      if (card && !this.plugin.reduced()) {
        card.animate([{ opacity: 0, transform: `translateX(${dir * 14}px)` }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
      }
    }, 80);
  }

  private finish(more: boolean): void {
    /* Opening the review answers today's invitation, finished or not. */
    this.plugin.reviewed();
    this.done(more);
  }

  /* ----------------------------------------------------------- keyboard */

  private keys(e: KeyboardEvent): void {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if ((e.target as HTMLElement).closest('input, textarea')) return;
    if (e.key === 'Escape') { e.preventDefault(); this.finish(false); return; }
    if (this.at >= this.cards.length) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); this.skip(); return; }
    if (e.key === 'ArrowLeft' || e.key === 'Backspace') { e.preventDefault(); void this.back(); return; }
    if (e.key === 'o' || e.key === 'Enter' && (e.target as HTMLElement) === this.root) { e.preventDefault(); this.plugin.open(this.current(this.cards[this.at])); return; }
    const b = this.root.querySelector<HTMLElement>(`.dbl-choice[data-key="${e.key}"]`);
    if (b) { e.preventDefault(); b.click(); }
  }
}
