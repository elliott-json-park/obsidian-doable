# Doable

**No task you wrote down gets lost.**

Notes fill up with checkboxes: in meeting notes, daily notes, project pages. Dated ones fall behind and pile up as overdue; undated ones are never looked at again. Doable brings them back to you one at a time, and you decide: **today, tomorrow, another day, someday, done or drop.** About a minute a day. Each task stays in the note it was written in; nothing is copied or moved between notes.

![The review beside the meeting note the task came from](docs/review.png)

![Deciding about each task in turn: skipping a repeat ahead, moving one to today, completing, dropping](docs/review.gif)

## The review

Open the Doable panel from the ribbon. The first time, it tells you how many open tasks it found and offers the review. After that, one line above the list says how many need a decision, until you open the review that day (you can turn the line off in settings). The command **Doable: Review the tasks that need a decision** and the icon at the top of the panel start it any time.

The review asks about, in this order:

- **Overdue** tasks, the oldest first.
- **Planned days that passed** (⏳ scheduled before today, not done).
- **The inbox**: undated tasks in the note quick add writes to.
- **Forgotten** tasks: undated tasks in notes nobody has edited for three days or more, the most recently edited note first.

Ten at a time, so a sitting stays short. When you finish, **Review 10 more** takes the next ones.

| Decision | Key | What is written in the note |
|---|---|---|
| Today | 1 | `📅` today |
| Tomorrow | 2 | `📅` tomorrow |
| Pick a day | 3 | `📅` the day you pick (or a repeat) |
| Someday | 4 | Nothing for an undated task: it rests for 30 days. A dated task loses its date. |
| Skip ahead | 4 | For a repeating task that fell behind: its dates move to the next repeat from today, without completing it |
| Done | 5 | `[x]` and `✅`, with the next repeat added, as in Tasks |
| Drop | 6 | `[-]` and `❌`, as in Tasks |

A task planned with ⏳ and no 📅 keeps its ⏳: the decision moves that date instead.

**Skip** (→) leaves a task as it is until next time. **Back** (←) undoes the last decision. Escape closes the review. Each card shows the note and heading the task came from; click it to open the note at that line.

Only "someday" is remembered outside your notes, in the plugin's own settings file, because the Tasks format has no field for it.

### Why not roll unfinished tasks into today's note?

Rollover copies unchecked boxes from yesterday's daily note into today's. That works until it does not: duplicates, a task copied every day for a month, the same task in two places with one ticked. Doable never copies. The task stays where you wrote it, with its context, and comes back to you until you make a decision.

## Why

Tasks is the most used task plugin for a reason: your tasks stay plain Markdown, in the notes they belong to. But seeing today means writing a query, adding a date means remembering an emoji, and every line ends in a row of symbols. Other task plugins answer that with more views, boards and statistics. None of them helps you decide what to do with the tasks that slipped. Doable keeps the format, gives you one list, and makes sure nothing rots in it.

| With the Tasks format alone | With Doable |
|---|---|
| Overdue tasks pile up; undated ones are forgotten | A one-minute review brings each back for a decision |
| Write a query block to see today | Open the list: overdue, today, the next days, no date |
| Type `📅 2026-11-05` | Type "tomorrow", "fri", "nov 20", "in 3 days" |
| `📅 2026-11-05 🔁 every week ⏫` in the middle of your note | Small chips: "Thursday", "Every week", "High". Click one to change it |
| No undo when a task is ticked in a list | Every change shows Undo for a few seconds |

Plain checkboxes work too. A vault that has never seen the Tasks plugin is fine: `- [ ] Call Ana` is a task, and the review is where it gets a day.

![The agenda beside a note whose dates read as chips](docs/hero.png)

## The list

Open it from the ribbon or the command **Doable: Open**. It lives in the side panel.

- **Overdue, Today, the next 7 days one by one, Later, No date, Done today.** Empty days are skipped. Long sections show their first 40 tasks.
- **Move to today**, beside Overdue, brings everything late to today at once. One Undo puts it all back.
- **Tick the circle** to complete a task. The circle's colour is its priority.
- **Click the day** on the right to move it: today, tomorrow, this weekend, next week, a date from the month, or type one. The same panel sets the repeat.
- **Drag a task** onto a day heading to move it there, or onto **No date** to clear its date.
- **Right-click** for priority, cancel and open.
- **The note's name** is under each task, except for tasks in the note where new ones go.
- **Keyboard:** arrow keys move, Space completes, Enter opens the note.
- **Filter** with the search icon: words, `#tags`, or a note's name. Escape closes it.

## Add in plain words

The line at the top understands dates, repeats and priorities, and shows what it understood before you press Enter.

```
Call Ana tomorrow #home every week !high
→ - [ ] Call Ana #home ⏫ 🔁 every week 📅 2026-11-03
```

