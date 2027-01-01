# 数学矿工 · 第 2 阶段教学与题目引擎

承接已验收的[第 1 阶段](stage-1.md)。基线 5573570，代码提交 [180c2cf](https://github.com/haishion7/games/commit/180c2cfa8c7293cb9633864c4d749f97dbecadf3)。保留 UFLI 风格的静态双入口、学习到战斗的顺序及本机存档。引擎提交只改动 math/ 和 docs/math/，未新增教材覆盖声明或重排旧题号。

## 交付范围

- game.js、game.css、engine.js 提供数学实验室、双语操作、战斗状态迁移、复习和存档升级。九种教具各有可操控示例和 12 道题。包括数轴跳格、点阵、十与一积木、五分钟刻度钟、厘米尺、分数条、双盘天平、长方形周长和双柱图。实验室独立于六项战斗技能，练习不发放新藏品。
- models.py 定义输入范围、配对约束与 Fraction 运算。build.py 按模型注册双语模板、错因和独立验算逻辑。分三档按操作数之和排序抽样，属于难度近似，尚未用学生数据标定。版本 2 ID 包含模型名、种子和操作数。activities.json 的 108 题检查 ID 和同模型同序操作数重复。旧版 384 题保留原有重复训练与顺序，只检查 ID、范围和答案。双语检查覆盖模板一致性、数值和共同答案，未做独立教育专家审校。
- worker.source.js 与 models.py 构建出 split.js。消息只接受版本 2 的 solve 或 cancel、整数请求编号、白名单活动和有界整数。仅运行固定内核。切换活动取消待处理请求，忽略过期响应。JavaScript 同步显示结果，Python 校验后才可更新。可选 [Pyodide 0.27.7](https://github.com/pyodide/pyodide/blob/0.27.7/LICENSE) 主项目 MPL-2.0，依赖各自授权。首次操作相关教具时通过 jsDelivr 加载，沿用浏览器 HTTP 缓存，第 1 阶段测得压缩传输约 5.57 MiB。冷启动 8 秒、热调用 2 秒超时后停用本页 Worker。核心不依赖 Python、付费服务或外部账户。未验证完全离线使用。
- 保留 mathcraft:v1:local 键，内部版本升级到 2。保留技能、矿工、当前题、首答失误、藏品和挑战轮次。每档 20 题，首答目标仍为 15、16、18，答错可订正，不重复授奖。首次获奖或迁移已有奖励的技能在一天后出现复习入口。首答成功后下次复习间隔依次为 3、7、14 天，订正后回到 1 天。采用设备本地时间，无后台提醒。

## 本地验收与复现

- [x] test_engine.py 穷举九种模型和原分合活动共 759 组合法输入，Python、JS 和真实 Worker 结果一致。4 个种子复现、5 项反例及静态文件逐字节比较通过。
- [x] Chromium 阻断 CDN 后操作 9 种教具并作答 108 题，切语、键盘滑块和 360 像素视口通过。真实 Worker 请求取消通过。
- [x] 旧战斗存档迁移两次保持一致，三档分别测低一题及刚好达标，重复提交不增加奖励。注入到期时间验证间隔复习及返回原战斗。
- [x] test_game.py 验证六项技能、384 次作答、18 件藏品、错题重试、刷新和双语切换。
- [ ] 真机触控、读屏器、Safari 和 Firefox 尚未实测。
- [ ] 用户验收后方可开始第 3 阶段。

从 games 仓库根目录运行。已验证本机[英文](http://127.0.0.1:8765/games/math/)与[中文](http://127.0.0.1:8765/games/math/cn/)。

```sh
python3 -m pip install --target /tmp/mctest playwright jsonschema
export PYTHONPATH=/tmp/mctest
python3 -m playwright install chromium --only-shell
python3 -B math/build.py --seed 17
mkdir -p /tmp/mcpreview/games
cp -R math /tmp/mcpreview/games/
python3 -m http.server 8765 --bind 127.0.0.1 --directory /tmp/mcpreview
```

在另一终端运行。去掉 --python 可跳过真实 CDN 校验，保留断网回退检查。

```sh
export PYTHONPATH=/tmp/mctest
python3 -B math/test_engine.py http://127.0.0.1:8765/games/math/ --python
python3 math/test_game.py
python3 -B math/test_engine.py https://haishion7.github.io/games/math/ --python
python3 math/test_game.py https://haishion7.github.io/games/math/
```

手动试玩时打开“数学实验室”，选择分数条，把总份数调到 8、涂色调到 4，确认化简为 1/2。切换英文并刷新，检查滑块仍为 4 和 8。进入 Challenge，先选错再订正。返回探险后检查原关卡进度。

## 发布结果

- [x] [英文](https://haishion7.github.io/games/math/)和[中文](https://haishion7.github.io/games/math/cn/)线上已验证。[Pages 构建](https://github.com/haishion7/games/actions/runs/53159829071)期间新资源曾返回 404。发布后 engine.js 与本地逐字节相同，线上两套浏览器脚本均通过，包含真实 Python 对照及 CDN 失败回退。
- [x] 本地另用无响应 Worker 验证冷启动超时后仍可操作分数条。UFLI 两个入口 HTTP 200，未修改其他游戏，未对 UFLI 做全流程复测。

## 补充需求 · 四款游戏共用账号

账号提交 [392272f](https://github.com/haishion7/games/commit/392272f41d2cc8040f6cf49add1b5c74ddc60609)，大厅和冻结提示提交 [11dff06](https://github.com/haishion7/games/commit/11dff06543b8a167618d7301b8cbaab4a9a95f70)。[合并发布记录](https://github.com/haishion7/games/actions/runs/53160831506)。

- math/account.js、math/game.js 和 math/game.css 接入与拼读奇遇岛、墨小侠和粤语小天地相同的云身份服务。正式域名提供昵称、六位数字密码、邀请码注册、登录、退出和[原管理后台](https://haishion7.github.io/games/admin/)入口。沿用服务器的权限、有效期和冻结判断。登录时及每分钟可见时复查访问权。游客无需账号。根 index.html 增加数学入口，locked.html 支持从冻结提示返回对应语言。
- 同一标签页与 UFLI 和粤语共享 island-tab-v2 云会话。墨小侠共用账号库，但保持其原有独立会话。数学进度参照粤语按用户分开存于本机，游客键不变，不上传至拼读或墨小侠的云档，不提供数学跨设备同步或后台成绩统计。登录或退出共享会话会影响同标签页其他使用该会话的游戏。
- [x] 正式游戏来源只读访问云服务健康接口 HTTP 200，ready 为真。运行 PYTHONPATH=/tmp/mctest python3 -B math/test_account.py，模拟后端验证邀请注册、登录、退出、错误密码、管理员入口、冻结跳转、切语和游客及两个账号进度隔离。加 --live 复测线上静态文件通过，六技能和九种教具回归均通过，身份接口仍为模拟。未消耗邀请码或更改真实用户。
- [ ] 真账号登录及管理操作待人工验收。进入数学首页点“登录”，用现有云账号登录，切语后检查昵称，退出确认游客存档恢复。管理后台仍需管理员身份。

等待验收 / Awaiting acceptance. I will not proceed to the next stage until you approve.
