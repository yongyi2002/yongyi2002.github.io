import type { Domain } from "@/lib/projects";

/**
 * Chinese text, held beside the English data rather than inside it.
 *
 * Each project is keyed by slug and carries only words: numbers, model names,
 * people and links are never repeated here, they come through from the English
 * record. Anything left out falls back to English (see `lib/i18n.ts`), so
 * adding a project never leaves a hole in the other language.
 *
 * Project titles are proper names — they appear that way in the papers and in
 * the press — and stay in English.
 */

export type ProjectZh = {
  subtitle?: string;
  blurb?: string;
  kind?: string;
  /** Only the fields that differ; names of people are left alone. */
  meta?: {
    type?: string;
    instructor?: string;
    collaborators?: string;
    role?: string;
    publication?: string;
  };
  tags?: string[];
  description?: string[];
  note?: string;
  /** Aligned by position with the English `stats`. */
  stats?: { label?: string; detail?: string }[];
  table?: {
    caption?: string;
    columns?: string[];
    /** First-column labels to replace, by row position. Numbers are not touched. */
    rowLabels?: Record<number, string>;
    note?: string;
  };
  videoCaption?: string;
  walkthroughCaption?: string;
  /** Aligned by position with the English `gallery`. */
  galleryCaptions?: string[];
  /** Aligned by position with the English `sections`; `captions` with each section's figures. */
  sections?: { heading?: string; body?: string[]; captions?: string[]; clipCaption?: string; audioCaption?: string; referenceLabel?: string }[];
};

export const domainsZh: Record<Domain, string> = {
  "AI/ML": "AI/机器学习",
  "Robotic Fabrication": "机器人建造",
  "Digital Fabrication": "数字建造",
  "Computational Design": "计算设计",
};

export const linkLabelsZh: Record<string, string> = {
  Paper: "论文",
  PDF: "PDF",
  DOI: "DOI",
  Code: "代码",
  Report: "报告",
  Poster: "海报",
};

export const profileZh = {
  title: "计算设计、AI Agent 与机器学习",
  seoDescription:
    "计算设计师与 AI 工程师。研究方向包括 Agent 开发、人机（Agent）交互、视觉语言模型、机器人建造与城市感知。",
  role: ["AI 工程师与", "创意技术专家。"],
  bio: [
    "我的工作介于计算设计与机器学习之间——构建 AI 系统，以及人们真正用来与之协作的交互界面。研究涵盖 Agent 开发、人机 Agent 交互、视觉语言模型、机器人建造与城市感知。",
  ],
  /** Aligned by position with `profile.education`. */
  education: [
    { school: "同济大学", degree: "建筑学学士", period: "2020 年 9 月 — 2025 年 6 月" },
    { school: "格拉茨工业大学（TU Graz）", degree: "交换生，建筑与媒体研究所", period: "2024 年 3 月 — 6 月" },
    { school: "美团", degree: "AI 工程师（实习）", period: "2025 年 5 月 — 8 月" },
    { school: "卡内基梅隆大学", degree: "计算设计硕士", period: "2025 年 8 月 — 2027 年 5 月（预计）" },
    { school: "HILOS", degree: "AI 研究员（Fellow）", period: "2026 年 6 月 — 8 月" },
    {
      school: "卡内基梅隆大学机器学习系",
      degree: "研究助理，Matthew R. Gormley 教授 · 计算机使用智能体",
      period: "2026 年 11 月 — 至今",
    },
  ] as { school: string; degree: string; period: string }[],
  /** Aligned by position with `profile.stack`, group and item. */
  stack: [
    {
      group: "机器智能",
      items: ["PyTorch", "视觉语言模型", "计算机视觉（YOLO、DPT）", "QLoRA / PEFT"],
    },
    {
      group: "Agent 与交互",
      items: ["Agent 开发", "工具调用与规划", "人机 Agent 交互", "LLM-as-a-Judge 评估"],
    },
    {
      group: "计算",
      items: ["Python（NumPy、Pandas）", "Next.js / TypeScript"],
    },
    {
      group: "空间计算",
      items: ["Rhino / Grasshopper", "形状文法", "结构优化"],
    },
    {
      group: "机器人与建造",
      items: ["机械臂路径规划", "定制末端执行器", "CNC 铣削", "3D 打印 / 激光切割"],
    },
  ] as { group: string; items: string[] }[],
  footerLine: "设计。计算。建造。",
};

