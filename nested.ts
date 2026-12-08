import { untrack, type UiNode } from "@oh-my-pi/pi-tui";
import { painterFor, type Block, type PaintContext } from "@oh-my-pi/pi-tui/term/paint";
import { PREFS_EDITOR_ROLE, PREFS_MENU_FOOTER_ROLE, PREFS_SEARCH_ROLE } from "@oh-my-pi/pi-tui/term/painters/prefs";
import { truncate, visibleWidth } from "@oh-my-pi/pi-tui/text/width";
import type { Theme } from "@oh-my-pi/pi-tui/theme/contract";
import type { TspPrefsProps, TspPrefsRow, TspSpan, TspText } from "@oh-my-pi/pi-wire";

type Props = Readonly<Record<string, unknown>>;
type Translate = (text: string) => string;
type Scope = "provider" | "composer" | "sample" | "plugin-list" | "plugin-detail" | "plugin-field";

type PluginRow = { readonly id: string; readonly label: string; readonly value: string; readonly description?: string };
type PluginBlock =
	| { readonly k: "gap" | "input" }
	| { readonly k: "text"; readonly spans: readonly TspSpan[] }
	| { readonly k: "select"; readonly options: readonly { readonly detail?: TspText }[] }
	| { readonly k: "settings"; readonly rows: readonly PluginRow[]; readonly query: string }
	| { readonly k: "node"; readonly node: UiNode };

type PluginTerm = { readonly blocks?: readonly PluginBlock[] };
type PluginPrefs = Pick<TspPrefsProps, "lead" | "sections"> & {
	readonly term?: { readonly body?: UiNode };
};

const PLUGIN_CARD = "omp.overlay.plugin-settings";
const PLUGIN_FIELD = `${PLUGIN_CARD}.field`;
const COMPOSER_PREVIEW = "omp.preview.composer-shape";
const SAMPLE_PREVIEW = "omp.preview.snapcompact-shape";
const PREVIEW = "预览：";
const PREVIEW_PROMPT = "Ask anything, edit files, run tools";
const PROMPT_ZH = "提问、编辑文件或运行工具";
const TYPE_TO_SEARCH = "输入以搜索";
const NO_SETTINGS = "没有可用设置";
const NO_MATCH = "没有匹配的设置";
const SAMPLE_NOTICES: Readonly<Record<string, string>> = {
	"rendering sample…": "正在渲染示例…",
	"(sample render failed)": "（示例渲染失败）",
	"(graphic sample needs a Kitty-graphics terminal)": "（图形示例需要支持 Kitty 图形协议的终端）",
};

const BUILTIN_SHAPES: Readonly<Record<string, string>> = {
	"Rounded Box": "圆角边框",
	"Status Band (Default)": "状态栏（默认）",
	Borderless: "无边框",
	"Top Rule Dock": "顶部横线",
	"Compact Field": "紧凑输入框",
	"Accent Rail": "强调色侧线",
	" · Status line embedded in top border, compact 2-line prompt": " · 状态栏嵌入上边框，采用紧凑的两行输入区",
	" · Flush soft-capped status band above a curved prompt, no frame": " · 圆角提示符上方设有平齐的圆端状态栏，无边框",
	" · Full-width horizontal rules above and below, status line at bottom": " · 上下各有一条通栏横线，状态栏位于底部",
	" · Framed horizontal rules with status line at bottom": " · 用横线框住输入区，状态栏位于底部",
	" · Clean prompt glyph with status line at bottom, no box borders": " · 简洁的提示符和底部状态栏，无边框",
	" · Single top rule with status docked onto it and below": " · 状态信息位于上方横线和底部",
	" · Filled one-row field with accent end caps": " · 带底色的单行输入区，两端突出显示",
	" · Filled one-row field anchored by a single accent rail": " · 带底色的单行输入区，左侧以强调色标示",
};

const LIMIT_COPY: Readonly<Record<string, string>> = {
	"Max In-Flight Requests": "最大并发请求数",
	"Select a provider, enter a positive number to cap concurrent LLM requests, or clear it for unlimited.":
		"选择服务商，输入正数以限制 LLM 的并发请求数，清空则不限制。",
	"Enter a positive number. Decimals round down. Clear the field to make this provider unlimited.":
		"请输入正数。小数向下取整。清空即可取消此服务商的限制。",
	"Limit must be a positive number.": "限制值必须为正数。",
};

