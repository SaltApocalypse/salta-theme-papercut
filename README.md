# @salta/theme-papercut

TeririBlocks 主题同人游戏视觉设计系统（浅色 / 深色，基于 **Tailwind CSS v4** + **daisyUI 5**）。

> 定位：让一个普通的 Tailwind + daisyUI 项目拥有特日日主题同人游戏风格的浅色/深色视觉语言。主题提供视觉主题（配色 / token）和部分组件集（Theme Component Set）。

## 安装

通过 GitHub Repository 作为 Git dependency 使用（无需发布 npm）：

```json
{
  "dependencies": {
    "@salta/theme-papercut": "github:SaltApocalypse/salta-theme-papercut#v0.5.0"
  }
}
```

## 使用

### 1. 引入主题（CSS）

```css
@import "tailwindcss";
@plugin "daisyui";
@import "@salta/theme-papercut";
```

### 2. 切换浅色 / 深色

主题通过 daisyUI 的 `data-theme` 切换：`papercut`（浅色，默认）/ `papercut-dark`（深色）。在 `<html>` 上设置即可：

```html
<html data-theme="papercut-dark">
```

组件（Button / Panel / Dropdown / Toggle 等）与 `papercut-ink` 墨线令牌随主题自动反色。

### 3. JS/SVG 侧配色 token

```ts
import { theme } from "@salta/theme-papercut/tokens";
```

### 4. 主题统一出口（应用层主题注册/切换）

```ts
import { theme } from "@salta/theme-papercut/theme";
// theme = { id: "papercut", name: 'Papercut', components: { Button, LightButton, Panel, Input, Alert, Dropdown, Toggle, Tooltip, ThemeBackground } }
```

## 组件集（Theme Component Set）

纸刻风组件，与主题同语言（无圆角、上/左 1.5px 墨线描边、后层墨线纸片错位）：

| 组件 | 说明 |
|---|---|
| `Button` | 主操作按钮（variant: primary / success / warning / error / info / neutral） |
| `LightButton` | 轻量按钮（active 选中态、禁用淡出） |
| `Panel` | 便利贴面板（胶带、tilt、layered） |
| `Input` | 输入框（底部书写线 + 主色聚焦环） |
| `Alert` | 顶部提示条（info / success / warning / error） |
| `Dropdown` | 下拉选择（宽度预设 content / sm / md / lg，选项可禁用） |
| `Toggle` | 纸刻开关 |
| `Tooltip` | 纸刻提示标签（四方位） |
| `ThemeBackground` | 方格速写本背景 |

## 配色

**浅色主题 `papercut`**（暖白基底 + 方块角色色板，经 saturateColor 提饱和后）：

| token | 色值 | 参考 |
|---|---|---|
| `base-100 / 200 / 300` | `#fffaf8` `#f6efec` `#e9dfda` | 暖白浅色表面 |
| `base-content` | `#443a4d` | 暖灰紫正文 |
| `primary` | `#ff8da0` | Rose（Teriri / Luna） |
| `secondary` | `#87ecff` | Cyan（WonderlandTrek） |
| `accent` | `#9fc9ff` | Periwinkle（LovesReply） |
| `neutral` | `#a89fb0` | 暖灰紫中性 |
| `info / success / warning / error` | `#0ea5e9` `#16a34a` `#d97706` `#e11d48` | 状态色 |
| `papercut-ink` | `#2f2229` | 纸刻墨线（深墨） |

**深色主题 `papercut-dark`**（暖调暗紫灰表面，同色相品牌色，状态色提亮一档保暗底可读）：

| token | 色值 |
|---|---|
| `base-100 / 200 / 300` | `#1c151a` `#241b21` `#2f2430` |
| `base-content` | `#f2e9ee` |
| `primary / secondary / accent` | `#ff8da0` `#87ecff` `#9fc9ff`（色相不变） |
| `neutral` | `#6b6270` |
| `info / success / warning / error` | `#38bdf8` `#22c55e` `#f59e0b` `#f43f5e` |
| `papercut-ink` | `#e9dce4`（浅奶油） |

## 开发

```bash
pnpm install
pnpm build      # tsc 构建 → dist/（dist 随仓库提交，供 Git dependency 使用）
pnpm typecheck
```

## 目录结构

```text
salta-theme-papercut/
├── src/
│   ├── components/   # 纸刻风组件集（Button/LightButton/Panel/Input/Alert/Dropdown/Toggle/Tooltip/ThemeBackground）
│   ├── index.css     # daisyUI/theme 主题 token（papercut / papercut-dark）
│   ├── tokens.ts     # JS 侧配色 token
│   └── theme.ts      # 主题统一出口 { id, name, components }
└── tsconfig(.build).json
```

## 本地 UI Gallery

在本仓库执行 `pnpm install --frozen-lockfile` 和 `pnpm gallery`（或 `pnpm dev`），打开 [Gallery](http://localhost:5177/)。可预览全部 9 个组件和主题色。打开 [Panel](http://localhost:5177/#Panel) 调整纸张层叠、倾斜与胶带，使用 Dark theme 对照明暗主题。

按 `/` 搜索组件，用 Enter 打开首项。修改控件即可查看对应的 JSX，点击 Reset 恢复示例初始状态。地址中的组件名可用于分享同一示例。

- `pnpm build:gallery` 检查类型并将静态预览写到 `gallery-dist/`。组件包的构建命令仍为 `pnpm build`，输出到 `dist/`。
- `pnpm test:gallery` 构建后在本机 5183 端口运行桌面与窄屏回归。需要 Chromium，可用 `pnpm exec playwright install chromium` 安装或通过 `GALLERY_CHROMIUM` 指定可执行文件。
- 预览直接读取 `src/theme.ts` 的组件和 `src/index.css`。添加组件时在 `gallery/demos.tsx` 登记同名示例，并在 `gallery/gallery.spec.ts` 补充交互测试。目录类型和路由测试会检查遗漏的组件。

## 交互动效

内容以纸片回弹方式进入，焦点线从中间展开。原生下拉选择器和开关自带反馈，日夜配色通用。在 `data-theme="papercut"` 或 `data-theme="papercut-dark"` 内，可在现有元素上使用以下属性。开启系统减少动态效果时，内容直接显示。

| 属性 | 用途 |
| --- | --- |
| `data-salta-motion="content"` | 内容挂载或切换 |
| `data-salta-motion="media"` | 图片加载完成后淡入 |
| `data-salta-motion="focus"` | 用于静止时透明的水平焦点线 |
| `data-salta-motion="indicator"` | 选中标记纵向展开 |

```tsx
<div key={pageId} data-salta-motion="content">{description}</div>
<img src={url} data-salta-motion={loaded ? 'media' : undefined} alt={title} />
```

仅为需要重新入场的展示内容设置 `key`。输入框、播放器和 iframe 等需要保留状态的元素应保持挂载。
