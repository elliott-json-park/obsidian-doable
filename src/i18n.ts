import { getLanguage } from 'obsidian';

const en = {
  'name': 'Doable',
  'command.open': 'Open',
  'command.add': 'Add a task',
  'command.toggle': 'Complete or reopen the task on this line',
  'command.date': 'Set the date of the task on this line',

  'section.overdue': 'Overdue',
  'section.today': 'Today',
  'section.later': 'Later',
  'section.anytime': 'No date',
  'section.done': 'Done today',

  'head.clear': 'Nothing due today',
  'overdue.move': 'Move to today',
  'overdue.moved': 'Moved {n} to today',
  'overdue.missed': '{n} could not be moved because their lines changed. Try again.',

  'add.placeholder': 'Add a task, like "Call Ana tomorrow #home"',
  'add.into': 'Adds to {note}',
  'add.done': 'Added to {note}',
  'add.empty': 'Write what needs doing first.',

  'list.more': 'Show {n} more',
  'search.placeholder': 'Filter by words, #tag or note',
  'empty.title': 'Nothing to do',
  'empty.body': 'Tasks from every note show up here: any line like "- [ ] Something". Add one above to start.',
  'empty.filtered': 'No task matches this filter.',

  'day.today': 'Today',
  'day.tomorrow': 'Tomorrow',
  'day.yesterday': 'Yesterday',
  'day.ago': '{n} days ago',

  'when.today': 'Today',
  'when.tomorrow': 'Tomorrow',
  'when.weekend': 'This weekend',
  'when.nextWeek': 'Next week',
  'when.none': 'No date',
  'when.type': 'Try fri, nov 20, in 3 days',

  'repeat.none': 'Does not repeat',
  'repeat.day': 'Every day',
  'repeat.weekday': 'Every weekday',
  'repeat.week': 'Every week',
  'repeat.month': 'Every month',
  'repeat.year': 'Every year',
  'repeat.whenDone': 'after done',
  'repeat.every.day': 'Every {n} days',
  'repeat.every.week': 'Every {n} weeks',
  'repeat.every.month': 'Every {n} months',
  'repeat.every.year': 'Every {n} years',
  'repeat.onDays': 'Every {days}',
  'repeat.monthDay': 'Monthly on day {n}',
  'repeat.monthLast': 'Monthly on the last day',

  'priority.title': 'Priority',
  'priority.5': 'Highest',
  'priority.4': 'High',
  'priority.3': 'Medium',
  'priority.2': 'None',
  'priority.1': 'Low',
  'priority.0': 'Lowest',

  'menu.complete': 'Complete',
  'menu.open': 'Open in note',
  'menu.date': 'Change date…',
  'menu.cancel': 'Cancel task',
  'menu.reopen': 'Reopen',

  'toast.done': 'Completed',
  'toast.next': 'Completed. Next one {date}',
  'toast.undo': 'Undo',
  'toast.cancelled': 'Cancelled',
  'toast.moved': 'Moved to {date}',

  'error.changed': 'That line changed since it was read, so it was left alone. Try again.',
  'error.missing': 'The note with this task is gone.',
  'error.rule': 'The repeat rule "{rule}" could not be read, so no next task was made.',

  'query.skipped': 'Not understood, ignored: {lines}',
  'query.none': 'No tasks match.',
  'query.count.one': '1 task',
  'query.count.many': '{n} tasks',

  'suggest.pick': 'Pick a date…',

  'settings.add': 'Adding tasks',
  'settings.target': 'New tasks go to',
  'settings.target.inbox': 'An inbox note',
  'settings.target.daily': "Today's daily note",
  'settings.targetDesc': 'Where quick add writes.',
  'settings.inbox': 'Inbox note',
  'settings.inboxDesc': 'Path of the note new tasks are added to. It is created if missing.',
  'settings.heading': 'Under heading',
  'settings.headingDesc': 'Optional. New tasks go at the end of this section, created if missing.',
  'settings.tasks': 'Which tasks',
  'settings.filter': 'Only tasks with this tag',
  'settings.filterDesc': 'Leave empty to show every checkbox. Same as the Tasks plugin global filter, for example #task.',
  'settings.ignore': 'Ignored folders',
  'settings.ignoreDesc': 'One folder per line.',
  'settings.completion': 'Completing',
  'settings.doneDate': 'Add the completion date',
  'settings.doneDateDesc': 'Writes ✅ and the date, as the Tasks plugin does.',
  'settings.created': 'Add the creation date to new tasks',
  'settings.nextBelow': 'Put the next repeat below the completed one',
  'settings.nextBelowDesc': 'Off puts it above, the Tasks plugin default.',
  'settings.look': 'Look',
  'settings.chips': 'Show dates as chips in notes',
  'settings.chipsDesc': 'Turns 📅 2026-11-05 into "Thu, Nov 5" while you are not editing that line. The text in the file does not change.',
  'settings.week': 'Week starts on',
  'settings.week.auto': 'Follow the app',
  'settings.week.mon': 'Monday',
  'settings.week.sun': 'Sunday',
  'settings.days': 'Days shown one by one',
  'settings.daysDesc': 'Upcoming days listed separately before the rest are grouped as Later.',
  'settings.imported': 'Settings were taken from the Tasks plugin: {what}.',
};