- **Days:** today, tomorrow, monday … sunday, next friday, next week, next month, this weekend, end of month, in 3 days, in 2 weeks, nov 20, 20 nov, 2026-11-20, by 11/20.
- **Repeats:** every day, every weekday, every week, every 2 weeks, every monday, every mon and thu, every month on the 1st, every year, daily, weekly, monthly, … when done.
- **Priority:** !high, !medium, !low. The format's two extremes, !highest and !lowest, are understood too.
- **Korean and Chinese** too: 내일, 다음 주 수요일, 3일 후, 11월 5일, 매주 화요일, 매월 25일 · 明天, 下周三, 3天后, 12月1日, 每周五.

New tasks go to an inbox note (`Inbox.md`, created if missing) or to today's daily note, optionally under a heading. You choose in settings.

## Inside notes

- **Chips.** In Live Preview, a task's fields read as chips while you are not on that line. Put the cursor on the line and the plain text comes back. The file never changes until you edit it.
- **Click a chip** to change it: a date opens the picker, a priority steps down, from high to medium to low to none.
- **Type `@`** on a task line for dates: `@fri`, `@tomorrow`, `@nov 20`. Anything that is not a date, like `@home`, is left alone.
- **Reading view** shows the same chips.
- Chips are never drawn inside code blocks or front matter.

## Your Tasks queries keep working

If the Tasks plugin is not enabled, Doable draws your existing ` ```tasks ` blocks, with the same rows as the list. ` ```doable ` blocks work whether Tasks is there or not.

The everyday part of the query language is supported:

```
not done
due before tomorrow
happens this week
scheduled 2026-11-01 2026-11-07
no due date
path includes Projects
tags include #work
description includes report
priority is above none
is recurring
group by filename
sort by due reverse
limit 20
```

`hide …`, `show …` and `short mode` are accepted and ignored. Anything else, such as boolean `AND`/`OR`, is listed under the results as not understood, instead of silently changing them.

## Same format, same results

Doable reads and writes exactly what the Tasks plugin does:

- Priorities 🔺 ⏫ 🔼 🔽 ⏬, dates 📅 ⏳ 🛫 ➕ ✅ ❌, repeats 🔁, 🏁 on completion, 🆔 and ⛔. Fields are read from the end of the line in any order and written back in Tasks' order.
- Completing a repeating task adds the next one above it (or below, if you prefer), with dates computed the way Tasks computes them, using the same rrule library: from the due date (or scheduled, or start), from the completion day for `when done`, with the 31st landing on the last day of shorter months.
- `🏁 delete` removes the finished task.
- On first run Doable takes your Tasks settings for the global filter, creation and completion dates, and where the next repeat goes.

You can run both plugins side by side. When Tasks is enabled, it keeps drawing ` ```tasks ` blocks and Reading view, and Doable stays out of its way.

## Safe edits

Every change finds its line again before writing: at the line it was read from if the text still matches, otherwise at the one place in the note with that exact text. If neither is certain, nothing is written and you are told why. When the note is open, the change goes through the editor, so unsaved typing is kept and the editor's own undo works too. Line endings are kept.

## What it is not

Doable is a list and a review, not a project manager. There are no boards, Gantt charts, statistics, time tracking or calendar sync, on purpose.

## Settings

- Where new tasks go: an inbox note or today's daily note, and an optional heading.
- Only tasks with a tag (the Tasks global filter), and folders to ignore.
- Chips on or off, the daily line inviting the review, and the first day of the week.

That is all of them. Completion dates, creation dates and where the next repeat goes follow your Tasks settings, copied on first run. If yours differ from the defaults, their controls are shown so you can change them back.

## One-time message

After you update Doable, the first time you open the Doable view yourself, a small window asks you to star this repository on GitHub if you find the plugin useful. It appears only for people who updated (never on a fresh install) and never at start-up. Press its star button and it never appears again; otherwise each design of the window is shown at most once (the redesigned window from 1.1.2 is shown once more to people who saw the first one). Its button opens the repository in your browser only when you press it, and nothing in the plugin depends on it. There are no other messages or ads.

## Install

Open **Settings → Community plugins → Browse**, search for **Doable**, install and enable it.

Works on desktop and mobile. The interface is in English, Korean and Simplified Chinese.

## Support

Doable is free, and every feature works without paying. If it helps you, you can [buy me a coffee](https://buymeacoffee.com/elliottpark). The same link is a button at the very bottom of the plugin's settings. It opens the page in your browser only when you press it, and nothing in the plugin changes if you do.

## Development

```bash
npm install
npm test
```

`npm test` runs the type check, build, unit tests and a bundle gate. `npm run demo-vault` builds a sample vault in `../데모_볼트` with tasks spread over projects, daily notes and an inbox, dated relative to today.

MIT licensed. Bundles [rrule](https://github.com/jkbrzt/rrule) (BSD-3-Clause); see THIRD-PARTY-NOTICES.md.
