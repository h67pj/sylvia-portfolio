# Sylvia’s World · 孙颖个人作品集

本目录包含当前完整的静态作品集，适用于 GitHub Pages。无需安装 Node.js、配置数据库或运行构建命令。

## 发布到 GitHub Pages

1. 在 GitHub 新建公开仓库，例如 `sylvia-portfolio`。
2. 解压 ZIP，把解压后的 **内容** 上传到仓库根目录，确保 `index.html`、`.nojekyll` 和 `assets/` 与本文件同级。请勿只上传 ZIP，也不要把整个网站再套进一层目录。
3. 网页上传可以分两批：先上传根目录的 HTML、CSS、JavaScript、SVG、README 和 .nojekyll，再拖入完整 assets 文件夹，保留内部目录结构。也可使用 GitHub Desktop 一次提交全部文件。
4. 在仓库 Settings → Pages 中设置 Build and deployment：Source 选择 Deploy from a branch，Branch 选择 main，Folder 选择 /(root)，点击 Save。
5. 等待发布完成，Settings → Pages 会显示正式网站地址。例如 `https://YOUR-USERNAME.github.io/sylvia-portfolio/`。

官方说明：[Configuring a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 目录说明

- index.html：网站入口
- portal.js：页面路由、首页、关于我、联系方式、简历弹窗
- stories.js：项目与实习详情、作品相册及双语文案
- rail.js：画廊、索引视图、照片浏览
- flight.js：动态场景与蝴蝶
- style.css、sky.css、meadow.css、edition.css：视觉样式与动画
- flower.svg：小雏菊标识
- assets/photo/：作品及个人照片
- assets/film/：当前已上传的视频
- assets/doc/Sylvia-Sun.pdf：用户提供的原始简历
- assets/doc/resume.png：简历高清在线预览
- assets/doc/HBN-Plan.pdf：HBN 策划案
- assets/fonts/：本地字体及许可证
- .nojekyll：关闭 Jekyll 处理，使静态文件按原样发布

## 后续更新

在同一个仓库中更新文件并提交到 main 即可，原网站网址不变。新增项目时在 stories.js 中增加项目资料，并将相应素材放入 assets 下的对应文件夹。换简历时需要同时更新 PDF 和预览图片。尚未提供成片的项目仍保留当前封面及说明。

本地预览可直接打开 index.html。如果需要用 HTTP 测试，在解压目录打开终端并执行 `python -m http.server 8000`，再访问 http://localhost:8000/ 。

## 注意事项

这个包包含本人授权公开展示的联系方式、照片、完整简历和作品资料。公开 GitHub 仓库中的源代码和素材也会对外可见；确认内容适合公开后再上传。GitHub Pages 已采用相对资源路径设计，但国内不同网络的访问速度和可用性仍需实际测试。

本次导出使用已上线的第 8 版。保留现有网站设计，去掉原平台的部署配置和不再使用的旧代码及旧简历，并同步无 JavaScript 时的简历链接。
