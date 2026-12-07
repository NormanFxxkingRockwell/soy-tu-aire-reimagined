Labuat · Soy Tu Aire（2009）原版 Flash 存档

这不是网页复刻，也不包含 .fla 工程或未编译的 ActionScript 源码。

original-site/：原团队官网的存档文件，以 2012 年抓取为主。主程序 labuat.swf、配置 setup.xml，以及配置引用的全部 35 项素材（5 条音轨、29 张图片、1 个动画 SWF）都已找回。
original-domain-variants/：2009、2010 年在 soytuaire.labuat.com 抓取的主 SWF，以及该域名的历史配置和 CSS，供考证对比。
provenance.json：来源地址、大小、SHA-256，以及匹配的 Wayback CDX 内容摘要。条目中未注明目录的文件都位于 original-site/。

现代浏览器离线启动（桌面电脑）
1. 解压整个 ZIP。不要从压缩包内直接打开 HTML，也不用安装旧版 Adobe Flash。
2. 用终端进入解压目录。macOS / Linux 运行：python3 启动.py
   Windows 运行：py 启动.py
3. 浏览器会打开本机地址。若没自动打开，复制终端打印的地址。页面如果要求启用声音，点击播放器内的提示。按 Ctrl+C 结束本地服务。
4. 建议使用 Chrome、Edge 或 Firefox 和鼠标。手机未测试。

play.html 和 player/ 是额外提供的离线启动页和 Ruffle 0.8.0 模拟器，不属于原站；启动页不加载原站的第三方分析脚本。原文件保持原样。文件完整性、音轨解码和素材路径已验证，尚未验证模拟器中的整首互动播放，不能保证每处效果与旧版 Flash 一致。

原作品及原始素材权利归各权利人；此存档用于个人非商业保存。Ruffle 的许可证在 player/ 内。