const PLUGIN_COPY: Readonly<Record<string, string>> = {
	"No plugins installed": "尚未安装插件",
	"Install npm plugins": "安装 npm 插件",
	"Install marketplace plugins": "安装市场插件",
	"Install npm plugins:        omp plugin install <package>": "安装 npm 插件：omp plugin install <package>",
	"Install marketplace plugins: omp plugin install <name>@<marketplace>":
		"安装市场插件：omp plugin install <name>@<marketplace>",
	"go back": "返回",
	configure: "配置",
};

const PLUGIN_LEADS: Readonly<Record<string, string>> = {
	"Loading installed plugins…": "正在加载已安装插件…",
	"Plugins installed for you and this project. Configure one to turn it or its features on and off.":
		"这里显示为你和当前项目安装的插件。选择一个插件即可启用或停用该插件及其功能。",
	"No plugins installed. Install one with omp plugin install <package>, or <name>@<marketplace>.":
		"尚未安装插件。运行 omp plugin install <package> 或 omp plugin install <name>@<marketplace> 即可安装。",
	"Turn the plugin and its features on and off, and change its settings.": "启用或停用插件及其功能，并修改插件设置。",
};

function lookup(dictionary: Readonly<Record<string, string>>, text: string): string {
	return Object.hasOwn(dictionary, text) ? dictionary[text]! : text;
}

function mapChanged<T>(source: readonly T[], map: (item: T) => T): readonly T[] {
	let result: T[] | undefined;
	for (let i = 0; i < source.length; i++) {
		const item = source[i]!;
		const next = map(item);
		if (!result && item !== next) result = source.slice(0, i);
		result?.push(next);
	}
	return result ?? source;
}

function translateText(text: readonly TspSpan[], translate: Translate): readonly TspSpan[];
function translateText(text: TspText, translate: Translate): TspText;
function translateText(text: TspText, translate: Translate): TspText {
	return typeof text === "string"
		? translate(text)
		: mapChanged(text, span => {
				const t = translate(span.t);
				return t === span.t ? span : { ...span, t };
			});
}

function withText(props: Props, field: string, translate: Translate): Props {
	const source = props[field] as TspText | undefined;
	if (source === undefined) return props;
	const next = translateText(source, translate);
	return next === source ? props : { ...props, [field]: next };
}

function translateHint(text: string): string {
	// The shortcut glyphs are inserted by the host and may themselves contain spaces.
	return text
		.replace(/^(.*?) to edit provider · (.*?) to go back$/, "$1 编辑服务商 · $2 返回")
		.replace(/^(.*?) to edit · (.*?) to go back$/, "$1 编辑 · $2 返回")
		.replace(/^(.*?) to configure · (.*?) to go back$/, "$1 配置 · $2 返回")
		.replace(/^(.*?) to select · (.*?) to cancel$/, "$1 选择 · $2 取消")
		.replace(/^(.*?) to save · (.*?) to cancel( · Clear field to unset)?$/, (_text, save, cancel, clear) =>
			`${save} 保存 · ${cancel} 取消${clear ? " · 清空即取消限制" : ""}`,
		)
		.replace(/^(.*?) to change · Type to search · (.*?) to cancel$/, "$1 更改 · 输入以搜索 · $2 取消")
		.replace(/^(.*?) to edit search · (.*?) to cancel$/, "$1 编辑搜索 · $2 取消");
}

function translateLimit(text: string): string {
	const entered = /^Max In-Flight Requests: (.+)$/.exec(text);
	return entered ? `最大并发请求数：${entered[1]}` : translateHint(lookup(LIMIT_COPY, text));
}

function translateScope(scope: string): string {
	return scope === "user" ? "用户" : "项目";
}

function translatePluginDetail(text: string): string {
	return text
		.replace(/^(\[marketplace\])(?= |$)/, "[市场]")
		.replace(/^(\[市场\] )\[(user|project)\]/, (_, prefix, scope) => `${prefix}[${translateScope(scope)}]`)
		.replace(/ · (\d+\/\d+) features$/, " · $1 项功能")
		.replace(/ · shadowed by (user|project)$/, (_, scope) => ` · 被${translateScope(scope)}级安装覆盖`);
}

