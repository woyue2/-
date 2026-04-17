# KOTONA 入口 - 项目宪法

## 技术栈
- 框架: Next.js 15+ (App Router)
- 语言: TypeScript
- 样式: Tailwind CSS v4
- 动画: Motion (motion/react)
- 图标: Lucide React
- 存储: 无 (纯客户端逻辑)

## 核心地图
- `/app/layout.tsx`: 根布局，定义字体与全局背景。
- `/app/page.tsx`: 主入口，包含分词高亮五十音图。
- `/lib/kana-data.ts`: 平假名与片假名数据源。
- `/lib/utils.ts`: Tailwind 类合并工具。

## 交互设计哲学 (Clean Minimalism)
- 颜色: `#F9FAFB` (背景), `#4F46E5` (主色), `#1F2937` (文本)。
- 结构: 左右分栏，左侧输入与分词，右侧五十音图。
- 交互: 输入句子自动高亮对应假名，点击卡片追踪查看记录。

## [PROTOCOL] 变更时更新此头部，然后检查 CLAUDE.md