export type StringKey = keyof typeof en;
type Strings = Record<StringKey, string>;

const ko: Strings = {
  'name': 'Doable',
  'command.open': '열기',
  'command.add': '할 일 추가',
  'command.toggle': '이 줄의 할 일 완료 또는 되돌리기',
  'command.date': '이 줄의 할 일 날짜 정하기',

  'section.overdue': '지난 일',
  'section.today': '오늘',
  'section.later': '나중',
  'section.anytime': '날짜 없음',
  'section.done': '오늘 끝낸 일',

  'head.clear': '오늘 할 일이 없습니다',
  'overdue.move': '오늘로 옮기기',
  'overdue.moved': '{n}개를 오늘로 옮겼습니다',
  'overdue.missed': '{n}개는 그 사이 줄이 바뀌어 옮기지 못했습니다. 다시 해 주세요.',

  'add.placeholder': '할 일 추가: "내일 은행 가기 #집"처럼',
  'add.into': '{note}에 추가합니다',
  'add.done': '{note}에 추가했습니다',
  'add.empty': '할 일을 먼저 적어 주세요.',

  'list.more': '{n}개 더 보기',
  'search.placeholder': '단어, #태그, 노트 이름으로 거르기',
  'empty.title': '할 일이 없습니다',
  'empty.body': '모든 노트의 "- [ ] 할 일" 줄이 여기에 모입니다. 위에서 하나 추가해 보세요.',
  'empty.filtered': '조건에 맞는 할 일이 없습니다.',

  'day.today': '오늘',
  'day.tomorrow': '내일',
  'day.yesterday': '어제',
  'day.ago': '{n}일 전',

  'when.today': '오늘',
  'when.tomorrow': '내일',
  'when.weekend': '이번 주말',
  'when.nextWeek': '다음 주',
  'when.none': '날짜 없음',
  'when.type': '예: 금요일, 11월 20일, 3일 후',

  'repeat.none': '반복 안 함',
  'repeat.day': '매일',
  'repeat.weekday': '평일마다',
  'repeat.week': '매주',
  'repeat.month': '매월',
  'repeat.year': '매년',
  'repeat.whenDone': '(완료 기준)',
  'repeat.every.day': '{n}일마다',
  'repeat.every.week': '{n}주마다',
  'repeat.every.month': '{n}개월마다',
  'repeat.every.year': '{n}년마다',
  'repeat.onDays': '매주 {days}',
  'repeat.monthDay': '매월 {n}일',
  'repeat.monthLast': '매월 말일',

  'priority.title': '우선순위',
  'priority.5': '최고',
  'priority.4': '높음',
  'priority.3': '보통',
  'priority.2': '없음',
  'priority.1': '낮음',
  'priority.0': '최저',

  'menu.complete': '완료',
  'menu.open': '노트에서 열기',
  'menu.date': '날짜 바꾸기…',
  'menu.cancel': '취소',
  'menu.reopen': '다시 열기',

  'toast.done': '완료했습니다',
  'toast.next': '완료했습니다. 다음은 {date}',
  'toast.undo': '되돌리기',
  'toast.cancelled': '취소했습니다',
  'toast.moved': '옮겼습니다 · {date}',

  'error.changed': '읽은 뒤에 그 줄이 바뀌어서 건드리지 않았습니다. 다시 해 주세요.',
  'error.missing': '이 할 일이 있던 노트가 없습니다.',
  'error.rule': '반복 규칙 "{rule}"을 읽을 수 없어 다음 할 일을 만들지 않았습니다.',

  'query.skipped': '이해하지 못해 건너뛴 줄: {lines}',
  'query.none': '맞는 할 일이 없습니다.',
  'query.count.one': '할 일 1개',
  'query.count.many': '할 일 {n}개',

  'suggest.pick': '날짜 고르기…',

  'settings.add': '할 일 추가',
  'settings.target': '새 할 일을 넣을 곳',
  'settings.target.inbox': '받은 편지함 노트',
  'settings.target.daily': '오늘의 데일리 노트',
  'settings.targetDesc': '빠른 추가가 쓰는 곳입니다.',
  'settings.inbox': '받은 편지함 노트',
  'settings.inboxDesc': '새 할 일을 추가할 노트 경로. 없으면 만듭니다.',
  'settings.heading': '제목 아래에',
  'settings.headingDesc': '선택 사항. 이 제목 구역 끝에 넣고, 제목이 없으면 만듭니다.',
  'settings.tasks': '어떤 할 일',
  'settings.filter': '이 태그가 있는 할 일만',
  'settings.filterDesc': '비우면 모든 체크박스를 보여 줍니다. Tasks 플러그인의 전역 필터와 같습니다. 예: #task',
  'settings.ignore': '제외할 폴더',
  'settings.ignoreDesc': '한 줄에 폴더 하나.',
  'settings.completion': '완료',
  'settings.doneDate': '완료 날짜 적기',
  'settings.doneDateDesc': 'Tasks 플러그인처럼 ✅와 날짜를 씁니다.',
  'settings.created': '새 할 일에 만든 날짜 적기',
  'settings.nextBelow': '다음 반복을 완료한 줄 아래에 두기',
  'settings.nextBelowDesc': '끄면 위에 둡니다. Tasks 플러그인 기본값입니다.',
  'settings.look': '모양',
  'settings.chips': '노트 안 날짜를 칩으로 보기',
  'settings.chipsDesc': '그 줄을 편집하지 않을 때 📅 2026-11-05를 "11월 5일 (목)"로 보여 줍니다. 파일 내용은 바뀌지 않습니다.',
  'settings.week': '한 주의 시작',
  'settings.week.auto': '앱 설정 따르기',
  'settings.week.mon': '월요일',
  'settings.week.sun': '일요일',
  'settings.days': '하루씩 보여 줄 날 수',
  'settings.daysDesc': '이 날 수까지는 날마다 나누고, 그 뒤는 "나중"으로 묶습니다.',
  'settings.imported': 'Tasks 플러그인 설정을 가져왔습니다: {what}.',
};

