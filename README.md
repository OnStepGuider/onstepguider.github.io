# 地平线上 · OnStepGuider 官网

**[访问官网](https://onstepguider.github.io/)** · [设备支持](https://onstepguider.github.io/devices.html) · [安卓项目](https://github.com/OnStepGuider/OnStepGuider) · [下载 APK](https://github.com/OnStepGuider/OnStepGuider/releases) · [用户手册](https://github.com/OnStepGuider/OnStepGuider/wiki)

本站由 GitHub Pages 从 `main` 分支根目录发布。直接打开 [index.html](index.html) 即可预览，无需构建。官网在本仓库独立维护。

## 更新官网

- 根据 [GitHub Releases](https://github.com/OnStepGuider/OnStepGuider/releases) 和[设备支持表](https://github.com/OnStepGuider/OnStepGuider#设备支持)核对版本号、发布链接和实测范围。设备列表的 `data-keys` 包含品牌、型号和用途，修改后试搜「佳能 R10」「UVC 导星」和「图谱 1200KPF」。
- [设备支持](devices.html)每个品牌用一组 `.maker`，每个型号用一条 `details`。保留原有的 `id` 和型号链接，在 `data-keys` 中补充别名。按实际功能填 `data-roles` 和 `data-state`，主相机与导星实测情况不同时分别指定 `data-main-state` 或 `data-guide-state`。核对首页速查结果，避免把驱动接入写成实机验证。
- 将首页、[设备支持](devices.html)、[手机导星入门](mobile-guiding.html)、样式和脚本与[主仓库的网页副本](https://github.com/OnStepGuider/OnStepGuider/tree/master/docs)保持一致。两份网站均以官网对应的页面为规范网址。增加页面时更新本站根目录的 [sitemap.xml](sitemap.xml)。
- 把图片放在 [assets/](assets/)，用相对路径引用。更新实机轮播时，一并核对 [site.js](site.js) 中的图注、测试条件和替代文本。
- 推送前在电脑和手机上检查首页、轮播、接线图和下载入口。发布进度见 [Actions](https://github.com/OnStepGuider/onstepguider.github.io/actions)。

## 必应收录与镜像

- 官网首页、设备支持和教程各有一个首选网址。项目副本 `/OnStepGuider/` 下的同名页面保留访问，`canonical`、`og:url` 和结构化数据里的页面地址逐页指向官网。
- [robots.txt](robots.txt) 允许抓取并声明[站点地图](sitemap.xml)。地图只列官网页面，每次实质性修改正文时更新对应的 `lastmod`，使用实际修改时间和时区。只修改样式、维护说明或镜像时保留原时间。
- 在 [Bing Webmaster Tools](https://www.bing.com/webmasters/) 中检查官网网址的抓取和索引状态。不要把 APK 签名材料、访问令牌或站长平台凭据写入网页或 Git 历史。

## 来源与致谢

官网迁自 [OnStepGuider 的 docs 目录](https://github.com/OnStepGuider/OnStepGuider/tree/8f10d1ee8e9c4434133d374ba89d75cc975c1daa/docs)。原创源码沿用 [AGPL-3.0-only](LICENSE)，图片及其他第三方素材适用各自的许可。

- 首屏背景为 [M42 猎户座大星云](https://www.eso.org/public/images/eso1723a/)，署名 ESO/G. Beccari，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，网页通过 CSS 裁切并叠色。
- 双相机接线图使用 Nikon 提供的 [D5100 照片](https://commons.wikimedia.org/wiki/File:Nikon_D5100_18-55mm_front.jpg)，采用 [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)。[接线图 SVG 源文件](https://github.com/OnStepGuider/OnStepGuider/blob/master/docs/assets/hardware-wiring.svg)由主仓库维护。
- 感谢星友 **0426** 实测图谱 1200KPF、尼康 D5100 和佳能 EOS R10，提供现场截图和测试记录。感谢星友 **╄→遺莣Dê** 实测富士 X-T3 并反馈手动对焦问题。
- **tifisht** 实测索尼 A7M4 连接与拍摄，**泡面不放辣就好了** 实测尼康 D610 可用，暂无分项记录。
