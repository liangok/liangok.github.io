# 内容操作

在 src/content 内复制同类文件。每篇一个 Markdown 或 MDX 文件。slugId 全站唯一，使用小写字母开头，后续可加数字和连字符。title、summary 必填。published 只有布尔值 true 会展示。公开仓库中任何草稿都可见，敏感信息留在本地或私人笔记。
- blog 使用带引号的 YYYY.MM.DD 日期和 tag。旧文 path 是旧站相对路径。新文省略 path，正文写在第二条分隔线后，点击标题展开。按日期降序，前三篇进入首页。
- explore 按 woodworking、photography、programming 分目录。domain 同目录名。order 控制顺序，words 填检索别名。正文写练习，成果链接到作品。不要更改已有锚点。
- works 填 image、kind、status、interests、order、words。图片放 public 根目录，使用英文文件名。前两项进入首页。新增类别时核对筛选和相关领域链接。
- MDX 可执行代码，只接纳已审查的本地组件。关于页在 src/About.mdx。添加图片后核对单文件打包。
