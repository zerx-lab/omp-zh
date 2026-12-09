import assert from 'node:assert/strict';
import { join } from 'node:path';
import type { ExtensionAPI } from '@oh-my-pi/pi-coding-agent';
import { orderedSettings } from '@oh-my-pi/pi-coding-agent/config/all-settings';
import { lookup } from '@oh-my-pi/pi-coding-agent/config/registry';
import { settings } from '@oh-my-pi/pi-coding-agent/config/settings';
import type { AnyUiMetadata } from '@oh-my-pi/pi-coding-agent/config/settings-defs';
import { createSettingsHost } from '@oh-my-pi/pi-coding-agent/config/settings-ui';
import { SelectorController } from '@oh-my-pi/pi-coding-agent/modes/controllers/selector-controller';
import { createRoot, type UiNode } from '@oh-my-pi/pi-tui';
import { renderBlock } from '@oh-my-pi/pi-tui/term/render';
import { loadThemeSync } from '@oh-my-pi/pi-tui/theme/loader';
import { withChineseMetadata } from '../metadata';
import { translate } from '../translate';

const HAN = /\p{Script=Han}/u;
const LIMITS = 'providers.maxInFlightRequests';
const TOKEN = 'hindsight.apiToken';
const STORED_TOKEN = 'omp-zh-fixture-stored-token';
const ENV_TOKEN = 'omp-zh-fixture-environment-token';
const NEW_TOKEN = 'omp-zh-fixture-replacement-token';

// Exact product names, protocol names, hardware APIs and storage formats.
const LITERAL_LABELS = [
  '0x0.st', '7z', 'AI', 'API', 'APFS', 'ASCII', 'AWS', 'Amazon S3', 'Anthropic', 'Apple',
  'Astrogrep', 'Azure Blob Storage', 'Backblaze B2', 'Bash', 'Binary Ninja', 'Brave', 'Bun', 'CDP', 'CLI',
  'CUDA', 'Catbox', 'Chevereto', 'Chromium', 'Claude Code', 'Cloudflare R2', 'Codex', 'CoreML', 'DeepSeek',
  'DeepWiki', 'DirectML', 'Discord', 'Docker', 'Dropbox', 'Exa', 'FTP / FTPS / SFTP', 'Firecrawl',
  'Fireworks', 'Flickr', 'GLM', 'Gemini', 'Gemma', 'Ghidra', 'Git', 'GitHub', 'GitHub Gist',
  'Google Chrome', 'Google Chrome Beta', 'Google Chrome Canary', 'Google Chrome Dev',
  'Google Cloud Storage', 'Google Drive', 'HTML', 'HTTP', 'HTTPS', 'Helium', 'Hermes', 'Hindsight', 'IDA',
  'IDA Pro', 'IMAP', 'ImageShack', 'Imgur', 'JSON', 'Jina', 'Kimi', 'LSP', 'Litterbox', 'MCP',
  'MLX', 'Markdown', 'MinIO', 'MiniMax', 'Mnemopi', 'NVIDIA CUDA (Linux x64)', 'Nerd Font', 'OAuth',
  'Ollama', 'OneDrive', 'OpenAI', 'OpenRouter', 'Overlayfs', 'Pi', 'Pinggy', 'Plik', 'Pomf',
  'PostgreSQL', 'Powerline', 'ProjFS', 'Qwen', 'Qwen3', 'RPC', 'SSH', 'STT', 'SQLite', 'SearXNG',
  'Seafile', 'Sharpshooter', 'SmolLM', 'Smolscan', 'Snapcompact', 'Spotlight', 'TSP', 'TTFT', 'TTS', 'Tailscale Funnel',
  'Tavily', 'Tern', 'Tigris', 'Todoist', 'URL', 'UTF-8', 'Uguu', 'Unicode', 'Vim', 'WASM',
  'WebGPU', 'WebNN', 'WebNN CPU', 'WebNN GPU', 'WebNN NPU', 'WebSocket', 'XML', 'YAML',
  'You.com', 'ZFS', 'api.kimi.com', 'api.moonshot.ai', 'btrfs', 'localhost.run', 'mnemopi', 'ngrok',
  'omp', 'ownCloud / Nextcloud', 's-ul', 'tmpfiles.org', 'vgy.me', 'zrok',
];

