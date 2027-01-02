# 数学进度同步

登录共用账号时，数学矿工读取该账号的私有存档，首次使用时可带入原有的账号本机记录。游客继续使用独立的本机存档。换设备前可在“账号”中点击“立即同步”，看到“已保存到云端”后再切换。认证需要网络，上传中断时保留本机记录并重试。

## 维护

- 两个入口共用 game.js、account.js、cloud.js 和 snapshot.js。改动模块后同步更新依赖链上的版本号。题库生成、教学引擎、博物馆和双语入口沿用第六阶段框架。
- mathLoad 和 mathSave 沿用共用账号会话。服务端验证账号归属、冻结、有效期和存档字段。数学存档保存在 Directory 的 math_progress 表中，与拼读存档版本分开，删除账号时一并清理。仅同步学习状态，不在存档中写入登录凭证。
- 每个账号在本机分别保留游戏存档和上次同步快照。并发写入发生版本冲突时重新拉取，按技能合并。相同技能同时练习时优先保留较高奖励及学习阶段，复习计划按复习次数选取。两次并发练习的答题次数不会相加。
- 服务端源文件在共用账号项目 KidsEdu/sync 下。变更课程范围或存档字段时，保持 math-snapshot.mjs 与浏览器 snapshot.js 一致。先兼容旧版服务请求，再发布静态页。
- 运行 `node --test math/test_cloud.mjs` 验证冲突恢复。在 KidsEdu 运行 `node --test sync.test.mjs directory.test.mjs math-sync.test.mjs`。使用安装了 Playwright 和 Chromium 的 Python 运行 `python3 -B math/test_account.py`，加 `--live` 可加载正式站资源，账号接口始终由测试模拟。完整课程回归参见[第六阶段](stage-6.md)。
