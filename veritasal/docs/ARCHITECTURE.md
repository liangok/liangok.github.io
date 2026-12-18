# 开发地图

Astro 生成六个静态入口。src/content.config.ts 负责字段约束，src/lib/data.ts 过滤发布状态、排序和汇总搜索。src/pages 下的页面复用 src/components 中的框架、领域入口和文章行。
public/site.js 处理历史、筛选、放大和主题。pack.mjs 将 HTML、脚本及资源打包成独立预览，使用片段路由。增加页面或客户端组件时要同时核对两种输出。React 已配置，当前交互主要使用原生脚本。
Notion 没有自动同步。源码和已审核稿随 Git 版本走。旧站路径在迁移正文前保持可用。