function translatePluginFact(text: string): string {
	return text
		.replace(/^\[(user|project)\](?= |$)/, (_, scope) => `[${translateScope(scope)}]`)
		.replace(/ shadowed by (user|project)$/, (_, scope) => ` 被${translateScope(scope)}级安装覆盖`)
		.replace(/^version {2,}/, "版本　")
		.replace(/^scope {2,}(user|project)$/, (_, scope) => `范围　${translateScope(scope)}`)
		.replace(/^install path {2,}/, "安装路径　")
		.replace(/^installed at {2,}/, "安装时间　")
		.replace(/^last updated {2,}/, "上次更新　")
		.replace(/^git sha {2,}/, "Git SHA　")
		.replace(/^(版本|安装路径|安装时间|上次更新)　\(unknown\)$/, "$1　（未知）");
}

function translateRowHint(id: string, text: string): string {
	if (id === "__enabled__") {
		if (text === "Enable or disable this plugin; running sessions keep it until restart")
			return "启用或停用此插件。已运行的会话在重启前仍会保留它。";
		if (text === "Enable or disable this marketplace plugin; running sessions keep it until restart")
			return "启用或停用此市场插件。已运行的会话在重启前仍会保留它。";
	}
	if (id.startsWith("feature:") && text === `Enable ${id.slice(8)} feature`) return `启用 ${id.slice(8)} 功能`;
	if (id.startsWith("config:") && text === `Configure ${id.slice(7)}`) return `配置 ${id.slice(7)}`;
	return text;
}

function translateField(text: string, id: string | undefined): string {
	if (id !== undefined && text === `Select value for ${id}`) return `为 ${id} 选择值`;
	return translateHint(text.replace(/^Type: ((?:string|number|boolean|enum)(?: \([^)]*\))?)$/, "类型：$1"));
}

function translateSample(text: string): string {
	const sample = /^Sample \(zoomed\) · (.+) · full frame (\d+×\d+) cells ≈ ([\d.k]+) chars ≈ ([\d.k]+) tokens$/.exec(text);
	if (sample) return `放大示例 · ${sample[1]} · 完整帧 ${sample[2]} 单元格 ≈ ${sample[3]} 字符 ≈ ${sample[4]} token`;
	return lookup(SAMPLE_NOTICES, text);
}

function pluginTerm(props: Props): PluginTerm | undefined {
	return props.term as PluginTerm | undefined;
}

function withPluginBlocks(props: Props, scope: Scope, id: string | undefined): Props {
	const term = pluginTerm(props);
	if (!term?.blocks) return props;
	const blocks = mapChanged(term.blocks, block => {
		switch (block.k) {
			case "node":
				localizeChild(block.node);
				return block;
			case "text": {
				const spans = translateText(block.spans, text => {
					if (scope === "plugin-list") return translateHint(lookup(PLUGIN_COPY, text));
					if (scope === "plugin-field") {
						const tone = block.spans[0]?.s;
						return tone === "muted" && id !== undefined && text === `Select value for ${id}`
							? `为 ${id} 选择值`
							: tone === "dim" ? translateField(text, undefined) : text;
					}
					return block.spans[0]?.s === "dim" || /^\[(user|project)\]/.test(text)
						? translateHint(translatePluginFact(text))
						: text;
				});
				return spans === block.spans ? block : { ...block, spans };
			}
			case "select": {
				if (scope !== "plugin-list") return block;
				const options = mapChanged(block.options, option => {
					if (option.detail === undefined) return option;
					const detail = translateText(option.detail, translatePluginDetail);
					return detail === option.detail ? option : { ...option, detail };
				});
				return options === block.options ? block : { ...block, options };
			}
			case "settings": {
				const rows = mapChanged(block.rows, row => {
					const label = row.id === "__enabled__" && row.label === "Enabled" ? "已启用" : row.label;
					const description = row.description === undefined ? undefined : translateRowHint(row.id, row.description);
					return label === row.label && description === row.description ? row : { ...row, label, description };
				});
				return rows === block.rows ? block : { ...block, rows };
			}
			default:
				return block;
		}
	});
	return blocks === term.blocks ? props : { ...props, term: { ...term, blocks } };
}

function previewUnavailable(text: string): string {
	return text === "(preview not available)" ? "（预览不可用）" : text;
}

