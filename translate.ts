import context from './locale/context-task';
import integrations from './locale/integrations';
import modes from './locale/modes';
import panel from './locale/panel';
import services from './locale/services';
import session from './locale/session';
import tools from './locale/tools';

const catalog: Record<string, string> = Object.assign(Object.create(null), context, integrations, modes, services, session, tools, panel);

/** Call only for host-authored copy, never for a text control's value. */
export function translate(text: string): string {
  return catalog[text] ?? text;
}

export function description(text: string): string {
  return translate(text)
    .replace(/ Unset, it falls back to (\$[A-Z0-9_]+)\.$/, ' 未设置时使用 $1。')
    .replace(/ (\$[A-Z0-9_]+) overrides this setting while it is set\.$/, ' $1 已设置，优先于此配置。');
}
