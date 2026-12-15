import type { Translations } from "fumadocs-ui/i18n";
import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

export const docsOptions: BaseLayoutProps = {
  nav: {
    title: (
      <span title="返回首页" className="flex items-center gap-2.5">
        <strong className="text-xl font-black tracking-tighter">BU</strong>
        <span className="text-sm text-muted-foreground">文档</span>
      </span>
    ),
    url: "/",
  },
  searchToggle: { enabled: false },
  themeSwitch: { enabled: false },
};

export const translations = {
  "Skip to Content(skip link)": "跳到正文",
  "On this page(table of contents)": "本页目录",
  "Previous Page(pagination)": "上一篇",
  "Next Page(pagination)": "下一篇",
  "Toggle Theme(theme switcher)(aria-label)": "切换主题",
  "Options(aria-label)": "更多选项",
  "Theme(site menu)": "主题",
  "Light(theme switcher)(aria-label)": "浅色",
  "Dark(theme switcher)(aria-label)": "深色",
  "System(theme switcher)(aria-label)": "跟随系统",
  "Layout Tab(layout tab trigger)": "文档分类",
  "Open Sidebar(aria-label)": "打开侧边栏",
  "Close Sidebar(aria-label)": "关闭侧边栏",
  "Open Sidebar(sidebar)(aria-label)": "打开侧边栏",
  "Close Sidebar(sidebar)(aria-label)": "关闭侧边栏",
  "Collapse Sidebar(sidebar)(aria-label)": "收起侧边栏",
  "Hide Sidebar(sidebar)": "隐藏侧边栏",
  "Show Sidebar(sidebar)": "显示侧边栏",
  "Copy Anchor Link(heading anchor)(aria-label)": "复制章节链接",
  "Copied Anchor Link(heading anchor)(aria-label)": "已复制章节链接",
  "Copy Text(code block)(aria-label)": "复制代码",
  "Copied Text(code block)(aria-label)": "已复制代码",
} satisfies Partial<Translations>;
