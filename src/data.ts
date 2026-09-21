import { categories, type CategoryId } from './taxonomy'

export type Lang = 'en' | 'zh'
export type Primitive = 'choice' | 'score' | 'noul'

export { categories }
export type { CategoryId }

export interface Project {
  id: string
  name: string
  url: string
  category: CategoryId
  stars?: number
  tag?: string
  en: string
  zh: string
}

export interface Pattern {
  id: string
  en: string
  zh: string
  primitives: Primitive[]
}

/** Hand-picked entries: official surfaces, access routes and ecosystem indexes. */
export const projects: Project[] = [
  {
    id: 'official',
    name: 'typesafe.ai',
    url: 'https://typesafe.ai',
    category: 'access',
    tag: 'official',
    en: 'Official site of TypeSafe AI, the company behind Jev and the System One model class.',
    zh: 'TypeSafe AI 的官方站点，也就是 Jev 与 System One 模型类背后的公司本身。想确认某个说法是不是官方口径，最终都该回到这里核对。',
  },
  {
    id: 'docs',
    name: 'docs.typesafe.ai',
    url: 'https://docs.typesafe.ai',
    category: 'access',
    tag: 'docs',
    en: 'Live documentation: state design, the three primitives, API reference, SDKs and cookbooks.',
    zh: '活文档：state 该怎么组织、三种原语怎么选、API 契约、SDK 用法，以及全部 cookbook。它明确要求使用者"每次任务都回来读一遍"，因为模型细节和接口都还在变。',
  },
  {
    id: 'console',
    name: 'console.typesafe.ai',
    url: 'https://console.typesafe.ai',
    category: 'access',
    tag: 'API keys',
    en: 'Official console for the waitlist, API keys and playground. Official access is still waitlisted.',
    zh: '官方控制台：排队、创建 API key、在 playground 里试跑。官方通道目前仍在白名单阶段，进不去就得从网关走——社区里相当一部分项目就是这么起跑的。',
  },
  {
    id: 'launch-post',
    name: 'Introducing System One Models and Jev',
    url: 'https://typesafe.ai/blog/introducing-system-one-models-and-jev',
    category: 'access',
    tag: 'essay',
    en: 'The launch essay — and the place where the Doom and Wikiracing demos are described.',
    zh: '发布长文，也是官方 Doom 与 Wikiracing 演示的原产地。其中那句"演示基于结构化的文本状态，而不是图像"是理解这类项目最重要的一句话；它还顺手报了成本——每秒 10 次请求、约 7 美元一小时。',
  },
  {
    id: 'vercel-gateway',
    name: 'Vercel AI Gateway',
    url: 'https://vercel.com/ai-gateway/models/jev',
    category: 'access',
    tag: 'gateway',
    en: 'Jev is listed as typesafe-ai/jev, so you can route to it with your existing gateway key.',
    zh: 'Jev 在 Vercel 网关里的模型名是 typesafe-ai/jev。如果你已经用 AI Gateway 统一管理其他模型，这里几乎不需要额外配置就能路由过去；Vercel 自家的 eve 引擎更是直接把它设成了默认评估模型。',
  },
  {
    id: 'openrouter',
    name: 'OpenRouter',
    url: 'https://openrouter.ai/models?q=jev',
    category: 'access',
    tag: 'gateway',
    en: 'Listed as typesafe/jev-1.13 and typesafe/jev-latest — but it goes through /api/alpha/decisions, not chat-completions.',
    zh: '模型名是 typesafe/jev-1.13 与 typesafe/jev-latest，但注意它走的是 /api/alpha/decisions，而不是常规的 chat-completions 路径。这是接 OpenRouter 时最容易踩的坑，也正好说明了它不该被当成普通聊天模型来调用。',
  },
  {
    id: 'cf-gateway',
    name: 'Cloudflare AI Gateway',
    url: 'https://developers.cloudflare.com/ai-gateway/',
    category: 'access',
    tag: 'gateway',
    en: 'Lists Jev as typesafe/jev, so calls can be proxied, cached and observed from a Cloudflare account.',
    zh: '网关里是 typesafe/jev，可以把调用放进自己的 Cloudflare 账号里做代理、缓存与观测。对已经在 Workers 上跑东西的团队最顺手，社区里也确实有人直接在 Worker 里用它做内容审核。',
  },
  {
    id: 'python-sdk',
    name: 'TypeSafe Python SDK',
    url: 'https://docs.typesafe.ai/sdk/python',
    category: 'access',
    tag: 'SDK',
    en: 'Sync and async clients, typed questions, retry policy and typed exceptions.',
    zh: '官方 Python 客户端：同步与异步两套、类型化的问题构造、可配置的重试策略与类型化异常。要在服务端把它接进已有流水线，从这里开始最省事。',
  },
  {
    id: 'js-sdk',
    name: 'TypeSafe JavaScript SDK',
    url: 'https://docs.typesafe.ai/sdk/javascript',
    category: 'access',
    tag: 'SDK',
    en: 'The same primitives for Node and the browser, with choice() / score() / noul() helpers.',
    zh: '同一套原语在 Node 与浏览器里的版本，带 choice()／score()／noul() 辅助函数和完整类型定义。社区里数量最多的第三方包，基本都是围着它长出来的。',
  },
  {
    id: 'agent-skill',
    name: 'TypeSafe agent skill',
    url: 'https://docs.typesafe.ai/agent-skill',
    category: 'access',
    tag: 'agent',
    en: 'A drop-in skill for Claude Code, Codex and other agents — install once, then it reads the live docs.',
    zh: '官方给编码 agent 准备的技能，一行命令就能装进 Claude Code、Codex 等环境。装好之后 agent 会按"先读活文档、再决定用哪种原语"的流程自己走，不需要每次提醒。',
  },
  {
    id: 'playground',
    name: 'jevtypesafeai.com',
    url: 'https://jevtypesafeai.com',
    category: 'access',
    tag: 'independent',
    en: 'Independent playground and guide: live playground, 16 use-case presets, 14 ready tools, a games page.',
    zh: '独立的 playground 与指南站：16 个用例预设、14 个能直接用的工具、一个游戏页，每个场景都能跑真实请求。它自己声明与 TypeSafe 无隶属关系，但把生态整理得比官方还清楚，也是这份页面的重要参考之一。',
  },
  {
    id: 'langchain',
    name: 'langchain-typesafe',
    url: 'https://www.langchain.com/blog/building-a-harness-with-jev',
    category: 'access',
    tag: 'framework',
    en: 'LangChain integration: TypeSafeClassifier plus model-routing and auto-mode middleware for an agent harness.',
    zh: 'LangChain 的集成：TypeSafeClassifier，加上给 agent harness 用的模型路由与 auto-mode 中间件。LangChain 自己发过一篇对比文章，结论是在线评测场景里它比 LLM 评委更便宜、也更一致。',
  },
  {
    id: 'fast-jev-compaction',
    name: 'tamaratran/fast-jev-compaction',
    url: 'https://github.com/tamaratran/fast-jev-compaction',
    category: 'agent',
    stars: 5827,
    tag: 'compaction',
    en: 'Replaces lossy summaries: each stale tool call and result is scored in one fast request, then kept verbatim, truncated or dropped.',
    zh: '生态里星数最高的项目之一：用决策替代有损摘要——每一个过期的工具调用与结果在一次快速请求里被打分，然后原样保留、截断或丢弃。不过它的思路也引来了明确反对（见"讨论"分类里那条"这是糟糕的压缩策略"），两边都读一遍再决定要不要用。',
  },
  {
    id: 'jev-mcp-jkudish',
    name: 'jkudish/jev-mcp',
    url: 'https://github.com/jkudish/jev-mcp',
    category: 'agent',
    stars: 211,
    tag: 'MCP',
    en: 'Jev as MCP tools: classify, score, check and gate risky tool calls from any MCP-capable agent.',
    zh: '把 Jev 做成 MCP 工具：分类、打分、检查，以及给危险的工具调用加一道闸门。任何支持 MCP 的 agent 都能直接用，是这个生态里最早被标准化的一步——后面出现的十几个 MCP 实现，基本都是照着这个形状做的。',
  },
  {
    id: 'jev-mcp-coda',
    name: 'codaaiteam/jev-mcp',
    url: 'https://github.com/codaaiteam/jev-mcp',
    category: 'agent',
    tag: 'MCP',
    en: 'Another MCP server for Jev — one npx line to add it to Claude Code, Codex or Cursor.',
    zh: '另一个 MCP 实现，主打一行 npx 就能接进 Claude Code、Codex 或 Cursor。同类项目并存本身就是信号：接入层已经稳定到可以自由替换，不再需要绑死某一家。',
  },
  {
    id: 'pi-jev',
    name: 'y0usaf/pi-jev',
    url: 'https://github.com/y0usaf/pi-jev',
    category: 'agent',
    stars: 131,
    tag: 'router + gate',
    en: 'Jev as the decision layer for the Pi coding agent: a measured tool-call gate plus jev_ask for typed answers.',
    zh: '把 Jev 做成 Pi 编程 agent 的决策层：一个被实际测量过的工具调用闸门，外加 jev_ask 提供类型化回答。"可测量"这三个字是关键——它说明作者在意的是效果能不能被验证，而不只是能不能跑起来。',
  },
  {
    id: 'jev-router',
    name: 'BillionsBobby/JevRouter',
    url: 'https://github.com/BillionsBobby/JevRouter',
    category: 'agent',
    stars: 130,
    tag: 'router',
    en: 'A lightweight Jev-powered router for models, tools and subagents.',
    zh: '轻量路由器：在模型、工具与子 agent 之间分发任务。模型路由是它被反复使用的三件事之一，这个实现属于最简洁的一类，适合当作模板来读。',
  },
  {
    id: 'pi-warden',
    name: 'DevMortimer/pi-warden',
    url: 'https://github.com/DevMortimer/pi-warden',
    category: 'agent',
    stars: 122,
    tag: 'guardrails',
    en: 'Steers instead of interrupting: judges irreversible and off-task tool calls, detects stuck loops, flags unverified "done" claims.',
    zh: '不靠打断、而是引导：判断不可逆与跑偏的工具调用、识别卡死的循环、标记那些没验证就宣称完成的说法。它盯住的恰好是 agent 最常见、也最难自查的三种失误。',
  },
  {
    id: 'jev-gateway',
    name: 'vinilana/jev-gateway',
    url: 'https://github.com/vinilana/jev-gateway',
    category: 'agent',
    stars: 89,
    tag: 'gateway',
    en: 'An easy way to plug Jev into a coding agent for tool-calling reasoning.',
    zh: '把 Jev 接进编程 agent、给工具调用加一层推理判断的捷径实现。功能不花哨，但正好覆盖了最常见的接入需求。',
  },
  {
    id: 'pi-jev-router',
    name: 'mejiasd3v/pi-jev-router',
    url: 'https://github.com/mejiasd3v/pi-jev-router',
    category: 'agent',
    tag: 'router',
    en: 'Drop-in router: Jev grades task complexity and sends each request to a fast, balanced or frontier model.',
    zh: '即插即用的路由器：先给任务复杂度打分，再把请求发给快／均衡／前沿三档模型。省钱的原理很朴素——先证明这活儿不需要贵的模型，剩下的交给账单说话。',
  },
  {
    id: 'jev-skill',
    name: 'wuyoscar/jev-skill',
    url: 'https://github.com/wuyoscar/jev-skill',
    category: 'agent',
    stars: 331,
    tag: 'skills',
    en: 'A collection of Jev use cases, workflows and agent skills.',
    zh: 'Jev 用例、工作流与 agent 技能的合集，适合当作"别人都在怎么用"的清单来翻。',
  },
  {
    id: 'jevchat',
    name: 'kyle-pena-nlp/jevchat',
    url: 'https://github.com/kyle-pena-nlp/jevchat',
    category: 'agent',
    tag: 'anti-pattern',
    en: '"I turned Jev into a (lousy) chatbot" — why the model resists being used as a chat model.',
    zh: '反面教材：作者试着把它做成聊天机器人，并诚实地承认结果很烂。想理解"决策模型不是聊天模型"这条边界，看这个项目可能比读文档更快。',
  },
  {
    id: 'kev',
    name: 'jaredpalmer/kev',
    url: 'https://github.com/jaredpalmer/kev',
    category: 'agent',
    tag: 'derivative',
    en: 'A tiny Jev-like family of decision models built on top of an open model — the pattern gets copied fast.',
    zh: '在开源模型上复刻出来的"Jev 式"小型决策模型家族。这个模式被复制的速度，本身就是对原始设计的一种评价。',
  },
  {
    id: 'jevlike',
    name: 'vinnylarouge/jevlike',
    url: 'https://github.com/vinnylarouge/jevlike',
    category: 'agent',
    tag: 'derivative',
    en: 'A reverse-engineered Jev-like decision model.',
    zh: '逆向复刻出来的类 Jev 决策模型，属于那批"想知道它内部到底做了什么"的实验之一。',
  },
  {
    id: 'typesafe-mario',
    name: 'fhshaik/typesafe-mario',
    url: 'https://github.com/fhshaik/typesafe-mario',
    category: 'game',
    stars: 321,
    tag: 'NES',
    en: 'Plays Super Mario Bros. from structured emulator state. "The model does not receive screenshots."',
    zh: '用结构化的模拟器状态玩《超级马里奥》。README 里那句话值得记住——"模型不接收截图"：七个动作、每 8 帧决策一次，状态按 player／trajectory／hazard／terrain 等分组，连它自己的响应延迟都被当成输入喂了回去。',
  },
  {
    id: 'jev-doom-agent',
    name: 'lukaske/jev-doom-agent',
    url: 'https://github.com/lukaske/jev-doom-agent',
    category: 'game',
    stars: 5,
    tag: 'Doom',
    en: 'Two Chocolate Doom WASM instances, one Jev tactical macro at a time; a local controller turns macros into turning, firing and use.',
    zh: '两个真实的 Chocolate Doom WebAssembly 实例跑同一张地图，Jev 一次只选一个战术宏，转向／开火／推门交给本地控制器；低置信度或调用失败会显式标成 FALLBACK，绝不假装是模型在玩。工程上的诚实程度很高。',
  },
  {
    id: 'jev-plays-doom',
    name: 'wowthatsfair/jev-plays-doom',
    url: 'https://github.com/wowthatsfair/jev-plays-doom',
    category: 'game',
    tag: 'Doom',
    en: 'A small experiment answering one question: is Jev fast enough to play Doom? (It is.)',
    zh: '一个小实验只回答一个问题：它够不够快玩 Doom。答案是够——这类实验的价值不在于玩得多好，而在于测量延迟与成本的上限在哪里。',
  },
  {
    id: 'jev-mario-ram',
    name: '4esv/jev-mario',
    url: 'https://github.com/4esv/jev-mario',
    category: 'game',
    stars: 1,
    tag: 'NES',
    en: 'Super Mario Bros. driven by a text description of emulator RAM.',
    zh: '靠"模拟器内存的文本描述"驱动的超级马里奥，是同一思路更轻量的实现。',
  },
  {
    id: 'decision-games',
    name: 'Decision Games',
    url: 'https://jevtypesafeai.com/games',
    category: 'game',
    tag: 'play',
    en: 'Human vs Jev: you make a call, Jev makes the same call live, then the answer is revealed.',
    zh: '人机对判的小游戏：你先下判断，Jev 现场做同一个判断，然后公布答案——"你能判得比 AI 准吗？"目前只有一款 Spot the Scam，十轮消息，辨别诈骗还是正常。',
  },
  {
    id: 'awesome-jev',
    name: 'yibie/awesome-jev',
    url: 'https://github.com/yibie/awesome-jev',
    category: 'index',
    stars: 862,
    tag: 'recommended',
    en: 'The list the ecosystem page points at as the best index — and it explicitly warns that a listing is not an endorsement.',
    zh: '生态页点名推荐的索引，也是这份页面 265 条项目数据的主要来源。它写得最清楚的一句话是"收录不等于背书"，并给出了识别批量生成仓库的具体方法：同一天发布、共享同一套骨架、commit 历史很薄。',
  },
  {
    id: 'awesome-jev-by-typesafe',
    name: 'Anil-matcha/awesome-jev-by-typesafe',
    url: 'https://github.com/Anil-matcha/awesome-jev-by-typesafe',
    category: 'index',
    stars: 751,
    tag: 'list',
    en: 'Evidence-backed use cases, patterns, prompts and starter code.',
    zh: '带出处的用例、模式、提示词与起步代码，在同类列表里属于"能直接抄"的那一种。',
  },
  {
    id: 'awesome-jev-tools',
    name: 'v-modal/awesome-jev-tools',
    url: 'https://github.com/v-modal/awesome-jev-tools',
    category: 'index',
    stars: 607,
    tag: 'list',
    en: 'A curated list scoped to tools built for Jev.',
    zh: '聚焦"为 Jev 做的工具"的清单。想找可复用的组件时，比找灵感更适合翻它。',
  },
  {
    id: 'awesome-typesafe-jev',
    name: 'AbdelStark/awesome-typesafe-jev',
    url: 'https://github.com/AbdelStark/awesome-typesafe-jev',
    category: 'index',
    stars: 421,
    tag: 'list',
    en: 'A source-backed field guide with SDKs, live demos, agent tools and independent evaluations.',
    zh: '带出处的实地指南：SDK、在线演示、agent 工具与独立评测，覆盖面比多数同类清单更宽。',
  },
  {
    id: 'awesome-jev-cobanov',
    name: 'cobanov/awesome-jev',
    url: 'https://github.com/cobanov/awesome-jev',
    category: 'index',
    stars: 301,
    tag: 'list',
    en: 'A curated, source-backed list of projects built with Jev.',
    zh: '带出处的 Jev 项目清单，每条都附来源链接。',
  },
  {
    id: 'awesome-jev-projects',
    name: 'logicrw/awesome-jev-projects',
    url: 'https://github.com/logicrw/awesome-jev-projects',
    category: 'index',
    stars: 281,
    tag: 'list',
    en: 'Ecosystem radar with automatic GitHub sync.',
    zh: '带自动 GitHub 同步的生态雷达，适合看新增项目，而不是看人工精选。',
  },
  {
    id: 'awesome-jev-anotia',
    name: 'AnotiaWang/awesome-jev',
    url: 'https://github.com/AnotiaWang/awesome-jev',
    category: 'index',
    stars: 208,
    tag: 'list',
    en: 'Applications, libraries and resources around Jev and System One.',
    zh: '围绕 Jev 与 System One 的应用、库与资源清单。',
  },
  {
    id: 'awesome-jev-fatwang2',
    name: 'fatwang2/awesome-jev',
    url: 'https://github.com/fatwang2/awesome-jev',
    category: 'index',
    stars: 186,
    tag: 'list',
    en: 'A project directory that also ships a reusable "Jev-only" GitHub review workflow.',
    zh: '项目目录，同时附带一套可复用的"只挑 Jev"GitHub 审查流程——它连自己的收录标准都工程化了。',
  },
  {
    id: 'awesome-jev-gallery',
    name: 'OmniJev/awesome-jev-gallery',
    url: 'https://github.com/OmniJev/awesome-jev-gallery',
    category: 'index',
    stars: 145,
    tag: 'papers',
    en: 'Papers, open reproductions and independent evaluations behind System One models and Jev.',
    zh: '偏向论文、开源复现与独立评测的一类清单。想判断"这东西的说法站不站得住"，从这里入手比看发布帖靠谱。',
  },
  {
    id: 'jev-atlas',
    name: 'ZeroX-01/jev-atlas',
    url: 'https://github.com/ZeroX-01/jev-atlas',
    category: 'index',
    stars: 0,
    tag: 'list',
    en: 'A continuously updated index of projects, videos, articles and demos.',
    zh: '持续更新的项目、视频、文章与演示索引，更新频率高于多数静态清单。',
  },
]

