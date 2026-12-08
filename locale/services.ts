export default {
	// Advisor
	"Enable Advisor": "启用顾问",
	"Pair a second model (assigned to the 'advisor' role) that passively reviews each turn and injects notes.":
		"配对一个担任 advisor 角色的辅助模型，让它在后台审阅每轮交互并插入意见。",
	"Advisor Sync Backlog": "顾问积压同步",
	"Pause main agent until advisor backlog falls below threshold. Numeric values cap wait at 30 seconds; strict waits for all scheduled reviews without a wall-clock cap. Off disables catch-up delays. Abort, failure, and disposal release waits.":
		"暂停主智能体，直到顾问的待审数量低于阈值。选择数字时最多等待 30 秒。严格模式会等待所有已排定的审阅完成，不限制等待时长。关闭后不再等待顾问追上进度。中止、失败或释放资源时会结束等待。",
	"off": "关闭",
	"strict": "严格",
	"Advisor Immune Turns": "顾问打断冷却轮数",
	"After an advisor concern or blocker interrupts, route further concerns as non-interrupting asides for this many primary turns. Blockers are exempt from the cooldown.":
		"顾问因疑虑或阻塞问题打断主智能体后，在接下来的指定轮数内，新的疑虑只作为旁注显示，不再打断。阻塞问题不受冷却限制。",
	"0 steps": "0 步",
	"No cooldown.": "无冷却。",
	"1 step": "1 步",
	"2 steps": "2 步",
	"3 steps": "3 步",
	"Default.": "默认。",
	"4 steps": "4 步",
	"5 steps": "5 步",
	"Advisor Continue Severity": "顾问唤醒严重程度",
	"Minimum severity of an advisor note that wakes the agent after it finished with a final answer. Lower-severity notes stay as a card at the end of the transcript and reach the agent with your next message.":
		"智能体给出最终答复后，能将其唤醒的顾问意见的最低严重程度。级别较低的意见会以卡片形式留在对话记录末尾，并随你的下一条消息发给智能体。",
	"Nit": "小问题",
	"Every note continues the run.": "所有意见都会让智能体继续运行。",
	"Concern": "疑虑",
	"Concerns and blockers continue the run. Default.": "疑虑和阻塞问题会让智能体继续运行。默认。",
	"Blocker": "阻塞问题",
	"Only blockers continue the run.": "只有阻塞问题会让智能体继续运行。",
	"Advisor Review Mode": "顾问审阅模式",
	"Default advisor cadence when no WATCHDOG.yml roster is present. turn reviews every primary turn; agent-end reviews only final yields.":
		"没有 WATCHDOG.yml 顾问名单时的默认审阅时机。turn 在主智能体的每轮交互中审阅，agent-end 只在主智能体给出最终答复时审阅。",
	"Every turn": "每轮",
	"Review every primary update (tool-call round).": "审阅主智能体的每次更新（每轮工具调用）。",
	"Agent end": "智能体结束时",
	"Review only at final yields (once per run).": "只审阅最终答复（每次运行一次）。",
	"Advisor Review Interval": "顾问审阅间隔",
	"Default advisor cadence when no WATCHDOG.yml roster is present: review every Nth eligible primary update. 1 = every update. Skipped updates are sent with the next scheduled review.":
		"没有 WATCHDOG.yml 顾问名单时，对主智能体每 N 次符合条件的更新审阅一次。设为 1 时每次都审阅。跳过的更新会在下次审阅时一并发送。",
	"Every eligible update": "每次符合条件的更新",
	"Every 2nd": "每 2 次",
	"Every 3rd": "每 3 次",
	"Every 5th": "每 5 次",
	"Every 10th": "每 10 次",
	"Advisor Max Notes Per Update": "顾问每次更新的意见上限",
	"Maximum non-blocker advice notes accepted per advisor prompt update (1–32; UI offers 1–5 quick picks). Blockers are exempt.":
		"顾问每次收到提示更新时可提交的非阻塞意见上限（1–32，界面提供 1–5 的快捷选项）。阻塞问题不受限制。",
	"1 note": "1 条意见",
	"Anti-flood (strict).": "严格限制意见数量。",
	"2 notes": "2 条意见",
	"3 notes": "3 条意见",
	"4 notes": "4 条意见",
	"Frontier reasoning models. Default.": "适用于前沿推理模型。默认。",
	"5 notes": "5 条意见",
	"Advisor Evict Stale Results": "清理顾问的旧结果",
	"Before each review, replace the advisor's read/grep/glob output from older reviews with a short placeholder. The latest review is kept.":
		"每次审阅前，用简短的占位文本替换顾问以往审阅中的 read、grep 和 glob 输出。保留最近一次审阅的输出。",

	// Auto-Learn
	"Auto-Learn (experimental)": "自动学习（实验性）",
	"After the agent stops, nudge it to capture lessons to memory and create/enhance isolated managed skills":
		"智能体停止后，提醒它把经验写入记忆，并创建或完善独立的托管技能。",
	"Auto-run capture at stop": "停止时自动记录经验",
	"When on, auto-run one private capture turn at stop (uses extra tokens). When off, only standing auto-learn guidance remains.":
		"开启后，停止时自动运行一轮私下的经验记录（会额外消耗 token）。关闭后，只保留常驻的自动学习指引。",

	// Binary Ninja, Ghidra, IDA Pro, and disassembly
	"Binary Ninja Install Dir": "Binary Ninja 安装目录",
	"Directory containing the Binary Ninja core library, or the macOS .app bundle; empty uses $BN_INSTALL_DIR, the lastrun file in the Binary Ninja user folder, then the default install locations":
		"包含 Binary Ninja 核心库的目录，或 macOS 的 .app 应用包。留空时依次查找 $BN_INSTALL_DIR、Binary Ninja 用户目录下的 lastrun 文件和默认安装位置。",
	"Binary Ninja Python": "Binary Ninja 的 Python 解释器",
	"Python 3 interpreter that can load the Binary Ninja API from the install's python directory; empty auto-detects":
		"能从安装目录下的 python 目录加载 Binary Ninja API 的 Python 3 解释器。留空时自动检测。",
	"Ghidra Install Dir": "Ghidra 安装目录",
	"Ghidra 12+ install directory (contains Ghidra/application.properties); empty uses $GHIDRA_INSTALL_DIR, Homebrew, else a managed download under ~/.omp/ghidra":
		"Ghidra 12 或更高版本的安装目录（包含 Ghidra/application.properties）。留空时依次查找 $GHIDRA_INSTALL_DIR 和 Homebrew 安装，均未找到则自动下载到 ~/.omp/ghidra。",
	"Ghidra Python": "Ghidra 的 Python 解释器",
	"Python interpreter that can import pyghidra; empty uses a managed venv built from the install's bundled wheels":
		"能导入 pyghidra 的 Python 解释器。留空时使用由安装包自带的 wheel 构建的托管虚拟环境。",
	"IDA Python": "IDA 的 Python 解释器",
	"Python interpreter that can import ida_domain and idapro; empty auto-detects":
		"能导入 ida_domain 和 idapro 的 Python 解释器。留空时自动检测。",
	"IDA Install Dir": "IDA 安装目录",
	"Directory containing libidalib, exported as IDADIR; empty auto-detects ($IDADIR, ida-config.json, standard install paths)":
		"包含 libidalib 的目录，将导出为 IDADIR。留空时自动查找（$IDADIR、ida-config.json、标准安装路径）。",
	"Disassembler": "反汇编器",
	"Backend for analysis selectors in read and eval's dsm namespace; bare executable reads show metadata only. Auto uses IDA Pro when installed, else Ghidra (downloaded on first analysis); Binary Ninja is used only when selected":
		"read 的分析选择器和 eval 的 dsm 命名空间所用的后端。直接读取可执行文件时只显示元数据。自动模式优先使用已安装的 IDA Pro，否则使用 Ghidra（首次分析时下载）。Binary Ninja 需要手动选择。",
	"Auto": "自动",
	"IDA Pro when an install with idalib is found, otherwise Ghidra; never Binary Ninja":
		"检测到含 idalib 的安装时使用 IDA Pro，否则使用 Ghidra。不会自动选择 Binary Ninja。",
	"Ghidra via PyGhidra; provisions Ghidra 12.2, a JDK 25 and PyGhidra on first analysis when not installed":
		"通过 PyGhidra 使用 Ghidra。首次分析时自动安装缺少的组件（Ghidra 12.2、JDK 25 和 PyGhidra）。",
	"IDA Pro via idalib; analysis disabled when no install is found":
		"通过 idalib 使用 IDA Pro。找不到安装时禁用分析。",
	"Binary Ninja via its headless Python API (needs a headless-capable licence); never chosen by Auto; analysis disabled when no install is found":
		"通过 Binary Ninja 的无界面 Python API 分析（需要支持无界面运行的许可证）。自动模式不会选择此项。找不到安装时禁用分析。",
	"None": "无",
	"Executable metadata only; analysis disabled": "只显示可执行文件的元数据，禁用分析。",
	"Max Open Databases": "同时打开的数据库上限",
	"Most databases open at once per project (each is a disasm unit in omp ps, labelled with its backend and binary); opening another evicts an unreferenced idle one. Close retained dsm handles when done":
		"每个项目能同时打开的数据库数量上限。在 omp ps 中，每个数据库显示为一个 disasm 单元，标有后端和二进制文件。达到上限时，再打开一个会关闭一个无引用的空闲数据库。用完后请关闭仍持有的 dsm 句柄。",
	"Idle Close Timeout": "空闲关闭超时",
	"Save and close unreferenced databases idle longer than this many seconds (0 = never); retained dsm handles stay open. The exec namespace resets on reopen":
		"无引用的数据库空闲超过指定秒数后会保存并关闭（0 表示永不自动关闭）。仍有 dsm 句柄持有的数据库保持打开。重新打开时会重置 exec 命名空间。",
	"Never": "从不",
	"5 minutes": "5 分钟",
	"15 minutes": "15 分钟",
	"30 minutes": "30 分钟",
	"1 hour": "1 小时",

	// Image URL backends
	"Serve Images as URLs": "通过 URL 提供图片",
	"Publish outgoing images through the configured backend chain and send URL-fetching providers short URLs instead of inline base64. Falls back to inline automatically when every backend or a provider fetch fails":
		"按配置的后端顺序发布要发送的图片，向支持 URL 读取的提供商发送短链接。所有后端均失败或提供商无法获取图片时，自动改用内联 Base64。",
	"Image URL Backends": "图片 URL 后端",
	"Ordered destinations tried when publishing images for provider access": "按顺序尝试这些发布目标，让提供商访问图片。",
	"Image Upload Command": "图片上传命令",
	"Argv template for the command backend; {file} is the image path, {mime}/{ext} optional. The last URL printed on stdout is used (e.g. pasta -b -f {file})":
		"命令后端的参数模板。{file} 是图片路径，{mime} 和 {ext} 可选。使用标准输出中的最后一个 URL（例如 pasta -b -f {file}）。",
	"Image URL Public Base": "图片 URL 的公开基址",
	"Externally reachable base URL fronting the blob server (required for ssh, optional for direct)":
		"可从外部访问的文件服务器基址（ssh 后端必填，direct 后端选填）。",
	"Image URL Lifetime (hours)": "图片 URL 有效期（小时）",
	"Serving window for locally hosted image URLs, measured from the last time a conversation sent them; resuming a conversation re-arms the window at the same link. 0 keeps links alive while the broker runs":
		"本地托管的图片 URL 从最近一次在会话中发送起计算有效期。恢复会话时，原链接的有效期重新计时。设为 0 时，只要中转服务在运行，链接就一直有效。",
	"Image URL Bind Host": "图片服务绑定地址",
	"Host the blob server binds to; loopback for tunnels, 0.0.0.0 for direct serving":
		"文件服务器绑定的主机地址。通过隧道访问时使用环回地址，直接提供服务时使用 0.0.0.0。",
	"Image URL SSH Target": "图片服务的 SSH 目标",
	"user@host destination for the ssh reverse forward": "SSH 反向端口转发的目标，格式为 user@host。",
	"Image URL SSH Remote Port": "图片服务的 SSH 远程端口",
	"Remote listen port of the ssh reverse forward that your web server proxies to":
		"SSH 反向端口转发在远端监听的端口，也是 Web 服务器的反向代理目标端口。",
	"Uploads require either an Imgur access token or client ID.": "上传需要 Imgur 访问令牌或客户端 ID。",
	"The API requires a paid subscription.": "使用此 API 需要付费订阅。",
	"image-host": "图片托管",
	"self-hosted": "自行托管",
	"cloud-files": "云端文件",
	"file-transfer": "文件传输",
	"puush-compatible endpoint": "puush 兼容端点",
	"The public service is defunct; a replacement endpoint is required.": "公共服务已停运，需要提供替代端点。",
	"s3": "S3",
	"object-storage": "对象存储",
	"Configure either native B2 application keys or S3-compatible access keys.": "请配置 B2 原生应用密钥或兼容 S3 的访问密钥。",
	"webdav": "WebDAV",
	"MediaFire-compatible endpoint": "MediaFire 兼容端点",
	"The public API is deprecated; a replacement endpoint is required.": "公共 API 已弃用，需要提供替代端点。",
	"SendSpace-compatible endpoint": "SendSpace 兼容端点",
	"The public discovery API is deprecated; a replacement endpoint is required.": "公共发现 API 已弃用，需要提供替代端点。",
	"Hostr-compatible endpoint": "Hostr 兼容端点",
	"The public service is offline; a replacement endpoint is required.": "公共服务已下线，需要提供替代端点。",
	"Lambda-compatible endpoint": "Lambda 兼容端点",
	"pomf": "Pomf",
	"Public uploads expire after approximately three hours.": "公开上传的文件约三小时后过期。",
	"file-host": "文件托管",
	"LobFile-compatible endpoint": "LobFile 兼容端点",
	"transfer.sh-compatible endpoint": "transfer.sh 兼容端点",
	"The defunct public endpoint is blocked; a self-hosted replacement is required.":
		"已停运的公共端点已被屏蔽，需要自行托管替代服务。",
	"Shared folder": "共享文件夹",
	"filesystem": "文件系统",
	"anonymous-host": "匿名托管",
	"Uploads are temporary.": "上传的文件仅临时保留。",
	"Public uploads expire after a retention window determined by file size.": "公开上传的文件将在保留期结束后过期，保留期取决于文件大小。",
	"Public uploads are temporary.": "公开上传的文件仅临时保留。",
	"messaging": "消息服务",
	"Model provider files": "模型提供商文件",
	"Provider file references are API-local rather than public image URLs.": "提供商的文件引用仅在其 API 内部有效，无法作为公开图片 URL。",
	"Direct public URL": "直连公开 URL",
	"local-serving": "本地托管",
	"Cloudflare quick tunnel": "Cloudflare 快速隧道",
	"tunnel": "隧道",
	"SSH reverse tunnel": "SSH 反向隧道",
	"Uploader command": "上传命令",
	"external-command": "外部命令",
	"Microsoft dev tunnel": "Microsoft 开发隧道",
	"The devtunnel CLI must be logged in locally.": "必须在本机登录 devtunnel CLI。",
	"The local zrok environment must be enabled.": "必须启用本机的 zrok 环境。",
	"Named Cloudflare Tunnel": "命名的 Cloudflare 隧道",

	// Collaboration and sharing
	"Relay URL": "中继 URL",
	"Relay used by /collab (wss://host[:port])": "/collab 使用的中继地址（wss://host[:port]）。",
	"Web UI URL": "Web 界面 URL",
	"Browser UI used by /collab links; empty derives from collab.relayUrl; explicit http:// is localhost-only":
		"/collab 链接打开的浏览器界面地址。留空时根据 collab.relayUrl 推导。显式指定 http:// 时仅限 localhost。",
	"Display Name": "显示名称",
	"Name shown to other collab participants (default: OS username)": "向其他协作参与者显示的名称（默认为操作系统用户名）。",
	"Auto Start": "自动启动",
	"Host every interactive session via collab.relayUrl as it starts and publish it to the local registry (omp collab list); rooms rotate on session switch":
		"每次启动交互式会话时，通过 collab.relayUrl 托管会话并登记到本地注册表（omp collab list）。切换会话时也会切换房间。",
	"Off": "关闭",
	"Share only when /collab is run": "仅在运行 /collab 时共享。",
	"View": "查看",
	"Auto-host; the registry hands out view-only links (omp collab link --view)":
		"自动托管会话，由注册表提供只读链接（omp collab link --view）。",
	"Control": "控制",
	"Auto-host; the registry hands out control links that can prompt the session":
		"自动托管会话，由注册表提供能向会话发送提示的控制链接。",
	"Share Server": "共享服务器",
	"Share viewer/upload base used by /share (encrypted blob upload + viewer; links are <base>/<id>#<key>)":
		"/share 上传加密数据和打开查看界面所用的基址。分享链接格式为 <base>/<id>#<key>。",
	"Share Store": "共享存储位置",
	"Where /share uploads the encrypted session blob": "/share 上传加密会话数据的位置。",
	"Encrypted Blob": "加密数据",
	"Upload to the share server (no GitHub account needed; avoids gist API rate limits)":
		"上传到共享服务器，无需 GitHub 账号，也不会受到 Gist API 速率限制。",
	"Push to a secret gist (needs authenticated gh), falling back to the share server":
		"推送到不公开的 Gist（需登录 gh），失败时改用共享服务器。",
	"Share Secret Redaction": "共享内容敏感信息脱敏",
	"Run the secret obfuscator over /share snapshots before upload (uses the secrets.* config)":
		"上传 /share 快照前，根据 secrets.* 配置对敏感信息进行脱敏。",

	// Goals
	"Goal Mode": "目标模式",
	"Enable per-session goal mode and the hidden goal tool": "启用各会话的目标模式及隐藏的 goal 工具。",
	"Goal Status in Footer": "在底栏显示目标状态",
	"Show token budget alongside the goal indicator in the status line": "在状态栏的目标指示旁显示 token 预算。",
	"Goal Continuation Modes": "目标自动继续的运行模式",
	"Run modes where active goals may auto-continue between turns (\"interactive\", \"rpc\")":
		"允许进行中的目标在轮次之间自动继续的运行模式（\"interactive\"、\"rpc\"）。",

	// Memory backends and Hindsight
	"Memory Backend": "记忆后端",
	"Off, local summary pipeline, Mnemopi SQLite, Hindsight remote memory, or Sharpshooter":
		"关闭记忆，或选择本地摘要、Mnemopi SQLite、Hindsight 远程记忆或 Sharpshooter。",
	"No memory subsystem runs": "不运行记忆子系统。",
	"Local": "本地",
	"Local rollout summarisation pipeline (memory_summary.md)": "在本地汇总会话记录（memory_summary.md）。",
	"Vectorize Hindsight remote memory service": "Vectorize 的 Hindsight 远程记忆服务。",
	"Local SQLite recall/retain backend with optional embeddings": "使用本地 SQLite 检索和保存记忆，可选用嵌入向量。",
	"Friction-gated project decision files (architecture/product/style), consolidated in the background":
		"遇到实际问题时才记录项目决策（架构、产品、风格），并在后台整合决策文件。",
	"Hindsight API URL": "Hindsight API URL",
	"Hindsight server URL (Cloud or self-hosted)": "Hindsight 服务器 URL（云端或自行托管）。",
	"Hindsight server URL (Cloud or self-hosted) $HINDSIGHT_API_URL overrides this setting while it is set.":
		"Hindsight 服务器 URL（云端或自行托管）。设置 $HINDSIGHT_API_URL 后，该环境变量会覆盖此项。",
	"Hindsight API Token": "Hindsight API 令牌",
	"Bearer token for authenticated Hindsight servers": "用于连接需要身份验证的 Hindsight 服务器的 Bearer 令牌。",
	"Bearer token for authenticated Hindsight servers $HINDSIGHT_API_TOKEN overrides this setting while it is set.":
		"用于连接需要身份验证的 Hindsight 服务器的 Bearer 令牌。设置 $HINDSIGHT_API_TOKEN 后，该环境变量会覆盖此项。",
	"Hindsight Bank ID": "Hindsight 记忆库 ID",
	"Memory bank identifier (default: project name)": "记忆库标识符（默认为项目名称）。",
	"Memory bank identifier (default: project name) $HINDSIGHT_BANK_ID overrides this setting while it is set.":
		"记忆库标识符（默认为项目名称）。设置 $HINDSIGHT_BANK_ID 后，该环境变量会覆盖此项。",
	"Hindsight Scoping": "Hindsight 记忆作用域",
	"global = one shared bank; per-project = isolated bank per cwd; per-project-tagged = shared bank with project tags so global + project memories merge on recall":
		"global 使用单个共享记忆库，per-project 为每个工作目录使用独立记忆库，per-project-tagged 在共享库中用标签区分项目，检索时合并全局记忆和项目记忆。",
	"global = one shared bank; per-project = isolated bank per cwd; per-project-tagged = shared bank with project tags so global + project memories merge on recall $HINDSIGHT_SCOPING overrides this setting while it is set.":
		"global 使用单个共享记忆库，per-project 为每个工作目录使用独立记忆库，per-project-tagged 在共享库中用标签区分项目，检索时合并全局记忆和项目记忆。设置 $HINDSIGHT_SCOPING 后，该环境变量会覆盖此项。",
	"Global": "全局",
	"One shared bank — every project sees the same memories": "使用一个共享记忆库，所有项目都可看到同一批记忆。",
	"Per project": "按项目",
	"Isolated bank per cwd basename — projects cannot see each other's memories":
		"按当前工作目录的名称使用独立记忆库，各项目无法访问彼此的记忆。",
	"Per project (tagged)": "按项目（带标签）",
	"Shared bank, retains tagged with project:<cwd>. Recall surfaces project + untagged global memories together":
		"共用记忆库，保存时加上 project:<cwd> 标签。检索时同时返回项目记忆和不带标签的全局记忆。",
	"Hindsight Global Scope": "Hindsight 全局作用域",
	"Let retain and learn take scope: global, which stores a memory without the project tag so every project recalls it. Needs global or per-project-tagged scoping":
		"允许 retain 和 learn 使用 scope: global，以便保存不带项目标签的记忆，供所有项目检索。要求作用域为 global 或 per-project-tagged。",
	"Hindsight Auto Recall": "Hindsight 自动检索记忆",
	"Recall memories on the first turn of each session": "在每个会话的第一轮检索记忆。",
	"Recall memories on the first turn of each session $HINDSIGHT_AUTO_RECALL overrides this setting while it is set.":
		"在每个会话的第一轮检索记忆。设置 $HINDSIGHT_AUTO_RECALL 后，该环境变量会覆盖此项。",
	"Hindsight Auto Retain": "Hindsight 自动保存记忆",
	"Retain transcript every N turns and at session boundaries": "每隔 N 轮和会话切换时保存对话记录。",
	"Retain transcript every N turns and at session boundaries $HINDSIGHT_AUTO_RETAIN overrides this setting while it is set.":
		"每隔 N 轮和会话切换时保存对话记录。设置 $HINDSIGHT_AUTO_RETAIN 后，该环境变量会覆盖此项。",
	"Hindsight Retain Mode": "Hindsight 记忆保存模式",
	"full-session = upsert one document per session, last-turn = chunked":
		"full-session 为每个会话新增或更新一篇文档，last-turn 则分块保存。",
	"full-session = upsert one document per session, last-turn = chunked $HINDSIGHT_RETAIN_MODE overrides this setting while it is set.":
		"full-session 为每个会话新增或更新一篇文档，last-turn 则分块保存。设置 $HINDSIGHT_RETAIN_MODE 后，该环境变量会覆盖此项。",
	"Full session": "完整会话",
	"Upsert one document per session (recommended)": "为每个会话新增或更新一篇文档（推荐）。",
	"Last turn": "上一轮",
	"Chunked retention sliced by turn boundaries": "按轮次切分并保存记忆。",
	"Hindsight Mental Models": "Hindsight 心智模型",
	"Read curated reflect summaries (mental models) into developer instructions at boot. Loads existing models on the bank — does not write. Pair with hindsight.mentalModelAutoSeed to also auto-create the built-in seed set.":
		"启动时，将整理好的 reflect 摘要（心智模型）加入开发者指令。此项仅从记忆库加载已有模型，不写入。搭配 hindsight.mentalModelAutoSeed 可自动创建预设模型。",
	"Hindsight Mental Model Auto-Seed": "Hindsight 自动创建预设心智模型",
	"At session start, create any built-in mental models (project-conventions, project-decisions, user-preferences) that do not yet exist on the bank.":
		"会话开始时，在记忆库中创建尚不存在的内置心智模型（project-conventions、project-decisions、user-preferences）。",

	// Mnemopi
	"Mnemopi DB Path": "Mnemopi 数据库路径",
	"Optional SQLite DB path; a leading ~ is the home directory. Defaults to the agent memories directory.":
		"可选的 SQLite 数据库路径。开头的 ~ 代表用户主目录。默认为智能体的记忆目录。",
	"Mnemopi Bank": "Mnemopi 记忆库",
	"Optional shared bank base name. Per-project modes derive project-local banks from it.":
		"可选的共享记忆库基础名称。按项目划分时，会据此生成各项目的记忆库名称。",
	"Mnemopi Scoping": "Mnemopi 记忆作用域",
	"global = one shared bank; per-project = isolated bank per cwd; per-project-tagged = project-local writes plus global recall visibility":
		"global 使用单个共享记忆库，per-project 为每个工作目录使用独立记忆库，per-project-tagged 写入项目记忆库，检索时也可访问全局记忆。",
	"One shared Mnemopi bank for every project": "所有项目共用一个 Mnemopi 记忆库。",
	"Project-local Mnemopi bank per cwd basename": "按当前工作目录的名称使用项目专属的 Mnemopi 记忆库。",
	"Write to a project-local bank but merge project + shared recall results": "写入项目专属的记忆库，检索时合并项目记忆与共享记忆。",
	"Embedding variant": "嵌入模型版本",
	"Local embedding model family. en = stronger English model; multilingual = cross-language model. Changing this rebuilds existing memory embeddings on next start.":
		"选择本地嵌入模型系列。en 使用效果更好的英语模型，multilingual 使用跨语言模型。修改后，下次启动时会重新生成已有记忆的嵌入向量。",
	"English (bge-base-en-v1.5)": "英语（bge-base-en-v1.5）",
	"BAAI/bge-base-en-v1.5 (768d), English-only": "BAAI/bge-base-en-v1.5（768 维），仅支持英语。",
	"Multilingual (multilingual-e5-large)": "多语言（multilingual-e5-large）",
	"intfloat/multilingual-e5-large (1024d), cross-language recall":
		"intfloat/multilingual-e5-large（1024 维），支持跨语言检索。",
	"Mnemopi Auto Recall": "Mnemopi 自动检索记忆",
	"Recall local memories into the first turn of each session": "在每个会话的第一轮加入检索到的本地记忆。",
	"Mnemopi Recall Relevance": "Mnemopi 记忆相关性筛选",
	"Ask the judge model role whether each automatically recalled memory is relevant to the task before injecting it":
		"加入自动检索到的记忆前，由 judge 角色的模型逐条判断记忆是否与任务相关。",
	"Filter only with a native judge backend; otherwise inject every recalled memory":
		"仅在有原生评判后端时筛选，否则加入检索到的全部记忆。",
	"On": "开启",
	"Filter with whichever model the judge role resolves to; an on-device judge may answer only some memories in time":
		"使用 judge 角色所对应的模型筛选。设备端的模型可能只能及时评估部分记忆。",
	"Never filter; inject every recalled memory": "始终加入检索到的全部记忆，不做筛选。",
	"Mnemopi Auto Retain": "Mnemopi 自动保存记忆",
	"Retain completed conversation turns into local Mnemopi memory": "将已完成的对话轮次保存到本地 Mnemopi 记忆库。",
	"Mnemopi Polyphonic Recall": "Mnemopi 多路融合检索",
	"Fuse recall with graph, fact, vector and temporal voices so linked memories surface without a keyword match":
		"融合图谱、事实、向量和时间线等检索方法，即使关键词不匹配，也能查到相关联的记忆。",
	"Mnemopi Enhanced Recall": "Mnemopi 增强检索",
	"Cache recall results for repeated and similar queries with identical options; any memory write clears it":
		"缓存选项相同的重复查询和相似查询的结果。任何记忆写入都会清除缓存。",
	"Mnemopi Proactive Linking": "Mnemopi 主动关联记忆",
	"Ingest new memories into the episodic graph as they are stored, linking them to related entities and memories":
		"保存新记忆时，将其加入情景图谱，并关联到相关实体和记忆。",
	"Mnemopi Disable Embeddings": "Mnemopi 禁用嵌入向量",
	"Force deterministic FTS-only recall instead of vector embeddings": "仅使用结果确定的全文检索（FTS），禁用嵌入向量检索。",
	"Mnemopi Embedding Model": "Mnemopi 嵌入模型",
	"Advanced: explicit embedding model id that overrides the variant. Leave empty to use mnemopi.embeddingVariant.":
		"高级设置。指定嵌入模型 ID 以覆盖所选版本。留空时使用 mnemopi.embeddingVariant。",
	"Advanced: explicit embedding model id that overrides the variant. Leave empty to use mnemopi.embeddingVariant. Unset, it falls back to $MNEMOPI_EMBEDDING_MODEL.":
		"高级设置。指定嵌入模型 ID 以覆盖所选版本。留空时使用 mnemopi.embeddingVariant。未设置时优先使用 $MNEMOPI_EMBEDDING_MODEL。",
	"Mnemopi Embedding API URL": "Mnemopi 嵌入 API URL",
	"Optional OpenAI-compatible embedding endpoint passed to Mnemopi": "可为 Mnemopi 指定兼容 OpenAI 的嵌入端点。",
	"Mnemopi Embedding API Key": "Mnemopi 嵌入 API 密钥",
	"Optional embedding API key passed to Mnemopi": "可为 Mnemopi 指定嵌入 API 密钥。",
	"Mnemopi Embedding Query Prefix": "Mnemopi 嵌入查询前缀",
	"Text prepended to recall queries before embedding, for instruction-tuned embedders (Qwen3-Embedding, E5); stored memories are embedded unchanged":
		"为 Qwen3-Embedding、E5 等经过指令微调的嵌入模型生成查询向量前，在查询开头加上这段文字。为已保存的记忆生成向量时不加前缀。",
	"Mnemopi Embedding Input Type": "Mnemopi 嵌入输入类型",
	"Send input_type (query for recall, passage for stored memories) with embedding API requests; NVIDIA NIM asymmetric embedders require it":
		"在嵌入 API 请求中发送 input_type（检索用 query，已保存的记忆用 passage）。NVIDIA NIM 的非对称嵌入模型需要此参数。",
	"Send input_type (query for recall, passage for stored memories) with embedding API requests; NVIDIA NIM asymmetric embedders require it Unset, it falls back to $MNEMOPI_EMBEDDING_INPUT_TYPE.":
		"在嵌入 API 请求中发送 input_type（检索用 query，已保存的记忆用 passage）。NVIDIA NIM 的非对称嵌入模型需要此参数。未设置时使用 $MNEMOPI_EMBEDDING_INPUT_TYPE。",
	"Mnemopi LLM Mode": "Mnemopi 大语言模型模式",
	"Use no LLM, an online model (the MEMORY role from /models, else TINY, else @smol), or a remote OpenAI-compatible endpoint":
		"不使用大语言模型，或使用在线模型（依次尝试 /models 的 MEMORY 角色、TINY、@smol）或兼容 OpenAI 的远程端点。",
	"Disable Mnemopi LLM-backed extraction": "禁用 Mnemopi 的大语言模型记忆提取。",
	"Online (memory role)": "在线（记忆角色）",
	"Use an online model (the MEMORY role from /models, else TINY, else @smol)":
		"使用在线模型（依次尝试 /models 的 MEMORY 角色、TINY、@smol）。",
	"Remote": "远程",
	"Use the Mnemopi remote LLM settings below": "使用下方的 Mnemopi 远程大语言模型设置。",
	"Mnemopi LLM Base URL": "Mnemopi 大语言模型 API 基址",
	"Optional OpenAI-compatible LLM endpoint for Mnemopi remote mode":
		"可为 Mnemopi 远程模式指定兼容 OpenAI 的大语言模型端点。",
	"Mnemopi LLM API Key": "Mnemopi 大语言模型 API 密钥",
	"Optional LLM API key for Mnemopi remote mode": "可为 Mnemopi 远程模式指定大语言模型 API 密钥。",
	"Mnemopi LLM Model": "Mnemopi 大语言模型名称",
	"Optional LLM model name for Mnemopi remote mode": "可为 Mnemopi 远程模式指定大语言模型名称。",

	// Realtime voice
	"Live Voice": "实时语音音色",
	"Voice of realtime voice sessions; a custom live endpoint may take other names (set in config)":
		"实时语音会话使用的音色。自定义实时端点可能支持其他音色名称，可在配置中填写。",
	"Arbor": "绿荫（Arbor）",
	"Aube": "晨曦（Aube）",
	"Breeze": "微风（Breeze）",
	"Bubbie": "巴比（Bubbie）",
	"Cove": "海湾（Cove）",
	"Ember": "余烬（Ember）",
	"Haetsal": "阳光（Haetsal）",
	"Hanul": "天空（Hanul）",
	"Himari": "日葵（Himari）",
	"Juniper": "杜松（Juniper）",
	"Leher": "波浪（Leher）",
	"Maple": "枫树（Maple）",
	"Marin": "马林（Marin）",
	"Miko": "米可（Miko）",
	"Neer": "清水（Neer）",
	"Porto": "港湾（Porto）",
	"Rindo": "龙胆（Rindo）",
	"Rio": "河流（Rio）",
	"Rivage": "海岸（Rivage）",
	"Selva": "森林（Selva）",
	"Sol": "太阳（Sol）",
	"Sonna": "索娜（Sonna）",
	"Spruce": "云杉（Spruce）",
	"Tinta": "墨水（Tinta）",
	"Vale": "山谷（Vale）",
	"Viola": "紫罗兰（Viola）",
	"Live Endpoint": "实时语音端点",
	"Base URL of an OpenAI Realtime WebRTC-compatible server (e.g. http://127.0.0.1:8080/v1) used for live voice instead of Codex; empty uses Codex":
		"用于实时语音的服务器基址，要求兼容 OpenAI Realtime WebRTC（例如 http://127.0.0.1:8080/v1）。留空时使用 Codex。",
	"Live Endpoint API Key": "实时语音端点 API 密钥",
	"Bearer key sent only to the live endpoint: a literal, an environment variable name, or !command":
		"仅发送给实时语音端点的 Bearer 密钥，可填写密钥本身、环境变量名或 !command。",
	"Live Sleep Prevention": "实时通话防休眠",
	"Keep the machine awake for the whole connected live call, including while listening and between turns; manual locking still works":
		"实时通话连接期间保持设备唤醒，包括聆听和轮次间隔期间。仍可手动锁屏。",
	"Hold nothing beyond power.sleepPrevention during agent turns":
		"仅在智能体处理轮次时遵循 power.sleepPrevention，通话本身不额外阻止休眠。",
	"Prevent Idle Sleep": "防止空闲休眠",
	"Keep the system awake (macOS `caffeinate -i`)": "保持系统唤醒（macOS `caffeinate -i`）。",
	"Prevent Display Sleep": "防止显示器休眠",
	"Also keep the display from idle-sleeping (macOS `caffeinate -i -d`)":
		"同时防止显示器因空闲而休眠（macOS `caffeinate -i -d`）。",

	// Models and providers
	"Unpaused Providers": "恢复使用的提供商",
	"Turn providers we paused back on: login, token refresh and stored credentials work again. Each pause names the account risk you accept. Project settings cannot set this":
		"重新启用已暂停的提供商，恢复登录、令牌刷新和已保存凭据的使用。每项暂停说明都会注明重新启用后需承担的账号风险。项目设置无法配置此项。",
	"Inception shut down the Mercury API after 2026-12-28.": "Inception 在 2026 年 12 月 28 日之后关闭了 Mercury API。",
	"Yolo-Auto shut down on 2026-12-18.": "Yolo-Auto 于 2026 年 12 月 18 日停止运营。",
	"Usage Refresh": "用量刷新频率",
	"How often omp polls provider usage endpoints for the status-line quota and account ranking. Off: no background polls; usage comes from response headers, /usage and resets. An auth broker polls on its own schedule":
		"omp 轮询提供商用量端点的频率，用于更新状态栏配额和账号排序。关闭后不再后台轮询，用量由响应头、/usage 和配额重置更新。认证中转服务按自身的计划轮询。",
	"30 seconds": "30 秒",
	"1 minute": "1 分钟",
	"Never poll usage endpoints in the background": "不在后台轮询用量端点。",
	"Model Role Storage": "模型角色保存位置",
	"Where model selector role assignments are saved": "模型选择器中的角色分配保存到哪里。",
	"Save role models in the active profile config (current behavior)": "将角色和模型的对应关系保存到当前配置档案（现有行为）。",
	"Per-project": "按项目",
	"Save project role models in .omp/config.yml; missing project roles use global defaults":
		"将项目的角色和模型对应关系保存到 .omp/config.yml。项目未指定的角色使用全局默认值。",
} as const;
