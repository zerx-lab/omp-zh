import { AsyncLocalStorage } from 'node:async_hooks';
import type { ExtensionAPI } from '@oh-my-pi/pi-coding-agent';
import type { JSXNode } from '@oh-my-pi/pi-tui';

type Stack = { show(factory: () => JSXNode, options?: unknown): unknown };
type Controller = { ctx: { shell: { overlays: Stack } } };
type Selector = { showSettingsSelector(this: Controller): void };
type Localize = (view: JSXNode) => JSXNode;
interface Panel { register(): void; localizeWindow: Localize }
interface Host {
  prototype: Selector;
  withChineseMetadata<T>(build: () => T): T;
  panel?: Panel;
}
interface Hook { users: number; dispose(): void }

const key = Symbol.for('omp-zh.settings');

function reason(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

/** omp does not version its internal modules: a moved file or renamed export fails the import,
 * so every internal dependency loads here and an incompatible layer is skipped instead of failing the extension. */
async function load(pi: ExtensionAPI): Promise<Host | undefined> {
  let host: Host;
  try {
    const [{ SelectorController }, metadata] = await Promise.all([
      import('@oh-my-pi/pi-coding-agent/modes/controllers/selector-controller'),
      import('./metadata'),
    ]);
    const prototype = SelectorController.prototype as unknown as Selector;
    if (typeof prototype.showSettingsSelector !== 'function') throw new Error('缺少 SelectorController.showSettingsSelector');
    if (!metadata.canLocalizeMetadata()) throw new Error('设置注册表结构不兼容');
    host = { prototype, withChineseMetadata: metadata.withChineseMetadata };
  } catch (error) {
    pi.logger.warn(`omp-zh: 当前 omp 的设置接口不兼容，插件未启用：${reason(error)}`);
    return undefined;
  }
  try {
    const [window, painter] = await Promise.all([import('./window'), import('./terminal-painter')]);
    host.panel = { register: painter.registerTerminalPrefsPainter, localizeWindow: window.localizeWindow };
  } catch (error) {
    pi.logger.warn(`omp-zh: 当前 omp 的设置面板接口不兼容，只翻译设置项文案：${reason(error)}`);
  }
  return host;
}

function install(pi: ExtensionAPI, host: Host): Hook {
  const { prototype } = host;
  const shared = prototype as Selector & { [key]?: Hook };
  if (shared[key]) return shared[key];
  let localizeWindow: Localize | undefined;
  if (host.panel) {
    try {
      host.panel.register();
      localizeWindow = host.panel.localizeWindow;
    } catch (error) {
      pi.logger.warn(`omp-zh: 当前 omp 的设置面板接口不兼容，只翻译设置项文案：${reason(error)}`);
    }
  }
  const opening = new AsyncLocalStorage<Stack>();
  const stacks = new Map<Stack, () => void>();
  const original = prototype.showSettingsSelector;
  function open(this: Controller): void {
    const stack = this.ctx.shell.overlays;
    if (!stacks.has(stack)) {
      const show = stack.show;
      const own = Object.getOwnPropertyDescriptor(stack, 'show');
      const wrapped: Stack['show'] = function (this: Stack, factory, options) {
        if (opening.getStore() !== this) return show.call(this, factory, options);
        // End the async scope here: nested views opened by an editor are ordinary overlays.
        return opening.exit(() => show.call(this, () => host.withChineseMetadata(() => {
          const view = factory();
          return localizeWindow ? localizeWindow(view) : view;
        }), options));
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

export default async function settingsZh(pi: ExtensionAPI): Promise<void> {
  const host = await load(pi);
  if (!host) return;
  let hook: Hook | undefined;
  pi.on('session_start', () => {
    if (hook) return;
    hook = install(pi, host);
    hook.users++;
  });
  pi.on('session_shutdown', () => {
    if (hook && --hook.users === 0) hook.dispose();
    hook = undefined;
  });
}
