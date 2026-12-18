# Veritasal

个人站 V3。进入 veritasal 目录，用 Node.js 24 运行。

```sh
npm ci
npm run dev
```

停止开发服务后运行以下检查。

```sh
npm run portable
node check.mjs
npm run preview
```

打开终端显示的地址。也可以下载 Actions 产物并解压，使用浏览器打开 Veritasal-V3.html。
此分支仅用于预览。不要把整个分支直接合并到旧站。旧文全文暂时继续由旧站提供。

[维护入口](AGENTS.md) · [内容](docs/CONTENT.md) · [开发](docs/ARCHITECTURE.md) · [视觉](docs/DESIGN.md) · [发布](docs/DEPLOYMENT.md)
本分支以 sample.svg 和 sign.svg 示意版式，正式照片与手写签名保留在独立素材包。

## 内容入口

[文章](src/content/blog) · [兴趣笔记](src/content/explore) · [作品](src/content/works) · [维护记录](CHANGELOG.md)

每次修改从 veritasal-v3 建立 veritasal/ 开头的分支，提交后检查 Actions 的 Veritasal preview。将合并请求指向 veritasal-v3，保留 main 原站。
