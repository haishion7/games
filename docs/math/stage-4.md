# 数学矿工 · 第 4 阶段验收报告

> 后续状态更新：本阶段已获用户验收，内容已随第六阶段正式发布。以下保留当时的测试与发布状态。请以[最终上线记录](stage-6.md)为准。

[正式站中文](https://haishion7.github.io/games/math/cn/) · [Production English](https://haishion7.github.io/games/math/) · [本机中文](http://127.0.0.1:8765/games/math/cn/) · [Local English](http://127.0.0.1:8765/games/math/)

第三阶段已获用户验收。基线 3fc7b07，第四阶段本地代码提交 d33a53a155e1e5d1a61afb6a3957c4de9f24d81d。第三阶段两个线上入口均返回 200，题库与基线一致。第四阶段本机两个入口返回 200，题库与提交一致。

## 课程和验收

延续[课程索引](curriculum.md)与[版本和页码证据](README.md)，按苏教版目录中已核验的单元顺序实现[清单](curriculum.json)的代表性目标。没有复制教材或原书练习。课程范围不延伸到未核验的细分目标。

| 学期 | 编号 | 例题 | 作答位置 | 战斗 |
|---|---|---:|---:|---:|
| 三上 | g3t1s01–11 | 11 | 704 | 33 |
| 三下 | g3t2s01–13 | 13 | 832 | 39 |
| 四上 | g4t1s01–12 | 12 | 768 | 36 |
| 四下 | g4t2s01–12 | 12 | 768 | 36 |

- [x] 四册 48 个目标均可从地图进入，学习后完成引导 2 题、独立 2 题、幼体/成年体/首领各 20 题。首答目标 15/16/18，允许订正和重试。新增 3,072 个作答位置，题型和部分数字会重复。
- [x] primary.py、upper.py 生成 primary.json。按技能和种子重建，使用整数、Fraction、Decimal。双语题目、解题步骤与选项使用同一组参数。以分数、取整和单位换算等题为例，test_upper.py 用单独的运算规则重算答案，检查选项互异及双语数字和单位。正式种子 17 和另三组种子 0、42、123 均通过，每组 3,120 条，含例题。没有逐条人工翻译审校。
- [x] game.js、trails.js、game.css、engine.js 增加交互示例、地图及综合复习。复习按教材顺序从已经赢过战斗的课程轮换抽取至多五题。保留语言、活动与旧存档。art.js 新增紫晶湖、晶甲蟹、蓝宝石峰和霜羽鸮。两组收藏各有三个里程碑。宝石依据见 GIA [紫水晶](https://www.gia.edu/amethyst)与[蓝宝石](https://www.gia.edu/sapphire)。
- [x] test_primary.py 在 Chromium 390 × 850 视口验证 8 册 91 条英文全流程、5,824 个唯一作答 ID、273 次战斗胜利、12 个收藏里程碑。中文遍历全部课程和题图，并走完新增每册第一项的全部练习和战斗。覆盖改错、切语、刷新、键盘调节教具和综合复习。日志为 PASS Chinese path 5–8、PASS term 1–8、PASS all 91 paths。
- [x] 原有回归通过，包括六项旧课程 384 次作答、18 件藏品、759 组 Python/JS 对照、9 个教具、108 道挑战、阻断 CDN 和取消、旧档迁移及复习调度。沿用 UFLI 等游戏的身份服务，模拟验证邀请码、登录、冻结、退出和游客及两账号存档隔离。未改动其他游戏。数学进度仍保存在本机。
- [ ] 实体手机、读屏器、真实账号、儿童试用及教师审校未验证。选择题和滑块用于模拟操作，未提供自由绘图、自由输入算式或完整计算器。

新增题库合并到约 3.05 MB 的静态文件，gzip 约 191 KiB。新增教具直接使用浏览器脚本，沿用[第 2 阶段](stage-2.md)的可选 Pyodide 0.27.7 白名单 Worker 与 JS 回退。主项目 MPL-2.0，jsDelivr 传输约 5.57 MiB，HTTP 缓存，冷启动超时 8 秒、热调用 2 秒。学生无需安装 Python。未验证完整离线使用。

## 本机复现

在 games 根目录运行。当前预览已经启动，重启时再执行最后的服务命令。

```sh
python3 -m pip install --target /tmp/mctest playwright jsonschema
export PYTHONPATH=/tmp/mctest
python3 -m playwright install chromium --only-shell
python3 -B math/primary.py --seed 17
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

手动验收时，选三上第九站改变分数条涂色份数，试一次答错再订正。选四上第一站读量杯刻度，切到英文并刷新核对当前题。选四下第一站看旋转中心。赢得幼体战后在博物馆查看原石，通过综合复习返回原关卡。

## 发布状态

- [ ] 第四阶段代码待发布和线上回归。GitHub 连接器返回 403，本机 Git 未配置可用的远端身份，浏览器文件上传尚不可用。发布后将上述 base 换为 https://haishion7.github.io/games/math/ 并给账号测试加 --live。
- [ ] 第五阶段须等用户确认本阶段验收，并核对后续学期清单。

等待验收 / Awaiting acceptance. I will not proceed to the next stage until you approve.
