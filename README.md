# God-ish · AE 换人模板

在 After Effects 里选择一张透明全身 PNG，即可生成一条 3 分 24 秒的可编辑时间线。再次运行同一个脚本，可以给现有模板换人。工程使用 1920 × 1080、30000/1001 fps，共 6114 帧。

这是《神っぽいな》二创工程的公开改编版。镜头机位、反复段字卡的落点、副歌镜面和「風」字段落使用制作过程中记录的数值。人物、镜片、烟雾和字幕在本地 AE 里实时合成。公开版采用可编辑的示例文字，字体、曝光和部分转场与私人工作稿有差别。

![两种角色在主镜头、镜面与反复段的实际 AE 渲染](examples/swap-preview.jpg)

## 第一次使用

1. [下载最新版 ZIP](https://github.com/tianrayzhang/godish-character-template/releases/latest/download/Godish-Character-Template.zip)，**解压整个文件夹**，保留脚本和旁边的 `src` 目录。
2. 用 After Effects 2026 打开 **Godish.aep**。示例人物已经内置，打开即可预览 **GD / Master**。
3. 在「文件 → 脚本 → 运行脚本文件」运行 **Character Template.jsx**，选择一张透明全身 PNG。模板会根据透明轮廓等比放置新角色。也可以先选包内的 `examples/demo-character.png` 试跑。
4. 把工程另存为自己的 `.aep`。新导入的 PNG 和音乐是外部依赖，移动工程时可用 AE 的「文件 → 依赖项 → 收集文件」。在主合成上加入渲染队列即可导出。

使用 GitHub 的 **Use this template** 可以建立自己的源码仓库。从源码使用时，新建空 AE 工程后运行同一个脚本、选择 PNG，即可在本地生成整片。首次构建镜头和关键帧需要稍等片刻。

以后打开已保存的工程，再运行 **Character Template.jsx**、选择新图，就能沿用原有镜头和文字。建议在导出前看一遍 0:51、2:27 和 2:59.8，尤其是头饰、伸出的手指和画面边缘。推荐使用带独立 Alpha 通道的透明全身 PNG，大特写需要足够清晰的脸部像素。对于以单一颜色作为透明键的 RGB 或灰度 PNG，脚本按整张画布放置，建议先裁掉多余透明边缘。

## 音乐、歌词、闭眼和烟雾

运行 **Template Options.jsx**，选择需要的操作。

- **导入音乐**把本地音频放在第 0 帧。起始静音或歌曲编排不同的录音，可在主合成移动音轨。
- **导入 93 行歌词**读取 UTF-8 纯文本，每个时段一行。空行表示这拍留白。仓库中的 `cue-times.tsv` 给出帧号和秒数，结束帧不含在区间内。也可以直接编辑 **GD / Words** 里的对应文字图层。「風」单字可单独编辑 **Wind word**。那些图层关闭了可见性，实际字卡通过表达式读它们的内容。
- **设置闭眼图**读取与当前全身图同画布、同姿势的 PNG。未提供时使用主图；以后换了新角色，闭眼段会自动切回新主图。
- **调整烟雾起点**打开 **GD / Smoke** 并选中 **Smoke origin**。脚本根据左侧上半身的透明轮廓估计起点。长发、宽袖或手势不同的角色可按 P 修改位置，也可关闭该层移除烟雾。全片共用这个位置。

仅需 After Effects 内置功能。打包的脚本从相邻源文件加载时间线数据，首次构建无需 Python、第三方插件或联网。

## 原作与许可

歌曲、歌词、原版视频与插画作者为ピノキオピー（PinocchioP）。请自行导入有权使用的音乐、歌词和人物图。官方指南允许个人非商业、非营利的二创发布，要求注明作者并链接原作。请根据自己的用途核对指南。[原版 MV](https://www.youtube.com/watch?v=EHBFKhLUVig) · [作者使用指南](https://pinocchiop.com/contact)

本仓库提供的代码、数值预设和示例遵循 [MIT License](LICENSE)。原曲录音、完整歌词、原 MV 和私人角色素材的权利归各自权利人所有。

## Quick start

Unzip the release, open **Godish.aep** in After Effects 2026, and run **File → Scripts → Run Script File → Character Template.jsx**. Choose a transparent full-body PNG. Run the same script in the saved project to swap the character throughout the film. **Template Options.jsx** handles local audio, optional registered closed-eye artwork, the shared smoke origin, and a UTF-8 file with one line for each of the 93 timed lyric cues.

## 实测环境

macOS、After Effects 2026。两张不同画布、不同轮廓的透明立绘在 20 个时间点进行了实际渲染对照，覆盖两个副歌入口、侧身、剪影、闭眼和最后的镜面闪切。另将全片按 320 × 180 渲染并完整解码，长度为 6114 帧。Windows 和更早的 AE 版本尚未实测。
