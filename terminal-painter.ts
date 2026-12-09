/*
 * Adapted from packages/tui/src/term/painters/prefs.ts in oh-my-pi 19.4.9.
 *
 * MIT License
 * Copyright (c) 2025 Mario Zechner
 * Copyright (c) 2025-2026 Can Bölük
 * Copyright (c) 2026 Stencil Labs, Inc.
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
import { UiNode } from "@oh-my-pi/pi-tui";
import { type WidgetAction, widgetKeys } from "@oh-my-pi/pi-tui/term/keymap";
import { type Block, defineRolePainter, type Hit, type PaintContext, painterFor } from "@oh-my-pi/pi-tui/term/paint";
import { styledText } from "@oh-my-pi/pi-tui/term/painters/layout";
import { keyCapsFor } from "@oh-my-pi/pi-tui/term/painters/picker";
import {
	descriptionRows,
	inputLine,
	PREFS_EDITOR_ROLE,
	PREFS_MENU_FOOTER_ROLE,
	PREFS_PREVIEW_ROLE,
	PREFS_SEARCH_ROLE,
	scrolled,
	selectList,
	settingRow,
	windowStart,
} from "@oh-my-pi/pi-tui/term/painters/prefs";
import {
	findPrefsRow,
	isSearching,
	menuOptions,
	pageIcon,
	PREFS_HOVER,
	PREFS_OPTION_HOVER,
	PREFS_TAB_HOVER,
	prefsItems,
	prefsProps,
	prefsRuns,
	rowValue,
	runAt,
	selectedRow,
	type PrefsItem,
	type PrefsRun,
	type PrefsTerm,
} from "@oh-my-pi/pi-tui/term/painters/prefs-model";
import { tabBar, type TabStripItem } from "@oh-my-pi/pi-tui/term/painters/tabs";
import { defineRoleWidget, nodeState, widgetFor } from "@oh-my-pi/pi-tui/term/widgets";
import { padTo, spaces, truncate, visibleWidth, wrap } from "@oh-my-pi/pi-tui/text/width";
import type { Theme } from "@oh-my-pi/pi-tui/theme/contract";
import type { TspPrefsProps, TspPrefsRow } from "@oh-my-pi/pi-wire";
import { paintLocalizedPrefsChild } from "./nested";

export const SETTINGS_ROLE = "omp-zh.settings";

type PrefsProps = TspPrefsProps & { role?: string; term?: PrefsTerm };
type Editing = NonNullable<TspPrefsProps["editing"]>;

const PREVIEW = "预览：";
const PREVIEW_UNAVAILABLE = "（无法预览）";

function caps(theme: Theme, action: WidgetAction): string {
	const [key] = widgetKeys(action);
	return key === undefined ? "" : keyCapsFor(theme, [key]);
}

function keys(...parts: string[]): string {
	return parts.filter(Boolean).join("/");
}

function instruction(key: string, action: string): string {
	return key ? `${key} ${action}` : "";
}

function phrases(...parts: string[]): string {
	return parts.filter(Boolean).join(" · ");
}

function footerHint(theme: Theme, props: PrefsProps, runCount: number): string {
	const { term } = props;
	if (term?.hint !== undefined) return term.hint;
	const confirm = caps(theme, "select.confirm");
	const cancel = caps(theme, "select.cancel");
	const tab = keyCapsFor(theme, ["tab"]);
	const close = instruction(cancel, "关闭");
	if (isSearching(props)) {
		return phrases(instruction(confirm, "修改"), instruction(tab, "跳转标签页"), instruction(cancel, "退出搜索"));
	}
	const tabSwitch = instruction(tab, "切换标签页");
	if (term?.body) return phrases(tabSwitch, close);
	const arrows = instruction(keyCapsFor(theme, ["left", "right"]), "切换标签页");
	if (term?.sectionFocus) {
		return phrases(
			instruction(keys(caps(theme, "select.up"), caps(theme, "select.down")), "跳转分组"),
			instruction(keys(tab, confirm), "返回设置项"),
			arrows,
			close,
		);
	}
	return phrases(
		instruction(keys(confirm, keyCapsFor(theme, ["space"])), "修改"),
		runCount >= 2 ? phrases(instruction(tab, "跳转分组"), arrows) : tabSwitch,
		"输入文字开始搜索",
		close,
	);
}

function pageTabs(props: PrefsProps, theme: Theme, searching: boolean): TabStripItem[] {
	const tab = (page: PrefsProps["pages"][number], count = 0, muted = false): TabStripItem => {
		const icon = pageIcon(theme, page.icon);
		return {
			id: page.id,
			label: `${icon} ${page.group ?? page.label}${count ? `（${count}）` : ""}`,
			short: count ? `${icon} ${count}` : icon,
			muted,
		};
	};
	if (!searching) return props.pages.map(page => tab(page));
	const counts = new Map<string, number>();
	for (const { page, rows } of props.sections) {
		if (page && rows.length > 0) counts.set(page, (counts.get(page) ?? 0) + rows.length);
	}
	const matched: TabStripItem[] = [];
	for (const [id, count] of counts) {
		const page = props.pages.find(candidate => candidate.id === id);
		if (page) matched.push(tab(page, count));
	}
	for (const page of props.pages) if (!counts.has(page.id)) matched.push(tab(page, 0, true));
	return matched;
}

function searchBanner(theme: Theme, props: PrefsProps, cursor: number | undefined, width: number): string {
	let count = 0;
	for (const section of props.sections) count += section.rows.length;
	const prefix = ` ${theme.fg("accent", theme.symbols.icon("search"))} `;
	const countText = theme.fg(count ? "dim" : "warning", `${count} 项匹配`);
	const inputWidth = Math.max(2, width - visibleWidth(prefix) - visibleWidth(countText) - 2);
	const query = props.query ?? "";
	const input = inputLine(query, cursor ?? query.length, inputWidth, "");
	return truncate(`${prefix}${theme.style("strong", input)} ${countText} `, width);
}

function localizedValue(row: TspPrefsRow, term: PrefsTerm | undefined): string {
	const override = term?.values?.[row.id];
	if (override !== undefined) return override;
	const control = row.control;
	switch (control.k) {
		case "switch":
			return control.on ? "开启" : "关闭";
		case "choice":
			return control.options.find(option => option.value === control.value)?.label ?? control.value;
		case "multi": {
			const labels: string[] = [];
			for (const value of control.values) {
				const option = control.options.find(candidate => candidate.value === value);
				if (option) labels.push(option.label);
			}
			return labels.length ? labels.join(control.ordered ? " → " : "、") : control.ordered ? "默认" : "无";
		}
		default:
			return rowValue(row, term);
	}
}

interface ContentArea {
	readonly width: number;
	readonly height: number;
	hit(row: number, col: number, width: number, item: string, height?: number): void;
	childHits(hits: readonly Hit[] | undefined, offset?: number): void;
}

function settingsList(
	node: UiNode,
	theme: Theme,
	props: PrefsProps,
	items: readonly PrefsItem[],
	runs: readonly PrefsRun[],
	selectedId: string | undefined,
	area: ContentArea,
): string[] {
	const term = props.term;
	const { width } = area;
	area.hit(0, 0, width, "content", area.height);
	if (!items.length) return [theme.fg("dim", isSearching(props) ? "  没有匹配的设置项" : "  没有可用的设置项")];
	const hover = nodeState(node, PREFS_HOVER, () => undefined as string | undefined)();
	const selected = Math.max(0, items.findIndex(item => !item.heading && item.id === selectedId));
	const activeIndex = runAt(runs, selected);
	const active = runs[activeIndex];
	const activeStart = active ? active.first - (active.name ? 1 : 0) : 0;
	const sidebarNames = runs.length >= 2 ? runs.map(run => run.name || "其他") : [];
	let sidebar = 0;
	if (sidebarNames.length) {
		let widest = 0;
		for (const name of sidebarNames) widest = Math.max(widest, visibleWidth(name));
		const measured = Math.max(term?.sidebar ?? 0, Math.min(22, widest) + 4);
		if (width - measured - 2 >= 60) sidebar = measured;
	}
	const left = sidebar ? sidebar + 2 : 0;
	const paneWidth = width - left;
	const budget = Math.max(1, area.height - 4);
	const height = Math.min(budget, items.length);
	const start = Math.max(0, Math.min(selected - Math.floor(height / 2), items.length - height));
	const rowWidth = paneWidth - (items.length > height ? 1 : 0);
	const warn = theme.symbols.symbol("status.warning");
	const warnWidth = warn ? 1 + visibleWidth(warn) : 0;
	let widest = 0;
	for (const item of items) {
		if (!item.heading) widest = Math.max(widest, visibleWidth(item.label) + (item.row?.warning ? warnWidth : 0));
	}
	const labelWidth = Math.min(30, widest, Math.floor(rowWidth / 2));
	const itemRows: string[] = [];
	for (let i = 0; i < height; i++) {
		const index = start + i;
		const item = items[index]!;
		const row = item.row;
		const warning = Boolean(row?.warning);
		itemRows.push(settingRow(theme, {
			label: item.heading ? item.label : truncate(item.label, labelWidth - (warning ? warnWidth : 0)),
			value: row ? localizedValue(row, term) : "",
			heading: item.heading,
			warning,
			changed: row?.changed,
			selected: index === selected && !term?.sectionFocus,
			labelWidth,
			width: rowWidth,
			dimmed: Boolean(sidebar && active && (index < activeStart || index > active.last)),
			headingCursor: !sidebar && term?.sectionFocus && index === activeStart,
			hovered: item.id === hover,
		}));
		if (!item.heading) area.hit(i, left, paneWidth, `row:${item.id}`);
	}
	const rows = scrolled(theme, itemRows, items.length, start, paneWidth, height);
	if (sidebar) {
		const cursor = `${theme.symbols.symbol("nav.cursor") || ">"} `;
		const separator = theme.fg("dim", "│ ");
		const sidebarStart = windowStart(sidebarNames.length, activeIndex, budget);
		for (let i = 0; i < budget; i++) {
			const section = sidebarStart + i;
			const name = sidebarNames[section];
			let side = spaces(sidebar);
			if (name !== undefined) {
				const activeSection = section === activeIndex;
				const prefix = activeSection && term?.sectionFocus ? theme.fg("accent", cursor) : "  ";
				const label = truncate(name, sidebar - visibleWidth(prefix) - 2, "");
				const styled = activeSection
					? theme.fg("accent", theme.style("strong", label))
					: theme.fg("muted", label);
				side = padTo(prefix + styled, sidebar);
				const item = items[runs[section]!.first];
				if (item) area.hit(i, 0, sidebar, `jump:${item.id}`);
			}
			rows[i] = side + separator + (rows[i] ?? "");
		}
	}
	while (rows.length < budget) rows.push("");
	const row = items[selected]?.row;
	rows.push(...descriptionRows(theme, row, width, row && (term?.hints?.[row.id] ?? row.hint)));
	return rows;
}

function paintEditor(
	node: UiNode,
	cx: PaintContext,
	props: PrefsProps,
	row: TspPrefsRow,
	editing: Editing,
	area: ContentArea,
	footerNode: UiNode | undefined,
): string[] {
	const theme = cx.theme;
	const { width, height } = area;
	const { control } = row;
	const { term } = props;
	const draft = editing.draft ?? "";
	const cursor = editing.cursor ?? draft.length;
	const confirm = caps(theme, "select.confirm");
	const cancel = caps(theme, "select.cancel");
	const back = instruction(cancel, "返回");
	let hint: string;
	if (control.k === "text") {
		hint = phrases(instruction(confirm, "保存"), instruction(cancel, "取消"), "清空输入可取消设置");
	} else if (control.k === "multi") {
		hint = control.ordered
			? phrases(
					"点击切换选中状态",
					"拖动已选项调整顺序",
					instruction(keyCapsFor(theme, ["left", "right"]), "移动"),
					"按 1–9 指定位置",
					back,
				)
			: phrases(instruction(keys("点击", confirm, keyCapsFor(theme, ["space"])), "切换选中状态"), back);
	} else {
		hint = phrases(instruction(confirm, "选择"), back);
	}

	const hints = wrap(theme.fg("dim", `  ${hint}`), width);
	const intro = wrap(theme.style("strong", theme.fg("accent", row.label)), width);
	if (row.hint) intro.push("", ...wrap(theme.fg("muted", row.hint), width));
	const preview = term?.menuPreview;
	if (control.k !== "text" && control.k !== "multi" && preview?.rows.includes(row.id)) {
		const spans = preview.line.some(span => span.t === "(preview not available)")
			? preview.line.map(span => span.t === "(preview not available)" ? { ...span, t: PREVIEW_UNAVAILABLE } : span)
			: preview.line;
		intro.push("", ...wrap(theme.fg("muted", PREVIEW), width), ...wrap(styledText(theme, spans), width));
	}

	const filtering = control.k !== "text" && control.k !== "multi" && draft !== "";
	// Reserve the control and its filter before taking wrapped title and description lines.
	const coreRows = filtering ? 2 : 1;
	const hintBudget = Math.min(hints.length, Math.max(0, height - coreRows - 3));
	const maxIntro = Math.max(0, height - coreRows - hintBudget - 2);
	const rows = intro.slice(0, maxIntro);
	if (rows.length) rows.push("");
	area.hit(0, 0, width, "editor", height);
	if (control.k === "text") {
		rows.push(inputLine(draft, cursor, width));
		if (term?.error) {
			const errorRows = height - rows.length - (hintBudget ? hintBudget + 1 : 0);
			rows.push(...wrap(theme.fg("error", term.error), width).slice(0, errorRows));
		}
	} else {
		if (filtering) {
			const prefix = ` ${theme.fg("accent", theme.symbols.icon("search"))} `;
			rows.push(prefix + theme.style("strong", inputLine(draft, cursor, Math.max(2, width - visibleWidth(prefix)), "")));
		}
		const options = control.k === "multi" ? control.options : menuOptions(control);
		if (options.length === 0) {
			rows.push(theme.fg("muted", filtering ? "  没有匹配项" : "  没有可用选项"));
		} else {
			const budget = Math.max(1, height - rows.length - hintBudget - 1);
			const multi = control.k === "multi";
			const cap = multi ? 12 : 10;
			const showSearch = !multi && options.length > Math.min(cap, budget) && budget > 1;
			const limit = Math.min(cap, budget - (showSearch ? 1 : 0));
			const labels = control.k === "multi"
				? options.map(option => {
						const position = control.values.indexOf(option.value);
						const mark =
							position < 0
								? theme.fg("dim", control.ordered ? " · " : " ○ ")
								: theme.fg("accent", control.ordered ? `${String(position + 1).padStart(2)}.` : " ● ");
						return { label: `${mark} ${option.label}`, detail: option.detail };
					})
				: options;
			const selected = Math.max(0, options.findIndex(option => option.value === editing.option));
			const hover = nodeState(node, PREFS_OPTION_HOVER, () => undefined as number | undefined)();
			const list = selectList(theme, labels, selected, width, limit, hover);
			const visible = Math.min(options.length, limit);
			// selectList adds its own English hint after the visible options.
			list.rows.length = visible;
			for (let i = 0; i < visible; i++) area.hit(rows.length + i, 0, width, `opt:${options[list.first + i]!.value}`);
			rows.push(...list.rows);
			if (showSearch) rows.push(theme.fg("muted", "  输入文字搜索选项"));
		}
	}
	if (hintBudget && rows.length < height) rows.push("", ...hints.slice(0, hintBudget));
	if (footerNode && rows.length + 1 < height) {
		const footer = paintLocalizedPrefsChild(footerNode, cx, width);
		area.childHits(footer.hits, rows.length + 1);
		rows.push("", ...footer.rows);
	}
	return rows;
}

function paintSettings(node: UiNode, cx: PaintContext): Block {
	const { theme, width } = cx;
	const props = prefsProps(node);
	const { term } = props;
	const inner = Math.max(1, width - 4);
	const searching = isSearching(props);
	const items = prefsItems(props, term, theme);
	const runs = searching ? [] : prefsRuns(items, props);
	const selected = selectedRow(props, term, items);
	const searchPage = searching ? term?.page ?? items.find(item => item.id === selected)?.page : undefined;
	const tabHover = nodeState(node, PREFS_TAB_HOVER, () => undefined as string | undefined)();
	const strip = tabBar(theme, pageTabs(props, theme, searching), searchPage ?? props.page, inner, tabHover);
	const children = node.children();
	const child = (role: string) => children.find(node => node.props().role === role);
	const preview = searching ? undefined : child(PREFS_PREVIEW_ROLE);
	const previewRows = preview
		? ["", ...wrap(theme.fg("muted", PREVIEW), inner), ...paintLocalizedPrefsChild(preview, cx, inner).rows]
		: [];
	const footerRows = wrap(theme.fg("dim", footerHint(theme, props, runs.length)), inner);
	if (!footerRows.length) footerRows.push("");
	const contentTop = 2 + strip.rows.length + (searching ? 1 : 0);
	const fixedHeight = contentTop + previewRows.length + footerRows.length + 2;
	const contentHeight = Math.max(7, Math.max(14, cx.height ?? 40) - fixedHeight);
	const height = contentHeight + fixedHeight;

	const hits: Hit[] = [{ row: 0, col: 0, width, height, node, item: "window" }];
	const area: ContentArea = {
		width: inner,
		height: contentHeight,
		hit(row, col, span, item, rows = 1) {
			if (width > 4 && row < contentHeight && span > 0) {
				hits.push({
					row: row + contentTop,
					col: col + 2,
					width: span,
					height: Math.min(rows, contentHeight - row),
					node,
					item,
				});
			}
		},
		childHits(childHits, offset = 0) {
			if (width <= 4 || !childHits) return;
			for (const hit of childHits) {
				const top = Math.max(0, hit.row + offset);
				const bottom = Math.min(contentHeight, hit.row + offset + hit.height);
				const left = Math.max(0, hit.col);
				const right = Math.min(inner, hit.col + hit.width);
				if (bottom > top && right > left) {
					hits.push({ ...hit, row: top + contentTop, col: left + 2, width: right - left, height: bottom - top });
				}
			}
		},
	};

	const editorNode = child(PREFS_EDITOR_ROLE);
	const editing = props.editing;
	const editingRow = editing && findPrefsRow(props, editing.row);
	let content: readonly string[];
	if (editorNode) {
		const editor = paintLocalizedPrefsChild(editorNode, cx, inner);
		area.hit(0, 0, inner, "editor", contentHeight);
		area.childHits(editor.hits);
		content = editor.rows;
	} else if (editing && editingRow) {
		const control = editingRow.control.k;
		const footer = control === "text" || control === "multi" ? undefined : child(PREFS_MENU_FOOTER_ROLE);
		content = paintEditor(node, cx, props, editingRow, editing, area, footer);
	} else if (term?.body && !searching) {
		const body = paintLocalizedPrefsChild(term.body, cx, inner);
		area.childHits(body.hits);
		content = body.rows;
	} else {
		content = settingsList(node, theme, props, items, runs, selected, area);
	}

	const box = theme.symbols.box;
	const border = (text: string) => theme.fg("border", text);
	const rule = (left: string, right: string) => border(left + box.horizontal.repeat(Math.max(0, width - 2)) + right);
	const frame = (text: string) =>
		width > 4
			? `${border(box.vertical)} ${truncate(text, inner, "…", true)} ${border(box.vertical)}`
			: truncate(`${border(box.vertical)}${border(box.vertical)}`, width);
	const title = term?.title ?? props.title;
	const label = title ? truncate(` ${title} `, width - 4) : "";
	const top = label
		? border(box.topLeft + box.horizontal) +
			theme.style("strong", theme.fg("accent", label)) +
			border(box.horizontal.repeat(width - 3 - visibleWidth(label)) + box.topRight)
		: rule(box.topLeft, box.topRight);
	const rows: string[] = [truncate(top, width)];
	for (const line of strip.rows) rows.push(frame(line));
	if (width > 4) {
		for (const zone of strip.zones) {
			hits.push({
				row: 1 + zone.row,
				col: 2 + zone.start,
				width: zone.end - zone.start,
				height: 1,
				node,
				item: `tab:${zone.id}`,
			});
		}
	}
	const divider = truncate(rule(box.teeRight, box.teeLeft), width);
	rows.push(divider);
	if (searching) {
		const search = child(PREFS_SEARCH_ROLE)?.props();
		const cursor = search && "cursor" in search && typeof search.cursor === "number" ? search.cursor : undefined;
		rows.push(frame(searchBanner(theme, props, cursor, inner)));
	}
	for (let i = 0; i < contentHeight; i++) rows.push(frame(content[i] ?? ""));
	for (const line of previewRows) rows.push(frame(line));
	rows.push(divider);
	for (const line of footerRows) rows.push(frame(line));
	rows.push(truncate(rule(box.bottomLeft, box.bottomRight), width));
	return { rows, hits };
}

let registered = false;

export function registerTerminalPrefsPainter(): void {
	if (registered) return;
	const probe = new UiNode("prefs", {});
	const defaultPainter = painterFor(probe);
	const defaultWidget = widgetFor(probe);
	if (!defaultPainter || !defaultWidget) throw new Error("缺少原生 prefs 绘制器");
	const widgetNodes = new WeakMap<UiNode, UiNode>();
	const widgetNode = (node: UiNode): UiNode => {
		if (prefsProps(node).role !== SETTINGS_ROLE) return node;
		let view = widgetNodes.get(node);
		if (!view) {
			// The host widget opts out for a wire role. Mask it only inside the widget,
			// retaining the node's state symbols so hover and dragging share the painter's state.
			let original = node.props();
			let masked = { ...original, role: undefined };
			const props = () => {
				const current = node.props();
				if (current !== original) {
					original = current;
					masked = { ...current, role: undefined };
				}
				return masked;
			};
			view = new Proxy(node, { get: (target, key) => (key === "props" ? props : Reflect.get(target, key, target)) });
			widgetNodes.set(node, view);
		}
		return view;
	};
	defineRolePainter("prefs", SETTINGS_ROLE, (node, cx) =>
		prefsProps(node).role === SETTINGS_ROLE ? paintSettings(node, cx) : defaultPainter(node, cx));
	defineRoleWidget("prefs", SETTINGS_ROLE, {
		key: (node, key, cx) => defaultWidget.key?.(widgetNode(node), key, cx) ?? false,
		mouse: (node, mouse, at, cx, hit) => defaultWidget.mouse?.(widgetNode(node), mouse, at, cx, hit) ?? false,
	});
	registered = true;
}