export const patterns: Pattern[] = [
  { id: 'viral', en: 'Viral post analysis', zh: '病毒帖分析', primitives: ['choice', 'noul', 'score'] },
  { id: 'seo', en: 'Internal linking (SEO)', zh: '内链建议', primitives: ['noul', 'score', 'choice'] },
  { id: 'ads', en: 'Ad teardown', zh: '广告拆解', primitives: ['choice', 'score', 'noul'] },
  { id: 'email', en: 'Email & lead triage', zh: '邮件与线索分流', primitives: ['choice', 'score', 'noul'] },
  { id: 'tagging', en: 'Content dashboard tagging', zh: '内容打标', primitives: ['choice', 'score'] },
  { id: 'support', en: 'Support triage', zh: '客服分流', primitives: ['choice', 'score', 'noul'] },
  { id: 'moderation', en: 'Content moderation', zh: '内容审核', primitives: ['noul', 'score', 'choice'] },
  { id: 'lead-scoring', en: 'Lead scoring', zh: '线索评分', primitives: ['score', 'choice', 'noul'] },
  { id: 'code-review', en: 'Code review risk', zh: '代码评审风险', primitives: ['score', 'noul', 'choice'] },
  { id: 'routing', en: 'Model routing', zh: '模型路由', primitives: ['score', 'choice', 'noul'] },
  { id: 'tool-gate', en: 'Tool-call risk gate', zh: '工具调用闸门', primitives: ['score', 'noul', 'choice'] },
  { id: 'compaction', en: 'Context compaction', zh: '上下文压缩', primitives: ['noul', 'choice'] },
  { id: 'resume', en: 'Résumé screening', zh: '简历筛选', primitives: ['score', 'noul', 'choice'] },
  { id: 'llm-guardrail', en: 'LLM guardrail', zh: '提示词护栏', primitives: ['noul', 'score', 'choice'] },
  { id: 'extraction', en: 'Structured data extraction', zh: '结构化抽取', primitives: ['choice', 'noul', 'score'] },
  { id: 'smart-home', en: 'Smart home assistant (official demo)', zh: '智能家居助手（官方演示）', primitives: ['choice', 'noul'] },
]

