# BU

BU 使用 Next.js 静态导出。首页位于 `app/page.tsx`，使用 shadcn/ui 的按钮样式。Fumadocs 只负责 `/docs/` 下的文档布局，两个区域共用明暗主题。

## 本地开发

已在 Node.js 22.18.0 和 pnpm 11.21.0 下验证。

```sh
pnpm install
pnpm dev
```

打开终端显示的地址，点击「开始使用」进入文档。开发时可以直接编辑 `content/docs/` 中的 MDX 文件。新增文章时填写 `title` 和 `description`，用 `meta.json` 控制排序。

## 检查和预览

```sh
pnpm lint
pnpm build
pnpm start
```

`pnpm start` 通过 `pnpm dlx` 按需加载 `serve`，仅在本机预览 `out/`。如果开发服务占用了 3000 端口，请使用终端显示的预览地址。

## 静态部署

将 `out/` 中的文件发布到站点根目录。托管服务应支持 `index.html` 作为目录首页，并为不存在的路径返回 `404.html`。文档更新后重新构建并发布即可。线上无需 Node.js、数据库或 API 服务。
