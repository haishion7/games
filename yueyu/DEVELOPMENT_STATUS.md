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

### 第二阶段发布验证

已发布 c2c3350。Chrome 实际访问[线上版](https://haishion7.github.io/games/yueyu/)及[管理后台](https://haishion7.github.io/games/admin/)，打开共用登录框、12 课目录和第 12 课，后台有三款游戏入口。正式 /progress 只读健康检查返回 ready=true。未使用真实用户凭证，注册、登录、退出、账户隔离、冻结跳转通过模拟接口验证。仅共用云身份和管理，粤语进度仍是本机存档。

---

# 阶段 03 · 练习引擎与复习

**用户已验收通过，授权上线并进入第四阶段。** [双击离线验收版](../粤语小天地-第三阶段验收.html)，选择「練習」。离线快照不联网登录，其进度与正式站分开。请保留同一文件路径或导出备份后再移动。

- drills.js 复用两卷 course.js。14 类共 224 项，依次为听音选图 2、听音选词 14、声调辨析 12、音节拼读 12、词义配对 68、粤拼配对 68、跟读录音 12、句子排序 2、填词及助词 14、普通话转粤语 2、粤语理解 12、情景对话 2、识字 2、阅读理解 2。第 15 类每日复习动态选题，优先到期题，无到期题时提供热身。
- practice.js、app.js、study.js、style.css 接入题型、组合筛选、反馈、课后复习入口、备份导入导出及确认重置。沿用 yueyu-v1 的分账户进度。导出不含会话、密码、录音。答对不同题各得一星，3 星获得贴纸，5 星获得明信片。听力、词汇、语法和阅读分别计答对次数及总次数。
- speech.js 复用本地粤语朗读与录音。听力需朗读结束后才可答，缺声线时可跳过。发音无可靠评测，只回听。开放题识别繁简、标点及列明的同义表达，未能判断的表达显示参考并不计分。

## 验收清单

- [x] 已通过。离线 Chrome 逐类操作 15 类示例，听力使用模拟播放结束事件验证解锁逻辑，另测无声线禁用。模拟麦克风可录音并回放。没有合成或上传音频。
- [x] 已通过。卷、课、主题、语法、发音、错题筛选，刷新保留错题与进度，导出、重置、导入后数据一致。按本地自然日依次隔 1、3、7、14、30 天，提前练习不提前升级，答错当天重试，再答对从 1 天起步。
- [x] 已通过。320、768、1100 像素简体特大字练习页及各模式无横向溢出。原 12 课 24 题、课后复习、设置及模拟账户流程回归通过。
- [ ] 待人工验证。真机粤语声线、实际麦克风音质、地区同义表达覆盖及逐题语义复核。自动测试覆盖数据结构和每类示例，没有逐一人工听审 224 项。

测试命令与证据（浏览器脚本及环境位于本机临时目录）

```sh
git diff --check
node yueyu/drills.test.mjs
/private/tmp/yueyu-env/bin/python /private/tmp/yue-online2.py
/private/tmp/yueyu-env/bin/python /private/tmp/yue-auth.py
/private/tmp/yueyu-env/bin/python /private/tmp/y3.py
/private/tmp/yueyu-env/bin/python /private/tmp/y3-regression.py
```

输出包括 224 items, both scripts, schedule and progress checks OK、1 至 15 OK、filters, export reset import, responsive OK []、12 lessons 24 retries OK、shared session, profile isolation, logout, invite, freeze OK。没有已知失败用例。

### 第三阶段发布验证

用户已明确验收。提交 0adaf4f 已推送 main。Pages 排队时两次检查仍为旧版，构建更新后运行 /private/tmp/yueyu-env/bin/python /private/tmp/yue-live3.py，从正式站点击练习进入 [15 类练习](https://haishion7.github.io/games/yueyu/#practice)，显示 224 项，词义配对提交后显示答题反馈和下次复习日期。

---

# 阶段 04 · 经典歌词教学

**用户已验收通过。** 第四阶段仅在本机，尚未上线。第五阶段尚未开始，以下待核实事项保留。

[第四阶段离线版](../粤语小天地-第四阶段验收.html) 用 Chrome 打开，点击「經典歌詞」→「原創示例 · 巷燈」。候选曲目详情可导入自己有权使用的文本，选择「編輯本句」补充粤拼、释义、重点词及词义，保存后加入练习。

- songs.js 和 [资料索引](SONG_SOURCES.md) 含武侠影视候选 15、Beyond 10、张国荣 8、李克勤 7，共 40 首。指定粤语演唱版本，难度为教学建议。未收录候选歌曲歌词、录音或改写，未抓取整篇歌词。17 首影视关联未确认。《楚留香》词作者署名、《風繼續吹》电影用途及《兩心知》武侠归类另标待核实。来源为发行信息、专题文章及公开曲目资料，未核查每个实体唱片版次。
- lyrics.js、notebook.js、app.js、style.css 提供目录、逐句阅读、录音和本地笔记。原创《巷燈》3 句，区分书面与口语。复用 speech.js 的本机粤语朗读和临时回放，无音乐、上传、讯飞请求或批量合成。
- practice.js 使用原有间隔复习算法。重点词需有词义，自评只改变复习日期，不计技能分。练习页「歌詞詞卡」可随时查看，到期后进入每日复习。
- 文本、标注、收藏、位置、掌握和词卡按本机账户及曲目写入 IndexedDB。离线版是本机独立快照。清理站点数据、移动文件或换浏览器可能丢失本机数据。曲目内导出 JSON 只备份文本与标注，不含掌握、收藏或复习记录。导入不会自动生成粤拼或翻译。UTF-8 TXT 每行一句，JSON 可用字符串数组、对象数组或含 lines 的对象，字段见 notebook.js 的 labels。上限 2 MB、500 句、每字段 1200 字。

## 验收清单与证据

- [x] 已通过。40 首候选分组、繁简搜索、难度、收藏和续学。离线 Chrome 下实测。
- [x] 已通过。原创示例逐句、隐藏提示、掌握、加入每日复习及刷新。初测即时刷新时丢失最后一次写入，改为显式提交 IndexedDB 事务后两轮通过。
- [x] 已通过。TXT 导入、编辑、导出、删除、JSON 重导入、无效文件拒绝、文本按纯文字显示。320、768、1100 像素无横向溢出。
- [x] 已通过。原 12 课、15 类练习、模拟账户注册登录和冻结流程回归。无候选歌词或音乐资源。
- [ ] 待人工验证。原创粤拼和口语语气、真机粤语声线与录音音质、未确认的曲目资料。无其他已知未通过用例。

```sh
git diff --check
node yueyu/lyrics.test.mjs
node yueyu/drills.test.mjs
/private/tmp/yueyu-env/bin/python /private/tmp/y4.py
/private/tmp/yueyu-env/bin/python /private/tmp/y4-practice.py
/private/tmp/yueyu-env/bin/python /private/tmp/y4-regression.py
/private/tmp/yueyu-env/bin/python /private/tmp/yue-auth.py
```

浏览器环境和脚本在本机临时目录，最终退出码 0。输出含 40 songs、shared review、mobile OK []、1 至 15 OK、12 lessons 24 retries OK、shared session, profile isolation, logout, invite, freeze OK。
