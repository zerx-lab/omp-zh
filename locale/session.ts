const usageResetPrefix =
	"Usage-limit waits within retry.maxDelayMs are already allowed. Enable this to also wait past that cap when the provider reports a reset time, such as a 5-hour or weekly quota window. Waits are abortable (";
const usageResetSuffix = ") but also hold subagents, so leave off for unattended runs.";

export function dynamicSessionDescription(id: string, text: string): string | undefined {
	if (id !== "retry.waitForUsageReset" || !text.startsWith(usageResetPrefix) || !text.endsWith(usageResetSuffix)) {
		return undefined;
	}
	const escapeHint = text.slice(usageResetPrefix.length, -usageResetSuffix.length);
	const abort = escapeHint === "" ? "可中止等待。" : `可按 ${escapeHint} 中止等待。`;
	return `用量受限时，本来就可以在 \`retry.maxDelayMs\` 范围内等待。开启后，如果提供商给出了重置时间（例如 5 小时或每周配额窗口），也可以等待超过该上限。${abort}等待期间子智能体也会暂停，无人值守运行时建议关闭。`;
}

export default {
	"Startup & Updates": "启动与更新",
	Power: "电源",
	Prewalk: "规划接力",
	Services: "服务",
	Vision: "视觉",
	Thinking: "思考",
	Prompt: "提示词",
	Sampling: "采样",
	"Retry & Fallback": "重试与回退",
	"Tiny Model": "微型模型",
	Agent: "智能体",
	Protocol: "协议",
	Timeouts: "超时",

	"Resume Worktree Scope": "恢复会话的工作树范围",
	"Choose whether the resume picker's current folder includes sessions from other repository worktrees":
		"选择恢复会话时，「当前文件夹」列表是否包含同一仓库其他工作树中的会话。",
	"This Directory": "仅当前目录",
	"Only sessions saved for this directory": "仅显示为当前目录保存的会话。",
	"Repository Worktrees": "仓库工作树",
	"Also include sessions from sibling worktrees": "同时显示同一仓库其他工作树中的会话。",
	"Sleep Prevention": "防止休眠",
	"Prevent the system sleeping while the agent is running a turn; an idle session, including one waiting on background jobs, does not hold it. Each level is cumulative — it adds the flags of all lower levels.":
		"智能体执行当前轮次时防止休眠。空闲会话（包括等待后台任务的会话）不会阻止休眠。每个级别都包含较低级别的设置。",
	Off: "关闭",
	"Do not prevent any sleep": "不阻止休眠。",
	"Prevent Idle Sleep": "防止空闲休眠",
	"Keep the system awake while the agent is running a turn (macOS `caffeinate -i`)":
		"智能体执行当前轮次时保持系统唤醒（macOS `caffeinate -i`）。",
	"Prevent Display Sleep": "防止显示器休眠",
	"Also keep the display from idle-sleeping (macOS `caffeinate -i -d`)":
		"同时防止显示器因空闲而休眠（macOS `caffeinate -i -d`）。",
	"Prevent System Sleep": "防止系统休眠",
	"Also block all system sleep on AC and declare the user active (macOS `caffeinate -i -d -s -u`)":
		"同时在接通电源时阻止所有系统休眠，并将用户标记为活跃（macOS `caffeinate -i -d -s -u`）。",

	"Enable Prewalk": "启用规划接力",
	"Start on the active model, then switch to a fast/cheap model (default the 'smol' role) at the first edit/write after the plan nudge's todo list exists — the strong model plans, commits the todos, and starts the implementation before handing off. Overridable per session with --prewalk / --no-prewalk.":
		"先用当前模型规划、确认待办清单并开始实现。规划引导生成待办清单后，在首次编辑或写入文件时切换到更快、成本更低的模型（默认使用 `smol` 角色）。可用 `--prewalk` 或 `--no-prewalk` 覆盖当前会话的设置。",
	"Prewalk planning model": "接力规划模型",
	"Model or role (default '@default') to plan on: /prewalk restart returns to it, and Auto Prewalk's Escalate mode moves a front-loaded task to it before planning.":
		"用于规划的模型或角色（默认 `@default`）。`/prewalk restart` 会切回此模型。自动规划接力的「升级规划模型」模式也会在规划前把难点集中在前期的任务交给它。",
	"Prewalk target": "接力目标模型",
	"Model or role (default '@smol') that prewalk hands off to at the first edit/write: /prewalk, /prewalk restart, Enable Prewalk, and --prewalk. Auto-prewalk uses its own target.":
		"首次编辑或写入文件时接手的模型或角色（默认 `@smol`）。适用于 `/prewalk`、`/prewalk restart`、「启用规划接力」及 `--prewalk`。自动规划接力有独立的目标设置。",
	"Auto Prewalk": "自动规划接力",
	"Ask the native judge resolved through the 'judge' role whether each new top-level user task front-loads its hard reasoning. Needs a native judge; without one nothing is classified. Independent of Enable Prewalk.":
		"对每项新的顶层用户任务，使用 `judge` 角色指定的原生判定模型判断推理难点是否集中在前期。缺少原生判定模型时不进行分类。此设置独立于「启用规划接力」。",
	"Never classify prompts for prewalk": "不判断提示词是否适合规划接力。",
	Suggest: "仅建议",
	"Classify each task and report the decision, and whether Escalate would plan on another model, without arming prewalk":
		"判断每项任务并报告结果，同时说明「升级规划模型」是否会改用其他模型规划。此模式不会启动接力。",
	On: "开启",
	"For confidently front-loaded tasks, arm a handoff from the active model to the auto target; the next task starts back on the planning model":
		"如果能够确定任务难点集中在前期，就准备从当前模型交接给自动接力目标。下一项任务从规划模型开始。",
	Escalate: "升级规划模型",
	"Like On, but plan on the Prewalk planning model (prewalk.from) first: a confidently front-loaded task moves there before setup and hands off from it; the next task starts back where this one started. When the planning model is already active, this is On, except that '@initial' then has nothing to hand back to":
		"在「开启」的基础上，如果能够确定任务难点集中在前期，就在任务初始化前切到接力规划模型（`prewalk.from`），由它规划后交接。下一项任务回到本项任务最初使用的模型。如果当前已经是规划模型，行为与「开启」相同，此时 `@initial` 不会切换模型。",
	"Auto-prewalk target": "自动接力目标模型",
	"Model or role (default '@smol') auto-prewalk hands off to at the first edit/write. '@initial' (Escalate only) hands back to the model and thinking level the task started on.":
		"自动规划接力在首次编辑或写入文件时移交给此模型或角色（默认 `@smol`）。`@initial` 会交还给任务开始时使用的模型与思考强度，仅适用于「升级规划模型」。",
	"Escalate judge timeout": "升级模式判定超时",
	"Milliseconds (default 1000) Auto Prewalk's Escalate mode waits for the judge before setup; a slower answer leaves the task on the active model. Raise it for a judge that routinely answers in more than a second.":
		"自动规划接力的「升级规划模型」模式在初始化任务前等待判定结果的毫秒数（默认 1000）。超时后任务继续使用当前模型。如果判定模型通常要一秒以上才回应，可以调高此值。",

	"Max In-Flight Requests": "最大并发请求数",
	'Maximum concurrent LLM requests per provider id (for example "openai" or "anthropic"), shared across local OMP processes with this config root. Omitted providers are unlimited.':
		"按提供商 ID（如 `openai` 或 `anthropic`）限制大型语言模型的并发请求数。使用同一配置根目录的本地 OMP 进程共享此限制。未列出的提供商不受限制。",
	"Describe Images for Text Models": "为文本模型描述图片",
	"When an image is attached to a model without vision support, save it under local:// and inject a description from a vision-capable model instead of dropping it":
		"向不支持视觉的模型附加图片时，将图片保存到 `local://`，并把具备视觉能力的模型生成的图片描述加入上下文。",

	"Thinking Level": "思考强度",
	"Reasoning depth for thinking-capable models": "设置具备思考能力的模型进行推理时的深度。",
	"Auto-detect per prompt": "根据每条提示词自动判断。",
	"Inherit session default": "沿用会话默认设置。",
	"No reasoning": "不进行推理。",
	"Very brief reasoning (~1k tokens)": "极简推理（约 1,000 个词元）。",
	"Light reasoning (~2k tokens)": "轻量推理（约 2,000 个词元）。",
	"Moderate reasoning (~8k tokens)": "中等深度推理（约 8,000 个词元）。",
	"Deep reasoning (~16k tokens)": "深度推理（约 16,000 个词元）。",
	"Extended reasoning (~32k tokens)": "扩展推理（约 32,000 个词元）。",
	"Maximum reasoning the model supports": "使用模型支持的最高推理强度。",
	"Hide Thinking Blocks": "隐藏思考区块",
	"Hide thinking blocks in assistant responses": "隐藏助手回复中的思考区块。",
	"Expand Thinking Blocks": "保持思考区块展开",
	"Keep finished thinking blocks expanded instead of collapsing them when the turn ends":
		"轮次结束时仍保持已完成的思考区块展开。",
	"Prose Only Thinking": "思考摘要仅保留文字",
	"Omit code blocks from thinking summaries and replace them with an ellipsis":
		"将思考摘要中的代码块替换为省略号。",
	"Omit Thinking summaries": "省略思考摘要",
	"Instruct upstream providers to completely omit thinking summaries from responses (where supported)":
		"让支持此功能的上游提供商在回复中完全省略思考摘要。",
	"Progress updates instead of summaries": "用进度更新替代思考摘要",
	"Show the short progress notes a model writes between tool calls instead of thinking summaries (Claude Fable 5, Mythos 5.1+, Opus 5.5, Sonnet 5.5)":
		"显示模型在两次工具调用之间生成的简短进度更新。支持 Claude Fable 5、Mythos 5.1+、Opus 5.5 和 Sonnet 5.5。",
	"Carry Foreign Reasoning to Claude": "向 Claude 保留其他模型的推理内容",
	"After switching to Claude, keep code blocks and technical notes from other models' reasoning in their tool results instead of dropping that reasoning":
		"切换到 Claude 后，将其他模型推理中的代码块和技术说明保留在对应的工具结果中。",
	"External Thinking": "外部思考",
	"Private scratchpad; not shown to user. Disables supported GPT, Claude, and Gemini reasoning":
		"使用对用户隐藏的私有草稿区，同时关闭受支持的 GPT、Claude 和 Gemini 模型的原生推理。",
	"At your own risk: providers have flagged this request shape as abuse, up to account-level enforcement":
		"风险自负。已有提供商将此类请求判定为滥用，最严重时可能对账号采取措施。",
	"Loop Guard": "循环检测",
	"Enable automatic stream loop detection for model reasoning and prose": "自动检测模型流式推理和正文中的循环。",
	"Loop Guard Scan Prose": "检测正文中的循环",
	"Apply loop guard to assistant prose messages in addition to thinking logs": "在思考日志和助手正文中同时检测循环。",
	"Loop Guard Tool-Call Reminder": "循环检测的工具调用提醒",
	"When a Gemini reasoning stream emits many consecutive planning headers without calling a tool, cut the reasoning and continue with a reminder to issue a tool call (requires Loop Guard)":
		"当 Gemini 在推理流中连续输出多个规划标题且未调用工具时，中断推理并提醒它调用工具，然后继续。需要开启循环检测。",
	"Tool-Call Loop Guard": "工具调用循环检测",
	"Detect repeated tool-call patterns across turns and inject a corrective steer":
		"检测多个轮次中反复出现的工具调用模式，并向模型发出纠正提示。",
	"Tool-Call Loop Threshold": "工具调用循环阈值",
	"Consecutive repeated tool-call patterns required before the corrective steer is injected":
		"同一种工具调用模式至少连续出现多少次才发送纠正提示。",
	"Tool-Call Loop Exempt Tools": "免于循环检测的工具",
	"Tool names, including tools run as commands through bash (for example mcp__peers_wait), that may repeat consecutively without triggering the cross-turn loop guard":
		"允许连续调用而不触发跨轮次循环检测的工具名称，也可列出通过 Bash 命令调用的工具（例如 `mcp__peers_wait`）。",

	"Inline Tool Descriptors": "内联工具描述",
	"Render full tool descriptors in the system prompt and strip top-level/nested descriptions from provider tool schemas so descriptor text is sent once. Auto enables this for Gemini models and disables it otherwise":
		"将完整的工具描述写入系统提示词，并从提供商的工具定义中移除顶层和嵌套的描述，避免重复发送。「自动」仅对 Gemini 模型开启。",
	Auto: "自动",
	"Inline descriptors for Gemini models; keep them in tool schemas otherwise":
		"内联 Gemini 模型的工具描述，其他模型保留工具定义中的描述。",
	"Always inline descriptors in the system prompt": "始终将工具描述内联到系统提示词中。",
	"Keep descriptors in provider tool schemas only": "仅在提供商的工具定义中保留描述。",
	"Include Model in Prompt": "在提示词中包含模型标识",
	"Surface the active model identifier in the system prompt so the agent knows which model it is":
		"在系统提示词中提供当前模型的标识，让智能体知道自己使用的是哪个模型。",
	"Include Workspace Tree": "在提示词中包含工作区目录树",
	"Render the workspace directory tree in the system prompt. WARNING: This can bust prompt caching across sessions when files are modified.":
		"在系统提示词中列出工作区目录树。注意，文件变动可能使跨会话的提示词缓存失效。",
	"List Skills in Prompt": "在提示词中列出技能",
	"List available skills in the system prompt; disable to save context and toggle per-session with /skillful":
		"在系统提示词中列出可用技能。关闭可节省上下文空间，也可用 `/skillful` 单独切换当前会话的设置。",
	Personality: "交流风格",
	"Communication style rendered into the system prompt's personality block": "写入系统提示词的交流风格。",
	Default: "默认",
	"Terse, evidence-first engineer; dense, action-oriented replies": "简洁、重证据的工程师，回复信息密度高，强调可执行的行动。",
	Friendly: "友好",
	"Warm, encouraging collaborator focused on momentum and morale": "热情且善于鼓励的合作伙伴，重视进展和团队士气。",
	Pragmatic: "务实",
	"Direct, efficient engineer focused on clarity and rigor": "直截了当、讲求效率的工程师，重视表达清晰和推理严谨。",
	None: "无",
	"Omit the personality block entirely": "完全省略交流风格部分。",

	Temperature: "采样温度",
	"Sampling temperature (0 = deterministic, 1 = creative, -1 = provider default)":
		"设置采样温度（0 表示确定性输出，1 表示更具创意，-1 使用提供商默认值）。",
	"Use provider default": "使用提供商默认值。",
	Deterministic: "确定性输出",
	Focused: "集中",
	Balanced: "均衡",
	Creative: "富有创意",
	"Maximum variety": "多样性最高",
	"Top P": "Top P（累积概率）",
	"Nucleus sampling cutoff (0-1, -1 = provider default)": "核采样的累积概率阈值（0～1，-1 使用提供商默认值）。",
	"Very focused": "非常集中",
	Broad: "宽泛",
	"No nucleus filtering": "不进行核采样筛选。",
	"Top K": "Top K（候选词元数）",
	"Sample from top-K tokens (-1 = provider default)": "从概率最高的 K 个词元中采样（-1 使用提供商默认值）。",
	"Greedy top token": "始终选取概率最高的词元。",
	"Min P": "Min P（最低概率）",
	"Minimum probability threshold (0-1, -1 = provider default)": "最低概率阈值（0～1，-1 使用提供商默认值）。",
	"Very permissive": "非常宽松",
	Strict: "严格",
	"Presence Penalty": "出现惩罚",
	"Penalty for introducing already-present tokens (-1 = provider default)": "降低已出现的词元再次被选中的概率（-1 使用提供商默认值）。",
	"No penalty": "无惩罚",
	"Mild novelty": "略微鼓励多样性",
	"Encourage novelty": "鼓励多样性",
	"Strong novelty": "强烈鼓励多样性",
	"Repetition Penalty": "重复惩罚",
	"Penalty for repeated tokens (-1 = provider default)": "对重复出现的词元施加惩罚（-1 使用提供商默认值）。",
	"Allow repetition": "允许重复",
	"Mild penalty": "轻度惩罚",
	"Strong penalty": "重度惩罚",
	"Text Verbosity": "文本详细度",
	"OpenAI Responses and Codex response verbosity (low, medium, or high)": "OpenAI Responses 和 Codex 回复的详细程度（低、中或高）。",
	Low: "低",
	"Prefer concise responses (default)": "倾向简洁回复（默认）。",
	Medium: "中",
	"Balance brevity and detail": "兼顾简洁与细节。",
	High: "高",
	"Prefer detailed responses": "倾向详细回复。",
	"Service Tier — OpenAI": "服务等级 — OpenAI",
	"Processing tier for OpenAI / OpenAI-Codex requests, and OpenAI-family models routed via OpenRouter (none = omit). Sent as `service_tier`.":
		"适用于 OpenAI、OpenAI-Codex 的请求，以及经 OpenRouter 路由至 OpenAI 系列模型的请求。通过 `service_tier` 字段发送，选「无」时省略。",
	"Service Tier — Anthropic": "服务等级 — Anthropic",
	'Processing tier for Claude requests. `priority` realizes fast mode (`speed: "fast"`) on supported direct Anthropic models; ignored on Bedrock/Vertex Claude and via OpenRouter.':
		'设置 Claude 请求的处理等级。直连 Anthropic 且模型支持时，`priority` 会启用快速模式（`speed: "fast"`）。通过 Bedrock、Vertex 或 OpenRouter 访问时忽略此设置。',
	"Service Tier — Google": "服务等级 — Google",
	"Processing tier for Gemini (Google AI Studio + Vertex) requests, and Google-family models routed via OpenRouter (none = omit). Sent as the top-level `serviceTier` field.":
		"适用于 Gemini（Google AI Studio 和 Vertex）的请求，以及经 OpenRouter 路由至 Google 系列模型的请求。通过顶层 `serviceTier` 字段发送，选「无」时省略。",
	"Service Tier — Devin": "服务等级 — Devin",
	"Processing tier for Devin requests. `priority` sends a model's fast lane (`-fast`, `-priority`, `-lightning` wire ids) where it has one; the same switch as `/fast` on a Devin model.":
		"设置 Devin 请求的处理等级。选 `priority` 时，对支持快速通道的模型使用带 `-fast`、`-priority` 或 `-lightning` 的请求标识，效果与在 Devin 模型上使用 `/fast` 相同。",
	"Service Tier — Subagent": "服务等级 — 子智能体",
	"Service Tier for spawned task/eval subagents. Inherit = match the main agent's live per-family tiers (tracks /fast); pick a value to apply it to whichever family the subagent's model belongs to.":
		"设置启动的 `task` 或 `eval` 子智能体的服务等级。「继承」会跟随主智能体当前对每个模型系列的设置（包括 `/fast` 的变更）。指定等级后，将其应用到子智能体所用模型的系列。",
	"Service Tier — Advisor": "服务等级 — 顾问模型",
	"Service Tier for the advisor model. None = standard processing; Inherit = match the main agent's live per-family tiers; pick a value to apply it to the advisor model's family.":
		"设置顾问模型的服务等级。「无」使用标准处理，「继承」跟随主智能体当前对每个模型系列的设置，也可以为顾问模型所属系列指定等级。",
	"Omit service_tier (standard processing)": "省略 `service_tier` 字段（标准处理）。",
	"Provider default tier selection": "由提供商按默认规则选择等级。",
	"Standard priority processing": "按标准优先级处理。",
	Flex: "灵活",
	"Lower cost, higher latency when available": "可用时以更低的成本运行，延迟更高。",
	Scale: "规模化",
	"Scale Tier credits when available": "可用时使用 Scale Tier 额度。",
	Priority: "优先",
	"Faster, higher cost (premium request)": "响应更快，成本更高（高级请求）。",
	Ultrafast: "极速",
	"Lowest-latency serving; OpenAI API preview access, or Codex and relay models that advertise it":
		"延迟最低。适用于具有 OpenAI API 预览权限的账号，或明确支持此功能的 Codex 和中继模型。",
	"Standard processing": "标准处理",
	'Fast mode (`speed: "fast"`) on supported direct Claude models; ignored on Bedrock/Vertex':
		'直连受支持的 Claude 模型时使用快速模式（`speed: "fast"`）。Bedrock 和 Vertex 忽略此设置。',
	"Lower cost, higher latency (Gemini API + Vertex)": "成本更低，延迟更高（Gemini API 和 Vertex）。",
	"Faster, higher reliability (Gemini API + Vertex)": "响应更快，可靠性更高（Gemini API 和 Vertex）。",
	"Standard lanes": "标准通道",
	"Fast lanes (`-fast`/`-priority`/`-lightning`) where a model has one":
		"模型支持时使用快速通道（`-fast`、`-priority` 或 `-lightning`）。",
	Inherit: "继承",
	"Match the main agent's live per-family tiers": "与主智能体对各模型系列的当前设置保持一致。",
	"Provider default tier selection (OpenAI family)": "由提供商按默认规则选择等级（OpenAI 系列）。",
	"Standard priority processing (OpenAI family)": "按标准优先级处理（OpenAI 系列）。",
	"Flexible capacity tier (OpenAI/Google families)": "使用弹性容量等级（OpenAI 和 Google 系列）。",
	"Scale Tier credits (OpenAI family)": "使用 Scale Tier 额度（OpenAI 系列）。",
	"Priority on every supported family of the spawned model": "启动的子智能体所用模型系列支持时，按优先等级处理。",
	"Ultrafast serving (OpenAI family, where available)": "可用时按极速等级处理（OpenAI 系列）。",

	"Retry Attempts": "重试次数",
	"Maximum retry attempts on API errors": "发生 API 错误时的最大重试次数。",
	"1 retry": "重试 1 次",
	"2 retries": "重试 2 次",
	"3 retries": "重试 3 次",
	"5 retries": "重试 5 次",
	"10 retries": "重试 10 次",
	"Max Retry Delay": "最长重试等待时间",
	"Maximum wait between retries, in ms. When the retry would wait longer and no credential or model fallback succeeds, the request fails fast instead of sleeping (e.g. 3-hour Anthropic rate-limit windows). 0 disables the ceiling.":
		"两次重试之间最长等待多久，单位为毫秒。如果所需等待时间超过上限（例如 Anthropic 限流 3 小时），且切换凭据或模型也未能恢复，请求会立即失败。0 表示不设上限。",
	"Wait For Usage Reset": "等待用量重置",
	"Retry Model Fallback": "重试时回退模型",
	"Allow retry recovery to switch to models in retry.fallbackChains after provider errors. Independent of Auto-Promote Context":
		"提供商报错后，允许切换到 `retry.fallbackChains` 中的模型进行重试。此设置独立于「上下文自动升级」。",
	"Fallback Trigger": "回退触发条件",
	"Which failed requests may switch to a configured fallback model": "设置哪些请求失败时可以切换到配置好的备用模型。",
	"Any error": "任何错误",
	"Every provider error may switch models": "提供商返回任何错误时均可切换模型。",
	"Usage limits only": "仅用量受限时",
	"Switch only on a usage limit; retry other errors on the same model, then surface them":
		"仅在用量受限时切换。对于其他错误，先在同一模型上重试，仍然失败时再报错。",
	"All but usage limits": "用量限制以外的错误",
	"Wait out or surface a usage limit; switch on other errors": "用量受限时等待重置或直接报错。发生其他错误时切换模型。",
	"Rate Limit Walks Chain": "限流时立即尝试回退",
	"On a rate limit, do not hold the retry.fallbackChains walk for a turn whose thinking is signed by the failing model. Off (the default), such a turn keeps retrying the rate-limited model until retry.maxRetries is spent before the chain is reached.":
		"模型触发限流时，即使当前轮次的思考内容由该模型签名，也立即按 `retry.fallbackChains` 尝试回退。默认关闭，此时要先在受限模型上用完 `retry.maxRetries` 指定的重试次数。",
	"Usage-Aware Fallback": "按配额提前回退",
	"Use reliable coding-plan quota reports to prefer same-provider accounts, then configured fallback models, before a hard usage limit. Ordinary configured API keys are excluded.":
		"根据可靠的编程订阅配额信息，在触达硬性用量限制前优先切换到同一提供商的账号，再考虑配置好的备用模型。普通 API 密钥不参与此流程。",
	"Reserve Margin": "预留比例",
	"Treat a coding-plan model as near its limit below this remaining percentage. Unknown or unmapped usage keeps the primary model.":
		"当剩余配额低于这个百分比时，将该编程订阅模型视为接近上限。用量未知或无法对应到配额时，继续使用主模型。",
	"Act only when nearly exhausted": "仅在配额即将用尽时处理。",
	"Balanced safety margin": "预留适中的配额。",
	Conservative: "保守",
	"Early protection": "提早保护配额",
	"Very conservative": "非常保守",
	"Reserve Policy": "预留配额策略",
	"What to do when every same-provider coding-plan account is inside the reserve margin.":
		"设置同一提供商的所有编程订阅账号都进入配额预留区间时的处理方式。",
	"Confirm interactively": "交互确认",
	"Keep interactive sessions on the primary until confirmed; background agents auto-fallback":
		"交互式会话在用户确认前继续使用主模型。后台智能体自动回退。",
	"Auto-fallback": "自动回退",
	"Always select the next eligible configured fallback": "始终选择配置中下一个符合条件的备用模型。",
	"Fail closed": "停止请求",
	"Do not spend reserve quota or select a fallback": "不消耗预留配额，也不选择备用模型。",
	"Retry Fallback Chains": "重试回退链",
	'JSON object mapping model roles, model selectors ("provider/model-id"), or provider wildcards ("provider/*") to ordered fallback selectors, e.g. {"default":["openai/gpt-4o-mini"],"google/*":["google-vertex/*"]}. Model-oriented keys apply whenever that model/provider is active, regardless of role; a "provider/*" entry keeps the failing model\'s id and swaps the provider. An id-prefixed wildcard ("openrouter/google/*") re-prefixes the failing model\'s bare id (google/gemini-x -> openrouter/google/gemini-x) and, used as a key, matches only that provider\'s ids under the prefix. A fallback entry may carry an explicit thinking suffix ("provider/model:low", ":high", ":max", ":off"); a bare entry inherits the failing turn\'s effort, and "provider/*" entries always inherit.':
		'用 JSON 对象将模型角色、模型选择器（`provider/model-id`）或提供商通配符（`provider/*`）映射到按顺序尝试的备用选择器，例如 `{"default":["openai/gpt-4o-mini"],"google/*":["google-vertex/*"]}`。按模型或提供商指定的键在对应模型或提供商处于活动状态时生效，无论其角色是什么。备用项 `provider/*` 会保留失败模型的 ID，仅切换提供商。带 ID 前缀的通配符（如 `openrouter/google/*`）会为失败模型的裸 ID 加上新前缀（`google/gemini-x` 变为 `openrouter/google/gemini-x`）。此类通配符用作键时，只匹配对应提供商中具有该前缀的 ID。备用项可以显式指定思考强度后缀（如 `provider/model:low`、`:high`、`:max`、`:off`）。没有后缀时继承失败轮次的思考强度，`provider/*` 项始终继承。',
	"Fallback Revert Policy": "回退后的恢复策略",
	"When to return to the primary model after a fallback": "设置回退后何时切回主模型。",
	"Cooldown expiry": "冷却结束时",
	"Return to the primary model after its suppression window ends": "主模型的暂停使用期结束后切回。",
	Never: "从不",
	"Stay on the fallback model until manually changed": "继续使用备用模型，直到手动切换。",
	"Anthropic Server-Side Fallback (Fable 5)": "Anthropic 服务端回退（Fable 5）",
	"When a Claude Fable 5 / Mythos 5 request is blocked by Anthropic's safety classifier, retry it on Claude Opus 5 server-side (Anthropic `server-side-fallback-2026-06-01` beta). Opt-in — leaving this off preserves the pre-fallback behavior for every request.":
		"Claude Fable 5 或 Mythos 5 的请求被 Anthropic 安全分类器拦截时，由服务端在 Claude Opus 5 上重试（Anthropic `server-side-fallback-2026-06-01` 测试功能）。需主动开启，关闭时所有请求保持原有行为。",
	"Anthropic Cache Keepalive": "Anthropic 缓存续期",
	"Keep a Claude subscription session's 1-hour prompt cache warm while you are active, renewing it every 30 seconds (Anthropic `cache-keepalive-2026-09-03` beta, when your account offers it). While renewed, the cache expires about 5 minutes after the last renewal instead of 1 hour after the last request.":
		"在你活跃期间，每 30 秒为 Claude 订阅会话的 1 小时提示词缓存续期一次（Anthropic `cache-keepalive-2026-09-03` 测试功能，需账号支持）。使用续期后，缓存从最后一次续期算起约 5 分钟后过期，原本则是最后一次请求后 1 小时。",

	"Ollama Cloud Max Concurrency": "Ollama Cloud 最大并发数",
	"Maximum concurrent Ollama Cloud subagent runs per process; 0 disables the provider-specific limit":
		"每个进程中可同时运行的 Ollama Cloud 子智能体数上限。0 表示不单独限制此提供商。",
	"Web Search Timeout": "网页搜索超时",
	"Hard timeout for each provider's search transport before web_search advances to the next fallback, in seconds (maximum 300)":
		"每个提供商的搜索请求最多等待多少秒，超时后 `web_search` 尝试下一个备用服务（最大值为 300 秒）。",
	"30 seconds": "30 秒",
	"1 minute": "1 分钟",
	"2 minutes": "2 分钟",
	"3 minutes": "3 分钟",
	"5 minutes": "5 分钟",
	"OpenAI Live Web Search": "OpenAI 实时网页搜索",
	"Let OpenAI API web search fetch live pages. Off, it searches only OpenAI's cached index; healthcare models search only their clinical index.":
		"允许 OpenAI API 的网页搜索功能实时获取网页。关闭后只查询 OpenAI 的缓存索引，医疗模型则只查询其临床索引。",
	"Fireworks Tier": "Fireworks 服务等级",
	'Serving path for Fireworks requests. Priority sends `service_tier: "priority"` for higher reliability during peak traffic at a higher price; Standard omits it. Fast (`-fast`) models ignore this — Fast is its own serving path.':
		'设置 Fireworks 请求的处理通道。「优先」会发送 `service_tier: "priority"`，在流量高峰期提供更高的可靠性，费用也更高。「标准」会省略此字段。Fast（`-fast`）模型使用专用通道，不受此设置影响。',
	Standard: "标准",
	"Default serving path (no service_tier)": "默认处理通道（不发送 `service_tier`）。",
	"Priority serving path: higher reliability, premium per-token pricing": "优先处理通道，可靠性更高，每个词元的价格也更高。",
	"Tiny Model Device": "微型模型推理设备",
	"Inference backend for local tiny models (titles + memory): an ONNX execution provider, or `mlx` to download MLX weights and run them through mlx-lm on Apple silicon. Default uses CPU-only ONNX. The PI_TINY_DEVICE env var overrides this.":
		"用于生成标题和处理记忆的本地微型模型的推理后端。可选择 ONNX 执行提供程序，或选择 `mlx` 下载 MLX 权重，并在 Apple 芯片设备上通过 mlx-lm 运行。默认使用仅限 CPU 的 ONNX 后端。环境变量 `PI_TINY_DEVICE` 可覆盖此设置。",
	"CPU-only inference": "仅使用 CPU 推理。",
	"Accelerated provider (WebGPU/Metal, CUDA, or DirectML)": "硬件加速执行提供程序（WebGPU/Metal、CUDA 或 DirectML）。",
	"Apple silicon GPU via mlx-lm (Python subprocess; macOS arm64)": "通过 mlx-lm 使用 Apple 芯片的 GPU（Python 子进程，macOS arm64）。",
	"Alias for MLX": "MLX 的别名。",
	"WebGPU/Metal backend": "WebGPU/Metal 后端。",
	"NVIDIA CUDA (Linux x64)": "NVIDIA CUDA（Linux x64）",
	"DirectML backend (Windows)": "DirectML 后端（Windows）。",
	"Apple CoreML (opt-in; can fail to load)": "Apple CoreML（需主动启用，可能加载失败）。",
	"Let ONNX Runtime choose a provider": "由 ONNX Runtime 选择执行提供程序。",
	"WebAssembly backend": "WebAssembly 后端。",
	"WebNN backend": "WebNN 后端。",
	"WebNN GPU device": "WebNN GPU 设备",
	"WebNN CPU device": "WebNN CPU 设备",
	"WebNN NPU device": "WebNN NPU 设备",
	"Tiny Model Precision": "微型模型精度",
	"ONNX quantization/precision for local tiny models. Default uses each model's shipped dtype (q4); lower precision is faster, higher is more faithful. Ignored by the MLX backend (its repos are pre-quantized 4-bit). The PI_TINY_DTYPE env var overrides this.":
		"设置本地微型模型的 ONNX 量化格式或精度。默认使用模型自带的数据类型（q4）。精度越低，速度越快，精度越高，结果越接近原模型。MLX 后端使用已量化为 4 位的模型，不受此设置影响。环境变量 `PI_TINY_DTYPE` 可覆盖此设置。",
	"Each model's shipped dtype (currently q4)": "使用各模型自带的数据类型（目前为 q4）。",
	"4-bit weights; smallest and fastest": "4 位权重，体积最小、速度最快。",
	"4-bit weights with fp16 activations": "4 位权重，激活值使用 fp16。",
	"8-bit quantization": "8 位量化",
	"16-bit float; higher fidelity, larger": "16 位浮点数，结果更接近原模型，体积也更大。",
	"Full precision; largest and slowest": "全精度，体积最大、速度最慢。",
	"Signed 8-bit integer": "有符号 8 位整数",
	"Unsigned 8-bit integer": "无符号 8 位整数",
	"bitsandbytes 4-bit": "bitsandbytes 4 位",
	"2-bit weights": "2 位权重",
	"2-bit weights with fp16 activations": "2 位权重，激活值使用 fp16。",
	"1-bit weights": "1 位权重",
	"1-bit weights with fp16 activations": "1 位权重，激活值使用 fp16。",
	"Let transformers.js choose per device": "由 transformers.js 根据设备选择。",
	"Auto Thinking Ceiling": "自动思考强度上限",
	"Highest effort the `auto` classifier may resolve. `xhigh` keeps the classifier one tier below the top, so only an explicit `ultrathink` reaches `max`; `max` lets a turn the classifier judges exceptional bill the top tier on models that expose it.":
		"设置 `auto` 分类器能选择的最高思考强度。选 `xhigh` 时，分类器最高只能选到次高档，只有显式指定 `ultrathink` 才能到达 `max`。选 `max` 时，如果分类器判定某一轮特别复杂，可以在支持此强度的模型上按最高档运行并计费。",
	"Classifier stops at xhigh (default)": "分类器最高只能选 `xhigh`（默认）。",
	"Classifier may resolve max where the model supports it": "模型支持时，分类器可以选择 `max`。",

	"Unexpected Stops": "意外停止检测",
	"Automatically recover when the assistant stops without a visible message. Smart also classifies text-only stops with a small model.":
		"助手停止且没有可见消息时自动尝试恢复。「智能」模式还会用小模型判断仅输出文字后停止的情况。",
	Disabled: "已禁用",
	Mechanical: "规则检测",
	"Retry stops with no visible assistant message; tool calls are excluded (default)":
		"助手停止且未输出可见消息时重试。发出了工具调用的情况不在此列（默认）。",
	Smart: "智能",
	"Mechanical + small-model classification of text-only stops": "在规则检测的基础上，用小模型判断仅输出文字后停止的情况。",
	"Kimi API Format": "Kimi API 格式",
	"API format for Kimi Code provider (auto follows live model metadata)": "Kimi Code 提供商使用的 API 格式（自动模式遵循模型的实时元数据）。",
	"Use the model's server-declared protocol": "使用服务器为该模型声明的协议。",
	"OpenAI Codex WebSockets": "OpenAI Codex 的 WebSocket 连接",
	"WebSocket policy for OpenAI Codex models only": "仅适用于 OpenAI Codex 模型的 WebSocket 连接策略。",
	"Use Codex model defaults": "使用 Codex 模型的默认设置。",
	"Disable WebSockets for OpenAI Codex models": "禁用 OpenAI Codex 模型的 WebSocket 连接。",
	"Force websockets for OpenAI Codex models": "强制为 OpenAI Codex 模型使用 WebSocket 连接。",
	"OpenAI Responses WebSockets": "OpenAI Responses 的 WebSocket 连接",
	"Opt in for catalog-supported standard Responses models; model or request false disables it":
		"为模型目录中支持此功能的标准 Responses 模型启用 WebSocket。模型或请求显式设为 `false` 时禁用。",
	"OpenAI Live Steering": "OpenAI 实时引导",
	"Deliver messages typed while a GPT-6 response streams into that response over the Codex WebSocket, instead of waiting for the next tool boundary":
		"GPT-6 正在流式回复时，通过 Codex WebSocket 立即将你发送的消息交给模型，无需等到下一次工具调用的边界。",
	"Muse Code Stored Responses": "保存 Muse Code 回复",
	"Store Muse Code results on Meta's servers so a turn whose connection drops is recovered instead of re-run. Stored runs keep prompts and outputs on Meta's side.":
		"将 Muse Code 结果保存在 Meta 的服务器上，以便连接中断后恢复当前轮次，无需重新执行。Meta 会保留这些轮次的提示词和输出。",
	"Codex Daybreak Blue": "Codex Daybreak Blue 访问",
	"Automatically request the Daybreak Blue cyber access program on ChatGPT accounts eligible for it. OpenAI may use content from Daybreak Blue sessions to improve its models. Does not cover dedicated Daybreak Blue models (gpt-daybreak-blue-*), which may still run as Daybreak sessions.":
		"符合条件的 ChatGPT 账号会自动申请使用 Daybreak Blue 网络安全访问计划。OpenAI 可能使用 Daybreak Blue 会话内容改进模型。此设置不涵盖 Daybreak Blue 专用模型（`gpt-daybreak-blue-*`），它们仍可能以 Daybreak 会话运行。",
	"Prompt Cache Retention": "提示词缓存保留时间",
	"Prompt-cache retention forwarded to providers that support it (Anthropic, Bedrock, OpenRouter, OpenAI)":
		"将提示词缓存保留时间发送给支持此设置的提供商（Anthropic、Bedrock、OpenRouter 和 OpenAI）。",
	"Provider default — Anthropic OAuth subscriber sessions default to 1h, API keys use 5m; PI_CACHE_RETENTION still applies":
		"使用提供商默认值。Anthropic 的 OAuth 订阅会话默认为 1 小时，API 密钥为 5 分钟。`PI_CACHE_RETENTION` 仍然生效。",
	"Short (5m)": "短期（5 分钟）",
	"Cheapest cache writes; pair with cache warming to keep short entries alive while idle":
		"写入缓存的成本最低。可配合缓存续期，在空闲期间延长短期缓存的有效时间。",
	"Long (1h+)": "长期（1 小时及以上）",
	"Longer TTL where supported (Anthropic/Bedrock 1h, OpenAI GPT-5.6+ Responses 12h); pricier writes, only warmed during active runs":
		"在支持时延长有效期（Anthropic 和 Bedrock 为 1 小时，OpenAI GPT-5.6+ Responses 为 12 小时）。写入费用更高，仅在任务运行期间续期。",
	"Disable prompt caching and cache-affinity routing": "关闭提示词缓存及优先命中已有缓存的路由。",
	"Cache Warming": "缓存续期",
	"Refresh the last request's prompt-cache entry shortly before it expires (Anthropic max_tokens 0 pre-warm, else a one-token replay)":
		"在上一次请求的提示词缓存即将过期时刷新它（Anthropic 使用 `max_tokens: 0` 预热，其他提供商使用仅生成一个词元的重放请求）。",
	"Disable cache warming": "关闭缓存续期。",
	Streaming: "运行期间",
	"Protect expensive prefixes during long tool executions; stops when the agent settles":
		"在工具长时间运行期间保留成本较高的提示词前缀缓存，智能体结束当前工作后停止续期。",
	Idle: "空闲",
	"Also refresh 5-minute entries between runs while the expected savings stay above the cost floor":
		"预计节省的费用高于成本下限时，也在两次运行之间续期有效期为 5 分钟的缓存。",
	"Cache Warming Strategy": "缓存续期策略",
	"How a long tool call is bridged once refreshing stops paying: compact the history before the cache expires, or let it expire":
		"设置工具长时间运行且续期不再划算时的处理方式。可以在缓存过期前压缩历史，也可以让缓存过期。",
	"Refresh while the refresh spend stays within the cheaper buy-out, then compact large prompts or let the entry expire":
		"续期费用低于替代方案时继续续期。否则压缩较大的提示词，或让缓存过期。",
	"Keep Alive": "仅续期",
	"Never compact; refresh until it stops paying": "不进行压缩，持续续期到不再划算为止。",
	Compact: "压缩",
	"Compact at the first decision once the prompt reaches the bridge-compaction threshold":
		"提示词达到缓存续期的压缩阈值后，在首次判断时立即压缩。",
	"Cache Bridge Compaction Percent": "缓存续期压缩阈值（百分比）",
	"Share of the context window a prompt must reach before a long tool call may be bridged with compaction; the lower of this and the token limit applies":
		"工具长时间运行时，提示词占上下文窗口的比例至少达到此值，才会考虑用压缩应对缓存过期。与词元数阈值相比，以较早达到的阈值为准。",
	"Cache Bridge Compaction Tokens": "缓存续期压缩阈值（词元数）",
	"Prompt tokens from which a long tool call may be bridged with compaction; the lower of this and the window percent applies":
		"工具长时间运行时，提示词的词元数至少达到此值，才会考虑用压缩应对缓存过期。与窗口占比阈值相比，以较早达到的阈值为准。",
	"50K tokens": "5 万词元",
	"100K tokens": "10 万词元",
	"150K tokens": "15 万词元",
	"200K tokens": "20 万词元",
	"300K tokens": "30 万词元",
	"Stream First Event Timeout": "流式回复首个事件超时",
	"Seconds to wait for the first model stream event; -1 uses provider/env defaults, 0 disables the watchdog":
		"等待模型发出首个流式事件的秒数。-1 使用提供商或环境变量指定的默认值，0 禁用超时检测。",
	"Use provider defaults and PI_* timeout env vars": "使用提供商默认值和 `PI_*` 超时环境变量。",
	"Disable first-event timeout": "禁用首个事件的超时限制。",
	"10 minutes": "10 分钟",
	"30 minutes": "30 分钟",
	"Stream Idle Timeout": "流式回复空闲超时",
	"Seconds a model stream may stay silent between events; -1 uses provider/env defaults, 0 disables the watchdog":
		"模型连续两次发出流式事件之间允许等待的秒数。-1 使用提供商或环境变量指定的默认值，0 禁用超时检测。",
	"Disable idle timeout": "禁用空闲超时限制。",
	"OpenRouter Routing": "OpenRouter 路由",
	"Default routing-variant suffix appended to OpenRouter model IDs (overridden when the selector already names a variant)":
		"附加到 OpenRouter 模型 ID 的默认路由后缀。如果选择器已指定路由后缀，则以选择器为准。",
	"No suffix; use OpenRouter's default routing": "不添加后缀，使用 OpenRouter 默认路由。",
	"Prioritize throughput / lowest latency": "优先考虑吞吐量或最低延迟。",
	"Prioritize cheapest available provider": "优先选择费用最低的可用提供商。",
	"Enable OpenRouter's web-search plugin": "启用 OpenRouter 的网页搜索插件。",
	"Cherry-picked high-quality providers (only defined for select models)": "使用精选的高质量提供商（仅适用于部分模型）。",
	"Fetch Provider": "网页读取服务",
	"Reader backend priority for the fetch/read URL tool": "设置获取和读取 URL 的工具优先使用哪个后端。",
	"Priority: local > parallel > firecrawl > jina": "按本地、Parallel、Firecrawl、Jina 的顺序尝试。",
	Local: "本地",
	"In-process reader engine (always available)": "使用进程内的读取引擎（始终可用）。",
	"Requires PARALLEL_API_KEY": "需要 `PARALLEL_API_KEY`。",
	"Requires FIRECRAWL_API_KEY": "需要 `FIRECRAWL_API_KEY`。",
	"Uses r.jina.ai reader (JINA_API_KEY optional)": "使用 `r.jina.ai` 读取网页（`JINA_API_KEY` 可选）。",
	"Keyless Web Services": "无需密钥的网页服务",
	"Let web search and URL reading use third-party services without your credential: keyless Parallel, Exa, Firecrawl, Keenable, and Perplexity, the Jina reader, and scraped engines (Startpage, DuckDuckGo, Ecosia, Google, Mojeek, Hacker News). Off, only services you configured run.":
		"允许网页搜索和 URL 读取使用无需提供个人凭据的第三方服务，包括免密钥的 Parallel、Exa、Firecrawl、Keenable 和 Perplexity，Jina 网页读取服务，以及通过抓取结果访问的搜索引擎（Startpage、DuckDuckGo、Ecosia、Google、Mojeek 和 Hacker News）。关闭后，仅使用你配置的服务。",

	Unset: "未设置",
	"Ask before spending; never spend without a prompt.": "使用前询问。无法询问时不使用重置次数。",
	Yes: "是",
	"Spend eligible saved resets without asking.": "直接使用符合条件的已存重置次数。",
	No: "否",
	"Never spend saved resets for this window.": "此窗口始终不使用已存重置次数。",
	"Codex Auto-Redeem Saved Resets (5h)": "Codex 自动使用已存重置次数（5 小时）",
	"Spend saved Codex resets on 5-hour-only blocks and on expiring credits whose fullest chat window is 5h. unset asks before spending and never spends without a prompt; yes spends without asking; no never spends.":
		"当仅 5 小时窗口受限，或重置次数即将过期且 5 小时是用量比例最高的聊天窗口时，使用已存的 Codex 重置次数。「未设置」会先询问，无法询问则不使用。「是」会直接使用，「否」始终不使用。",
	"Codex Auto-Redeem Saved Resets (Weekly)": "Codex 自动使用已存重置次数（每周）",
	"Spend saved Codex resets on weekly blocks and on expiring credits whose fullest chat window is weekly. A block known only from a short 429 wait needs both Codex windows. unset asks before spending and never spends without a prompt; yes spends without asking; no never spends.":
		"当每周窗口受限，或重置次数即将过期且每周窗口是用量比例最高的聊天窗口时，使用已存的 Codex 重置次数。如果只能根据短暂的 HTTP 429 等待判断受限，须允许对两个 Codex 窗口使用重置次数。「未设置」会先询问，无法询问则不使用。「是」会直接使用，「否」始终不使用。",
	"Codex Auto-Redeem Min Block": "Codex 自动重置的最短受限时间",
	"Only auto-redeem when the natural unblock — the latest reset among the exhausted 5h/weekly windows — is at least this many minutes away (don't spend a scarce credit to save a short wait). Raise it (e.g. 360) to ignore 5h-only blocks.":
		"距离自然解除限制（即配额已用尽的 5 小时或每周窗口中最晚的重置时间）至少还有这么多分钟，才会自动使用重置次数，避免为了短暂等待消耗宝贵的次数。调高此值（如 360）可跳过仅 5 小时窗口受限的情况。",
	"Codex Auto-Redeem Reserve": "Codex 自动重置预留次数",
	"Never auto-spend below this many saved resets (0 = the last credit may be spent automatically). Credits about to expire are exempt — a reserved credit that expires preserves nothing.":
		"自动使用后至少保留这么多次已存重置次数（0 表示最后一次也可自动使用）。即将过期的次数不受此限制。",
	"Codex Reset Salvage Horizon": "Codex 重置临期使用窗口",
	"With auto-redeem enabled, spend a saved Codex reset within this many hours of expiry when either chat window has meaningful usage. 0 disables early salvage; credits expiring within 5 minutes are still attempted regardless of usage.":
		"开启自动重置后，如果任一聊天窗口已有一定用量，就在离过期还有这么多小时以内时使用已存的 Codex 重置次数。0 表示不提前使用，但距离过期不足 5 分钟时，仍会尝试使用，无论已有多少用量。",
	"Codex Reset Expiry Salvage": "使用即将过期的 Codex 重置次数",
	"Spend saved Codex resets that are about to expire, even when no chat window is exhausted (a full reset forfeits any remaining weekly headroom and restarts the window). Off: auto-redeem only restores an exhausted, blocked account, and expiring credits are left to lapse, including the 5-minute last chance.":
		"即使聊天窗口配额均未用尽，也会使用即将过期的 Codex 重置次数。完整重置会放弃本周剩余额度并重新开始计时。关闭后，自动重置只会恢复已用尽配额而受限的账号，临期次数到期作废，最后 5 分钟也不尝试使用。",
	"Claude Auto-Redeem Saved Resets (5h)": "Claude 自动使用已存重置次数（5 小时）",
	"Spend Claude Cedar or Juniper resets on 5-hour-only blocks and on expiring grants whose fullest covered limit is 5h. unset asks before spending and never spends without a prompt; yes spends without asking; no never spends.":
		"当仅 5 小时窗口受限，或重置次数即将过期且它覆盖的限额中 5 小时窗口的用量比例最高时，使用 Claude Cedar 或 Juniper 重置次数。「未设置」会先询问，无法询问则不使用。「是」会直接使用，「否」始终不使用。",
	"Claude Auto-Redeem Saved Resets (Weekly)": "Claude 自动使用已存重置次数（每周）",
	"Spend Claude Cedar resets on weekly or model-scoped blocks and on expiring grants whose fullest covered limit is weekly. unset asks before spending and never spends without a prompt; yes spends without asking; no never spends.":
		"当每周窗口或特定模型受限，或重置次数即将过期且它覆盖的限额中每周窗口的用量比例最高时，使用 Claude Cedar 重置次数。「未设置」会先询问，无法询问则不使用。「是」会直接使用，「否」始终不使用。",
	"Claude Auto-Redeem Fable Resets": "Claude 自动使用 Fable 重置次数",
	"Spend Claude Fable launch resets, which restore Fable weekly usage plus the 5h window. Only this setting governs them. unset asks before spending and never spends without a prompt; yes spends without asking; no never spends.":
		"使用为 Claude Fable 上线发放的重置次数，可恢复 Fable 的每周配额以及 5 小时窗口配额。这类重置次数只受此设置控制。「未设置」会先询问，无法询问则不使用。「是」会直接使用，「否」始终不使用。",
	"Claude Auto-Redeem Min Block": "Claude 自动重置的最短受限时间",
	"Only auto-redeem when the natural unblock — the latest reset among the exhausted covered windows — is at least this many minutes away. A 5-hour-only reset is never used for a weekly or model-scoped block.":
		"距离自然解除限制（即本次重置所覆盖的已用尽窗口中最晚的重置时间）至少还有这么多分钟，才会自动使用重置次数。仅覆盖 5 小时窗口的重置不能用于每周窗口或特定模型受限的情况。",
	"Claude Auto-Redeem Reserve": "Claude 自动重置预留次数",
	"Keep at least this many Claude resets banked (0 allows the last eligible reset to be spent automatically). The reserve applies to early salvage, but not to eligible resets expiring within 5 minutes.":
		"至少保留这么多次 Claude 重置次数（0 表示最后一个符合条件的次数也可自动使用）。这一限制适用于提前使用，但符合条件且将在 5 分钟内过期的次数不受限制。",
	"Claude Reset Salvage Horizon": "Claude 重置临期使用窗口",
	"With auto-redeem enabled, use a server-selected Cedar reset within this many hours of expiry when its covered windows have meaningful usage. 0 disables early salvage; eligible Cedar or Juniper resets expiring within 5 minutes are still attempted regardless of usage or reserve. Provider limit requirements still apply.":
		"开启自动重置后，如果覆盖的窗口已有一定用量，就在离过期还有这么多小时以内时使用服务器选定的 Cedar 重置次数。0 表示不提前使用，但将在 5 分钟内过期且符合条件的 Cedar 或 Juniper 次数仍会尝试使用，不受用量或预留次数限制。仍须符合提供商的限额要求。",
	"Append-Only Context": "只追加的上下文",
	"Cache system prompt + tool specs and keep an append-only message log so provider prefix caches (DeepSeek, Xiaomi/SGLang, Anthropic) hit at maximum rate. Auto enables for known prefix-cache providers.":
		"缓存系统提示词和工具规范，且只向消息记录追加内容，以最大限度提高提供商前缀缓存的命中率（如 DeepSeek、Xiaomi/SGLang 和 Anthropic）。「自动」会为已知支持前缀缓存的提供商启用。",
	"Enable for known prefix-cache providers (recommended)": "为已知支持前缀缓存的提供商启用（推荐）。",
	"Always enable append-only context": "始终启用只追加的上下文。",
	"Disable append-only context": "禁用只追加的上下文。",

	directory: "仅当前目录",
	repo: "仓库工作树",
	off: "关闭",
	idle: "空闲",
	display: "显示器",
	system: "系统",
	suggest: "仅建议",
	on: "开启",
	escalate: "升级规划模型",
	min: "极低",
	minimal: "极低",
	low: "低",
	medium: "中",
	high: "高",
	xhigh: "超高",
	max: "最高",
	auto: "自动",
	default: "默认",
	friendly: "友好",
	pragmatic: "务实",
	none: "无",
	inherit: "继承",
	flex: "灵活",
	scale: "规模化",
	priority: "优先",
	ultrafast: "极速",
	any: "任何错误",
	"usage-limit": "仅用量受限时",
	"except-usage-limit": "用量限制以外的错误",
	confirm: "交互确认",
	"fail-closed": "停止请求",
	"cooldown-expiry": "冷却结束时",
	never: "从不",
	standard: "标准",
	mechanical: "规则检测",
	smart: "智能",
	short: "短期",
	long: "长期",
	streaming: "运行期间",
	keepalive: "仅续期",
	compact: "压缩",
	local: "本地",
	unset: "未设置",
	yes: "是",
	no: "否",
	Unlimited: "不限",
} as const;
