# 看山自习室 · 网页接入说明

访客打开 [kanshanstudy.asia](https://kanshanstudy.asia/) 会先看到你做的网页，点击「进入自习室」后才会跳到自习室。接入已有网页只需两步。

## 1. 把做好的网页放到仓库根目录

用你的首页替换 `main` 分支根目录的 `index.html`。把网页用到的 CSS、JavaScript、图片、视频和其他页面一起复制过来，保留原有的文件名、大小写和目录结构。例如，页面引用了 `./images/cover.webp`，就把图片放在 `index.html` 旁边的 `images/` 目录里。

如果项目需要构建（例如 Vite 项目），先按原项目的方式构建，再把产物目录里的 `index.html` 和资源文件复制到仓库根目录。复制后，`index.html` 应与现有的 `CNAME` 文件同级。保留仓库里的 `CNAME`，它记录了本站的固定域名。

## 2. 把原页面的入口连到自习室

找到你页面上原有的入口链接，保留它的文字、样式和位置，把 `href` 设为下面示例中的完整地址。如果页面还没有入口，可以直接粘贴这行 HTML：

```html
<a href="https://kanshan-study-room-361134-14-1552681161.sh.run.tcloudbase.com/">进入自习室</a>
```

将改动提交或合并到 `main` 后，GitHub Pages 会自动发布。打开 [项目首页](https://kanshanstudy.asia/)，确认页面样式和素材正常，再点一次「进入自习室」，能打开自习室就完成了。