// Scope words that can also be ordinary English to the setting that uses them
// as a brand, protocol identifier, or key name.
const FIELD_LITERALS: Readonly<Record<string, string>> = {
  'input.continueShortcuts.options[c].label': 'c',
  'providers.tinyModelDevice.options[metal].label': 'Metal',
  'providers.fetch.options[parallel].label': 'Parallel',
  'tools.format.options[harmony].label': 'Harmony',
  'images.urls.backends.options[box].label': 'Box',
  'images.urls.backends.options[bore].label': 'bore',
  'images.urls.backends.options[garage].label': 'Garage',
  'images.urls.backends.options[amazon-s3].description': 's3',
  'images.urls.backends.options[r2].description': 's3',
  'images.urls.backends.options[tigris].description': 's3',
  'images.urls.backends.options[minio].description': 's3',
  'images.urls.backends.options[garage].description': 's3',
  'images.urls.backends.options[owncloud].description': 'webdav',
  'images.urls.backends.options[pomf].description': 'pomf',
};
const DTYPE = /^(?:q[1248](?:f16)?|fp(?:16|32)|u?int8|bnb4)$/;
const QUANTITY = /^(?:[-+]?\d+(?:[.,]\d+)?\s*)?(?:%|ms|s|min|h|d|B|KB|kB|MB|GB|TB|KiB|MiB|GiB|Hz|kHz|px|fps)$/;
const NUMBER = /^[-+]?\d+(?:[.,]\d+)?(?:\s*[kKmM])?$/;

function chinese(text: string | undefined, field: string) {
  assert.match(text ?? '', HAN, field);
}

function metadataAudit() {
  const registry = orderedSettings();
  const originals = new Map(registry.map(setting => [setting.id, setting.ui]));
  const missing: string[] = [];
  let fields = 0;
  let settingsWithUi = 0;
  const groups = new Set<string>();
  function audit(field: string, source: string | undefined, localized: string | undefined) {
    if (source === undefined || source.trim() === '') return;
    assert(localized !== undefined, `${field} disappeared`);
    fields++;
    const value = source.trim();
    if (!/[A-Za-z]/.test(value) || HAN.test(localized)) return;
    if (LITERAL_LABELS.includes(value) || FIELD_LITERALS[field] === value || QUANTITY.test(value) || NUMBER.test(value)) return;
    if (field.startsWith('providers.tinyModelDtype.options[') && field.endsWith('].label') && DTYPE.test(value)) return;
    missing.push(`${field} = ${value.replace(/\s+/g, ' ')}`);
  }

  withChineseMetadata(() => {
    for (const setting of registry) {
      const original = originals.get(setting.id);
      if (!original) continue;
      settingsWithUi++;
      const ui = setting.ui as AnyUiMetadata;
      for (const field of ['label', 'description', 'warning'] as const) {
        audit(`${setting.id}.${field}`, original[field], ui[field]);
      }
      if (original.group && !groups.has(original.group)) {
        groups.add(original.group);
        audit(`group[${original.group}]`, original.group, translate(original.group));
      }
      if (setting.type === 'enum' && original.options === undefined) {
        // SettingsWindow displays the raw value as the label for a plain enum.
        // The settings pane translates that label, leaving the stored value alone.
        for (const value of setting.enumValues ?? []) {
          audit(`${setting.id}.enum[${value}].label`, value, translate(value));
        }
      }
      if (!Array.isArray(original.options)) continue;
      assert(Array.isArray(ui.options), `${setting.id} lost its options`);
      assert.deepEqual(ui.options.map(option => option.value), original.options.map(option => option.value), setting.id);
      for (const [index, option] of original.options.entries()) {
        const localized = ui.options[index]!;
        audit(`${setting.id}.options[${option.value}].label`, option.label, localized.label);
        audit(`${setting.id}.options[${option.value}].description`, option.description, localized.description);
      }
    }
  });
  for (const setting of registry) {
    assert.strictEqual(setting.ui, originals.get(setting.id), `${setting.id} leaked localized metadata`);
  }
  return { registered: registry.length, settingsWithUi, fields, missing };
}

function* walk(node: UiNode): Generator<UiNode> {
  yield node;
  for (const child of node.children()) yield* walk(child);
}

