import { App, normalizePath, PluginSettingTab, Setting, SettingDefinitionItem } from 'obsidian';
import { t } from './i18n';
import type DoablePlugin from './main';
import type { StarState } from './star';

/** The same page as fundingUrl in manifest.json. Opened only when the button is pressed. */
export const SUPPORT_URL = 'https://buymeacoffee.com/elliottpark';

export interface Settings {
  target: 'inbox' | 'daily';
  inbox: string;
  heading: string;
  filterTag: string;
  ignore: string[];
  doneDate: boolean;
  createdDate: boolean;
  nextBelow: boolean;
  chips: boolean;
  weekStart: 'auto' | 'mon' | 'sun';
  days: number;
  /** Sections the reader folded away. */
  folded: string[];
  importedFromTasks: boolean;
  /** Undated tasks put off with "someday", by note and text, and the day they come back. Never written to notes. */
  rested: Record<string, string>;
  /** The last day a review was finished. */
  reviewDay: string;
  /** The first-run invitation to review was answered (or the plugin was already in use). */
  welcomed: boolean;
  /** A line above the list invites the review once a day. */
  invite: boolean;
  /** The one-time star request after an update (star.ts). */
  starAsk?: StarState;
}

export const DEFAULTS: Settings = {
  target: 'inbox',
  inbox: 'Inbox.md',
  heading: '',
  filterTag: '',
  ignore: [],
  doneDate: true,
  createdDate: false,
  nextBelow: false,
  chips: true,
  weekStart: 'auto',
  days: 7,
  folded: ['later', 'anytime', 'done'],
  importedFromTasks: false,
  rested: {},
  reviewDay: '',
  welcomed: false,
  invite: true,
};

/**
 * Settings as saved, with defaults for anything missing. Someone updating keeps
 * every value they had, and is not shown the first-run invitation: that is for
 * new installs.
 */
export function fromSaved(saved: Partial<Settings> | null): Settings {
  const s: Settings = { ...DEFAULTS, ...saved };
  s.rested = { ...(saved?.rested ?? {}) };
  s.folded = [...(saved?.folded ?? DEFAULTS.folded)];
  s.ignore = [...(saved?.ignore ?? DEFAULTS.ignore)];
  if (saved && saved.welcomed === undefined) s.welcomed = true;
  return s;
}

type Key = 'target' | 'inbox' | 'heading' | 'createdDate' | 'filterTag' | 'ignore' | 'doneDate' | 'nextBelow' | 'chips' | 'invite' | 'weekStart' | 'days';

/* Choices the tab no longer offers: their defaults suit nearly everyone, and
   Tasks users get theirs copied on first run. Whoever has another value, set by
   hand or taken from Tasks, still sees the control, so nobody is left with a
   setting they cannot change back. */
type Retired = 'createdDate' | 'doneDate' | 'nextBelow' | 'days';

export class DoableSettingTab extends PluginSettingTab {
  /** Retired controls in use. Only grows, so one does not vanish as it is switched. */
  private inUse = new Set<Retired>();

  constructor(app: App, private plugin: DoablePlugin) {
    super(app, plugin);
  }

  private shows(key: Retired): boolean {
    if (this.plugin.settings[key] !== DEFAULTS[key]) this.inUse.add(key);
    return this.inUse.has(key);
  }

