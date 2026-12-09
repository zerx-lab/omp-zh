export default {
	"Edit Mode": "编辑模式",
	"Select the edit tool variant (replace, patch, hashline, or apply_patch); magic takes described changes that a fast model writes; none removes the edit tool and keeps bash enabled":
		"选择 edit 工具的模式（replace、patch、hashline 或 apply_patch）。magic 让快速模型根据变更描述编写补丁。none 移除 edit 工具并保留 bash。",
	apply_patch: "应用补丁",
	hashline: "按行哈希编辑",
	patch: "补丁",
	replace: "替换",
	sloppy: "宽松编辑",
	magic: "魔法编辑",
	none: "无",
	"Magic Edit Model": "魔法编辑模型",
	"Model selector or role alias (@slow) for the model that applies magic-mode changes, empty = smol role":
		"指定应用魔法编辑变更的模型选择器或角色别名（如 @slow）。留空则使用 smol 角色。",
	"Fuzzy Match": "模糊匹配",
	"Accept high-confidence fuzzy matches for whitespace differences": "仅有空白字符差异时，接受置信度较高的模糊匹配。",
	"Fuzzy Match Threshold": "模糊匹配阈值",
	"Similarity threshold (0-1) for accepting fuzzy matches": "接受模糊匹配所需的相似度阈值（0–1）。",
	Lenient: "宽松",
	Moderate: "适中",
	Default: "默认",
	Strict: "严格",
	"Abort on Failed Preview": "预览失败时中止",
	"Abort streaming edit tool calls when patch preview fails": "补丁预览失败时，中止正在流式传输的 edit 工具调用。",
	"Recover Inline Edit Payloads": "恢复正文中的编辑指令",
	"Execute edit payloads the model emits as plain text by converting them into edit tool calls":
		"将模型误以纯文本输出的编辑指令转换成 edit 工具调用并执行。",
	"Block Auto-Generated Files": "禁止编辑自动生成的文件",
	"Prevent editing of files that appear to be auto-generated (protoc, sqlc, swagger, etc.)":
		"禁止编辑看起来由 protoc、sqlc、swagger 等工具自动生成的文件。",
	"Enforce Seen-Line Guard": "只允许以已显示的行定位编辑",
	"Reject edits anchored on lines a prior read/search never displayed in full":
		"如果编辑以此前读取或搜索时从未完整显示的行为定位基准，则拒绝该编辑。",
	"Encourage Edits": "优先使用编辑工具",
	"Require the edit tool for file edits and forbid sed/perl/python edits": "要求使用 edit 工具修改文件，禁止通过 sed、perl 或 python 修改。",
	"Record Parse Regressions": "记录编辑引入的解析错误",
	"Append full before/after source when an edit introduces an AST parse failure":
		"编辑导致 AST 解析失败时，追加记录编辑前后的完整源码。",
	"Auto-Repair Parse Regressions": "自动修复编辑引入的解析错误",
	"When an edit breaks a file's AST parse, ask the smol model to fix the broken region (validated by re-parse; falls back to a warning)":
		"编辑导致文件的 AST 解析失败时，请 smol 模型修复出错的片段，再重新解析以验证修复结果。修复失败则发出警告。",

	"Python Eval Backend": "Python Eval 后端",
	"Allow the eval tool to dispatch Python cells to the IPython kernel": "允许 eval 工具将 Python 代码单元交给 IPython 内核运行。",
	"JavaScript Eval Backend": "JavaScript Eval 后端",
	"Allow the eval tool to dispatch JavaScript cells to the in-process runtime":
		"允许 eval 工具将 JavaScript 代码单元交给进程内的运行时执行。",
	"Eval Environment Provisioning": "配置 Eval 环境",
	"Automatically create the managed JavaScript eval package environment on first install":
		"首次安装时，自动创建由 OMP 管理的 JavaScript Eval 软件包环境。",
	"Eval-Defined Tools": "通过 Eval 定义工具",
	"Let eval cells define tools (@tool in Python, tool(fn) in JS) that task, agent(), and workpool() subagents can call":
		"允许在 Eval 代码单元中定义工具（Python 用 @tool，JavaScript 用 tool(fn)），供 task、agent() 和 workpool() 启动的子代理调用。",
	"Fresh Workpool Agents": "为每个 Workpool 任务启动新子代理",
	"Spawn a new subagent for every workpool item instead of reusing workers or batching queued items":
		"为 Workpool 中的每个任务启动独立的子代理，避免复用子代理或批量处理排队的任务。",
	"Eval Auto-Background": "Eval 自动转入后台",
	"Automatically background long-running eval cells and deliver the result later": "自动将耗时较长的 Eval 代码单元转入后台，并在完成后返回结果。",
	"Python Kernel Mode": "Python 内核模式",
	"Keep the IPython kernel alive across eval calls or start fresh each time": "选择在多次 eval 调用间复用 IPython 内核，或在每次调用时启动新的内核。",
	session: "会话级",
	"per-call": "每次调用",
	"Python Interpreter": "Python 解释器",
	"Optional path to an exact Python executable. When set, automatic Python runtime discovery is skipped.":
		"可选。指定 Python 可执行文件的路径后，将跳过 Python 运行时的自动查找。",

	"Enable the bash tool for shell command execution": "启用 bash 工具以执行 Shell 命令。",
	"Allow Compound Commands": "允许复合命令",
	"Evaluate literal && chains per command; unmatched commands use normal bash approval policy and mode":
		"逐条评估用 && 直接连接的命令。未匹配规则的命令按常规 Bash 审批策略和模式处理。",
	"Bash Auto-Background": "Bash 自动转入后台",
	"Automatically background long-running bash commands and deliver the result later": "自动将耗时较长的 Bash 命令转入后台，并在完成后返回结果。",
	"Reap Background Processes": "清理后台进程",
	"Remind the agent about processes its bash calls left running (`cmd &`, `nohup`) when it stops, and kill the `&` ones at session end unless registered as services; off in non-interactive runs (print, RPC, ACP)":
		"代理停止时提醒它检查 Bash 调用留下的后台进程（`cmd &`、`nohup`）。会话结束时，终止用 `&` 启动且未注册为服务的进程。非交互模式（print、RPC、ACP）下关闭。",
	"Git Guard": "Git 保护",
	"Refuse git commands that discard or move shared work in a repository's main checkout: stash, reset --hard or to another commit, rebase/merge/pull/cherry-pick/revert (except continuing or aborting an active one), commit --amend, non-dry-run clean, and checkout/switch/restore outside a merge or rebase conflict. In a non-bare linked worktree they run, saving uncommitted changes discarded by reset/checkout/switch/restore first":
		"在仓库的主工作树中，拦截会丢弃或移动共享改动的 Git 命令，包括 stash、reset --hard 或重置到另一提交、rebase/merge/pull/cherry-pick/revert（继续或中止已经开始的操作除外）、commit --amend、真正执行清理的 clean，以及在处理合并或变基冲突以外运行 checkout/switch/restore。在非裸仓库的关联工作树中允许执行这些命令，并预先保存会被 reset/checkout/switch/restore 丢弃的未提交改动。",
	"Bash Approval Patterns": "Bash 审批规则",
	"Ordered bash command approval rules. Each item has match and approval fields; only '*' wildcards are supported.":
		"按顺序应用的 Bash 命令审批规则。每项包含 match 和 approval 字段，仅支持 * 通配符。",
	"Bash Allowed Environment Variables": "Bash 允许的环境变量",
	"Exact environment variable names allowed as leading KEY=VALUE prefixes when matching bash.patterns allow rules (no wildcards). Any value is accepted, so list only benign build/test variables; execution-altering variables (PATH, LD_PRELOAD, BASH_ENV, *_RUNNER, *_WRAPPER) allow arbitrary command execution.":
		"匹配 bash.patterns 的放行规则时，允许在命令开头以 KEY=VALUE 形式设置的确切环境变量名，不支持通配符。这些变量可以取任意值，因此只应列出无害的构建或测试变量。PATH、LD_PRELOAD、BASH_ENV、*_RUNNER、*_WRAPPER 等会改变执行行为的变量可能导致任意命令被执行。",
	"Bash Interceptor": "Bash 命令拦截",
	"Block shell commands that have dedicated tools": "拦截已有专用工具可替代的 Shell 命令。",
	"direnv Auto-Load": "direnv 自动加载",
	"Load project environment variables with the embedded direnv builtin, honoring direnv's allow and deny rules":
		"用内置的 direnv 加载项目环境变量，并遵循 direnv 的允许和拒绝规则。",
	"direnv Load Timeout (ms)": "direnv 加载超时（毫秒）",
	"Max wait for embedded .envrc evaluation (a cold devenv shell can be slow); on timeout the session runs without its exports":
		"等待内置 direnv 执行 .envrc 的最长时间（devenv Shell 冷启动可能较慢）。超时后，会话继续运行，但不会加载 .envrc 导出的变量。",
	"Shell Minimizer": "Shell 输出精简",
	"Compress verbose shell output (git, npm, cargo, etc.) before returning it to the agent":
		"将 git、npm、cargo 等命令的冗长输出精简后再返回给代理。",
	"Shell Minimizer Source Outline": "Shell 源码大纲模式",
	"Source outline mode for cat/read of source files: default or aggressive": "用 cat 或 read 读取源码文件时，可选择默认或激进的大纲模式。",
	default: "默认",
	aggressive: "激进",

	TTSR: "TTSR",
	"Interrupt the agent mid-stream when output matches rule patterns (Time-Traveling Stream Rules)":
		"当流式输出匹配规则模式时，立即中断代理（TTSR，时光回溯流规则）。",
	"Judged Rules": "模型判定规则",
	"Ask the judge model role each `question` rule about completed replies, reasoning, and tool calls; a yes injects the rule as a warning":
		"让 judge 模型角色根据已完成的回复、推理和工具调用，逐条回答 `question` 规则中的问题。回答为是时，将该规则作为警告注入对话。",
	Auto: "自动",
	"Judge only when the judge role resolves to a native TypeSafe jev model": "仅当 judge 角色使用原生 TypeSafe jev 模型时进行判定。",
	On: "开启",
	"Always judge, whichever model the judge role resolves to": "无论 judge 角色使用哪个模型，都进行判定。",
	Off: "关闭",
	"Never judge; question rules stay inactive": "从不进行判定，question 规则不会生效。",
	"TTSR Context Mode": "TTSR 上下文模式",
	"What to do with partial output when TTSR triggers": "选择 TTSR 触发时如何处理已生成的部分输出。",
	discard: "丢弃",
	keep: "保留",
	"TTSR Interrupt Mode": "TTSR 中断模式",
	"When to interrupt mid-stream vs inject warning after completion": "决定何时中断流式输出，何时等输出完成后再注入警告。",
	always: "始终",
	"Interrupt on prose and tool streams": "回复、推理或工具调用流匹配时均会中断。",
	"prose-only": "仅回复和推理",
	"Interrupt only on reply/thinking matches": "仅在回复或推理匹配时中断。",
	"tool-only": "仅工具调用",
	"Interrupt only on tool-call argument matches": "仅在工具调用参数匹配时中断。",
	never: "从不",
	"Never interrupt; inject warning after completion": "不中断输出，完成后再注入警告。",
	"TTSR Repeat Mode": "TTSR 重复触发模式",
	"How rules can repeat: once per session or after a message gap": "选择每条规则在每个会话中仅触发一次，或间隔一定数量的消息后可以再次触发。",
	once: "仅一次",
	"after-gap": "间隔后可重复",
	"TTSR Repeat Gap": "TTSR 重复触发间隔",
	"Messages before a rule can trigger again": "规则再次触发前需间隔的消息数。",
	"5 messages": "5 条消息",
	"10 messages": "10 条消息",
	"15 messages": "15 条消息",
	"20 messages": "20 条消息",
	"30 messages": "30 条消息",
	"Built-in Rules": "内置规则",
	"Load the default rules shipped with the agent (override individually with ttsr.disabledRules)":
		"加载代理自带的默认规则。可通过 ttsr.disabledRules 逐条禁用。",
	"Disabled Rules": "已禁用的规则",
	"Rule names to ignore entirely (applies to bundled defaults and your own rules)": "填写要完全忽略的规则名称，内置规则和自定义规则均适用。",

	"Skill Registry": "技能注册中心",
	"Skillshare registry used by `omp skill` to install, search, and publish skills (https://host[:port])":
		"`omp skill` 用于安装、搜索和发布技能的 Skillshare 注册中心（https://host[:port]）。",
	"Skill Commands": "技能命令",
	"Register skills as /skill:name commands": "将技能注册为 /skill:name 命令。",
	"Claude Project Commands": "Claude 项目命令",
	"Load commands from .claude/commands/": "从 .claude/commands/ 加载命令。",
	"OpenCode Project Commands": "OpenCode 项目命令",
	"Load commands from .opencode/commands/": "从 .opencode/commands/ 加载命令。",
	"Tool Call Handler Timeout (ms)": "工具调用处理超时（毫秒）",
	"Positive finite active-work timeout for extension tool_call handlers; invalid values use 30000ms, and time awaiting OMP-owned dialogs does not count":
		"扩展的 tool_call 处理程序实际执行的最长时间，须为有限正数。无效值按 30,000 毫秒处理，等待 OMP 自身对话框的时间不计入。",
	"Extension Mode Control": "允许扩展切换模式",
	"Let extensions enter and exit plan, vibe, goal, and loop modes via ctx.sessionModes.set(); reading mode state stays available":
		"允许扩展通过 ctx.sessionModes.set() 进入或退出计划、Vibe、目标和循环模式。扩展始终可以读取模式状态。",
	"Extension Reply Renderers": "扩展渲染助手回复",
	"Let extensions change how assistant replies are drawn, redraw a reply in place, and receive clicks on their own links; the session, exports and model context keep the reply as written":
		"允许扩展自定义助手回复的显示方式、原地重绘回复，以及处理自身链接的点击。会话、导出数据和模型上下文仍保留回复原文。",
	"Extension Transcript Presenters": "扩展控制对话记录显示",
	"Let extensions draw transcript blocks such as tool calls in full, as one compact row, or hidden; the session, exports and model context are unchanged":
		"允许扩展完整显示工具调用等对话记录块、将其折叠成一行或隐藏。会话、导出数据和模型上下文均不受影响。",

	"Language-server integration: the lsp tool, diagnostics on write/edit, and format on write (--no-lsp disables for the run)":
		"集成语言服务器，提供 lsp 工具、写入或编辑后的诊断，以及写入后的格式化。使用 --no-lsp 可在本次运行中禁用。",
	"Lazy LSP Startup": "按需启动语言服务器",
	"Start language servers on first use (lsp tool or editing a matching file type) instead of at session startup":
		"首次使用 lsp 工具或编辑匹配类型的文件时才启动语言服务器。",
	"Shared Language Servers": "共享语言服务器",
	"Start language servers through the per-project daemon broker. Each connection gets its own server. While another omp instance in the project is running, a released server stays warm and the next connection reuses it instead of cold-starting (falls back to private servers when unavailable)":
		"通过项目守护进程启动语言服务器，每个连接独占一个服务器。只要项目中仍有其他 omp 实例在运行，已释放的服务器就会保持就绪，供下个连接复用。共享服务不可用时则启动独立服务器。",
	"Project LSP Config": "项目 LSP 配置",
	"Load language-server definitions from the project (lsp.json/.lsp.* in the working directory, lsp.* under .omp/, .claude/ and other project config dirs, project-scoped plugins). Off: only user-level config applies. Project settings cannot set this":
		"从项目加载语言服务器定义，包括工作目录中的 lsp.json 或 .lsp.*、.omp/、.claude/ 等项目配置目录中的 lsp.*，以及项目级插件。关闭后仅应用用户级配置。此项无法在项目设置中更改。",
	"Project-Local LSP Binaries": "项目本地的 LSP 可执行文件",
	"Prefer language-server binaries from project directories (node_modules/.bin, .venv/bin, venv/bin, vendor/bundle/bin, bin, …) over PATH. Off: servers resolve from PATH only. Project settings cannot set this":
		"优先从 node_modules/.bin、.venv/bin、venv/bin、vendor/bundle/bin、bin 等项目目录查找语言服务器可执行文件。关闭后仅在 PATH 中查找。此项无法在项目设置中更改。",
	"Workspace Diagnostics": "工作区诊断",
	"Let lsp diagnostics with file \"*\" run the project's checkers (cargo check, npx tsc --noEmit, go build, pyright), which execute project-controlled code and config. Project settings cannot set this":
		"允许 lsp diagnostics 在 file 参数为 \"*\" 时运行项目的检查工具（cargo check、npx tsc --noEmit、go build、pyright）。这些工具会执行由项目控制的代码并加载其配置。此项无法在项目设置中更改。",
	"Format on Write": "写入后格式化",
	"Automatically format code files using LSP after writing": "写入代码文件后，自动通过 LSP 格式化。",
	"Diagnostics on Write": "写入后诊断",
	"Return LSP diagnostics after writing code files": "写入代码文件后返回 LSP 诊断结果。",
	"Diagnostics on Edit": "编辑后诊断",
	"Return LSP diagnostics after editing code files": "编辑代码文件后返回 LSP 诊断结果。",
	"Deduplicate Diagnostics": "诊断结果去重",
	"Suppress post-edit LSP diagnostics already shown for a file; only surface new or changed ones":
		"文件编辑后，仅显示新增或有变化的 LSP 诊断结果。",
	"Request Timeout": "请求超时",
	"Seconds to wait for a language server's diagnostics, hover and other answers when the agent sets no timeout; late post-edit diagnostics wait at least this long. Raise it for servers that are slow on a cold start. The lsp tool's timeout argument can still raise or lower it per call":
		"代理未指定超时时，等待语言服务器返回诊断、悬停信息等响应的秒数。编辑后延迟返回的诊断至少等待这么久。服务器冷启动较慢时可调高此值，也可以通过 lsp 工具的 timeout 参数单次调节。",
	"10 seconds": "10 秒",
	"20 seconds": "20 秒",
	"30 seconds": "30 秒",
	"1 minute": "1 分钟",
	"2 minutes": "2 分钟",
	"5 minutes": "5 分钟",

	"MCP Project Config": "项目 MCP 配置",
	"Load .mcp.json/mcp.json from project root": "从项目根目录加载 .mcp.json 或 mcp.json。",
	"MCP Startup Window": "MCP 启动等待时间",
	"Wait this many milliseconds for initial MCP tool discovery; 0 waits until connections settle":
		"等待首次发现 MCP 工具的毫秒数。设为 0 会一直等到所有连接结束建立过程。",
	"Shared MCP Servers": "共享 MCP 服务器",
	"Run MCP servers through the daemon so every omp instance shares one process per server and a cached tool catalog. Servers that hold a session keep one process per instance (falls back to private servers when unavailable)":
		"通过守护进程运行 MCP 服务器，让所有 omp 实例共享每台服务器的进程和缓存的工具目录。需要保持会话的服务器仍为每个实例保留独立进程。共享服务不可用时则启动独立服务器。",
	"MCP Idle Stop": "MCP 空闲停机",
	"Stop a shared MCP server after this many minutes without use; it restarts on the next request":
		"共享 MCP 服务器达到设定的空闲分钟数后自动停止，下次收到请求时重新启动。",
	"MCP Eval Namespaces": "MCP Eval 命名空间",
	"Expose each MCP server as an eval global (github.create_issue(...)) instead of top-level tools or tool commands":
		"将每个 MCP 服务器作为 Eval 的全局对象提供，例如 github.create_issue(...)，并省去顶层工具和工具命令。",
	"MCP Built-in Transforms": "MCP 内置替代规则",
	"Skip recognized MCP servers that omp's own tools replace (Codex's node_repl while eval runs JavaScript)":
		"跳过已识别且可被 OMP 自带工具替代的 MCP 服务器。例如 eval 支持执行 JavaScript 时，跳过 Codex 的 node_repl。",
	"MCP Markdown Results": "MCP Markdown 结果",
	"Render non-JSON MCP text results as Markdown in the transcript": "在对话记录中将非 JSON 格式的 MCP 文本结果渲染为 Markdown。",
	"MCP Update Injection": "注入 MCP 资源更新",
	"Inject MCP resource updates into the agent conversation": "将 MCP 资源更新注入代理对话。",
	"MCP Notification Debounce": "MCP 通知防抖",
	"Debounce window in milliseconds for MCP resource updates before injecting them into the conversation":
		"将 MCP 资源更新注入对话前的防抖窗口，单位为毫秒。",

	"Plan Mode": "计划模式",
	"Enable plan mode for read-only exploration and planning before execution": "启用计划模式，以便在执行前进行只读探索并制定计划。",
	"Start in Plan Mode": "以计划模式启动",
	"Automatically enter plan mode at the start of every new session": "每次新建会话时自动进入计划模式。",
	"Autosave Plans": "自动保存计划",
	"Automatically save approved plans to disk when plan mode completes": "计划模式结束时，将已批准的计划自动保存到磁盘。",
	"Autosave Directory": "自动保存目录",
	"Directory for autosaved plans. Supports ~, absolute, and cwd-relative paths. Empty uses <project>/.omp/plans/.":
		"自动保存计划的目录。支持 ~、绝对路径以及相对于当前工作目录的路径。留空则使用 <project>/.omp/plans/。",

	"Hide Secrets": "隐藏密钥和凭据",
	"auto: obfuscate pasted and @s: secrets; on: also scan env vars, secrets.yml, and built-in credential patterns; off: disabled":
		"自动：遮蔽粘贴的秘密信息和用 @s: 引用的秘密信息。开启：还会扫描环境变量、secrets.yml 并匹配内置凭据模式。关闭：禁用此功能。",
	auto: "自动",
	on: "开启",
	off: "关闭",

	"Sharpshooter Model": "Sharpshooter 模型",
	"Model selector for extraction/consolidation, empty = smol role": "指定用于提取和整合的模型。留空则使用 smol 角色。",

	"Spotlight Experiment": "Spotlight 实验",
	"Shape tool output and rank find results with Stencil Spotlight, and log each shaped result to the session":
		"调整工具输出的呈现内容，通过 Stencil Spotlight 排序 find 结果，并将每条处理后的结果记入会话。",

	"SSH Multiplexing": "SSH 连接复用",
	"Share one OpenSSH ControlMaster connection per host for ssh:// reads, writes and probes. Disable to pass no ControlMaster/ControlPath/ControlPersist options, so ssh_config (or an ssh wrapper) applies unmodified and every call opens its own connection.":
		"对同一主机的 ssh:// 读取、写入和探测复用同一条 OpenSSH ControlMaster 连接。关闭后不传入 ControlMaster、ControlPath 和 ControlPersist 参数，直接沿用 ssh_config 或 SSH 封装脚本的配置，每次调用单独建立连接。",

	"Stream Server": "直播服务器",
	"Live stream server used by `omp stream` (https://host[:port]); viewers watch at <base>/<your Stencil username>":
		"`omp stream` 使用的直播服务器（https://host[:port]）。观众可通过 <服务器基础地址>/<你的 Stencil 用户名> 观看。",
	"Extra Redaction Patterns": "额外的脱敏规则",
	"Additional regular expressions redacted from every streamed row, on top of env/secrets.yml values and built-in credential shapes":
		"除环境变量、secrets.yml 中的值和内置凭据模式外，每条直播输出还会遮蔽匹配这些正则表达式的内容。",

	"Speech-to-Text": "语音转文字",
	"Enable speech-to-text input via microphone": "启用通过麦克风的语音转文字输入。",
	"Speech-to-Text Submit Trigger": "语音输入提交条件",
	"Choose when speech dictation automatically submits: Never, Release (2+ words), Release with complete sentence, or When I Say Submit.":
		"选择何时自动提交语音输入：从不、松开时（至少 2 个词）、松开时且句子完整，或说出 Submit 时。",
	Never: "从不",
	"Never automatically submit; insert dictation and remain in editor.": "从不自动提交。转写文本插入编辑器后继续停留在编辑器中。",
	Release: "松开时",
	"Submit on release if the utterance has 2+ words to avoid accidental sends.":
		"松开语音输入键时提交。为避免误发送，转写内容须包含至少 2 个以空白分隔的词。",
	"Release with complete sentence": "松开时且句子完整",
	"Submit on release if the utterance ends with sentence-terminal punctuation (. ? ! etc.).":
		"松开语音输入键时，如果转写内容以句末标点（如句号、问号、感叹号）结尾，则提交。",
	"When I Say Submit": "说出 Submit 时",
	"Submit if the utterance ends with a word containing 'submit' (strips that word before submitting).":
		"如果转写内容的最后一个词包含 submit，就移除该词并提交。",

	"Local TTS Voice": "本地 TTS 音色",
	"Phonon voice used by the local TTS backend (American/British, female/male)":
		"本地 TTS 后端使用的 Phonon 音色，可选择美式或英式英语的女声和男声。",
	"Harper (American female)": "Harper（美式英语女声）",
	"Hadley (American female)": "Hadley（美式英语女声）",
	"Delia (American female)": "Delia（美式英语女声）",
	"Everly (American female)": "Everly（美式英语女声）",
	"Easton (American male)": "Easton（美式英语男声）",
	"Preston (American male)": "Preston（美式英语男声）",
	"Miles (American male)": "Miles（美式英语男声）",
	"Trevor (American male)": "Trevor（美式英语男声）",
	"Maeve (British female)": "Maeve（英式英语女声）",
	"Bryony (British female)": "Bryony（英式英语女声）",
	"Edwin (British male)": "Edwin（英式英语男声）",
	"Hugh (British male)": "Hugh（英式英语男声）",
	"Local TTS Speed": "本地 TTS 语速",
	"Speaking rate of the local TTS backend (tts tool, omp say). 1 = normal; clamped to 0.8–1.3":
		"本地 TTS 后端的语速（适用于 tts 工具和 omp say）。1 为正常语速，取值限制在 0.8–1.3。",
	"1× (normal)": "1×（正常）",
	"Speech Vocalization": "语音朗读",
	"Speak the assistant's output aloud through the speakers as it streams": "通过扬声器实时朗读助手的输出。",
	"Cloud Speech Vocalization": "云端语音朗读",
	"Vocalize through the configured cloud speech models (openai-speech/xai-tts) in modelRoles.speech and its fallbacks, sending each spoken segment to that endpoint. Off keeps vocalization on local Phonon":
		"使用 modelRoles.speech 配置的云端语音模型（openai-speech 或 xai-tts）及其备用模型，将待朗读的每段内容发送到对应端点。关闭后使用本地 Phonon。",
	"Speech Vocalization Mode": "语音朗读模式",
	"What to speak: all = assistant messages + thinking; assistant = messages only; yield = only the final message at turn end":
		"选择朗读范围：全部（助手消息和推理）、仅助手消息，或仅每轮结束时的最后一条消息。",
	"All (messages + thinking)": "全部（消息和推理）",
	"Assistant messages": "助手消息",
	"Final message only": "仅最后一条消息",
	"Enhanced Speech Rewriting": "增强朗读文本改写",
	"Rewrite assistant output into natural spoken prose with the tiny/smol model before synthesis (describes code, drops links and markdown). Falls back to mechanical cleanup on failure":
		"合成语音前，使用 tiny/smol 模型将助手输出改写为自然口语，把代码转成文字描述并去掉链接和 Markdown 格式。改写失败时改用规则清理文本。",
	"Speech Vocalization Voice": "语音朗读音色",
	"Phonon voice used when speaking the assistant's output aloud": "朗读助手输出时使用的 Phonon 音色。",
	"Speech Vocalization Speed": "语音朗读语速",
	"Speaking rate when reading the assistant's output aloud. 1 = normal; clamped to 0.8–1.3":
		"朗读助手输出时的语速。1 为正常语速，取值限制在 0.8–1.3。",

	"Title Icons": "标题图标",
	"Icon and short code that head new generated or /rename session titles": "设置自动生成或通过 /rename 重命名的会话标题前的图标和短代码。",
	"Nerd Font + Emoji": "Nerd Font + 表情符号",
	"Nerd Font glyph where the Nerd Font symbol preset renders it, else the emoji (default)":
		"Nerd Font 符号预设可显示该字形时使用 Nerd Font，否则使用表情符号（默认）。",
	Emoji: "表情符号",
	"Always the emoji": "始终使用表情符号。",
	Boring: "纯文本",
	"Plain title: no icon or code": "标题不显示图标或短代码。",
	"Title Generator": "标题生成器",
	"What names an untitled session from the user's messages": "选择如何根据用户消息为未命名的会话生成标题。",
	Fork: "分支生成",
	"A side turn of the reply on the session's model: reads its prompt cache, adds the card icon (default)":
		"用会话模型在独立的分支轮次生成标题，复用提示词缓存并添加卡片图标（默认）。",
	Tiny: "轻量生成",
	"The title model role only; plain titles without a card": "仅使用 title 模型角色生成纯文本标题，不附带卡片。",
	"Refresh Title on Replan": "重新规划时刷新标题",
	"Refresh generated session titles after todo init replans unless the title was set by the user":
		"通过 todo init 重新规划后刷新自动生成的会话标题。用户手动设置的标题会保留。",
	"Refresh Title After Prompts": "按提示次数刷新标题",
	"Every this many operator prompts, ask the judge model whether a generated session title still fits the conversation, and regenerate it if not":
		"每收到指定次数的用户提示，就让 judge 模型判断自动生成的会话标题是否仍贴合对话。若不贴合，则重新生成。",
	"Every prompt": "每次提示",
	"Every 3 prompts": "每 3 次提示",
	"Every 5 prompts": "每 5 次提示",
	"Every 10 prompts": "每 10 次提示",

	"Enable the Exa web search provider": "启用 Exa 网页搜索服务。",
	"Exa Search Mode": "Exa 搜索模式",
	"How Exa searches with an API key": "设置使用 API 密钥时的 Exa 搜索方式。",
	Lite: "精简",
	"Low-latency search with query-relevant highlights as snippets": "低延迟搜索，将与查询相关的摘录用作结果片段。",
	Full: "完整",
	"Auto search with per-result summaries and a synthesized answer; Exa bills each summary":
		"使用自动搜索，为每条结果生成摘要并综合给出答案。Exa 对每条摘要单独计费。",
	"Exa Search Delay": "Exa 搜索间隔",
	"Minimum delay between Exa web search requests in milliseconds; set 0 to disable pacing":
		"两次 Exa 网页搜索请求之间的最短间隔，单位为毫秒。设为 0 则取消间隔限制。",
	"SearXNG Endpoint": "SearXNG 端点",
	"Base URL of a self-hosted SearXNG instance used for web search": "用于网页搜索的自托管 SearXNG 实例的基础 URL。",

	"OTLP Telemetry Export": "OTLP 遥测导出",
	"Allow OMP to export traces, logs, and metrics using OTEL_* endpoints. Changes take effect on the next launch.":
		"允许 OMP 通过 OTEL_* 配置的端点导出追踪数据、日志和指标。更改将在下次启动时生效。",
} as const;