function mount(aside: boolean) {
  const mounted = Promise.withResolvers<{ prefs: UiNode<'prefs'>; close(): void }>();
  // Only the shell boundary is substituted. The host constructs its normal overlay
  // and runs its normal focus/close callbacks against the real retained UI nodes.
  const context = {
    shell: {
      host: aside ? { feature: (feature: string) => feature === 'aside', driver: { capabilities: {} } } : undefined,
      size: () => ({ columns: 140, rows: 40 }),
      overlays: {
        show(view: () => UiNode, options: { focus(node: UiNode): UiNode; onClose(): void }) {
          let closed = false;
          let dispose: () => void = () => {};
          const close = () => {
            if (closed) return;
            closed = true;
            try { options.onClose(); } finally { dispose(); }
          };
          try {
            const root = createRoot(cleanup => {
              dispose = cleanup;
              return view();
            });
            const focus = options.focus(root);
            assert.equal(focus.kind, 'prefs');
            mounted.resolve({ prefs: focus as UiNode<'prefs'>, close });
            return { node: root, get closed() { return closed; }, close };
          } catch (error) {
            close();
            mounted.reject(error);
            return { get closed() { return closed; }, close };
          }
        },
      },
    },
    session: {
      settings,
      getAvailableThinkingLevels: () => [],
      getAvailableModels: () => [{ provider: 'omp-zh-test' }],
    },
    statusLine: {
      settings: () => ({ preset: 'custom', leftSegments: [], rightSegments: [], showHookStatus: false }),
      facts: () => ({ subagents: 0, jobs: 0, hooks: [] }),
      previewSettings: () => {},
    },
    statusLinePreviewRow: () => '',
  } satisfies Record<string, unknown>;
  new SelectorController(context as unknown as ConstructorParameters<typeof SelectorController>[0]).showSettingsSelector();
  return mounted.promise;
}

