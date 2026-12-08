import { AsyncLocalStorage } from 'node:async_hooks';
import { SelectorController } from '@oh-my-pi/pi-coding-agent/modes/controllers/selector-controller';
import type { ExtensionAPI } from '@oh-my-pi/pi-coding-agent';
import type { JSXNode } from '@oh-my-pi/pi-tui';
import { VERSION } from '@oh-my-pi/pi-utils/dirs';
import { withChineseMetadata } from './metadata';
import { registerTerminalPrefsPainter } from './terminal-painter';
import { localizeWindow } from './window';

type Stack = { show(factory: () => JSXNode, options?: unknown): unknown };
type Controller = { ctx: { shell: { overlays: Stack } } };
const prototype = SelectorController.prototype;
const key = Symbol.for('omp-zh.settings.19.4.9');
interface Hook { users: number; dispose(): void }
const shared = prototype as typeof prototype & { [key]?: Hook };

function install(): Hook {
  if (shared[key]) return shared[key];
  registerTerminalPrefsPainter();
  const opening = new AsyncLocalStorage<Stack>();
  const stacks = new Map<Stack, () => void>();
  const original = prototype.showSettingsSelector;
  function open(this: SelectorController): void {
    const stack = (this as unknown as Controller).ctx.shell.overlays;
    if (!stacks.has(stack)) {
      const show = stack.show;
      const own = Object.getOwnPropertyDescriptor(stack, 'show');
      const wrapped: Stack['show'] = function (this: Stack, factory, options) {
        if (opening.getStore() !== this) return show.call(this, factory, options);
        // End the async scope here: nested views opened by an editor are ordinary overlays.
        return opening.exit(() => show.call(this, () => withChineseMetadata(() => localizeWindow(factory())), options));
      };
      stack.show = wrapped;
      stacks.set(stack, () => {
        if (stack.show !== wrapped) return;
        if (own) Object.defineProperty(stack, 'show', own);
        else Reflect.deleteProperty(stack, 'show');
      });
    }
    // listThemes() and deferred extensions can finish after this method returns.
    opening.run(stack, () => original.call(this));
  }
  prototype.showSettingsSelector = open;
  return shared[key] = { users: 0, dispose() {
    if (prototype.showSettingsSelector === open) prototype.showSettingsSelector = original;
    for (const restore of stacks.values()) restore();
    stacks.clear();
    opening.disable();
    delete shared[key];
  } };
}

export default function settingsZh(pi: ExtensionAPI): void {
  if (VERSION !== '19.4.9') throw new Error(`omp-zh 适用于 omp 19.4.9，当前版本为 ${VERSION}`);
  let hook: Hook | undefined;
  pi.on('session_start', () => {
    if (hook) return;
    hook = install();
    hook.users++;
  });
  pi.on('session_shutdown', () => {
    if (hook && --hook.users === 0) hook.dispose();
    hook = undefined;
  });
}
