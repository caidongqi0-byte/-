const pptxgen = require("pptxgenjs");

// ============================================================
// Color Palette — Ocean Gradient (AI/科技感)
// ============================================================
const C = {
  primary:    "065A82",   // 深海蓝
  secondary:  "1C7293",   // 青蓝
  accent:     "21295C",   // 午夜蓝
  highlight:  "0EA5E9",   // 亮蓝（强调）
  green:      "10B981",   // 翠绿（正面指标）
  orange:     "F59E0B",   // 琥珀（注意）
  red:        "EF4444",   // 红（警告）
  dark:       "1E293B",   // 深灰（正文）
  muted:      "64748B",   // 中灰（次要文字）
  light:      "F0F4F8",   // 浅蓝灰（背景）
  white:      "FFFFFF",
  offWhite:   "F8FAFC",
  cardBg:     "FFFFFF",
};

const FONT = {
  header: "Arial Black",
  body: "Calibri",
};

// ============================================================
// Helpers
// ============================================================
function newSlide(pres) {
  const slide = pres.addSlide();
  slide.background = { color: C.white };
  return slide;
}

function darkSlide(pres) {
  const slide = pres.addSlide();
  slide.background = { color: C.accent };
  return slide;
}

function addPageNum(slide, num, isDark = false) {
  slide.addText(String(num), {
    x: 9.0, y: 5.2, w: 0.6, h: 0.3,
    fontSize: 8, color: isDark ? C.muted : C.muted,
    fontFace: FONT.body, align: "right",
  });
}

function addFooter(pres, slide) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 5.45, w: 10, h: 0.175,
    fill: { color: C.primary },
  });
}