async function propsTest(prefs: UiNode<'prefs'>) {
  const host = createSettingsHost();
  const props = () => prefs.props();
  const rows = () => props().sections.flatMap(section => section.rows);
  const row = (id: string) => {
    const match = rows().find(row => row.id === id);
    assert(match, `${id} missing from ${props().page} (query ${JSON.stringify(props().query)})`);
    return match;
  };
  const page = (id: string) => {
    prefs.handlers.onSelect!(id, { type: 'select', key: 'tabs', item: id });
    assert.equal(props().page, id);
  };
  const searchField = () => {
    const node = [...walk(prefs)].find(node => node.kind === 'input' && node.props().role === 'omp.prefs.search');
    assert(node, 'settings search field is missing');
    return node as UiNode<'input'>;
  };
  const search = (text: string) => {
    const node = searchField();
    const len = node.props().text?.length ?? 0;
    node.handlers.onEdit!({ type: 'edit', key: 'search', len, from: 0, to: len, text, cursor: text.length });
    assert.equal(props().query, text || undefined);
  };
  const change = (id: string, value: string | boolean) => prefs.handlers.onChange!({ type: 'change', key: '', item: id, value });
  const open = (id: string) => prefs.handlers.onActivate!(id, { type: 'activate', key: '', item: id });
  const key = (id: string, text?: string) => assert.equal(prefs.handlers.onKey!({ id, text, kind: 'press', raw: text ?? id }), true);
  const editor = () => [...walk(prefs)].find(node => node.props().role === 'omp.prefs.editor');

  chinese(props().title, 'settings title');
  const nativeProps = props();
  const term = 'term' in nativeProps ? nativeProps.term : undefined;
  assert(term && typeof term === 'object' && 'title' in term && typeof term.title === 'string', 'missing terminal title');
  chinese(term.title, 'terminal settings title');
  chinese(props().lead, 'appearance lead');
  assert(props().pages.some(page => page.id === 'plugins'), 'plugins tab missing');
  for (const tab of props().pages) {
    chinese(tab.label, `tab ${tab.id}`);
    if (tab.group) chinese(tab.group, `tab ${tab.id} group`);
  }
  chinese(searchField().props().placeholder, 'search placeholder');
  search('色觉辅助模式');
  const boolean = row('colorBlindMode');
  assert.equal(boolean.label, '色觉辅助模式');
  chinese(boolean.hint, 'boolean help');
  assert.deepEqual(boolean.control, { k: 'switch', on: false });
  change(boolean.id, true);
  assert.deepEqual(row(boolean.id).control, { k: 'switch', on: true });
  assert.equal(host.get(boolean.id), true);
  search('终端超链接');
  const choice = row('tui.hyperlinks');
  assert(choice.control.k === 'choice', 'terminal hyperlink row lacks choices');
  const always = choice.control.options.find(option => option.value === 'always');
  assert(always, 'raw enum value always is absent');
  chinese(always.label, 'enum option always');
  assert.equal(choice.control.value, 'auto');
  change(choice.id, always.label);
  assert.equal(host.get(choice.id), 'auto', 'localized display label was accepted as a raw enum value');
  change(choice.id, always.value);
  const selected = row(choice.id).control;
  assert(selected.k === 'choice');
  assert.equal(selected.value, 'always');
  assert.equal(host.get(choice.id), 'always');
  search('不存在的设置甲乙丙');
  assert.deepEqual(rows(), [], 'non-matching query returned settings');
  search('');

  page('providers');
  const limit = row(LIMITS);
  assert.equal(limit.control.k, 'action');
  if (limit.control.k === 'action') chinese(limit.control.label, 'provider editor action');
  prefs.handlers.onAction!('edit', { type: 'action', key: '', act: 'edit', value: limit.id, mods: [] });
  const openEditor = editor();
  assert(openEditor, 'native provider editor missing');
  const copy = () => JSON.stringify([...walk(editor()!)].map(node => node.props()));
  assert.match(copy(), /最大并发请求数/u);
  assert.match(copy(), /omp-zh-test/u, 'raw provider id');
  assert.match(copy(), /无限制/u, 'provider currently has unlimited requests');
  key('enter');
  key('0', '0');
  key('enter');
  assert.match(copy(), /正数/u, 'provider editor did not show the localized invalid limit error');
  key('backspace');
  key('3', '3');
  key('enter');
  assert.equal(editor(), undefined);
  assert.deepEqual({ ...(host.get(LIMITS) as object) }, { 'omp-zh-test': 3 });

  page('memory');
  const tokenRow = row(TOKEN);
  chinese(tokenRow.label, 'credential label');
  assert(tokenRow.control.k === 'text');
  assert.equal(tokenRow.control.secret, true);
  assert.equal(tokenRow.control.value, '••••••••');
  assert.equal(host.get(TOKEN), STORED_TOKEN);
  open(TOKEN);
  assert.equal(props().editing?.row, TOKEN);
  assert.match(props().editing?.draft ?? '', /^•+$/u);
  const serialized = JSON.stringify(props());
  assert(![STORED_TOKEN, ENV_TOKEN].some(value => serialized.includes(value)), 'credential leaked into native props');
  change(TOKEN, NEW_TOKEN);
  assert.equal(props().editing, null);
  assert.equal(host.get(TOKEN), NEW_TOKEN);
  assert.equal(lookup(TOKEN)?.get(settings), ENV_TOKEN, 'credential environment override changed');
  assert(!JSON.stringify(props()).includes(NEW_TOKEN), 'edited credential leaked into native props');

  page('plugins');
  const installed = () => rows().find(candidate => candidate.label.includes('omp-zh'));
  for (let attempt = 0; !installed() && attempt < 100; attempt++) await Bun.sleep(10);
  const linked = installed();
  assert(linked, 'linked localization extension missing from the installed plugins page');
  assert.equal(props().sections[0]?.title, '已安装');
  assert.equal(linked.control.k === 'action' && linked.control.label, '配置');
  chinese(props().lead, 'installed plugin list introduction');
}

interface MetadataAudit {
  registered: number;
  settingsWithUi: number;
  fields: number;
  missing: string[];
}

