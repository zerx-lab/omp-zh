import { all, type AnySetting } from '@oh-my-pi/pi-coding-agent/config/registry';
import type { AnyUiMetadata } from '@oh-my-pi/pi-coding-agent/config/settings-defs';
import { translate } from './translate';
import { dynamicModesDescription } from './locale/modes';
import { dynamicSessionDescription } from './locale/session';

/** withChineseMetadata swaps `definition.ui`; the host must read `ui` through it. */
export function canLocalizeMetadata(): boolean {
  const setting = all().find(item => item.ui);
  return setting !== undefined && (setting.definition as { ui?: unknown } | undefined)?.ui === setting.ui;
}

/** The native host snapshots these objects synchronously, before it builds its search index.
 * Restore the registry before returning to the event loop, even if constructing the view fails. */
export function withChineseMetadata<T>(build: () => T): T {
  const saved: [AnySetting, AnyUiMetadata][] = [];
  try {
    for (const setting of all()) {
      const ui = setting.ui;
      if (!ui) continue;
      const copy = ui.description;
      const localized = {
        ...ui,
        label: translate(ui.label),
        description: dynamicModesDescription(setting.id, copy) ?? dynamicSessionDescription(setting.id, copy) ?? translate(copy),
        warning: ui.warning && translate(ui.warning),
        options: Array.isArray(ui.options) ? ui.options.map(option => ({
          ...option, label: translate(option.label), description: option.description && translate(option.description),
        })) : ui.options,
      };
      saved.push([setting, ui]);
      Object.assign(setting.definition, { ui: localized });
    }
    return build();
  } finally {
    for (const [setting, ui] of saved) Object.assign(setting.definition, { ui });
  }
}
