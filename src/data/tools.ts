import { Category } from '../types';

export const defaultCategories: Category[] = [
  {
    id: "ai-models",
    title: "Models",
    color: "bg-blue-500", // 藍色 = 溝通、對話、智慧
    bookmarks: [
      {
        id: "chatgpt",
        title: "ChatGPT",
        url: "https://platform.openai.com/api-keys",
        quotaInfo: "OpenAI API Key 管理",
      },
      {
        id: "gemini",
        title: "Gemini",
        url: "https://aistudio.google.com/api-keys",
        quotaInfo: "Google AI Studio API Key 管理",
      },
      {
        id: "openrouter",
        title: "OpenRouter",
        url: "https://openrouter.ai/settings/keys",
        quotaInfo: "聚合多種 AI 模型 API Key 管理",
      },
      {
        id: "nvidia-build",
        title: "NVIDIA Build",
        url: "https://build.nvidia.com/settings/api-keys",
        quotaInfo: "NVIDIA NIM API Key 管理",
      },
      {
        id: "grok",
        title: "Grok",
        url: "https://console.x.ai/",
        quotaInfo: "xAI API Key 管理",
      },
      {
        id: "groq",
        title: "Groq",
        url: "https://console.groq.com/keys",
        quotaInfo: "永久免費，高速推論，有 rate limit",
      },
      {
        id: "huggingface",
        title: "Hugging Face",
        url: "https://huggingface.co/settings/tokens",
        quotaInfo: "永久免費 Serverless Inference API",
      },
      {
        id: "mistral-ai",
        title: "Mistral AI",
        url: "https://mistral.ai/",
        quotaInfo: "永久免費層，歐洲頂尖模型",
      },
      {
        id: "cerebras",
        title: "Cerebras",
        url: "https://cloud.cerebras.ai/platform",
        quotaInfo: "永久免費，Llama 系列，速度快",
      },
      {
        id: "fal-ai",
        title: "fal.ai",
        url: "https://fal.ai/",
        quotaInfo: "圖像/影片生成模型 API 平台",
      },
    ],
  },
  {
    id: "ai-agents",
    title: "AI Agents",
    color: "bg-emerald-600", // 翠綠色 = 智能代理、自動執行
    bookmarks: [
      {
        id: "hermes",
        title: "Hermes Agent",
        url: "https://hermes-agent.nousresearch.com/",
        quotaInfo: "開源的自主 AI Agent 框架",
      },
      {
        id: "openclaw",
        title: "OpenClaw",
        url: "https://openclaw.ai",
        quotaInfo: "開源個人 AI 助理，支援多種通訊軟體",
      },
      {
        id: "anygen",
        title: "AnyGen",
        url: "https://www.anygen.io",
        quotaInfo: "每日可獲取新積分: 200點",
        appUrl: "https://www.anygen.io/share/3SzLK5N3thOa0PfO3HGtYl?share_id=7593315276813242078",
      },
      {
        id: "manus",
        title: "Manus",
        url: "https://manus.im",
        quotaInfo: "每日可獲取新積分: 300點",
      },
      {
        id: "genspark",
        title: "Genspark",
        url: "https://www.genspark.ai/",
        quotaInfo: "100 credits/day",
      },
      {
        id: "muse",
        title: "Muse",
        url: "https://muse.ai/",
        quotaInfo: "Meta 個人 AI Agent，會主動協助並在背景持續執行任務，有免費方案",
      },
      {
        id: "claude-duet",
        title: "Claude Duet",
        url: "https://claude.com/product/claude-duet",
        quotaInfo: "Anthropic 主動型工作 AI Agent，research preview（限美國受邀 Pro/Max 用戶）",
      },
      {
        id: "crew-ai",
        title: "CrewAI",
        url: "https://crewai.com",
        quotaInfo: "免費版有使用限制",
      },
      {
        id: "mausbot",
        title: "OpenMausBot",
        url: "https://mausbot.com/",
        quotaInfo: "Open-source Grok Bot alternative",
      },
      {
        id: "lobechat",
        title: "LobeChat",
        url: "https://lobechat.com",
        quotaInfo: "開源平台，支援雲端或自架",
      },
      {
        id: "langgraph",
        title: "LangGraph",
        url: "https://langchain-ai.github.io/langgraph",
        quotaInfo: "用圖結構編排多 Agent，開源免費",
      },
      {
        id: "owl-agent",
        title: "OWL",
        url: "https://github.com/camel-ai/owl",
        quotaInfo: "多 Agent 協作框架，開源免費",
      },
      {
        id: "pydantic-ai",
        title: "pydantic-ai",
        url: "https://ai.pydantic.dev",
        quotaInfo: "類型安全的 Python Agent 框架",
      },
      {
        id: "copilotkit",
        title: "CopilotKit",
        url: "https://copilotkit.ai",
        quotaInfo: "將 AI Copilot 嵌入 React 應用",
      },
      {
        id: "awesome-agents",
        title: "Awesome Agents",
        url: "https://github.com/kyrolabs/awesome-agents",
        quotaInfo: "100+ 開源 Agent 工具精選清單",
      },
    ],
  },
  {
    id: "ai-browser",
    title: "AI Browser",
    color: "bg-indigo-500",
    bookmarks: [
      {
        id: "comet",
        title: "Comet",
        url: "https://www.perplexity.ai/comet",
        quotaInfo: "Perplexity 推出的 AI 瀏覽器，內建 AI 助理代你瀏覽與操作網頁",
      },
      {
        id: "ego-lite",
        title: "Ego Lite",
        url: "https://lite.ego.app/zh-hant",
        quotaInfo: "為 AI Agent 打造的網頁自動化瀏覽器，可沿用你的登入狀態",
      },
    ],
  },
  {
    id: "cli",
    title: "CLI",
    color: "bg-slate-600", // 石板灰 = 工具、穩定、專業
    bookmarks: [
      {
        id: "claude-code-cli",
        title: "Claude Code",
        url: "https://claude.ai/code",
        quotaInfo: "Anthropic 命令列 AI 編程 agent",
      },
      {
        id: "aider",
        title: "Aider",
        url: "https://aider.chat",
        quotaInfo: "終端機 AI 結對編程工具，開源免費",
      },
    ],
  },
  {
    id: "system-design",
    title: "System Design",
    color: "bg-zinc-500", // 鋅灰色 = 擴展、插件、增強
    bookmarks: [
      {
        id: "greatfrontend-system-design",
        title: "GreatFrontEnd System Design",
        url: "https://www.greatfrontend.com/front-end-system-design-playbook",
        quotaInfo: "前端系統設計教學手冊",
      },
      {
        id: "hellointerview",
        title: "Hello Interview",
        url: "https://www.hellointerview.com/",
        quotaInfo: "系統設計面試準備平台",
      },
      {
        id: "system-design-gpt",
        title: "System Design GPT",
        url: "https://chatgpt.com/g/g-hdVziaooT-system-design-gpt",
        quotaInfo: "系統設計 AI 問答助手",
      },
      {
        id: "excalidraw",
        title: "Excalidraw",
        url: "https://excalidraw.com/",
        quotaInfo: "手繪風格白板工具，免費使用",
      },
    ],
  },
  {
    id: "claude-code",
    title: "Claude Code",
    color: "bg-orange-500",
    bookmarks: [
      {
        id: "claude-directory",
        title: "Claude Directory",
        url: "https://code.claude.com/docs/en/claude-directory",
        quotaInfo: "Claude Code 官方 Agent 目錄文件",
      },
      {
        id: "anthropics-skills",
        title: "Anthropic Skills",
        url: "https://github.com/anthropics/skills",
        quotaInfo: "Anthropic 官方 Claude Code skills 集合",
      },
      {
        id: "everything-claude-code",
        title: "Everything Claude Code",
        url: "https://github.com/affaan-m/everything-claude-code",
        quotaInfo: "Claude Code 資源整合清單 plugin",
      },
      {
        id: "gstack",
        title: "Gstack",
        url: "https://github.com/garrytan/gstack",
        quotaInfo: "YC CEO 的 Claude Code 角色導向 skills 工作流",
      },
      {
        id: "agency-agents",
        title: "Agency Agents",
        url: "https://github.com/msitarzewski/agency-agents",
        quotaInfo: "Claude Code 多 Agent 協作框架",
      },
      {
        id: "ruflo",
        title: "Ruflo",
        url: "https://github.com/ruvnet/ruflo",
        quotaInfo: "Claude Code 自動化工作流框架(Claude Flow)",
      },
      {
        id: "claude-trading-skills",
        title: "Claude Trading Skills",
        url: "https://github.com/tradermonty/claude-trading-skills",
        quotaInfo: "Claude Code skills for equity investors and traders",
      },
    ],
  },
  {
    id: "plugin",
    title: "Plugin",
    color: "bg-violet-600",
    bookmarks: [
      {
        id: "ecc",
        title: "ECC",
        url: "https://github.com/affaan-m/ECC",
        quotaInfo: "Agent harness 效能優化系統：skills、記憶、安全，支援 Claude Code、Codex、Cursor 等",
      },
      {
        id: "superpowers",
        title: "Superpowers",
        url: "https://github.com/obra/superpowers",
        quotaInfo: "Agentic skills 框架與開發方法論 plugin",
      },
      {
        id: "understand-anything",
        title: "Understand Anything",
        url: "https://github.com/Lum1104/Understand-Anything",
        quotaInfo: "多模態理解框架，支援影片、音訊、圖片一鍵分析",
      },
      {
        id: "modern-web-guidance",
        title: "Modern Web Guidance",
        url: "https://developer.chrome.com/docs/modern-web-guidance?hl=zh-tw",
        quotaInfo: "Chrome 官方現代 Web 開發最佳實務 agent skills",
      },
    ],
  },
  {
    id: "predict",
    title: "Predict",
    color: "bg-amber-600",
    bookmarks: [
      {
        id: "predict-fun",
        title: "Predict.fun",
        url: "https://predict.fun/",
        quotaInfo: "預測市場平台",
      },
      {
        id: "foregate",
        title: "Foregate",
        url: "https://www.foregate.com/",
        quotaInfo: "預測市場平台",
      },
      {
        id: "opta-analyst",
        title: "Opta Analyst",
        url: "https://theanalyst.com/competition/fifa-world-cup/predictions",
        quotaInfo: "運動賽事數據預測分析",
      },
    ],
  },
  {
    id: "web-data",
    title: "Web Data",
    color: "bg-cyan-600", // 青色 = 數據、網絡、流動
    bookmarks: [
      {
        id: "similarweb",
        title: "SimilarWeb",
        url: "https://www.similarweb.com",
        quotaInfo: "網站流量與競品分析，免費版有限制",
      },
      {
        id: "firecrawl",
        title: "Firecrawl",
        url: "https://firecrawl.dev/agent",
        quotaInfo: "5 free daily runs",
      },
      {
        id: "aptify",
        title: "Aptify",
        url: "https://apify.com/",
        quotaInfo: "$5 to spend in Apify Store",
      },
      {
        id: "browseruse",
        title: "Browser Use",
        url: "https://browser-use.com/",
        quotaInfo: "3 concurrent agents & browsers",
      },
      {
        id: "browseai",
        title: "Browse AI",
        url: "https://www.browse.ai/",
        quotaInfo: "50 Credits per month",
      },
      {
        id: "capalyze",
        title: "Capalyze",
        url: "https://www.capalyze.ai",
        quotaInfo: "AI 驅動的自動化資料收集與分析",
      },
      {
        id: "vanna-ai",
        title: "Vanna AI",
        url: "https://vanna.ai",
        quotaInfo: "自然語言轉 SQL，開源免費",
      },
      {
        id: "gpt-researcher",
        title: "GPT Researcher",
        url: "https://gptr.dev",
        quotaInfo: "自動化研究 Agent，開源免費",
      },
      {
        id: "chroma",
        title: "Chroma",
        url: "https://trychroma.com",
        quotaInfo: "開源向量資料庫，適合 RAG 應用",
      },
      {
        id: "wayback-machine",
        title: "Wayback Machine",
        url: "https://web.archive.org/",
        quotaInfo: "網站歷史存檔查詢，免費",
      },
    ],
  },
  {
    id: "mcp-tools",
    title: "MCP",
    color: "bg-purple-600",
    bookmarks: [
      {
        id: "tavily",
        title: "Tavily",
        url: "https://tavily.com",
        quotaInfo: "專為 AI Agent 設計的搜尋引擎，1000 credits/mo",
      },
      {
        id: "context7",
        title: "Context7",
        url: "https://context7.com",
        quotaInfo: "將最新函式庫文件注入 LLM 上下文",
      },
      {
        id: "mcp-playwright",
        title: "MCP Playwright",
        url: "https://github.com/microsoft/playwright-mcp",
        quotaInfo: "為 LLM 提供瀏覽器自動化能力",
      },
      {
        id: "fastmcp",
        title: "fastmcp",
        url: "https://github.com/jlowin/fastmcp",
        quotaInfo: "快速搭建 MCP 服務，開源免費",
      },
      {
        id: "mcphub",
        title: "MCPHub",
        url: "https://mcphub.io",
        quotaInfo: "透過 HTTP 管理多個 MCP 服務",
      },
      {
        id: "codegraph",
        title: "CodeGraph",
        url: "https://colbymchenry.github.io/codegraph/",
        quotaInfo: "視覺化程式碼依賴關係圖，開源免費",
      },
      {
        id: "sentry-mcp",
        title: "Sentry MCP",
        url: "https://github.com/getsentry/sentry-mcp",
        quotaInfo: "Sentry 官方 MCP 伺服器，串接 issues／events／releases",
      },
    ],
  },
  {
    id: "cloud",
    title: "Cloud",
    color: "bg-sky-500", // 天藍色 = 雲端、部署、擴展
    bookmarks: [
      {
        id: "vercel",
        title: "Vercel",
        url: "https://vercel.com",
        quotaInfo: "前端雲端部署平台，免費方案可用",
      },
      {
        id: "netlify",
        title: "Netlify",
        url: "https://netlify.com",
        quotaInfo: "靜態網站與 serverless 部署平台",
      },
    ],
  },
  {
    id: "ai-tools",
    title: "AI Tools",
    color: "bg-amber-500",
    bookmarks: [
      {
        id: "theresanaiforthat",
        title: "There's An AI For That",
        url: "https://theresanaiforthat.com",
        quotaInfo: "Global #10,205 · 老牌目錄，5000+ 工具每日更新",
      },
      {
        id: "toolify-ai",
        title: "Toolify.ai",
        url: "https://toolify.ai",
        quotaInfo: "Global #27,588 · 有流量排名與使用趨勢數據",
      },
      {
        id: "ai-bot",
        title: "AI 工具集",
        url: "https://ai-bot.cn",
        quotaInfo: "Global #32,965 · 中文最大 AI 工具導航站",
      },
      {
        id: "creati-ai",
        title: "Creati.ai",
        url: "https://creati.ai/tw/",
        quotaInfo: "Global #70,811 · AI 工具目錄，涵蓋各類應用場景",
      },
      {
        id: "futurepedia",
        title: "Futurepedia",
        url: "https://www.futurepedia.io/ai-tools",
        quotaInfo: "Global #91,370 · 全球知名 AI 工具資料庫",
      },
      {
        id: "aitools-aiting",
        title: "AI.Tools",
        url: "https://aitools.aiting.com/tw/",
        quotaInfo: "繁中 AI 工具導覽平台",
      },
    ],
  },
  {
    id: "course",
    title: "Course",
    color: "bg-yellow-600",
    bookmarks: [
      {
        id: "claude-academy",
        title: "Claude Academy",
        url: "https://academy.claude.com/zh-TW",
      },
      {
        id: "deeplearning-ai",
        title: "DeepLearning.AI",
        url: "https://www.deeplearning.ai",
        quotaInfo: "AI 專業課程平台，含免費短期課程",
      },
      {
        id: "prompting-guide",
        title: "Prompting Guide",
        url: "https://www.promptingguide.ai/zh",
        quotaInfo: "完整 Prompt 工程指南，免費閱讀",
      },
      {
        id: "anthropic-prompt-tutorial",
        title: "Anthropic Prompt 教程",
        url: "https://github.com/anthropics/prompt-eng-interactive-tutorial",
        quotaInfo: "9 章 + Jupyter Notebook 實操練習",
      },
      {
        id: "anthropic-docs",
        title: "Anthropic 官方文件",
        url: "https://docs.anthropic.com",
        quotaInfo: "API、提示、工具呼叫、Agent 核心內容",
      },
      {
        id: "skillsmp",
        title: "SkillsMP",
        url: "https://skillsmp.com",
        quotaInfo: "8 萬+ 社群技能的市場平台",
      },

    ],
  },
  {
    id: "google",
    title: "Google",
    color: "bg-blue-600",
    bookmarks: [
      {
        id: "google-skills",
        title: "Google Skills",
        url: "https://www.skills.google/",
        quotaInfo: "Google 官方免費技能訓練平台",
      },
      {
        id: "skillshop",
        title: "Skillshop",
        url: "https://skillshop.withgoogle.com/intl/zh-TW_ALL/",
        quotaInfo: "Google 產品官方認證課程平台",
      },
    ],
  },
  {
    id: "md",
    title: "Markdown",
    color: "bg-gray-600",
    bookmarks: [
      {
        id: "files-md",
        title: "Files.md",
        url: "https://files.md/",
        quotaInfo: "線上 Markdown 檔案分享與預覽",
      },
      {
        id: "hackmd",
        title: "HackMD",
        url: "https://hackmd.io",
        quotaInfo: "協作 Markdown 筆記平台，支援即時共編",
      },
      {
        id: "slidev",
        title: "Slidev",
        url: "https://sli.dev/",
        quotaInfo: "用 Markdown 製作簡報，開源免費",
      },
      {
        id: "remotion-templates",
        title: "Remotion Templates",
        url: "https://www.reactvideoeditor.com/remotion-templates",
        quotaInfo: "React Video Editor 的 Remotion 影片模板",
      },
      {
        id: "pdf-inspector",
        title: "PDF Inspector",
        url: "https://github.com/firecrawl/pdf-inspector",
        quotaInfo: "PDF 轉 Markdown 檢視工具，開源免費",
      },
    ],
  },
  {
    id: "demo",
    title: "Demo",
    color: "bg-rose-500",
    bookmarks: [
      {
        id: "cc-finance-skills",
        title: "cc-finance-skills",
        url: "https://github.com/JacobHsu/cc-finance-skills",
      },
      {
        id: "cc-custom-mcp",
        title: "cc-custom-mcp",
        url: "https://github.com/JacobHsu/cc-custom-mcp",
      },
      {
        id: "career-ops-cc",
        title: "cc-career-ops",
        url: "https://github.com/JacobHsu/career-ops-cc",
      },
    ],
  },
  {
    id: "skills",
    title: "Skills",
    color: "bg-violet-600",
    bookmarks: [
      {
        id: "skills-sh",
        title: "Skills.sh",
        url: "https://www.skills.sh/",
        quotaInfo: "開發者技能學習與練習平台",
      },
      {
        id: "impeccable-style",
        title: "Impeccable Style",
        url: "https://impeccable.style/",
        quotaInfo: "UI 開發後 CSS 技巧與前端樣式資源",
      },
      {
        id: "ui-ux-pro-max-skill",
        title: "UI/UX Pro Max Skill",
        url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
        quotaInfo: "設計決策 UI/UX 進階技能資源集合",
      },
      {
        id: "skills-sh-web-design",
        title: "Web Design Guidelines",
        url: "https://www.skills.sh/vercel-labs/agent-skills/web-design-guidelines",
        quotaInfo: "網站上線前做最後合規檢查",
      },
      {
        id: "shadcn-skills",
        title: "shadcn/ui Skills",
        url: "https://ui.shadcn.com/docs/skills",
        quotaInfo: "shadcn/ui 官方 Agent Skills 文件",
      },
    ],
  },
  {
    id: "quiz",
    title: "Quiz",
    color: "bg-amber-500",
    bookmarks: [
      {
        id: "yamol",
        title: "Yamol",
        url: "https://yamol.tw",
        quotaInfo: "阿摩線上測驗- 錯在阿摩，贏在考場！",
      },
      {
        id: "ipas-dawsonwang",
        title: "iPAS",
        url: "https://ipas.dawsonwang.com/",
        quotaInfo: "iPAS AI 應用規劃師",
      },
      {
        id: "doc2form",
        title: "Doc2Form",
        url: "https://doc2form.dev/",
        quotaInfo: "文件一鍵轉換為Google表單",
      },
    ],
  },
];