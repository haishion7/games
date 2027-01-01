# 数学矿工 · 第 5 阶段验收报告

> 后续状态更新：本阶段已获用户验收，内容已随第六阶段正式发布。以下保留当时的测试与发布状态。请以[最终上线记录](stage-6.md)为准。

第 4 阶段已获用户验收。以本地提交 21a9c97 为基础，第 5 阶段代码为 55a31b606c1feebfbee20cf6cd53e7b50bc31589。仅改动 math/ 和 docs/math/。

| 位置 | 入口 | 实测 |
|---|---|---|
| 本地预览 | [中文](http://127.0.0.1:8765/games/math/cn/) · [English](http://127.0.0.1:8765/games/math/) | HTTP 200，137 项，含第四、五阶段 |
| GitHub Pages | [中文](https://haishion7.github.io/games/math/cn/) · [English](https://haishion7.github.io/games/math/) | HTTP 200，43 项，仍为第三阶段 |

## 课程范围

根据[教材版本审计](README.md)、[双语索引](curriculum.md)与[结构化清单](curriculum.json)中各册已核验的单元和实践项目开发。延续 UFLI 的学习、练习、战斗和静态双语入口。每个目标分配一道讲解例题、两次引导、两次独立作答、三档各二十次战斗作答。首答目标分别为 75%、80%、90%，未达标可以重试。题目由程序原创生成，部分数值与题型会重复。没有分发教材。137 项覆盖清单中的代表性目标，不保证逐页覆盖教材，早期估算的 318 关未作为固定关数。

| 学期 | 清单 ID | 学习目标 | 作答位置 | 分档战斗 |
|---|---|---:|---:|---:|
| 五上 | g5t1s01–12 | 12 | 768 | 36 |
| 五下 | g5t2s01–11 | 11 | 704 | 33 |
| 六上 | g6t1s01–10 | 10 | 640 | 30 |
| 六下 | g6t2s01–13 | 13 | 832 | 39 |
| 本阶段 | | 46 | 2,944 | 138 |
| 一至六年级 | | 137 | 8,768 | 411 |

## 变更与取舍

- primary.py、summit.py 和 primary.json 从教材清单提取先修关系，按固定种子生成双语内容。整数、Fraction 与 Decimal 负责精确运算。圆与圆柱、圆锥题注明 π 取 3.14。估算题保留精确值到最后一步再四舍五入。等值分数通过有理数归一化建立可接受选项集合，任选其一即正确。
- trails.js、game.js、engine.js 加入数轴、数位表、折线图、分数条、面积、体积、比例尺、扇形统计图等图示和交互示例。先修复习按当前技能的直接先修项排序，优先练习胜场少的内容，不锁定后续课程。五、六年级每册另设一场 10 题累计挑战，从当前和以前各册中分散抽取，首答至少 9 题正确获得王冠，四场全胜解锁钻石王冠。
- art.js、game.css 新增红宝峡谷、钻石天穹、火苗熊和星狐。每世界有三档收藏。矿物事实参考 GIA 的[红宝石](https://www.gia.edu/ruby)与[钻石](https://www.gia.edu/diamond)介绍。
- 继续使用[第二阶段的运行方案](stage-2.md)。静态课程文件约 4.79 MB，gzip 约 307 KiB。新课程在浏览器中直接运行，不依赖 Python 安装。数学实验室沿用可选的 Pyodide 0.27.7 白名单 Worker、jsDelivr、HTTP 缓存和 JS 回退，主项目 MPL-2.0，传输约 5.57 MiB，冷启动 8 秒、热调用 2 秒超时。未验证完整离线运行。保留共用账号，数学进度按账号或游客分开保存在本机，不能跨设备同步。

## 验收清单和实测日志

- [x] 第 0 阶段校验器通过 3 个结构定义、12 册、137 条记录和先修关系。沿用原审计页码，本次未重新读取 12 本 PDF。
- [x] test_summit.py 逐项比对编号、顺序、书册、双语标题、学习目标、印刷页、PDF 页及先修项。所有课程均有题目、提示和解答。正式种子 17 和额外种子 0、42、123 各通过 2,990 条五六年级独立验算，每组含 17 条双答案记录。验证舍入、分数、单位、比例尺、费用最小值、选项集合、双语数字及相关符号。test_upper.py 另通过 4 × 3,120 条三四年级验算。
- [x] test_primary.py 核验唯一 ID 与确定性重建，英文走完 137 项课程，中文遍历全部例题与题图，三到六年级每册第一站中文完整通关。验证错后订正、另一等值选项、键盘操作示例、切语和刷新。浏览器自动答题使用生成的答案键，独立数学验证另由上述脚本完成。
- [x] PASS prerequisites, 4 bosses, 8/10 vs 9/10, final crown。验证先修入口、未达标、恰达标、原课程进度与刷新后的王冠。
- [x] PASS all 137 paths, 411 tier wins, 18 milestones, locale and reload。另验证 6 项旧课的 384 个作答位置、18 件技能藏品、759 组 Python 与 JS 计算对照、9 个教具、108 个挑战、阻断 CDN、取消、重复奖励和旧存档迁移。账号测试使用模拟响应，覆盖注册、登录、冻结、管理入口及游客和两个账号隔离。
- [ ] 尚未逐题人工校对翻译、验证实体手机、读屏器和真实账号。绘图与探究目标使用示意图、滑块及选择题，未提供自由作图评分。
- [ ] 第四、五阶段尚未发布。GitHub 连接器返回 403，Git 未获得可用写入身份，Chrome 原生窗口未连接。远端 0adaf4f 包含独立的粤语游戏更新。发布时需保留远端更新，合入数学变更后核对正式站题库并重新执行线上回归。
- [ ] 用户确认本阶段后方可推进下一阶段。

[方程截图](stage-5/equations.png) · [扇形统计图截图](stage-5/pie.png)，均为本机 Chromium 390 × 850 视口长截图。

## 本机复现

在 games 根目录运行。现有预览服务已经启动，重启时使用以下命令。

```sh
python3 -m pip install --target /tmp/mctest playwright jsonschema
export PYTHONPATH=/tmp/mctest
python3 -m playwright install chromium --only-shell
(cd docs/math && python3 -B validate.py)
python3 -B math/primary.py --seed 17
python3 -B math/test_summit.py
python3 -B math/test_upper.py
mkdir -p /tmp/mcpreview/games
cp -R math /tmp/mcpreview/games/
python3 -m http.server 8765 --bind 127.0.0.1 --directory /tmp/mcpreview
```

另开终端，在 games 根目录运行。

```sh
export PYTHONPATH=/tmp/mctest
base=http://127.0.0.1:8765/games/math/
python3 -Bu math/test_primary.py "$base"
python3 math/test_game.py "$base"
python3 -Bu math/test_engine.py "$base" --python
python3 -B math/test_account.py
```

## 手动验收

五下第六站进入分数练习，首题任选一个等值答案。六下第一站拖动占比滑块，对比扇形面积。进入先修复习再返回，确认原题保留。选择累计首领，完成十题后查看博物馆。中途可切换语言并刷新，确认进度。

等待验收 / Awaiting acceptance. I will not proceed to the next stage until you approve.