function localizeProps(node: UiNode, props: Props, scope: Scope | undefined, field?: string): Props {
	const role = props.role;
	const id = node.kind === "item" ? node.key() ?? "" : "";
	if (role === PREFS_SEARCH_ROLE && node.kind === "input")
		return withText(props, "placeholder", text => (text === "Search settings" ? "搜索设置" : text));
	if (role === "omp.prefs.preview.status") {
		const term = props.term as { readonly line?: TspText } | undefined;
		if (term?.line !== undefined) {
			const line = translateText(term.line, previewUnavailable);
			if (line !== term.line) return { ...props, term: { ...term, line } };
		}
		return props;
	}
	if (role === PLUGIN_CARD || role === PLUGIN_FIELD) {
		const localized = scope === undefined ? props : withPluginBlocks(props, scope, props.head as string | undefined);
		return scope === "plugin-list" && props.head === "Plugins" ? { ...localized, head: "插件" } : localized;
	}
	const proseField = props.spans === undefined ? "text" : "spans";
	if (scope === "provider") {
		if (node.kind === "text") return withText(props, proseField, translateLimit);
		if (node.kind === "list") return withText(props, "empty", text => (text === "No items" ? "没有可用服务商" : text));
		if (node.kind === "item") {
			if (id === "__clear_all") {
				const out = withText(props, "label", text => (text === "Clear all limits" ? "清除所有限制" : text));
				return withText(out, "detail", text => (text === "Make every provider unlimited" ? "取消所有服务商的限制" : text));
			}
			return withText(props, "detail", text => text === "Unlimited" ? "无限制" : text.replace(/^Limit: (.+)$/, "限制：$1"));
		}
	}
	if (scope === "composer") {
		if (node.kind === "editor" && props.readonly === true)
			return withText(props, "placeholder", text => (text === PREVIEW_PROMPT ? PROMPT_ZH : text));
		if (node.kind === "text") {
			const spans = props.spans as readonly TspSpan[] | undefined;
			if (spans?.length === 2 && Object.hasOwn(BUILTIN_SHAPES, spans[1]!.t))
				return withText(props, "spans", text => lookup(BUILTIN_SHAPES, text));
			return spans?.[0]?.s === "strong"
				? props
				: withText(props, proseField, text => (text === "Preview:" ? PREVIEW : text));
		}
	}
	if (scope === "sample") {
		if (node.kind === "text") return withText(props, proseField, translateSample);
		if (node.kind === "spinner") return withText(props, "label", translateSample);
		if (node.kind === "image") return withText(props, "alt", text => text.replace(/^snapcompact (.+) sample$/, "snapcompact $1 示例"));
	}
	if (scope === "plugin-list" || scope === "plugin-detail" || scope === "plugin-field") {
		if (node.kind === "text") {
			if (scope === "plugin-list") return withText(props, proseField, text => lookup(PLUGIN_COPY, text));
			if (scope === "plugin-field") return withText(props, proseField, text => translateField(text, field));
			return withText(props, proseField, text => translateHint(translatePluginFact(text)));
		}
		if (node.kind === "list") {
			return withText(props, "empty", text => {
				if (text === "No items") return "没有可用项目";
				if (text === "No settings available") return NO_SETTINGS;
				if (text === "No matching settings") return NO_MATCH;
				return text;
			});
		}
		if (node.kind === "item" && scope === "plugin-list") return withText(props, "detail", translatePluginDetail);
		if (node.kind === "item" && scope === "plugin-detail") {
			const out = id === "__enabled__" ? withText(props, "label", text => (text === "Enabled" ? "已启用" : text)) : props;
			return withText(out, "detail", text => translateRowHint(id, text));
		}
		if (node.kind === "kv" && scope === "plugin-list") {
			const items = props.items as readonly { readonly k: TspText; readonly v: TspText }[];
			const next = mapChanged(items, item => {
				const k = translateText(item.k, text => lookup(PLUGIN_COPY, text));
				return k === item.k ? item : { ...item, k };
			});
			return next === items ? props : { ...props, items: next };
		}
	}
	return scope === undefined && node.kind === "text" ? withText(props, proseField, previewUnavailable) : props;
}

const localized = new WeakMap<UiNode, Scope | undefined>();
const pluginBodies = new WeakSet<UiNode>();

/** Retain the node identity, events, and reactive dependencies used by both backends. */
export function localizeChild(node: UiNode): void {
	localizeNode(node);
}