function paintTest(prefs: UiNode<'prefs'>) {
  const theme = loadThemeSync('dark', { symbolPreset: 'ascii' });
  const size = { theme, height: 38 };
  // At compact widths the host collapses distant tabs to their icons.
  const compact = renderBlock(prefs, 80, size);
  for (const tab of prefs.props().pages) {
    assert(compact.hits?.some(hit => hit.item === `tab:${tab.id}` && hit.width > 0));
  }
  const width = 220;
  const tabs = prefs.props().pages;
  const window = renderBlock(prefs, width, size);
  assert.match(Bun.stripANSI(window.rows[0]!), /设置/u);
  assert.match(Bun.stripANSI(window.rows.at(-2)!), /输入文字开始搜索.+关闭/u);
  for (const tab of tabs) {
    const hit = window.hits?.find(hit => hit.item === `tab:${tab.id}`);
    assert(hit, `terminal hit ${tab.id} missing`);
    const line = Bun.stripANSI(window.rows[hit.row]!);
    const label = tab.group ?? tab.label;
    const start = line.indexOf(label);
    assert(start >= 0, `terminal tab ${tab.id} is missing its label`);
    const right = Bun.stringWidth(line.slice(0, start + label.length));
    assert(right > hit.col && right <= hit.col + hit.width, `right edge of ${label} falls outside its hit region`);
  }

  const query = '终端超链接';
  assert.equal(prefs.handlers.onKey!({ id: 'text', text: query, kind: 'press', raw: query }), true);
  const results = renderBlock(prefs, width, size);
  assert(results.rows.some(line => /\d+ 项匹配/u.test(Bun.stripANSI(line))), 'localized search count is missing');
  assert.match(Bun.stripANSI(results.rows.at(-2)!), /跳转标签页.+退出搜索/u);
  const row = results.hits?.find(hit => hit.item === 'row:tui.hyperlinks');
  assert(row, 'Chinese search lost the original setting hit ID');
  assert.match(Bun.stripANSI(results.rows[row.row]!), /终端超链接/u);
  prefs.handlers.onActivate!('tui.hyperlinks', { type: 'activate', key: '', item: 'tui.hyperlinks' });
  const selected = prefs.props().sections.flatMap(section => section.rows).find(row => row.id === 'tui.hyperlinks');
  assert(selected?.control.k === 'choice');
  const menu = renderBlock(prefs, width, size);
  for (const option of selected.control.options) {
    const hit = menu.hits?.find(hit => hit.item === `opt:${option.value}`);
    assert(hit, `terminal choice hit ${option.value} missing`);
    assert(Bun.stripANSI(menu.rows[hit.row]!).includes(option.label), `wrong choice line for ${option.value}`);
  }
}

export default function hostTest(api: ExtensionAPI) {
  const showBeforeStartup = SelectorController.prototype.showSettingsSelector;
  const report = process.env.OMP_ZH_TEST_REPORT;
  assert(report, 'OMP_ZH_TEST_REPORT is required');
  api.on('session_start', async () => {
    let audit: MetadataAudit | undefined;
    try {
      assert.notStrictEqual(SelectorController.prototype.showSettingsSelector, showBeforeStartup, 'extension did not install at startup');
      audit = metadataAudit();
      const backend = lookup('memory.backend');
      assert(backend);
      backend.override(settings, 'hindsight');
      const app = await mount(true);
      try {
        await propsTest(app.prefs);
      } finally {
        app.close();
      }
      const terminal = await mount(false);
      try {
        paintTest(terminal.prefs);
      } finally {
        terminal.close();
      }
      await settings.flush();
      const yaml = await Bun.file(join(settings.getAgentDir(), 'config.yml')).text();
      const stored = Bun.YAML.parse(yaml) as {
        colorBlindMode?: boolean;
        tui?: { hyperlinks?: string };
        hindsight?: { apiToken?: string };
        providers?: { maxInFlightRequests?: Record<string, number> };
      };
      assert.equal(stored.colorBlindMode, true);
      assert.equal(stored.tui?.hyperlinks, 'always');
      assert.equal(stored.hindsight?.apiToken, NEW_TOKEN);
      assert.deepEqual({ ...stored.providers?.maxInFlightRequests }, { 'omp-zh-test': 3 });
      assert.doesNotMatch(yaml, HAN, 'translated text leaked into config.yml');
      assert(!yaml.includes(ENV_TOKEN), 'environment credential leaked into config.yml');
      await Bun.write(report, JSON.stringify({ audit }));
    } catch (error) {
      await Bun.write(report, JSON.stringify({ audit, error: error instanceof Error ? error.stack : String(error) }));
    }
  });
}