const zh: Strings = {
  'name': 'Doable',
  'command.open': '打开',
  'command.add': '添加任务',
  'command.toggle': '完成或重新打开这一行的任务',
  'command.date': '设置这一行任务的日期',

  'section.overdue': '已逾期',
  'section.today': '今天',
  'section.later': '以后',
  'section.anytime': '无日期',
  'section.done': '今天已完成',

  'head.clear': '今天没有到期的任务',
  'overdue.move': '移到今天',
  'overdue.moved': '已将 {n} 个移到今天',
  'overdue.missed': '{n} 个任务所在的行已被改动，未能移动。请再试一次。',

  'add.placeholder': '添加任务，例如“明天 给 Ana 打电话 #家”',
  'add.into': '添加到 {note}',
  'add.done': '已添加到 {note}',
  'add.empty': '请先写下要做的事。',

  'list.more': '再显示 {n} 个',
  'search.placeholder': '按文字、#标签或笔记筛选',
  'empty.title': '没有任务',
  'empty.body': '所有笔记里像“- [ ] 某事”这样的行都会出现在这里。先在上面添加一个吧。',
  'empty.filtered': '没有符合筛选的任务。',

  'day.today': '今天',
  'day.tomorrow': '明天',
  'day.yesterday': '昨天',
  'day.ago': '{n} 天前',

  'when.today': '今天',
  'when.tomorrow': '明天',
  'when.weekend': '本周末',
  'when.nextWeek': '下周',
  'when.none': '无日期',
  'when.type': '例如：周五、11月20日、3天后',

  'repeat.none': '不重复',
  'repeat.day': '每天',
  'repeat.weekday': '每个工作日',
  'repeat.week': '每周',
  'repeat.month': '每月',
  'repeat.year': '每年',
  'repeat.whenDone': '（按完成日）',
  'repeat.every.day': '每 {n} 天',
  'repeat.every.week': '每 {n} 周',
  'repeat.every.month': '每 {n} 个月',
  'repeat.every.year': '每 {n} 年',
  'repeat.onDays': '每{days}',
  'repeat.monthDay': '每月 {n} 日',
  'repeat.monthLast': '每月最后一天',

  'priority.title': '优先级',
  'priority.5': '最高',
  'priority.4': '高',
  'priority.3': '中',
  'priority.2': '无',
  'priority.1': '低',
  'priority.0': '最低',

  'menu.complete': '完成',
  'menu.open': '在笔记中打开',
  'menu.date': '更改日期…',
  'menu.cancel': '取消任务',
  'menu.reopen': '重新打开',

  'toast.done': '已完成',
  'toast.next': '已完成。下一次是 {date}',
  'toast.undo': '撤销',
  'toast.cancelled': '已取消',
  'toast.moved': '已移到 {date}',

  'error.changed': '这一行在读取后被改动了，所以没有修改。请再试一次。',
  'error.missing': '这个任务所在的笔记已不存在。',
  'error.rule': '无法读取重复规则“{rule}”，因此没有创建下一个任务。',

  'query.skipped': '无法理解，已忽略：{lines}',
  'query.none': '没有符合的任务。',
  'query.count.one': '1 个任务',
  'query.count.many': '{n} 个任务',

  'suggest.pick': '选择日期…',

  'settings.add': '添加任务',
  'settings.target': '新任务写入',
  'settings.target.inbox': '收件箱笔记',
  'settings.target.daily': '今天的日记',
  'settings.targetDesc': '快速添加写入的位置。',
  'settings.inbox': '收件箱笔记',
  'settings.inboxDesc': '新任务添加到的笔记路径。不存在时会创建。',
  'settings.heading': '在标题下',
  'settings.headingDesc': '可选。写到这个标题段落的末尾，标题不存在时会创建。',
  'settings.tasks': '哪些任务',
  'settings.filter': '只显示带此标签的任务',
  'settings.filterDesc': '留空则显示所有复选框。等同于 Tasks 插件的全局过滤，例如 #task。',
  'settings.ignore': '忽略的文件夹',
  'settings.ignoreDesc': '每行一个文件夹。',
  'settings.completion': '完成',
  'settings.doneDate': '写入完成日期',
  'settings.doneDateDesc': '像 Tasks 插件一样写入 ✅ 和日期。',
  'settings.created': '为新任务写入创建日期',
  'settings.nextBelow': '把下一次重复放在已完成任务的下方',
  'settings.nextBelowDesc': '关闭时放在上方，这是 Tasks 插件的默认做法。',
  'settings.look': '外观',
  'settings.chips': '在笔记中把日期显示为标签',
  'settings.chipsDesc': '不编辑那一行时，把 📅 2026-11-05 显示为“11月5日 周四”。文件内容不会改变。',
  'settings.week': '每周开始于',
  'settings.week.auto': '跟随应用',
  'settings.week.mon': '星期一',
  'settings.week.sun': '星期日',
  'settings.days': '逐日显示的天数',
  'settings.daysDesc': '这些天逐日列出，之后的归入“以后”。',
  'settings.imported': '已从 Tasks 插件导入设置：{what}。',
};

export const STRINGS: Record<string, Strings> = { en, ko, zh };

function lang(): string {
  const l = (getLanguage?.() || 'en').toLowerCase();
  if (l.startsWith('ko')) return 'ko';
  if (l.startsWith('zh')) return 'zh';
  return 'en';
}

export function locale(): string {
  return { ko: 'ko-KR', zh: 'zh-CN', en: 'en-US' }[lang()] ?? 'en-US';
}

export function t(key: StringKey, vars: Record<string, string | number> = {}): string {
  const s = (STRINGS[lang()] ?? en)[key] ?? en[key] ?? key;
  return s.replace(/\{(\w+)\}/g, (_m, k: string) => (k in vars ? String(vars[k]) : `{${k}}`));
}

export function plural(base: 'query.count', n: number): string {
  return n === 1 ? t(`${base}.one` as StringKey) : t(`${base}.many` as StringKey, { n });
}