// ============================================================
// Build
// ============================================================
function build() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";  // 10" × 5.625"
  pres.author = "Claude Code";
  pres.title = "AI Agent 2026：从实验到生产的转折年";

  const slides = [];
  let slide;

  // ====== Slide 1: Title ======
  slide = pres.addSlide();
  slide.background = { color: C.accent };
  // Decorative shape top-right
  slide.addShape(pres.shapes.OVAL, {
    x: 7.5, y: -1.5, w: 4, h: 4,
    fill: { color: C.secondary, transparency: 70 },
  });
  slide.addShape(pres.shapes.OVAL, {
    x: 8.5, y: 3.5, w: 3, h: 3,
    fill: { color: C.primary, transparency: 60 },
  });
  slide.addText("AI Agent 2026", {
    x: 0.8, y: 1.2, w: 8, h: 1,
    fontSize: 44, fontFace: FONT.header, color: C.white, bold: true,
    margin: 0,
  });
  slide.addText("从实验到生产的转折年", {
    x: 0.8, y: 2.3, w: 8, h: 0.7,
    fontSize: 26, fontFace: FONT.body, color: C.highlight,
    margin: 0,
  });
  slide.addText([
    { text: "核心概念 · 主流框架对比 · 协议标准化 · 学习路径 · 生产实践", options: {} },
  ], {
    x: 0.8, y: 3.3, w: 8, h: 0.5,
    fontSize: 14, fontFace: FONT.body, color: C.muted,
  });
  slide.addText("2026.06 · 基于多来源独立验证", {
    x: 0.8, y: 4.9, w: 5, h: 0.3,
    fontSize: 10, fontFace: FONT.body, color: C.muted,
  });

  // ====== Slide 2: 什么是 AI Agent ======
  slide = newSlide(pres);
  slide.addText("什么是 AI Agent？", {
    x: 0.7, y: 0.3, w: 8, h: 0.7,
    fontSize: 30, fontFace: FONT.header, color: C.accent, bold: true, margin: 0,
  });
  // Left accent bar
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.7, y: 1.15, w: 0.06, h: 0.35,
    fill: { color: C.highlight },
  });
  slide.addText("自主感知环境、推理目标、使用工具执行多步骤任务的软件系统。核心判定：它自己决定下一步做什么。", {
    x: 0.95, y: 1.1, w: 8.3, h: 0.45,
    fontSize: 13, fontFace: FONT.body, color: C.dark,
  });

  // Three columns — Agent vs Workflow vs Bot
  const cols = [
    { title: "🤖 Agent", items: ["自己决定下一步", "ReAct 循环", "工具调用自主选择", "适应新情况"], color: C.green },
    { title: "⚙️ 工作流", items: ["确定性编排", "固定步骤流程", "人类完全控制", "可预测输出"], color: C.highlight },
    { title: "💬 聊天机器人", items: ["单轮对话", "无工具调用", "无状态记忆", "纯文本交互"], color: C.muted },
  ];
  cols.forEach((col, i) => {
    const x = 0.7 + i * 3.0;
    // Card bg
    slide.addShape(pres.shapes.RECTANGLE, {
      x, y: 1.85, w: 2.7, h: 3.1,
      fill: { color: C.offWhite },
    });
    // Top accent
    slide.addShape(pres.shapes.RECTANGLE, {
      x, y: 1.85, w: 2.7, h: 0.06,
      fill: { color: col.color },
    });
    slide.addText(col.title, {
      x: x + 0.2, y: 2.1, w: 2.3, h: 0.45,
      fontSize: 15, fontFace: FONT.header, color: C.dark, bold: true, margin: 0,
    });
    slide.addText(col.items.map((t, idx) => ({
      text: t,
      options: { bullet: true, breakLine: idx < col.items.length - 1 },
    })), {
      x: x + 0.2, y: 2.7, w: 2.3, h: 2.1,
      fontSize: 11, fontFace: FONT.body, color: C.dark, paraSpaceAfter: 6,
    });
  });

  // Bottom hint
  slide.addText([
    { text: "判断标准：", options: { bold: true } },
    { text: " \"如果我必须提前写下所有可能的下一步，能不扭曲自己就做到吗？\" — 能 → 工作流；不能 → Agent 候选" },
  ], {
    x: 0.7, y: 4.65, w: 8.6, h: 0.4,
    fontSize: 10, fontFace: FONT.body, color: C.muted,
  });
  addFooter(pres, slide);

  // ====== Slide 3: 2026 为何是 Agent 元年 ======
  slide = newSlide(pres);
  slide.addText("2026：为什么是 Agent 元年？", {
    x: 0.7, y: 0.3, w: 8, h: 0.7,
    fontSize: 30, fontFace: FONT.header, color: C.accent, bold: true, margin: 0,
  });

  const stats = [
    { num: "40%", label: "企业应用将嵌入 Agent", sub: "Gartner 预测" },
    { num: "$7.5B", label: "Agent 市场规模", sub: "46.3% CAGR" },
    { num: "97M", label: "MCP 月下载量", sub: "16 月增长 4750%" },
    { num: "150+", label: "组织支持 A2A 协议", sub: "Linux Foundation 治理" },
  ];
  stats.forEach((s, i) => {
    const x = 0.5 + (i % 2) * 4.7;
    const y = 1.3 + Math.floor(i / 2) * 1.85;
    slide.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 4.3, h: 1.55,
      fill: { color: C.offWhite },
    });
    slide.addText(s.num, {
      x: x + 0.3, y: y + 0.15, w: 2.0, h: 0.65,
      fontSize: 32, fontFace: FONT.header, color: C.primary, bold: true, margin: 0,
    });
    slide.addText(s.label, {
      x: x + 2.4, y: y + 0.25, w: 1.7, h: 0.35,
      fontSize: 13, fontFace: FONT.body, color: C.dark, bold: true, margin: 0,
    });
    slide.addText(s.sub, {
      x: x + 2.4, y: y + 0.65, w: 1.7, h: 0.3,
      fontSize: 9, fontFace: FONT.body, color: C.muted,
    });
  });
  addFooter(pres, slide);

  // ====== Slide 4: 主流框架全景图 ======
  slide = newSlide(pres);
  slide.addText("主流框架全景图", {
    x: 0.7, y: 0.3, w: 8, h: 0.7,
    fontSize: 30, fontFace: FONT.header, color: C.accent, bold: true, margin: 0,
  });

  const headers = ["框架", "版本", "定位", "状态"];
  const rows = [
    ["LangGraph", "v1.2.4", "有状态图编排引擎", "🟢 活跃"],
    ["CrewAI", "v1.14.7", "角色分工多Agent协作", "🟢 活跃"],
    ["OpenAI Agents SDK", "v0.15.1", "轻量多Agent+handoff", "🟢 活跃"],
    ["Anthropic Agent SDK", "v2.1.150+", "编程Agent引擎", "🟢 活跃"],
    ["AutoGen", "v0.7.5", "对话式多Agent", "🔴 维护模式"],
  ];

  const tableData = [
    headers.map(h => ({ text: h, options: { bold: true, color: C.white, fill: { color: C.primary }, fontSize: 11, fontFace: FONT.body, align: "center" } })),
    ...rows.map(r => r.map((c, ci) => ({
      text: c,
      options: {
        fill: { color: ci === 0 ? C.offWhite : C.white },
        fontSize: 10.5, fontFace: FONT.body, color: C.dark, align: "center",
        bold: ci === 0,
      },
    }))),
  ];

  slide.addTable(tableData, {
    x: 0.5, y: 1.2, w: 9.0,
    colW: [1.8, 1.2, 3.5, 1.5],
    border: { pt: 0.5, color: C.light },
    rowH: [0.4, 0.45, 0.45, 0.45, 0.45, 0.45],
    autoPage: false,
  });

  // Decision tree
  slide.addText("选型建议", {
    x: 0.7, y: 4.15, w: 8, h: 0.35,
    fontSize: 14, fontFace: FONT.header, color: C.accent, bold: true, margin: 0,
  });
  slide.addText([
    { text: "复杂分支 / 审计追踪 → LangGraph", options: { breakLine: true } },
    { text: "角色分工 / 内容流水线 → CrewAI", options: { breakLine: true } },
    { text: "OpenAI 生态 / 快速原型 → OpenAI Agents SDK", options: { breakLine: true } },
    { text: "编程 Agent / 代码生成 → Anthropic Agent SDK", options: { breakLine: true } },
    { text: "已有 AutoGen → 计划迁移", options: { color: C.orange } },
  ], {
    x: 0.7, y: 4.55, w: 8.6, h: 0.9,
    fontSize: 10, fontFace: FONT.body, color: C.dark, paraSpaceAfter: 2,
  });
  addFooter(pres, slide);

  // ====== Slide 5: 协议标准化 ======
  slide = newSlide(pres);
  slide.addText("协议标准化：Agent 的\"TCP/IP\"", {
    x: 0.7, y: 0.3, w: 8, h: 0.7,
    fontSize: 30, fontFace: FONT.header, color: C.accent, bold: true, margin: 0,
  });

  // MCP card
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.2, w: 4.3, h: 3.8,
    fill: { color: C.offWhite },
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.2, w: 4.3, h: 0.06,
    fill: { color: C.highlight },
  });
  slide.addText("MCP (Model Context Protocol)", {
    x: 0.8, y: 1.45, w: 3.7, h: 0.35,
    fontSize: 16, fontFace: FONT.header, color: C.primary, bold: true, margin: 0,
  });
  slide.addText("Agent → 工具", {
    x: 0.8, y: 1.85, w: 3.7, h: 0.3,
    fontSize: 12, fontFace: FONT.body, color: C.highlight, bold: true, margin: 0,
  });
  slide.addText([
    { text: "2026-07-28 去会话化重构", options: { bullet: true, breakLine: true, bold: true, color: C.primary } },
    { text: "移除 Session-Id → 无状态协议", options: { bullet: true, breakLine: true } },
    { text: "MCP Apps：交互式 UI 嵌入聊天", options: { bullet: true, breakLine: true } },
    { text: "Linux Foundation 治理", options: { bullet: true, breakLine: true } },
    { text: "月下载量 9700 万次", options: { bullet: true } },
  ], {
    x: 0.8, y: 2.3, w: 3.7, h: 2.3,
    fontSize: 10.5, fontFace: FONT.body, color: C.dark, paraSpaceAfter: 10,
  });

  // A2A card
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 5.2, y: 1.2, w: 4.3, h: 3.8,
    fill: { color: C.offWhite },
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 5.2, y: 1.2, w: 4.3, h: 0.06,
    fill: { color: C.green },
  });
  slide.addText("A2A (Agent-to-Agent)", {
    x: 5.5, y: 1.45, w: 3.7, h: 0.35,
    fontSize: 16, fontFace: FONT.header, color: C.primary, bold: true, margin: 0,
  });
  slide.addText("Agent → Agent", {
    x: 5.5, y: 1.85, w: 3.7, h: 0.3,
    fontSize: 12, fontFace: FONT.body, color: C.green, bold: true, margin: 0,
  });
  slide.addText([
    { text: "Agent Card 自动发现能力", options: { bullet: true, breakLine: true, bold: true, color: C.primary } },
    { text: "JSON-RPC / SSE / MQTT 多传输", options: { bullet: true, breakLine: true } },
    { text: "v1.0 预计 2026 年中 GA", options: { bullet: true, breakLine: true } },
    { text: "150+ 组织支持", options: { bullet: true, breakLine: true } },
    { text: "MCP + A2A = 互补协议栈", options: { bullet: true } },
  ], {
    x: 5.5, y: 2.3, w: 3.7, h: 2.3,
    fontSize: 10.5, fontFace: FONT.body, color: C.dark, paraSpaceAfter: 10,
  });
  addFooter(pres, slide);

  // ====== Slide 6: 前沿趋势 ======
  slide = newSlide(pres);
  slide.addText("2026 前沿趋势", {
    x: 0.7, y: 0.3, w: 8, h: 0.7,
    fontSize: 30, fontFace: FONT.header, color: C.accent, bold: true, margin: 0,
  });

  const trends = [
    {
      title: "RL 驱动的模型原生 Agent",
      desc: "工具使用、规划、记忆被 RL 训练内化到模型参数中。Tool-N1、DeepResearcher 等论文标志着从提示工程到模型训练的范式转变。",
    },
    {
      title: "OS/GUI Agent 接近人类水平",
      desc: "Agent S3 (ICLR 2025 最佳论文) 在 OSWorld 达到 69.9%，接近人类 72%。Computer Use 能力进入主流框架。",
    },
    {
      title: "多 Agent 协作工程化",
      desc: "MegaAgent 扩展到 590 Agent 模拟；iMAD (AAAI 2026) 节省 92% Token 同时提升准确率 13.5%。",
    },
    {
      title: "Cloud Agent 平台成熟",
      desc: "Anthropic Managed Agents：Dreaming 记忆、Outcomes 评分循环、Multi-Agent 编排、自托管沙箱，全面进入 Beta。",
    },
  ];

  trends.forEach((t, i) => {
    const y = 1.15 + i * 1.05;
    slide.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y, w: 9.0, h: 0.9,
      fill: { color: i % 2 === 0 ? C.offWhite : C.white },
    });
    slide.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y, w: 0.06, h: 0.9,
      fill: { color: C.highlight },
    });
    slide.addText(t.title, {
      x: 0.8, y: y + 0.06, w: 8.4, h: 0.32,
      fontSize: 14, fontFace: FONT.header, color: C.primary, bold: true, margin: 0,
    });
    slide.addText(t.desc, {
      x: 0.8, y: y + 0.42, w: 8.4, h: 0.38,
      fontSize: 10, fontFace: FONT.body, color: C.dark, margin: 0,
    });
  });
  addFooter(pres, slide);

  // ====== Slide 7: 学习路径 ======
  slide = newSlide(pres);
  slide.addText("AI Agent 学习路径", {
    x: 0.7, y: 0.3, w: 8, h: 0.7,
    fontSize: 30, fontFace: FONT.header, color: C.accent, bold: true, margin: 0,
  });

  const stages = [
    { s: "0", title: "理解本质", desc: "Agent vs 工作流 vs Bot", icon: "💡" },
    { s: "1", title: "最小循环", desc: "手工实现 ReAct (50-150行)", icon: "🔧" },
    { s: "2", title: "工具+RAG", desc: "搜索/数据库/记忆管理", icon: "🔗" },
    { s: "3", title: "学习框架", desc: "LangGraph / CrewAI / SDK", icon: "📚" },
    { s: "4", title: "多Agent", desc: "协调、通信、角色分工", icon: "🤝" },
    { s: "5", title: "协议集成", desc: "MCP / A2A / 技能打包", icon: "📦" },
    { s: "6", title: "GUI Agent", desc: "浏览器/计算机使用", icon: "🖥️" },
    { s: "7", title: "生产化", desc: "评估/可观察性/安全", icon: "🚀" },
  ];

  stages.forEach((st, i) => {
    const x = 0.4 + (i % 4) * 2.35;
    const y = 1.2 + Math.floor(i / 4) * 2.0;
    slide.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 2.15, h: 1.7,
      fill: { color: C.offWhite },
    });
    // Stage number
    slide.addText(st.s, {
      x: x + 0.15, y: y + 0.08, w: 0.4, h: 0.35,
      fontSize: 18, fontFace: FONT.header, color: C.primary, bold: true, margin: 0,
    });
    slide.addText(st.icon, {
      x: x + 0.55, y: y + 0.08, w: 0.4, h: 0.35,
      fontSize: 16, margin: 0,
    });
    slide.addText(st.title, {
      x: x + 0.15, y: y + 0.55, w: 1.85, h: 0.3,
      fontSize: 12, fontFace: FONT.header, color: C.dark, bold: true, margin: 0,
    });
    slide.addText(st.desc, {
      x: x + 0.15, y: y + 0.95, w: 1.85, h: 0.5,
      fontSize: 9, fontFace: FONT.body, color: C.muted, margin: 0,
    });
  });
  addFooter(pres, slide);

  // ====== Slide 8: 中文学习资源 ======
  slide = newSlide(pres);
  slide.addText("中文学习资源", {
    x: 0.7, y: 0.3, w: 8, h: 0.7,
    fontSize: 30, fontFace: FONT.header, color: C.accent, bold: true, margin: 0,
  });

  const resHeaders = ["资源", "平台", "亮点"];
  const resRows = [
    ["Hello Agents (46.7k⭐)", "Datawhale", "16 章系统性中文教程"],
    ["Agent Learning Hub", "Datawhale", "完整学习路线 + 资源清单"],
    ["Learn Claude Code", "shareAI", "从零复刻 Claude Code Agent"],
    ["Hugging Multi-Agent", "Datawhale", "MetaGPT 多智能体教程"],
    ["Microsoft AI Agents", "GitHub", "零基础入门 12 课（免费）"],
    ["HuggingFace Agents", "HF", "4 单元免费课程"],
    ["Andrew Ng Agentic AI", "DeepLearning.AI", "5 模块（可免费旁听）"],
  ];

  slide.addTable([
    resHeaders.map(h => ({ text: h, options: { bold: true, color: C.white, fill: { color: C.primary }, fontSize: 11, fontFace: FONT.body } })),
    ...resRows.map(r => r.map(c => ({
      text: c, options: { fill: { color: C.white }, fontSize: 10.5, fontFace: FONT.body, color: C.dark },
    }))),
  ], {
    x: 0.5, y: 1.2, w: 9.0,
    colW: [3.5, 2.0, 3.5],
    border: { pt: 0.5, color: C.light },
    rowH: [0.38, 0.42, 0.42, 0.42, 0.42, 0.42, 0.42, 0.42],
  });
  addFooter(pres, slide);

  // ====== Slide 9: 生产最佳实践 ======
  slide = newSlide(pres);
  slide.addText("生产最佳实践", {
    x: 0.7, y: 0.3, w: 8, h: 0.7,
    fontSize: 30, fontFace: FONT.header, color: C.accent, bold: true, margin: 0,
  });

  const practices = [
    { n: "1", title: "做最简单的事", desc: "从单次 LLM 调用开始，只在必要时引入 Agent 循环" },
    { n: "2", title: "数据质量第一", desc: "差劣数据是第一失败点。本体论可提升准确率 20%，减少调用 39%" },
    { n: "3", title: "ADLC 生命周期", desc: "构建 → 测试 → 部署 → 监控 → 迭代 → 治理。评估轨迹，不只输出" },
    { n: "4", title: "3-5 Agent 最佳", desc: "更多 Agent = 指数级通信开销。Fat Skills, Thin Harness" },
    { n: "5", title: "可观察性不可妥协", desc: "OpenTelemetry 全链路追踪：成功率、延迟、成本、安全违规" },
  ];

  practices.forEach((p, i) => {
    const y = 1.25 + i * 0.82;
    // Number circle
    slide.addShape(pres.shapes.OVAL, {
      x: 0.7, y: y + 0.05, w: 0.45, h: 0.45,
      fill: { color: C.primary },
    });
    slide.addText(p.n, {
      x: 0.7, y: y + 0.07, w: 0.45, h: 0.4,
      fontSize: 18, fontFace: FONT.header, color: C.white, bold: true,
      align: "center", valign: "middle", margin: 0,
    });
    slide.addText(p.title, {
      x: 1.35, y: y + 0.02, w: 8, h: 0.3,
      fontSize: 15, fontFace: FONT.header, color: C.dark, bold: true, margin: 0,
    });
    slide.addText(p.desc, {
      x: 1.35, y: y + 0.35, w: 8, h: 0.3,
      fontSize: 10.5, fontFace: FONT.body, color: C.muted, margin: 0,
    });
  });
  addFooter(pres, slide);

  // ====== Slide 10: 从这里开始 ======
  slide = darkSlide(pres);
  slide.addText("🚀 从这里开始", {
    x: 0.8, y: 0.35, w: 8, h: 0.7,
    fontSize: 32, fontFace: FONT.header, color: C.white, bold: true, margin: 0,
  });

  const steps = [
    { t: "📖 读两篇文章", d: "Anthropic \"Building Effective Agents\" + OpenAI \"Practical Guide\"" },
    { t: "🎓 学一个课程", d: "Microsoft AI Agents（零基础）或 hello-agents（中文，有基础）" },
    { t: "💻 动手构建", d: "调用 LLM API + 定义一个 tool + 手工实现 ReAct（50-150行）" },
    { t: "🏗️ 深入框架", d: "LangGraph（编排）或 CrewAI（协作）+ 学习 MCP 连接外部工具" },
    { t: "🔬 进阶探索", d: "多 Agent 系统设计 + 生产可观察性 + 评估体系" },
  ];

  steps.forEach((s, i) => {
    const y = 1.35 + i * 0.78;
    slide.addText(s.t, {
      x: 0.8, y, w: 8.4, h: 0.3,
      fontSize: 15, fontFace: FONT.header, color: C.highlight, bold: true, margin: 0,
    });
    slide.addText(s.d, {
      x: 0.8, y: y + 0.33, w: 8.4, h: 0.28,
      fontSize: 11, fontFace: FONT.body, color: "94A3B8", margin: 0,
    });
  });

  slide.addText("AI Agent 不是魔法 — 它是工程设计。从简单开始，用数据驱动迭代。", {
    x: 0.8, y: 5.0, w: 8.4, h: 0.3,
    fontSize: 10, fontFace: FONT.body, color: C.muted, italic: true,
  });

  // ====== Write ======
  const outPath = "AI-Agent-2026-学习指南.pptx";
  pres.writeFile({ fileName: outPath }).then(() => {
    console.log("✅ PPTX created: " + outPath);
  }).catch(err => {
    console.error("❌ Error:", err);
  });
}

build();