function localizeNode(node: UiNode, parentScope?: Scope, field?: string): void {
	if (localized.has(node)) return;
	const originalProps = node.props;
	const originalChildren = node.children;
	const initial = untrack(originalProps) as Props;
	let scope = parentScope;
	switch (initial.role) {
		case PREFS_EDITOR_ROLE:
			scope = "provider";
			break;
		case COMPOSER_PREVIEW:
			scope = "composer";
			break;
		case SAMPLE_PREVIEW:
			scope = "sample";
			break;
		case PLUGIN_CARD: {
			const blocks = pluginTerm(initial)?.blocks;
			scope = blocks?.length && !blocks.some(block => block.k === "settings" || block.k === "node")
				? "plugin-list"
				: "plugin-detail";
			break;
		}
		case PLUGIN_FIELD:
			scope = "plugin-field";
			field = initial.head as string | undefined;
			break;
	}
	localized.set(node, scope);
	let previous: Props | undefined;
	let translated: Props;
	let children: readonly UiNode[] | undefined;
	Object.assign(node, {
		props: () => {
			const props = originalProps() as Props;
			if (props !== previous) {
				translated = localizeProps(node, props, scope, field);
				previous = props;
			}
			return translated;
		},
		children: () => {
			const current = originalChildren();
			if (current !== children) {
				for (const child of current) localizeNode(child, scope, field);
				children = current;
			}
			return current;
		},
	});
}

function translateInstalledHint(text: string): string {
	return text
		.replace(/^Enabled · /, "已启用 · ")
		.replace(/^Disabled · /, "已停用 · ")
		.replace(/ · marketplace · (user|project) · /, (_, scope) => ` · 市场 · ${translateScope(scope)} · `)
		.replace(/ · (\d+\/\d+) features$/, " · $1 项功能");
}

function translatePluginLead(text: string): string {
	return lookup(PLUGIN_LEADS, text)
		.replace(/^(user|project) install(?= · v)/, (_, scope) => `${translateScope(scope)}级安装`)
		.replace(/ · shadowed by the (user|project) install$/, (_, scope) => ` · 被${translateScope(scope)}级安装覆盖`);
}

function translateInstalledRow(row: TspPrefsRow): TspPrefsRow {
	const hint = row.hint === undefined ? undefined : translateInstalledHint(row.hint);
	const warning = row.warning?.replace(/^Shadowed by the (user|project) install$/, (_, scope) => `被${translateScope(scope)}级安装覆盖`);
	const control = row.control.k === "action" && row.control.act === "open" && row.control.label === "Configure"
		? { ...row.control, label: "配置" }
		: row.control;
	return hint === row.hint && warning === row.warning && control === row.control ? row : { ...row, hint, warning, control };
}

function pluginUsesEmptyValue(body: UiNode | undefined, id: string): boolean {
	if (!body) return false;
	const settings = pluginTerm(body.props() as Props)?.blocks?.find(block => block.k === "settings");
	if (settings) return settings.rows.some(row => row.id === id && !row.value.trim());
	return body.children().some(child => pluginUsesEmptyValue(child, id));
}

/** Map only the active Plugins page's built-in presentation fields. */
export function localizePluginPrefs<T extends PluginPrefs>(props: T): T {
	const body = props.term?.body;
	if (body) {
		pluginBodies.add(body);
		localizeChild(body);
	}
	const lead = props.lead === undefined ? undefined : translatePluginLead(props.lead);
	const sections = mapChanged(props.sections, section => {
		if (section.id === "installed") {
			const title = section.title === "Installed" ? "已安装" : section.title;
			const rows = mapChanged(section.rows, translateInstalledRow);
			return title === section.title && rows === section.rows ? section : { ...section, title, rows };
		}
		if (section.id !== "plugin") return section;
		const rows = mapChanged(section.rows, row => {
			const label = row.id === "__enabled__" && row.label === "Enabled" ? "已启用" : row.label;
			const hint = row.hint === undefined ? undefined : translateRowHint(row.id, row.hint);
			const control = row.control.k === "action" && row.control.act === "edit" && row.control.label === "Edit…" &&
				untrack(() => pluginUsesEmptyValue(body, row.id))
				? { ...row.control, label: "编辑…" }
				: row.control;
			return label === row.label && hint === row.hint && control === row.control ? row : { ...row, label, hint, control };
		});
		return rows === section.rows ? section : { ...section, rows };
	});
	return lead === props.lead && sections === props.sections ? props : { ...props, lead, sections };
}

function withForegroundCopy(theme: Theme, translate: (tone: string, text: string) => string): Theme {
	return new Proxy(theme, {
		get(target, key) {
			if (key === "fg") return (tone: string, text: string) => target.fg(tone, translate(tone, text));
			const value = Reflect.get(target, key, target);
			return typeof value === "function" ? value.bind(target) : value;
		},
	});
}

