# 数学矿工 · 第 3 阶段验收报告

[中文游戏](https://haishion7.github.io/games/math/cn/) · [English](https://haishion7.github.io/games/math/) · [四册所在的课程索引](curriculum.md) · [引擎与账号约定](stage-2.md)

基线 97a0fa2。第 3 阶段代码 [f6f5368](https://github.com/haishion7/games/commit/f6f53683b8ddf46109af4db19d6e9a48772ec66a) 仅涉及 math/ 下九个文件，远端与本地测试版本一致。读取第 0 至 2 阶段的课程与实现记录，延续 UFLI 的学习、练习、战斗流程和静态双入口。未改其他游戏或账号后端。

## 核验范围

按已验收清单的顺序提供 43 个可玩学习目标。每个目标有例题、2 次引导作答、2 次独立作答及每档 20 次战斗作答。每档按首次答对 15、16、18 题判定，未达标可重练，不扣除已获藏品。共 2,752 个带独立 ID 的作答位置，含原六项的 384 个位置。相同事实和图形会重复训练，尤其是基础几何题。此处只声明覆盖清单列出的代表性目标，不表示逐页、逐例题或全部细分知识点均已实现。第 0 阶段的关数估算未作为硬性分关数。

| 学期 | 清单 ID 范围 | 可玩目标 | 作答位置 | 战斗 |
|---|---|---:|---:|---:|
| 一上 | g1t1s01–13 | 13 | 832 | 39 |
| 一下 | g1t2s01–09 | 9 | 576 | 27 |
| 二上 | g2t1s01–10 | 10 | 640 | 30 |
| 二下 | g2t2s01–11 | 11 | 704 | 33 |

- primary.py 读取 curriculum.json 内的教材单元、技能和起页，按种子与技能 ID 生成原创例题、题目和双语选项。primary.json 保存四册映射和新增内容，原六项从 bank.json 合并。复用第 0 阶段的版次、文件哈希和印刷页、PDF 页证据。未复制原书或习题库。
- game.js、engine.js 保留原六项内部编号和答题序列，通过 db.current 按课程 ID 恢复位置，显示和通关顺序独立按教材排序。trails.js 和 game.css 加入地图、例题、教具图示和双语选项。art.js 加入铜绿洞厅和苔藓蝠。晨光矿谷与铜绿洞厅分别以石英、孔雀石为主题，初胜幼体、上册成年体全部获胜、全年级首领全部获胜依次解锁原石、抛光石、大师展签。矿物事实参见 [Smithsonian 孔雀石资料](https://www.si.edu/object/carbonate-mineral-malachite%3Anmnheducation_13951261) 和 [石英资料](https://mineralseducationcoalition.org/minerals-database/quartz/)。
- 核心为静态 JSON 和 JS，新增题库约 1.26 MB，gzip 约 73 KiB。保留第 2 阶段的可选 Pyodide 0.27.7 白名单 Worker，主项目 MPL-2.0，jsDelivr 传输约 5.57 MiB，按 HTTP 缓存，冷启动 8 秒、热调用 2 秒超时，JS 即时可用。未验证全离线运行。四游戏共用身份服务，数学存档仍按账号和游客分开保存在本机，不跨设备同步。

## 测试与复现

- [x] test_primary.py 核对清单顺序、四册数量、2,752 个唯一 ID、种子重建、双语呈现和选项一致性。另对竖式、点阵、统计、时钟、直尺、数位、组合付款、余数进行独立验算。基础分类题由预设规则生成，未逐题人工审校。
- [x] Chromium 390 × 850 模拟视口下，从地图进入二下，切语并刷新保存当前题。中文逐课检查例题及题目图示，英文自动走完 43 项，首题故意答错再订正，检查 129 次分档胜利和 6 个世界奖励。自动作答使用生成的答案键，反映交互可达性，不替代内容审校。
- [x] 更新 test_game.py 的藏品定位，回归旧六项、384 次作答、18 件技能藏品。test_engine.py 通过 759 组计算对照、取消、阻断 CDN、9 种教具与 108 道挑战、旧存档迁移、复习和防重复领奖。test_account.py 使用模拟身份响应验证登录、冻结和存档隔离，未写入真实账号。
- [ ] 实体手机、读屏器、其他浏览器、教育专家和儿童实测未覆盖。
- [ ] 用户验收后方可开始第 4 阶段。

从 games 根目录执行，编写端需 Python 3.12、jsonschema 和 Playwright。用户端无需 Python。已验证本机[英文](http://127.0.0.1:8765/games/math/)和[中文](http://127.0.0.1:8765/games/math/cn/)。

```sh
python3 -m pip install --target /tmp/mctest playwright jsonschema
export PYTHONPATH=/tmp/mctest
python3 -m playwright install chromium --only-shell
python3 -B math/build.py --seed 17
python3 -B math/primary.py --seed 17
mkdir -p /tmp/mcpreview/games
cp -R math /tmp/mcpreview/games/
python3 -m http.server 8765 --bind 127.0.0.1 --directory /tmp/mcpreview
```

另一个终端执行。线上账号用例只获取已发布的静态文件，身份接口仍为模拟。

```sh
export PYTHONPATH=/tmp/mctest
for base in http://127.0.0.1:8765/games/math/ https://haishion7.github.io/games/math/
do
  python3 -Bu math/test_primary.py "$base"
  python3 math/test_game.py "$base"
  python3 -Bu math/test_engine.py "$base" --python
done
python3 -B math/test_account.py
python3 -B math/test_account.py --live
```

手动验收可从“查看地图”切换到二年级下册，选第 1 站“有余数的除法”。看完例题，试一次错误答案再订正。第三题开始提示默认收起。切换英文并刷新，检查题号与答题状态。打完幼体战后进博物馆查看孔雀石原石，再切回一年级查看旧进度。

## 发布结果

- [x] [Pages 发布成功](https://github.com/haishion7/games/actions/runs/53165315950)。两个正式入口均返回 HTTP 200，线上 primary.json 与 f6f5368 逐字节一致。
- [x] 正式站四组回归均通过。测试日志摘要为 43 skills, 2752 IDs, 4 manifests / 129 tier wins, 6 milestones / 384 answers, 18 specimens / Python parity and cancellation 759 / guest + 2 profiles, admin URL, invalid PIN, freeze。账号响应使用模拟数据。

第 4 阶段须等用户明确验收本阶段并核对后续年级清单后再开始。

等待验收 / Awaiting acceptance. I will not proceed to the next stage until you approve.
