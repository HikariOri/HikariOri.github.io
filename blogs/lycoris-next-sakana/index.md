---
title: "石蒜模拟器——为 NexT 主题加上🐟吧~"
date: 2024-02-23
author: "Lemon"
categories: ["Hexo"]
tags: ["Hexo", "NexT", "リコリス・リコイル", "石蒜模拟器"]
---

# 石蒜模拟器——为 NexT 主题加上🐟吧~

> [!NOTE]
> 本文配置适用于 **Hexo NexT v8**（模板引擎已从早期的 Swig 切换为 Nunjucks，文件后缀为 `.njk`）。

为 NexT 主题添加 [石蒜模拟器](https://github.com/itorr/sakana) 还是很简单的。根据 NexT 文档，只需在主题配置文件中启用 `custom_file_path` 选项即可，具体配置如下：

```yml
# Define custom file paths.
# Create your custom files in site directory `source/_data` and uncomment needed files below.
custom_file_path:
  # head: source/_data/head.njk
  # header: source/_data/header.njk
  # sidebar: source/_data/sidebar.njk
  # postMeta: source/_data/post-meta.njk
  # postBodyEnd: source/_data/post-body-end.njk
  footer: source/_data/footer.njk
  # bodyEnd: source/_data/body-end.njk
  # variable: source/_data/variables.styl
  # mixin: source/_data/mixins.styl
  # style: source/_data/styles.styl
```

然后在 `source/_data` 目录下新建 `footer.njk` 文件，内容如下：

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/sakana-widget@2.7.0/lib/sakana.min.css"
/>
<div id="sakana-widget" style="position: fixed; bottom: 10px; right: 20px; z-index: 999;"></div>
<script>
  function initSakanaWidget() {
    new SakanaWidget().mount('#sakana-widget');
  }
</script>
<script
  async
  onload="initSakanaWidget()"
  src="https://cdn.jsdelivr.net/npm/sakana-widget@2.7.0/lib/sakana.min.js"
></script>
```

配置完成后重新部署 Hexo，就可以在页面右下角看到 Sakana 挂件了。其他 Hexo 主题也可使用类似的方法实现；如果你的主题没有 `custom_file_path` 选项，可以直接在主题的 `layout` 模板文件中添加上面的代码。

## 参考

- [石蒜模拟器——为你的博客或网站加上🐟吧~](https://kanochi.cn/archives/7/)
- [给友链页面添加一个 Sakana~](https://www.naokuoteng.cn/posts/e5482ed2.html)
- [快来为你的 Hexo 博客添加可爱的石蒜模拟器吧！](https://zero617.top/2022/09/2e7c2ba499b6.html)
- [itorr/sakana | GitHub](https://github.com/itorr/sakana)
- [dsrkafuu/sakana-widget | GitHub](https://github.com/dsrkafuu/sakana-widget)