/** Keyed by publication title. Titles, authors and venues stay as published. */
export const publicationsZh: Record<string, { status?: string; contribution?: string }> = {
  JanusMM: { status: "长文" },
  "Agents' Last Exam": { status: "海报展示", contribution: "数据贡献与测试" },
  "Placing Nature": { status: "长文" },
};

export const projectsZh: Record<string, ProjectZh> = {
  janusmm: {
    subtitle: "面向真实多模态对话中自嘲理解的基准",
    blurb: "首个用于检验多模态模型能否区分自嘲与字面抱怨的基准。",
    kind: "研究项目",
    meta: {
      type: "研究",
      role: "共同第一作者",
      publication: "ACL 2026 长文",
    },
    tags: ["多模态大模型", "基准", "语用学", "人机交互", "表情包", "双语"],
    description: [
      "自嘲是指谦虚地或带着批评意味地谈论自己，尤其是以幽默的方式。与幽默不同的是，自嘲不仅能引人发笑、促进社交互动，还让人得以流露内心隐藏的悲伤；而在网络上，人们常常借助图文结合的形式来表达自嘲，比如表情包。多模态大语言模型能否理解这种表达，目前仍缺乏研究。",
      "JanusMM 是首个用于评估多模态大模型（MLLM）在真实对话中理解自嘲能力的基准。它包含来自三类社交互动场景的 2,016 个中英双语表情包，并提供包含六项新指标的双任务评估框架。",
      "第一个任务“解读自嘲”（Unpacking Self-Deprecation）评估识别与推理能力；第二个任务“加入自嘲对话”（Joining the Self-Deprecating Conversation）通过模拟发起者与回应者两种视角，评估模型理解的一致性。识别以准确率计分；推理以 METEOR、Greedy Match、BARTScore 和 BERTScore 计分。针对双视角任务，论文提出了发起者—回应者一致性（Initiator–Responder Consistency，IRC），从情感标签一致性、事实依据一致性和因果推理一致性三个方面衡量跨视角的一致程度。",
      "共评估了十个前沿 MLLM。它们的识别与推理能力都较弱，对自嘲的理解在两种视角之间也并不一致。",
      "为定位失败原因，论文把推理过程抽象为一条逻辑链：模型首先必须准确捕捉图像与文本的字面特征（模态提取），然后在图文冲突时正确匹配其背后的情绪（情感映射），最后推断说话者在字面意义之外的语用意图（自嘲意图推断）。沿这条链，错误被归为八类——情感幻觉（Affective Hallucination，AH）最为普遍，即模型被表面上的积极线索误导，没能识别真实意图；知识脱节（Knowledge Disconnection，KD），即事实知识没能应用到自嘲情境中；社会批判过度解读（Social Criticism，SC），即对随口的玩笑过度解读；归因谬误（Attribution Fallacy，AF），即识别出了表达却编造原因；文本误解（Textual Misunderstanding，TM），即对双关与反问显得脆弱；安全误判（Safety Misjudgment，SM），即把无害内容标为有害并拒绝回应；情境依赖（Context Dependency，Cdep），即在非常规情境中认不出物体；以及注意力偏差（Attention Bias，AB），即忽略多帧表情包中的一部分。",
    ],
    note: "九位作者的合作项目；与 Xinyi Xu、Bingguang Hao 并列共同第一作者。图表转载自已发表的论文，描述亦遵循论文原文表述。",
    stats: [
      { label: "双语表情包", detail: "三种互动场景，中文与英文" },
      { label: "最佳模型", detail: "GPT-4.1 在中文子集上的识别准确率" },
      { label: "人类基线", detail: "该基准旨在衡量的差距" },
    ],
    table: {
      caption: "任务一：解读自嘲——识别准确率（%）",
      columns: ["模型", "中文", "英文"],
      rowLabels: { 0: "人类基线" },
      note: "十个前沿模型，按中文子集上的准确率排序。所有模型都远低于人类基线，而且有几个在换成英文后大幅下滑——Claude-3.7-Sonnet 从 61.37 降到 20.29，Qwen-VL-Max 从 45.98 降到 10.20。",
    },
    galleryCaptions: [
      "基准流程——来自三种互动场景的数据集构建、双任务评估，以及错误分析闭环",
      "各模型中发现的八类推理错误，每类都配有一个真实的失败案例",
    ],
  },

  "spatial-cue-fine-tuning": {
    subtitle: "提升视觉语言模型的前后深度推理能力",
    blurb: "用 QLoRA 微调的 7B 视觉语言模型，能读取结构化空间线索——并超过了体量为其 10 倍的零样本模型。",
    kind: "研究项目",
    meta: {
      type: "课程项目 · 10-423/623 生成式 AI（卡内基梅隆大学）",
      role: "数据集重构 · 评估流水线 · QLoRA 微调 · 分析",
    },
    tags: ["视觉语言模型", "Qwen2.5-VL", "QLoRA", "空间推理", "遮挡", "LLM-as-a-Judge"],
    description: [
      "视觉语言模型在通用多模态任务上表现良好，但在部分被遮挡的场景中仍然难以做空间推理。我们研究了这种失败的一个具体形式——成对遮挡顺序预测：给定一张图像和两个已定位的物体 A、B，判断 A 在 B 的前面还是后面。该任务以生成式方式建模，模型先写出一段简短理由，再从回答中解析出最终的“前/后”标签。",
      "数据集由 InstaOrder 深度标注与 COCO 2017 图像配对构建。三项预处理决策让基准足够公允：每个无序对都以翻转的标签输出两次，使“只答前面”的捷径无法超过 50%；同一张图像的所有物体对都留在同一个划分中，避免视觉泄漏；被查询的边界框会画在图像上并标为 A 和 B，因此即便同一类物体多次出现，这对物体也不会产生歧义。",
      "按这种方式衡量，7B 零样本基线的得分为 50.51%——等同随机。这个数字掩盖了严重的方向性捷径：对“前”的查询准确率为 74.53%，对“后”仅为 26.49%。仅在提示中加入边界框坐标和二维重叠标志，原始准确率就能提升到约 65–66%，但成对一致性仍然很弱，这说明预训练模型能读懂这些元数据，却没有形成稳定的关系规则。",
      "在 4 比特骨干网络上用 QLoRA 微调，才让这些线索真正发挥作用。三个微调变体的原始准确率全部超过 91%，其中边界框 + 重叠的组合达到 92.65% 的原始准确率和 96.82% 的一致性——在该任务上超过了 72B 零样本参照模型，而训练的仅仅是低秩适配器。剩下的弱点同样具体而坦率：当边界框不重叠时准确率为 96.08%，重叠时降至 75.80%，可见轻量的二维线索有帮助，但无法解决高度模糊的遮挡。",
    ],
    note: "卡内基梅隆大学 10-423/623 生成式 AI 课程项目。总计算量约 64 GPU 小时，使用 NVIDIA B200 节点（约 400 美元）。",
    stats: [
      { label: "原始准确率", detail: "7B QLoRA + 边界框 + 重叠，零样本为 50.51%" },
      { label: "成对一致性", detail: "7B 零样本基线为 26.15%" },
      { label: "体量小于其所超越的模型", detail: "7B 微调模型对比 70.16% 的 72B 零样本" },
    ],
    table: {
      caption: "过滤后的 InstaOrder 测试集——关键配置",
      columns: ["配置", "原始", "前", "后", "一致性", "成对准确率"],
      rowLabels: {
        0: "7B 零样本",
        1: "7B 零样本 + 边界框 + 重叠",
        2: "72B 零样本",
        3: "7B QLoRA + 边界框 + 重叠",
      },
      note: "所有数值均为百分比。7B 零样本在“前”与“后”之间的差距，正是这个平衡数据集所要暴露的方向性捷径。",
    },
    galleryCaptions: [
      "每个无序对都会被问两次——交换 A 与 B 的标签——因此只答“前面”的捷径无法超过随机水平",
      "方法——标注后的图像与文本空间线索组装成提示，再进入基线、零样本线索和 QLoRA 三个分支",
      "八种配置在不同重叠设置与目标标签下的准确率",
      "按边界框 IoU 区间划分的准确率、准确率与一致性的关系，以及理由质量评分",
    ],
  },

  "selection-repair": {
    subtitle: "补全不完整的三维部件选区",
    blurb: "一个可学习的模块，把从二维提示投射到点云上的残缺部件选区补全，并研究补全后的选区对编辑有什么作用。",
    kind: "研究项目",
    meta: {
      type: "课程项目 · 16-825 三维视觉学习（卡内基梅隆大学）",
    },
    tags: ["三维点云", "部件选区", "PointNet++", "DINOv2", "Grounding DINO + SAM", "PartNeXt", "ARAP 变形"],
    description: [
      "在渲染图里选中一个部件，并不等于在三维中选中了完整的部件。遮挡、漏选和误选会让投射到三维的选区支离破碎。我们训练了一个紧凑的模型，在固定的点云上补全目标部件；在 500 个 PartNeXt 物体上，把它与邻域平滑、Point-SAM 和一个几何分割基线做比较；然后追问：更好的选区，能不能带来更好的编辑。",
    ],
    sections: [
      {
        heading: "动机",
        body: [
          "部件级编辑首先要回答一个实际问题：哪些点应该移动？借助图像基础模型，用一句文本或几次点击就能选中渲染图里可见的区域。但投射到三维之后，选区会漏掉部件被遮挡的一面，混进不属于它的表面，而且相似的目标会得到不一样的置信度。",
          "两种提示的意图也不一样。说“腿”应该选中椅子的每一条腿；点一下某条腿，就只应该选中那一条。无论哪种情况，系统都要从只能部分看见的碎片中，推断出完整的部件。",
        ],
        captions: ["同一把椅子上的两种选择意图：文本提示选中所有同名部件，点击只选中一个实例"],
      },
      {
        heading: "方法",
        body: [
          "我们在二维提示与三维交互之间加入一个紧凑的学习模块。2,048 个点的点云本身是完整的，所以模块要判断的是哪些点属于选区，而不是重建任何表面。",
          "文本提示在八个渲染视角上经过 Grounding DINO 和 SAM，点击提示在一个视角上经过 SAM。软掩码连同每个点在哪些视角可见，一起投射到点上。于是每个点都带有坐标、投射分数、可见性、16 个最近邻的统计量，以及可选的、降到 64 维的 DINOv2 特征。文本选区由一个小型的逐点加全局网络补全，点击选区由一个紧凑的 PointNet++ 补全，两者都用二元交叉熵加软 Dice 损失训练。",
          "基准使用来自八个类别的 500 个 PartNeXt 物体：290 个用于训练，55 个用于验证；测试集包含来自六个训练类别的 55 个物体，以及来自两个训练中从未出现过的类别的 100 个物体。所有模型、阈值和基线都在测试集上唯一一次运行之前冻结。",
        ],
        captions: ["流程：二维提示，按可见性投射到固定点云，再按查询补全为逐点概率"],
      },
      {
        heading: "结果",
        body: [
          "在四种设置中的三种里，补全优于邻域平滑：已见类别的文本高 6.5 个百分点，已见类别的点击高 8.1，未见类别的点击高 2.4。未见类别的文本是例外，平滑仍领先 2.5 个百分点。一个先分割形状、再让各个分段投票的基线也呈现同样的规律：在已见文本和两种点击设置上，学习带来的收益超出了这条固定的几何规则，在未见文本上则没有。",
          "三组对照实验说明了收益的来源。保留原始提示的置信度很重要，把它归一化掉在所有设置下都是最差的输入。DINOv2 特征在已见类别上带来六到七个百分点的提升，而在未见类别上的效果取决于提示协议。按真实提示误差校准的模拟器，训练效果与真实提示相差不到 1.7 个百分点。",
        ],
        captions: [
          "原始提示、学习式补全与真值。椅子腿得到补全，但溢出到了相邻的腿上；台灯杆被完整恢复；书架底部的目标没有被补全，反而被抹掉",
          "训练物体为 74、145、290 个时的测试 IoU：点击稳步提升，未见类别的文本基本持平",
        ],
      },
      {
        heading: "从选区到编辑",
        body: [
          "更好的掩码只有带来更好的编辑才有价值，所以另一项研究追问：学习能否改善变形本身。所有方法都使用相同的拖拽控制点，并以尽可能刚性（ARAP）的参考结果为标准：线性混合蒙皮、使用原始或补全掩码的硬 ARAP、由补全概率驱动的软 ARAP，以及两个学习式编辑器，一个直接预测位移，一个在软 ARAP 之上学习残差。",
          "在 60 个新物体、496 个有效目标上，残差编辑器把平衡误差从 0.220 降到 0.188，远处背景的位移减少了四成以上。代价落在目标上：目标误差上升，拖拽完成得不够到位，局部形状的畸变也更大。两个学习式编辑器都没有达到评估前登记的成功标准。",
        ],
        captions: ["相对 ARAP 参考的逐点变形误差，分别是杯身和书架底座。软 ARAP 跟住了目标，却把背景一起拖动；学习式编辑器稳住了背景，却没跟上目标"],
      },
      {
        heading: "结论",
        body: [
          "一个紧凑的、按查询条件补全的三维网络，能从不完整的二维证据中恢复出有用的部件结构。它在已见类别的两种提示上、以及未见类别的点击上都优于平滑。但这种提升并不均匀：在未见类别的文本选择上，简单的平滑规则仍然更好；预训练特征对某些类别的帮助也远大于其他类别。",
          "编辑研究说明了另一件事。选区准确度和编辑质量是两种不同的衡量，学习改变的是跟随目标与稳住背景之间的取舍，而不是让两者同时变好。扩大类别覆盖、引入更强的基础模型基线、找到能同时兼顾两者的变形方法，是接下来自然的方向。",
        ],
      },
    ],
    stats: [
      { label: "点击 IoU，已见类别", detail: "原始提示为 31.8%；平滑后为 51.6%" },
      { label: "文本 IoU，已见类别", detail: "原始提示为 42.0%；平滑后为 45.5%" },
      { label: "点击 IoU，未见类别", detail: "在训练中从未出现过的床和吉他上" },
    ],
    table: {
      caption: "测试集，按类别宏平均的 IoU（%）",
      columns: ["方法", "文本 · 已见", "文本 · 未见", "点击 · 已见", "点击 · 未见"],
      rowLabels: { 0: "原始提示", 1: "邻域平滑", 2: "Point-SAM", 3: "学习式补全" },
      note: "测试集包含 55 个已见类别物体和 100 个未见类别物体。在未见类别的文本任务上，平滑仍然最好。",
    },
    galleryCaptions: ["项目海报"],
  },
  "synesound": {
    subtitle: "面向 AI 辅助作曲的可视化交互界面",
    blurb: "在画布上混色配和弦，在纸上画出乐谱。SyneSound 将颜色和形状转化为音乐生成模型能理解的创作指令。",
    kind: "交互原型",
    meta: { type: "NOVA 黑客松" },
    tags: ["创意工具", "计算机视觉", "MusicGen", "无障碍设计"],
    walkthroughCaption: "SyneSound 演示 · 1 分钟",
    description: [
      "在听到第一个音之前，能先写出多少音乐？从联觉获得灵感，我们为聋人和重听创作者设计了一张音乐画布。颜色代表音符，箭头指示顺序，圆点的律动让节拍看得见。",
    ],
    sections: [
      {
        heading: "混色与和弦",
        body: ["切换调式，调色板也会改变。试着把同样三个音叠成和弦，再把它们排成音序。"],
      },
      {
        heading: "从画布到声音",
        body: ["画布能精确显示每个音符和和弦。模型根据颜色、调式等线索自由编曲，同一张画布也可能生成不同的音乐。"],
      },
      {
        heading: "双人试用",
        body: ["看不到画布的听众，能听出创作者想表达的情绪吗？两位参与者分别记录了创作意图和听后感受。"],
        referenceLabel: "在 YouTube 观看双人试用 · 0:26",
      },
      {
        heading: "纸上作曲",
        body: ["换掉鼠标，用彩笔在纸上作曲。手机镜头捕捉笔迹，色相提示和声，明暗提示速度，尖锐的转角提示重音。"],
        clipCaption: "笔迹被识别后立即高亮，音乐在 30 到 90 秒后生成。",
        audioCaption: "用这幅画生成的音乐 · 20 秒",
      },
    ],
  },
  "placing-nature": {
    subtitle: "与机械臂协作的交互式找形",
    blurb: "用树枝、手势控制与 YOLOv5 实现的人机协作找形。",
    kind: "研究项目",
    meta: {
      type: "个人作品",
      publication: "CAADRIA 2025 全文录用",
    },
    tags: ["人机协作", "YOLOv5", "手势追踪", "木材", "找形"],
    description: [
      "本项目探讨一种通过人机协作激发创造力的动态设计—建造过程。我们开发了一种交互式机器人建造方法，结合 YOLOv5 模型与手势追踪，来搭建即兴的自然结构。机械臂对人所选取的木材构件进行分类，并识别可能的放置点，把人的输入融入其中，不断调整，直到一个自然木结构成形。",
      "在拾取—放置的各个阶段，人与机器人在学习和建造中交替担任角色。十位参与者共搭建了四十个测试模型和十个最终的自然结构，随后接受访谈并填写问卷。参与者回顾了自己的体验，对检测模型、机器人面对既有结构时的表现，以及材料限制在塑造新形态中的作用有了更深的认识。",
      "研究结果凸显了人如何适应物理反馈与机器操作，从而在材料性与自然特性中进行设计。",
    ],
    note: "由与 Jingyi Liu 的小组作业独立发展而来。",
    videoCaption: "机械臂对树枝分类，并将其放入不断生长的结构中",
    galleryCaptions: [
      "与机械臂和手势的交互式找形",
      "数据流——物体检测与手势控制；建造工作流",
      "实时建造序列与用户预测研究",
      "八位参与者的用户访谈结果",
    ],
  },

  "segmented-image": {
    subtitle: "城市身份空间意象",
    blurb: "借助语义分割、TrueSkill 与实体拼贴装置，量化重庆的城市身份。",
    kind: "研究项目",
    meta: {
      type: "小组作业",
      role: "40% 数据采集 · 50% 设计 · 100% 拼贴编程 · 50% 装置设计 · 50% 实验",
      publication: "CAADRIA 2025 摘要录用",
    },
    tags: ["语义分割", "DPT", "TrueSkill", "随机森林", "城市感知", "交互装置"],
    description: [
      "城市空间要素塑造着人们对城市身份的感知。现有研究要么是缺乏量化分析的小尺度定性研究，要么是忽略内部要素的、基于街景图像的大尺度分析；针对这两方面的局限，我们提出一种随机拼贴方法，来定量研究这些内部要素与整体意象之间的相互关系。",
      "我们聚焦于城市生活中的感知，使用 DPT 对重庆轨道交通进行语义分割，再通过蒙版将要素逐一分离、生成拼贴，并用 TrueSkill 算法对它们的城市意象得分排序。为探索意象感知与要素占比之间的非线性关系，我们做了特征工程，提取出影响最大的七个要素，并训练了两个随机森林模型——出入口模型和高架轨道模型。",
      "这套方法能够识别出对城市意象有贡献的空间要素，为理解城市身份与培育公共记忆提供见解。我们还在分析的基础上制作了一个交互装置，让参与者亲手完成拼贴。",
    ],
    galleryCaptions: [
      "城市意象要素；数据采集与模型训练工作流",
      "随机拼贴——语义分割、蒙版与要素提取",
      "TrueSkill 问卷，以及整个线网中出入口得分的地图",
      "交互装置——要素方块与地形的组装",
    ],
  },

  "robotic-bamboo-weaving": {
    subtitle: "人机协作建造",
    blurb: "由机械臂借助定制末端执行器、在人工协助下编织而成的 3 米高球形竹亭。",
    kind: "工作坊",
    meta: {
      type: "工作坊（DigitalFUTURES 2024）",
      role: "施工组成员（与 15 位参与者一起）· 材料处理 · 形态优化 · 协助机械臂编织",
    },
    tags: ["机器人建造", "竹", "展亭", "定制末端执行器", "人机协作"],
    description: [
      "机器人如何与人协作完成建造，是当下的重要课题。在这次工作坊中，我们与机械臂协作，共同搭建了一座三米高的球形竹亭。人负责准备竹材并搭建钢制底座；机械臂则负责为每一片竹排定位，并在人的协助下把它们编织成球形结构。",
      "机械臂保证了编织过程的高精度与一致性，使得难以手工实现的复杂图案成为可能。机械臂的末端是专门设计的，用来牵引竹排。",
    ],
    videoCaption: "机械臂将竹排编织成球形展亭",
    galleryCaptions: [
      "定制机械末端牵引竹排",
      "机器人编织流程、形态演变与机械末端",
      "现场施工与机械臂编织",
    ],
  },

  "dynamic-facade": {
    subtitle: "可动结构原型设计",
    blurb: "一个模块化的剪刀式结构立面，整体伸缩时其图案随之变化。",
    kind: "工作坊",
    meta: {
      type: "工作坊（4 天）",
      role: "70% 设计 · 100% 激光切割 · 50% 组装",
    },
    tags: ["动态建筑", "剪刀式结构", "激光切割", "原型制作"],
    description: [
      "动态立面把美学与功能融合在一起。这类自适应系统被设计成能响应环境变化或使用者需求，融合了传感器、智能材料和机械部件，并带来不断变化的视觉形象，让建筑成为有生命、会响应的结构。",
      "在这次为期四天的工作坊中，我们用剪刀式结构设计并搭建了一个动态立面的原型。构想是做出一个模块化的表面：当整个结构收缩或展开时，每个方格中的图案随之变化。",
    ],
    videoCaption: "剪刀式结构被手动折叠与展开",
    galleryCaptions: [
      "原型细节——剪刀式连杆与透镜构件",
      "构件、单个可动方盒，以及组装完成的框架",
    ],
  },

  "monument-to-loneliness": {
    subtitle: "使用 CNC 铣削的 1:1 现场建造",
    blurb: "一座莫比乌斯环形木构展亭，经结构优化、CNC 铣削，并在格拉茨工业大学校园中以 1:1 建成。",
    kind: "工作室项目",
    meta: {
      type: "设计课题（格拉茨工业大学）",
      collaborators: "Zhenyang Chen —— 在 8 个小组中被选为最终建造的方案；与 16 位同学共同建造",
      role: "初始形态设计 · 模型制作 · CNC 铣削 · 打磨 · 现场施工",
      publication: "发表于 Baunetz Campus",
    },
    tags: ["莫比乌斯环", "CNC 铣削", "木构节点", "结构优化", "1:1 建造"],
    description: [
      "这座纪念碑的主要构想，是一条局部消失于地下的莫比乌斯环——我们认为它恰好是孤独的象征。设计由两部分组成：一个圆筒和一个拱顶。圆筒有一个狭窄的入口，一次只容一人进入，而且相当高耸，因此人们在这里容易感到孤独。拱顶则开敞得多，并设有座位，鼓励人们聚在一起。",
      "当访客从圆筒走向拱顶，会感受到从孤独到开阔的转变；与此同时，莫比乌斯几何由“内”转“外”，呼应着这种情绪上的变化。这套系统易于组装与拆卸，构件可以被带到世界上任何地方重新搭建。",
    ],
    note: "发表于 Baunetz Campus：baunetz-campus.de ——“Gemeinsam bauen für die Einsamkeit: A Monument to Loneliness”。",
    videoCaption: "CNC 铣削的构件在格拉茨工业大学校园中 1:1 组装",
    galleryCaptions: [
      "现场建成的拱顶",
      "咬合节点、1:30 原型与 CNC 铣削构件",
      "Rhino / Grasshopper 数字建模与结构优化",
      "CNC 铣削、打磨与现场施工",
    ],
  },

  "shape-grammar": {
    subtitle: "数字遗产",
    blurb: "通过推导每个图案背后的形状文法规则，再生阿尔罕布拉宫的装饰纹样。",
    kind: "工作坊",
    meta: {
      type: "工作坊（DigitalFUTURES 2023）",
    },
    tags: ["形状文法", "数字遗产", "伊斯兰几何", "阿尔罕布拉宫", "生成规则"],
    description: [
      "这是一个把形状文法应用于数字遗产的工作坊，以阿尔罕布拉宫的几何装饰为素材。工作流程分为三步：从阿尔罕布拉宫中抽象并简化出一个图案，找出该图案背后的几何规则，再用形状文法机器把它重新生成。",
      "我们用这种方式重建了四个图案。每个图案都被记录为一串变换规则——循环、细分、度数、缩放与角度——它们合在一起，就能从单个起始形状再生出整个装饰，同时附上其所源自的历史图版。",
    ],
    note: "图案由小组成员分别生成；各自的署名标注在原始图纸上。",
    galleryCaptions: ["图案 3 与图案 4——源图版及其变换规则链"],
  },

  "xiongan-wings": {
    subtitle: "3D 打印立面的建模",
    blurb: "对悬挑式 3D 打印立面的 Grasshopper 建模，由现场机器人预制建成。",
    kind: "专业实践",
    meta: {
      type: "职业项目",
      role: "A 区及其立面构件的 Grasshopper 建模",
    },
    tags: ["Grasshopper", "3D 打印", "立面", "机器人预制", "参数化建模"],
    description: [
      "Xiong'an Wings 建筑为五层结构，分为 A、B、C、D 四个区段，建筑两翼悬挑。项目最显著的特征，是两侧巨大的悬挑红色“翅膀”。",
      "这一部分的设计采用数字化设计方法，并使用改性塑料 3D 打印来建造这些“翅膀”。通过采用现场预制的生产模式，依托移动机器人平台的高度灵活性，一座模块化预制工厂得以迅速部署到现场，从而在施工现场批量生产高质量的定制预制构件。",
    ],
    note: "地点：中国雄安 · 面积：23,565.49 m²。Grasshopper 定义与 Jue Zhang 合作编写。",
    galleryCaptions: ["A 区的 Grasshopper 模型及生成的立面构件"],
  },

  "computed-cake": {
    subtitle: "3D 打印蛋糕模具",
    blurb: "参数化的中式传统咬合图案，经 3D 打印成模具，再做成慕斯蛋糕。",
    kind: "工作室项目",
    meta: {
      type: "个人作品 · 设计课题（格拉茨工业大学）",
    },
    tags: ["参数化设计", "数字建造", "3D 打印", "硅胶翻模", "咬合图案"],
    description: [
      "重新思考新的建筑材料，要从使用本地产品、并以出人意料的方式组合它们开始。我们能否在日常活动与制作过程的语境中思考建筑材料？在这个项目中，我向烹饪学习，并把它与参数化设计和数字建造结合起来。",
      "设计灵感来自一种中国传统的咬合图案，我对它进行了重映射、重组与重塑。项目制作了一个正模和一个负模：正模用 PLA 3D 打印，带有四面侧壁以防可食用硅胶漏出；负模是对着正模浇铸的硅胶模具，使用前要烘烤至少两小时。",
      "最终的蛋糕是一款酸奶慕斯蛋糕，内含橙子果冻与饼干底。",
    ],
    galleryCaptions: [
      "完成的酸奶慕斯蛋糕，切开展示层次",
      "图案生成与 3D 打印的模具",
      "蛋糕制作过程",
    ],
  },
};
