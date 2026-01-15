前端开发的前世今生

# 时代背景

在上世纪90年代，计算机已经在学术和科研机构之间被广泛使用并使用网络相连接。
TCP/IP 协议成为标准：1983年起，TCP/IP 成为互联网通信的基础协议。
1985 年发布的 RFC 959 成为 FTP 的核心规范。

# HTML、CSS 和 JavaScript 是构建网页的三大基石，它们分别诞生于 1990 年代初期，源于万维网的诞生与发展。

以下是它们的简要起源介绍：

## 🧱 HTML（超文本标记语言）

- 诞生时间：1990 年，由 Tim Berners-Lee 在欧洲核子研究中心（CERN）开发。
- 初衷：用于创建和链接科研文档，构建一个基于“超文本”的信息系统，即万维网（World Wide Web）。

 发展历程：
- 1991 年发布第一个 HTML 标签文档。
- 1995 年，IETF 发布了第一个正式标准 HTML 2.0。
- 后续版本不断扩展功能，支持表格、表单、多媒体等。


HTML 1.0 核心标签及其语义
```html
 <html>：HyperText Markup Language 的缩写，表示整个 HTML 文档的根元素。
 <head>：表示“头部”，用于包含文档的元信息（如标题、编码等）。
 <title>：表示网页标题，显示在浏览器标签页上，英文意为“标题”。
 <body>：表示网页的“身体”部分，即用户可见的主要内容。
 <h1> 到 <h6>：表示标题层级，h 是 heading（标题）的缩写，数字表示级别。
 <p>：段落（paragraph）的缩写，用于分隔文本段落。
 <br>：换行（break）的缩写，表示文本中断行。
 <hr>：水平线（horizontal rule），用于视觉上的内容分隔。
 <a>：锚点（anchor），用于创建超链接。
 <ul>：无序列表（unordered list）。
 <ol>：有序列表（ordered list）。
 <li>：列表项（list item），用于 <ul> 或 <ol> 中。
 <pre>：预格式化文本（preformatted），保留空格和换行。
 <blockquote>：引用块（block quotation），用于长段引用。
 <em>：强调（emphasis），通常以斜体显示。
 <strong>：强调（strong emphasis），通常以加粗显示。
 <code>：代码片段（code），用于显示等宽字体的程序代码。
 <address>：联系信息（address），用于显示作者或组织的联系方式。
 <dl>：定义列表（definition list）。
 <dt>：定义术语（definition term）。
 <dd>：定义描述（definition description）。
```

## 🎨 CSS（层叠样式表）

- 诞生时间：1994 年，由 Håkon Wium Lie 提出。
- 目的：将网页的内容（HTML）与样式（颜色、字体、布局）分离，提升网页的可维护性和美观性。
 
 发展历程：
- 1996 年，W3C 发布 CSS1 标准。
- 后续发展出 CSS2、CSS3，并逐步模块化，支持响应式设计、动画、变量等现代功能。

CSS 的核心内容
- 选择器（Selectors）：用于选中 HTML 元素（如 p, .menu, #header）。
- 属性与值（Properties & Values）：定义样式规则（如 color: red;）。
- 盒模型（Box Model）：每个元素被看作一个盒子，包含 margin、border、padding 和 content。
- 布局系统：如 display: flex;、grid、position、float 等。
- 响应式设计：使用媒体查询（@media）适配不同屏幕。
- 动画与过渡：如 transition、animation 实现动态效果。
- 变量与函数：CSS 变量（--main-color）和函数（如 calc(), var()）增强灵活性。

## ⚙️ JavaScript（JS）
- 诞生时间：1995 年，由 Brendan Eich 在网景公司（Netscape）开发，最初名为 Mocha，后改名为 LiveScript，最终定名为 JavaScript。
- 目的：为网页添加交互功能，如表单验证、动态内容更新、动画等。

 发展历程：
- 1997 年，ECMA 国际组织发布了 JavaScript 的标准化版本 ECMAScript。
- 近年来发展迅猛，成为前端开发的核心语言，也广泛用于后端（如 Node.js）