  /** Declared settings: the app draws the tab from these and finds them in its settings search. */
  getSettingDefinitions(): SettingDefinitionItem[] {
    const s = this.plugin.settings;
    return [
      {
        type: 'group', heading: t('settings.add'), items: [
          { name: t('settings.target'), desc: t('settings.targetDesc'), control: { type: 'dropdown', key: 'target', options: { inbox: t('settings.target.inbox'), daily: t('settings.target.daily') }, defaultValue: DEFAULTS.target } },
          { name: t('settings.inbox'), desc: t('settings.inboxDesc'), visible: () => s.target === 'inbox', control: { type: 'text', key: 'inbox', placeholder: 'Inbox.md', defaultValue: DEFAULTS.inbox } },
          { name: t('settings.heading'), desc: t('settings.headingDesc'), control: { type: 'text', key: 'heading', placeholder: 'Tasks' } },
          { name: t('settings.created'), visible: () => this.shows('createdDate'), control: { type: 'toggle', key: 'createdDate', defaultValue: DEFAULTS.createdDate } },
        ],
      },
      {
        type: 'group', heading: t('settings.tasks'), items: [
          { name: t('settings.filter'), desc: t('settings.filterDesc'), aliases: ['global filter'], control: { type: 'text', key: 'filterTag', placeholder: '#task' } },
          { name: t('settings.ignore'), desc: t('settings.ignoreDesc'), control: { type: 'textarea', key: 'ignore', placeholder: 'Templates\nArchive' } },
        ],
      },
      {
        type: 'group', heading: t('settings.completion'), visible: () => this.shows('doneDate') || this.shows('nextBelow'), items: [
          { name: t('settings.doneDate'), desc: t('settings.doneDateDesc'), visible: () => this.shows('doneDate'), control: { type: 'toggle', key: 'doneDate', defaultValue: DEFAULTS.doneDate } },
          { name: t('settings.nextBelow'), desc: t('settings.nextBelowDesc'), visible: () => this.shows('nextBelow'), control: { type: 'toggle', key: 'nextBelow', defaultValue: DEFAULTS.nextBelow } },
        ],
      },
      {
        type: 'group', heading: t('settings.look'), items: [
          { name: t('settings.chips'), desc: t('settings.chipsDesc'), control: { type: 'toggle', key: 'chips', defaultValue: DEFAULTS.chips } },
          { name: t('settings.invite'), desc: t('settings.inviteDesc'), control: { type: 'toggle', key: 'invite', defaultValue: DEFAULTS.invite } },
          { name: t('settings.week'), control: { type: 'dropdown', key: 'weekStart', options: { auto: t('settings.week.auto'), mon: t('settings.week.mon'), sun: t('settings.week.sun') }, defaultValue: DEFAULTS.weekStart } },
          { name: t('settings.days'), desc: t('settings.daysDesc'), visible: () => this.shows('days'), control: { type: 'slider', key: 'days', min: 1, max: 14, step: 1, defaultValue: DEFAULTS.days } },
        ],
      },
      {
        type: 'group', items: [
          { name: t('settings.support'), desc: t('settings.supportDesc'), aliases: ['donate', 'sponsor', 'Buy Me a Coffee'], render: setting => { this.supportButton(setting); } },
        ],
      },
    ];
  }

  private supportButton(setting: Setting): void {
    setting.addButton(b => b.setButtonText(t('settings.supportButton')).onClick(() => { window.open(SUPPORT_URL); }));
  }

  getControlValue(key: string): unknown {
    const s = this.plugin.settings;
    if (key === 'ignore') return s.ignore.join('\n');
    return s[key as Key];
  }

  async setControlValue(key: string, value: unknown): Promise<void> {
    await this.apply(key as Key, value);
    /* Redraw so the inbox field shows or hides. Only apps from 1.13 call this
       method, and only they have update(); older ones redraw through display(). */
    if (key === 'target') (this as unknown as { update?: () => void }).update?.();
  }