export const stats = [
  { value: '$0.25–0.42', unit: '/M in', en: 'input tokens, output free', zh: '每百万输入 token，输出免费' },
  { value: '70–500', unit: 'ms', en: 'typical round trip', zh: '典型往返延迟' },
  { value: '12.2×', unit: 'cheaper', en: 'batching N questions into one call (also 10× faster, same answers)', zh: 'N 个问题合并成一次请求（同时快 10 倍，答案一致）' },
  { value: '255', unit: 'max options', en: 'per Choice question', zh: '单个 Choice 问题的上限' },
]

export const primitives: Array<{ id: Primitive; accent: string; en: string; zh: string; shape_en: string; shape_zh: string }> = [
  {
    id: 'choice',
    accent: '#22d3ee',
    en: 'Pick one option from a closed set you define.',
    zh: '在你定义的封闭集合里选一个。',
    shape_en: 'returns the winner + a probability for every option + confidence',
    shape_zh: '返回赢家 + 每个选项的概率 + 置信度',
  },
  {
    id: 'score',
    accent: '#a78bfa',
    en: 'Place the input on an ordered rubric of 2–10 levels.',
    zh: '把输入放到 2–10 档的有序评分尺上。',
    shape_en: 'returns a fractional score + level distribution + confidence',
    shape_zh: '返回一个小数分 + 各档概率分布 + 置信度',
  },
  {
    id: 'noul',
    accent: '#5eead4',
    en: 'A calibrated yes/no, as a probability.',
    zh: '校准过的"是/否"，以概率给出。',
    shape_en: 'returns one number between 0 and 1 — no separate confidence',
    shape_zh: '返回 0 到 1 之间的一个数——没有单独的置信度',
  },
]

export const curlSample = `curl https://api.typesafe.ai/v1/systemone \\
  -H "Authorization: Bearer $TYPESAFE_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "jev-latest",
    "state": { "message": "I was charged twice for the same order." },
    "questions": {
      "route": {
        "type": "choice",
        "instructions": "Which team should handle this ticket?",
        "criteria": {
          "billing": "payments, invoices, refunds",
          "technical": "bugs, outages, integrations",
          "account": "login, access, permissions"
        }
      },
      "urgent": {
        "type": "noul",
        "instructions": "Does this message convey urgency?"
      },
      "severity": {
        "type": "score",
        "instructions": "How severe is the problem for the customer?",
        "criteria": ["cosmetic", "annoying", "blocking", "money or data at risk"]
      }
    }
  }'`

export const snapshotNote = {
  en: 'Star counts are a GitHub snapshot taken on 2026-09-21 and drift. This page is an independent roundup — not affiliated with, endorsed by or operated by TypeSafe AI.',
  zh: '星数取自 2026-09-21 的 GitHub 快照，会随时间变化。本站是独立整理，与 TypeSafe AI 无隶属、背书或运营关系。',
}