function paintComposer(block: Block, theme: Theme): Block {
	const rows = block.rows.slice();
	if (rows[1] === theme.style("muted", "Preview:")) rows[1] = theme.style("muted", PREVIEW);
	const caret = theme.style("inverse", " ");
	// The stock painter truncates before styling. Match its prompt and caret together, then keep its chrome width.
	for (let i = 2; i < rows.length; i++) {
		const row = rows[i]!;
		const start = row.indexOf("Ask anything");
		if (start < 0) continue;
		const end = row.indexOf(caret, start);
		if (end < 0) continue;
		const original = row.slice(start, end);
		const cells = visibleWidth(original);
		if (original !== truncate(PREVIEW_PROMPT, cells, theme.symbols.ellipsis)) continue;
		const prompt = truncate(PROMPT_ZH, cells, theme.symbols.ellipsis);
		rows[i] = row.slice(0, start) + prompt + caret + " ".repeat(cells - visibleWidth(prompt)) + row.slice(end + caret.length);
		break;
	}
	return { ...block, rows };
}

function paintNested(node: UiNode, cx: PaintContext, width: number, height?: number): Block {
	const props = node.props() as Props;
	const role = props.role;
	const scope = localized.get(node);
	const includesOwnLook = role === COMPOSER_PREVIEW || role === SAMPLE_PREVIEW ||
		role === PLUGIN_CARD || role === PLUGIN_FIELD || role === "omp.form.field" && scope === "provider";
	const includesChildLook = pluginBodies.has(node) || role === PREFS_MENU_FOOTER_ROLE ||
		node.kind === "col" && scope === "provider";
	if (!includesOwnLook && !includesChildLook) return cx.paint(node, width, height);
	const painter = painterFor(node);
	if (!painter) return cx.paint(node, width, height);
	const theme = cx.theme;
	const fit = (text: string, cells = width, ellipsis = "") => truncate(text, cells, ellipsis);
	let paintTheme = theme;
	if (role === SAMPLE_PREVIEW) {
		paintTheme = withForegroundCopy(theme, (tone, text) => {
			if (tone !== "dim") return text;
			for (const [original, translated] of Object.entries(SAMPLE_NOTICES)) {
				if (text === fit(`  ${original}`, width, theme.symbols.ellipsis))
					return fit(`  ${translated}`, width, theme.symbols.ellipsis);
			}
			return text;
		});
	} else if (role === PLUGIN_CARD || role === PLUGIN_FIELD || role === "omp.form.field") {
		const settings = pluginTerm(props)?.blocks?.find(block => block.k === "settings");
		const bodyWidth = role === "omp.form.field" ? width : Math.max(1, width - 4);
		paintTheme = withForegroundCopy(theme, (tone, text) => {
			if (tone === "muted" && text === fit("  Type to search", Math.max(1, bodyWidth - 2)))
				return fit(`  ${TYPE_TO_SEARCH}`, Math.max(1, bodyWidth - 2));
			if (tone !== "dim" || !settings) return text;
			if (text === "  No settings available") return `  ${NO_SETTINGS}`;
			if (text === "  No matching settings") return `  ${NO_MATCH}`;
			if (text === "  Type to search") return `  ${TYPE_TO_SEARCH}`;
			const query = settings.rows.length > 0 ? settings.query.replace(/\s+/g, " ").trim() : settings.query;
			if (query && text === fit(`  Search: ${query}`, bodyWidth)) return fit(`  搜索：${query}`, bodyWidth);
			return text.startsWith("  ") && (text.includes(" to edit search · ") || text.includes(" to change · Type to search · "))
				? translateHint(text)
				: text;
		});
	}
	const result = painter(node, {
		width,
		height,
		theme: paintTheme,
		paint: (child, childWidth, childHeight) => paintNested(child, cx, childWidth, childHeight),
		now: cx.now,
		focused: cx.focused,
		hovered: cx.hovered,
		reduceMotion: cx.reduceMotion,
		spinnerInterval: cx.spinnerInterval,
		hyperlinks: cx.hyperlinks,
		textSizing: cx.textSizing,
		images: cx.images,
	});
	return role === COMPOSER_PREVIEW ? paintComposer(result, theme) : result;
}

/** Reuse the stock child painters with a settings-local copy of the paint context. */
export function paintLocalizedPrefsChild(node: UiNode, cx: PaintContext, width: number): Block {
	return paintNested(node, cx, width);
}