  /** The one place a setting changes, for both ways of drawing the tab. */
  private async apply(key: Key, value: unknown): Promise<void> {
    const s = this.plugin.settings;
    const text = typeof value === 'string' ? value : '';
    let reindex = false;
    switch (key) {
      case 'target': s.target = value === 'daily' ? 'daily' : 'inbox'; break;
      case 'inbox': {
        const p = normalizePath(text.trim() || DEFAULTS.inbox);
        s.inbox = p.endsWith('.md') ? p : `${p}.md`;
        break;
      }
      case 'heading': s.heading = text.trim().replace(/^#+\s*/, ''); break;
      case 'filterTag': {
        const tag = text.trim();
        s.filterTag = tag && !tag.startsWith('#') ? `#${tag}` : tag;
        reindex = true;
        break;
      }
      case 'ignore':
        s.ignore = text.split('\n').map(l => l.trim().replace(/\/+$/, '')).filter(Boolean);
        reindex = true;
        break;
      case 'weekStart': s.weekStart = value === 'mon' ? 'mon' : value === 'sun' ? 'sun' : 'auto'; break;
      case 'days': s.days = typeof value === 'number' ? Math.min(14, Math.max(1, Math.round(value))) : DEFAULTS.days; break;
      default: s[key] = value === true;
    }
    await this.plugin.saveSettings();
    if (reindex) await this.plugin.index.rebuild();
    if (key === 'chips') this.plugin.refreshEditors();
    this.plugin.index.notify();
  }

  /** For apps before 1.13, which draw the tab themselves. */
  display(): void {
    const el = this.containerEl;
    el.empty();
    const s = this.plugin.settings;
    const set = (key: Key) => (v: unknown) => { void this.apply(key, v); };

    new Setting(el).setName(t('settings.add')).setHeading();
    new Setting(el).setName(t('settings.target')).setDesc(t('settings.targetDesc'))
      .addDropdown(d => d
        .addOption('inbox', t('settings.target.inbox'))
        .addOption('daily', t('settings.target.daily'))
        .setValue(s.target)
        .onChange(async v => { await this.apply('target', v); this.display(); }));
    if (s.target === 'inbox') {
      new Setting(el).setName(t('settings.inbox')).setDesc(t('settings.inboxDesc'))
        .addText(x => x.setPlaceholder('Inbox.md').setValue(s.inbox).onChange(set('inbox')));
    }
    new Setting(el).setName(t('settings.heading')).setDesc(t('settings.headingDesc'))
      .addText(x => x.setPlaceholder('Tasks').setValue(s.heading).onChange(set('heading')));
    if (this.shows('createdDate')) {
      new Setting(el).setName(t('settings.created'))
        .addToggle(x => x.setValue(s.createdDate).onChange(set('createdDate')));
    }

    new Setting(el).setName(t('settings.tasks')).setHeading();
    new Setting(el).setName(t('settings.filter')).setDesc(t('settings.filterDesc'))
      .addText(x => x.setPlaceholder('#task').setValue(s.filterTag).onChange(set('filterTag')));
    new Setting(el).setName(t('settings.ignore')).setDesc(t('settings.ignoreDesc'))
      .addTextArea(x => x.setPlaceholder('Templates\nArchive').setValue(s.ignore.join('\n')).onChange(set('ignore')));

    if (this.shows('doneDate') || this.shows('nextBelow')) new Setting(el).setName(t('settings.completion')).setHeading();
    if (this.shows('doneDate')) {
      new Setting(el).setName(t('settings.doneDate')).setDesc(t('settings.doneDateDesc'))
        .addToggle(x => x.setValue(s.doneDate).onChange(set('doneDate')));
    }
    if (this.shows('nextBelow')) {
      new Setting(el).setName(t('settings.nextBelow')).setDesc(t('settings.nextBelowDesc'))
        .addToggle(x => x.setValue(s.nextBelow).onChange(set('nextBelow')));
    }

    new Setting(el).setName(t('settings.look')).setHeading();
    new Setting(el).setName(t('settings.chips')).setDesc(t('settings.chipsDesc'))
      .addToggle(x => x.setValue(s.chips).onChange(set('chips')));
    new Setting(el).setName(t('settings.invite')).setDesc(t('settings.inviteDesc'))
      .addToggle(x => x.setValue(s.invite).onChange(set('invite')));
    new Setting(el).setName(t('settings.week'))
      .addDropdown(d => d
        .addOption('auto', t('settings.week.auto'))
        .addOption('mon', t('settings.week.mon'))
        .addOption('sun', t('settings.week.sun'))
        .setValue(s.weekStart)
        .onChange(set('weekStart')));
    if (this.shows('days')) {
      new Setting(el).setName(t('settings.days')).setDesc(t('settings.daysDesc'))
        .addSlider(x => x.setLimits(1, 14, 1).setValue(s.days).onChange(set('days')));
    }

    this.supportButton(new Setting(el).setName(t('settings.support')).setDesc(t('settings.supportDesc')));
  }
}
