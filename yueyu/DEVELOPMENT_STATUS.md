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

---

# 阶段 02 · 粤音与粤普语法

**待用户验收**。用户要求同步第一阶段并开始第二阶段。第一阶段提交 3298b8c 已发布到 main，Pages 从根目录构建。浏览器已从[正式首页](https://haishion7.github.io/games/)点击进入[第一阶段](https://haishion7.github.io/games/yueyu/)，根页及 6 个游戏文件逐项比对通过。第二阶段仅在本地，未发布。

[本机学习](http://127.0.0.1:8176/games/yueyu/#learn) · [本机复习](http://127.0.0.1:8176/games/yueyu/#practice)

## 内容与实现

- course.js 存放两卷各 6 课，含目标、讲解、粤普对照、词卡、例句、练习解析及总结。共 68 张词卡（含复现）、38 个原创例句、24 道选择题。与第一阶段首页示例分开计数。
- study.js、style.css 实现课程目录、声韵表、相对音高图、逐字注音、语法对照、随堂练习及复习。app.js 沿用设置、插画、路由及 yueyu-v1，新增 progress.completed，保留首页已读记录。课内或复习答对两题计完成，可以重试。未限制顺序。
- speech.js 仅尝试本机可明确辨认的粤语语音，缺失时显示待生成。复用原游戏 MediaRecorder 思路，录音最长 30 秒，临时保存在内存，离课或修改设置时释放。没有上传、批量合成、讯飞请求或评分。

## 验收清单及证据

- [x] 已通过。12 课内容字段齐全，第一课已对照人称代词。19 个非零声母另说明零声母，韵表含 60 个元音韵及 m、ng 两个成音节鼻音。列出 n/l、ng 省略等变体。按[香港语言学学会粤拼方案](https://jyutping.org/jyutping/)核对声韵调表，抽查粤典的[係咪](https://words.hk/zidin/係唔係)、[喎](https://words.hk/zidin/喎)及[返嚟的用例](https://words.hk/zidin/來)。
- [x] 已通过。词句共 287 个音节，繁简字数与音节逐项对应，拼写可由表内声母和韵母组合，入声只用 1、3、6。结构验证不能判断语境读音。
- [x] 已通过。无头 Chrome 繁体 390 像素逐课答错后重试，完成 24 题并刷新保留 12/12。简体特大字 320、768、1100 像素打开目录、课程与复习无横向溢出，切换粤拼、释义正常。
- [x] 已通过。模拟麦克风录音、回放时间推进、拒绝麦克风提示、无粤语声线提示均验证，浏览器错误列表为空。
- [ ] 待人工验证。母语者逐字复审所有词句及原句自然度。重点核对第 1 至 4 课地区差异、韵尾和送气，第 5、6 课入声、变调及问候语，第 7 至 11 课指示词、双宾语、量词、结果补语和问句，第 12 课九个语气词的读音、情境和语气强度。未作人工审音通过声明。
- [ ] 待人工验证。实机粤语声线、语速和麦克风音质。测试设备缺少合适的粤语声线。部分设备可能只提供无法确认语种的声线，届时仍提示待生成。
- [ ] 待用户验收后决定上线。第二阶段未在正式站测试。无已知未通过的本机用例，未进入下一阶段。

本次在仓库根目录运行以下命令，测试脚本位于本机临时目录。临时目录清除后，可用上一阶段的备用启动命令和 /yueyu/#learn 路径试玩。

```sh
git diff --check
node --input-type=module < /private/tmp/yue-validate.mjs
/private/tmp/yueyu-env/bin/python /private/tmp/yue2.py
/private/tmp/yueyu-env/bin/python /private/tmp/yue-live.py
```

输出包括 287 syllables OK、record/play OK、12 lessons 24 retries OK、settings and mic denied OK []。线上核验返回正式地址及第一阶段三个入口。

### 第二阶段本地验收入口修复

上次的 8176 临时服务已停止。优先用 Chrome 直接打开仓库根目录的 [第二阶段离线验收版](../粤语小天地-第二阶段验收.html)，无需启动服务器。该文件是当前课程的独立快照，进度与原预览及线上站点分开保存。运行 `/private/tmp/yueyu-env/bin/python /private/tmp/yue-file-test.py` 在离线 Chrome 验证文件打开、插画、返回、12 课 24 题、刷新、模拟录音回放和三种宽度，通过。仍待用户验收。

### 第二阶段验收通过及账户接入

用户明确验收通过，授权发布并接入拼读奇遇岛云账户。正式站使用原有登录、邀请注册、管理员、冻结与有效期校验，共用同标签页云会话。粤语进度按用户分开保存在本机，不上传拼读或墨小侠的存档服务，不在后台汇总。离线文件只支持本地学习。管理入口在 ../admin/。
