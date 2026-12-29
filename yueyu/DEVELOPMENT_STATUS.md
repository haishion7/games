# 阶段 01 · 基础框架与界面

**用户已确认上线并进入第二阶段**。本记录保留第一阶段验收时的功能范围。

[线上入口](https://haishion7.github.io/games/yueyu/) · [游戏首页](https://haishion7.github.io/games/)

## 范围与决定

从 haishion7/games 的 main 分支 601f8f6 开始。该快照是静态站，含 .nojekyll，没有 AGENTS.md、README、Actions 工作流或现成的阶段验收文件。未核实远端 Pages 配置。根 index.html 原本直接跳到拼读奇遇岛，现在无参数、无锚点时展示三个游戏，带参数或锚点的旧链接仍转发。保留 cn/ 跳转和各游戏原文件。新页面使用相对路径、原生模块和页内锚点，无需构建。

- yueyu/index.html、style.css、street.svg 提供中文界面、移动布局及原创骑楼茶楼、叮叮车、阿樂、阿晴、小醒獅插画。
- app.js 管理三个开发中页面、五项设置、本机已读状态。yueyu-v1 保存 version、settings 和 progress.seen，仅限当前浏览器与来源。清理网站数据后会丢失。
- data.js 的第 1 版示例包括 1 个词、1 句、1 个语法点、1 条课程记录、1 个歌词占位 ID、2 个音频 ID。实际歌词和录音均为 0。audio-manifest.json 暂为空，仅预留本地粤语静态文件接口。未调用合成或评测。

## 既有实现与复用边界

- phonics-island/index.html 的 playClip、practiceLine、settings、MediaRecorder 和 profiles 分别处理静态录音、跟读、选项、麦克风及访客、本地和云端进度。cn 版以 base 指向上级资源。
- moxia/index.html 的 speechPack 对应 voice/，practiceNext 和 practiceAnswer 管理练习，settings 管理设置，MediaRecorder 录音，moxia-v1 和云存档区分保存场景。
- 沿用静态资源映射、独立存储键和倍速播放做法。未直接引入耦合原游戏的组件、语音或账户。讯飞评测入口在拼读页的 progressURL、speechHost 和 readyISE、墨小侠的授权与 score 流程，管理入口在 admin/index.html。服务端密钥配置未在本阶段核实。

## 验收清单

- [x] 已通过。Chrome 本机打开 /games/ 后进入粤语首页。学习、练习、经典歌词可分别进入、刷新、浏览器返回，首页可返回游戏选择页。
- [x] 已通过。1152、390、320、768、1024 像素视口，页面与设置弹窗宽度断言通过，包括特大字。查看桌面截图确认插画正常。
- [x] 已通过。默认繁体，切到简体、关闭粤拼和释义、特大字、慢速并标记已读，刷新保留。静态检查无英文菜单、对战或音乐。Node 检查示例数据引用通过。
- [x] 已通过。Chrome 加载原版与 cn 版拼读奇遇岛、墨小侠，点击学习广场分别出现“学习 apple”和“去下一式”。带参数的旧首页地址保留 ?x=1#test。测试期间阻断外部 HTTPS，未出现本地资源错误或页面异常。
- [ ] 待人工验证。真机触控、用户对插画与文字的验收、正式站路径。未测试原游戏全关卡、云账户、录音及外部评测。
- [ ] 待有音频后验证。语速只验证保存，当前显示音频待生成。课程、练习和歌词正文尚未开发。

本轮没有已知失败的验收用例。浏览器脚本和截图只在本机临时目录保留。当前预览使用 /private/tmp/yueyu-preview/games 指向仓库根目录。

```sh
node --check yueyu/app.js
node --check yueyu/data.js
git diff --check
# 仅在预览停止时，从本机重新启动
python3 -m http.server 8176 --bind 127.0.0.1 --directory /private/tmp/yueyu-preview
# 另开终端，使用本次临时环境
/private/tmp/yueyu-env/bin/python /private/tmp/yueyu-check.py
```

浏览器脚本退出码为 0，五种宽度均输出 ok，errors []。临时目录失效时可在仓库根目录运行 python3 -m http.server 8180 --bind 127.0.0.1 访问 http://127.0.0.1:8180/yueyu/ 。
