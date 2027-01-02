# Changelog

## 1.3.2

- **The window after an update now has a coffee button.** It asks for a GitHub star or a coffee, and appears once per new version instead of only once. It still never appears on a fresh install or at start-up, and its buttons open a page only when you press them.

## 1.3.1

- A support button at the very bottom of the settings, for anyone who would like to buy me a coffee. It opens the page in your browser only when you press it. Every feature stays free, and nothing changes if you never press it.

## 1.3.0

No task you wrote down gets lost.

- **The review.** Overdue tasks, planned days that passed, undated tasks in the inbox, and undated tasks in notes left alone for a few days come back one at a time, each with a decision: today, tomorrow, another day, someday, done or drop. Ten at a time, about a minute. Repeating tasks that fell behind can skip ahead to their next date without being completed. Back undoes the last decision. Every decision is an ordinary edit in the Tasks format; only "someday" for an undated task is kept in the plugin's settings, never in your notes. See "The review" in the README.
- **A first run that shows what it found.** A fresh install says how many open tasks are in the vault and offers the review, instead of an empty Today. After that, one line above the list says how many tasks need a decision, until the review is opened that day. A setting turns the line off.
- Start the review from the new icon at the top of the panel or the command "Review the tasks that need a decision".
- The quick add line no longer shrinks when the list is long.
- Nothing you have set changes.

## 1.2.2

- The support link now opens a page that works. Nothing else changed.

## 1.2.1

- The list now follows at once when a task lives in a note you have open. Completing, moving, adding and Undo used to leave the old state in the list for about two seconds, until the app saved the note.
- A change made from the list is no longer lost when the note is open in reading view. It said Completed, but the note stayed as it was.

## 1.2.0

Less to look at, less to decide.

- **Move to today.** A button beside Overdue brings every late task to today at once. One Undo puts them all back.
- **A quieter list.** The line of counts under the date is gone, since each section already shows its own. Tasks in the note where new ones go no longer repeat that note's name, so most of them fit on one line. On a fresh install, Later starts folded.
- **Fewer choices.** The priority menu offers High, Medium, None and Low; Highest and Lowest are still read, kept and shown on tasks that have them. Clicking a priority chip now only steps down to none.
- **Fewer settings.** Seven instead of eleven. Completion date, creation date, where the next repeat goes and the number of days listed one by one are shown only if yours differ from the defaults. Nothing you have set changes.
- On tablets, the circles are round again and the date picker shows the whole week. The app's own button padding was stretching both.
- On phones and tablets, tasks with no date show their date button, the circles are easier to tap, and the date picker no longer opens the keyboard over itself.
- A finished task's past due date is no longer shown in red.
- Escape closes the filter.

## 1.1.2

- A redesigned star request. The window that asks for a GitHub star now has a glowing star, one clear button and a quieter "Maybe later", in your theme's own accent color. People who saw the first, plainer window see the new one once more after this update; anyone who presses the star button is never asked again. See "One-time message" in the README.

## 1.1.1

- The agenda and query blocks follow Settings → Appearance → Font size. At the default size nothing changes; a smaller or larger font now makes Doable's text smaller or larger with it (#1).

## 1.1.0

- A one-time request to star the repository. After an update, the first time you open the Doable view yourself, a small window asks for a GitHub star. It shows once, only to people who updated, never at start-up. See "One-time message" in the README.

## 1.0.2

- The settings tab no longer calls a method that apps before 1.13 do not have.

## 1.0.1

- Quick add now works on iPhones and iPads with iOS before 16.4. It used a pattern those versions cannot read.
- Settings appear in Obsidian's settings search (1.13 and later).
- Tidier code and styles, as asked by the community review. Nothing else changes.

## 1.0.0

First release.

- **The agenda.** Every task in the vault as Overdue, Today, the next days, Later, No date and Done today. Tick to complete, click the day to move it, drag onto a day, right-click for priority.
- **Add in plain words.** "Call Ana tomorrow #home every week !high" becomes a task with a due date, a repeat and a priority. English, Korean and Chinese.
- **Chips in notes.** Dates, repeats and priorities read as small chips in Live Preview and Reading view. Click one to change it. Type `@` on a task line for dates.
- **Tasks format.** Reads and writes the Tasks plugin's emoji format, with the same recurrence results, so nothing has to change.
- **Query blocks.** Draws ` ```tasks ` blocks when Tasks is not enabled, and ` ```doable ` blocks always, with the common filters, grouping, sorting and limits.
- **Undo** for every change, and edits that never overwrite text they did not expect.
