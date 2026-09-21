export type CategoryId =
  | 'access'
  | 'agent'
  | 'infra'
  | 'guardrails'
  | 'routing'
  | 'scoring'
  | 'content'
  | 'research'
  | 'domain'
  | 'game'
  | 'talk'
  | 'index'

export interface CategoryMeta {
  en: string
  zh: string
  note_en: string
  note_zh: string
}

export const categories: Record<CategoryId, CategoryMeta> = {
  access: {
    en: 'Access & official',
    zh: '接入与官方',
    note_en: 'Where to get it: official API, gateways, SDKs, agent skill, playgrounds.',
    note_zh: '从哪拿到它：官方 API、网关、SDK、agent 技能、试玩场。',
  },
  agent: {
    en: 'Agent decisions',
    zh: 'Agent 决策',
    note_en: 'The decision step inside an agent loop: tool choice, escalation, retry, stop, next action.',
    note_zh: 'agent 循环里的决策：选工具、升级、重试、停手、下一步动作。',
  },
  infra: {
    en: 'Tooling & integrations',
    zh: '工具链与集成',
    note_en: 'SDKs, frameworks, MCP servers, editors, gateways and harness plumbing.',
    note_zh: 'SDK、框架、MCP 服务、编辑器、网关与 harness 管线。',
  },
  guardrails: {
    en: 'Verification & guardrails',
    zh: '验证与护栏',
    note_en: 'Checking another model: claims, citations, policy, tool calls, risky actions.',
    note_zh: '检查别的模型：论断、引用、政策、工具调用、危险动作。',
  },
  routing: {
    en: 'Classification & routing',
    zh: '分类与路由',
    note_en: 'Picking a category, a handler or a model tier.',
    note_zh: '选一个类别、一个处理方或一档模型。',
  },
  scoring: {
    en: 'Scoring & ranking',
    zh: '打分与排序',
    note_en: 'Placing items on a rubric, or ordering them by relevance and quality.',
    note_zh: '按评分尺给条目打分，或按相关性与质量排序。',
  },
  content: {
    en: 'Content, moderation & labeling',
    zh: '内容、审核与标注',
    note_en: 'Judging user content and turning text into labeled datasets.',
    note_zh: '判断用户内容，以及把文本变成带标签的数据集。',
  },
  research: {
    en: 'Calibration & evaluation',
    zh: '校准与评测',
    note_en: 'Studies, benchmarks and independent evaluations of the model itself.',
    note_zh: '针对模型本身的研究、基准测试与独立评测。',
  },
  domain: {
    en: 'Regulated domains',
    zh: '监管垂直域',
    note_en: 'Finance, trading, legal and compliance workflows.',
    note_zh: '金融、交易、法律与合规流程。',
  },
  game: {
    en: 'Games & simulation',
    zh: '游戏与仿真',
    note_en: 'Real-time decision loops: games, robotics, simulators. Structured state, never pixels.',
    note_zh: '实时决策闭环：游戏、机器人、仿真器。喂结构化状态，不看像素。',
  },
  talk: {
    en: 'Discussions & practice signals',
    zh: '讨论与实践信号',
    note_en: 'Threads, posts and interviews describing real usage — not projects you can install.',
    note_zh: '描述真实使用的帖子、讨论与访谈——不是可以直接装的项目。',
  },
  index: {
    en: 'Ecosystem indexes',
    zh: '生态索引',
    note_en: 'Curated lists of what people are building. Listed is not endorsed.',
    note_zh: '别人整理的项目清单。被收录不等于被背书。',
  },
}

/** Display order for the filter chips. */
export const categoryOrder: CategoryId[] = [
  'access',
  'agent',
  'infra',
  'guardrails',
  'routing',
  'scoring',
  'content',
  'research',
  'domain',
  'game',
  'talk',
  'index',
]
