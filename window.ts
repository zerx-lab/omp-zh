import { computed, isUiNode, type JSXNode, type UiNode, type UiProps } from '@oh-my-pi/pi-tui';
import type { PrefsTerm } from '@oh-my-pi/pi-tui/term/painters/prefs-model';
import type { TspPrefsProps, TspPrefsRow } from '@oh-my-pi/pi-wire';
import { localizeChild, localizePluginPrefs } from './nested';
import { description, translate } from './translate';
import { themes } from './locale/modes';

type Props = TspPrefsProps & { role?: string; term?: PrefsTerm };
const builtInShapes = { box: true, band: true, claude: true, pi: true, borderless: true, rule: true, field: true, rail: true };

function rowDisplay(row: TspPrefsRow, values: Record<string, string>): TspPrefsRow {
  let control = row.control;
  let defaultLabel = row.defaultLabel;
  switch (control.k) {
    case 'choice': {
      const { value } = control;
      const theme = row.id === 'theme.dark' || row.id === 'theme.light';
      const choiceLabel = (label: string) => theme
        ? (Object.hasOwn(themes, label) ? themes[label as keyof typeof themes] : label)
        : translate(label);
      const options = control.options.map(item => {
        if ((row.id === 'composer.shape' && !Object.hasOwn(builtInShapes, item.value)) ||
            (row.id === 'todo.backend' && item.value !== 'native')) return item;
        return { ...item, label: choiceLabel(item.label), detail: item.detail && translate(item.detail) };
      });
      values[row.id] = options.find(item => item.value === value)?.label ?? value;
      if (defaultLabel) defaultLabel = options.find(item => item.value === defaultLabel)?.label ?? choiceLabel(defaultLabel);
      control = { ...control, options };
      break;
    }
    case 'switch':
      values[row.id] = control.on ? '开' : '关';
      if (defaultLabel) defaultLabel = translate(defaultLabel);
      break;
    case 'multi':
      if (control.values.length === 0) values[row.id] = control.ordered ? '默认' : '无';
      if (defaultLabel) defaultLabel = translate(defaultLabel);
      break;
    case 'number':
      values[row.id] = control.labels?.[String(control.value)] ?? String(control.value);
      break;
    case 'action':
      control = { ...control, label: translate(control.label) };
      if (values[row.id] === 'Unlimited') values[row.id] = '无限制';
      break;
  }
  return { ...row, control, defaultLabel, hint: row.hint && description(row.hint) };
}

function localizeProps(source: Props): Props {
  const { term } = source;
  const base = {
    ...source, role: 'omp-zh.settings', title: translate(source.title),
    pages: source.pages.map(page => ({ ...page, label: translate(page.label), group: page.group && translate(page.group) })),
    lead: source.lead && translate(source.lead),
    term: term && { ...term, title: '设置' },
  };
  if (source.page === 'plugins' && !source.query) return localizePluginPrefs(base);
  const values = { ...term?.values };
  const sections = source.sections.map(section => ({ ...section,
    title: translate(section.title), rows: section.rows.map(row => rowDisplay(row, values)),
  }));
  if (base.term) {
    const error = term?.error?.replace(/^Invalid array JSON for (.+)$/, '$1 需要有效的 JSON 数组')
      .replace(/^Invalid record JSON for (.+)$/, '$1 需要有效的 JSON 对象');
    base.term = { ...base.term, values, error,
      hints: term?.hints && Object.fromEntries(Object.entries(term.hints).map(([id, text]) => [id, description(text)])),
    };
  }
  return { ...base, sections };
}

function localizePrefs(node: UiNode<'prefs'>): void {
  const props = node.props;
  const children = node.children;
  const prepared = new WeakSet<UiNode>();
  Object.assign(node, {
    props: computed(() => localizeProps(props() as Props)),
    children: () => {
      const list = children();
      for (const child of list) {
        if (prepared.has(child)) continue;
        prepared.add(child);
        if (child.kind === 'input' && child.props().role === 'omp.prefs.search') {
          const original = child.props;
          let previous: Readonly<UiProps<'input'>> | undefined;
          let localized: Readonly<UiProps<'input'>>;
          Object.assign(child, { props: () => {
            const source = original() as Readonly<UiProps<'input'>>;
            if (source !== previous) {
              localized = { ...source, placeholder: '搜索设置' };
              previous = source;
            }
            return localized;
          } });
        } else localizeChild(child);
      }
      return list;
    },
  });
}

/** Tern mounts the prefs node directly. The terminal mounts it inside one fullscreen overlay. */
export function localizeWindow(view: JSXNode): JSXNode {
  if (!isUiNode(view)) return view;
  const node = view.kind === 'prefs' ? view : view.children().find(child => child.kind === 'prefs');
  if (node?.kind === 'prefs') localizePrefs(node as UiNode<'prefs'>);
  return view;
}
