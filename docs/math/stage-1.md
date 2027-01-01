# 数学矿工 · 第 1 阶段验收报告

[英文游戏](https://haishion7.github.io/games/math/) · [简体中文](https://haishion7.github.io/games/math/cn/) · [发布记录](https://github.com/haishion7/games/actions/runs/53155642480) · [课程索引](curriculum.md)

用户已批准进入第 1 阶段及线上发布。接续第 0 阶段报告，先同步 main 至 2d5817b，再核对 UFLI 的 learn、fightMenu 和原有静态双入口。未发现 AGENTS.md。游戏提交 6f2104dba1fd3a5874c288aeee1dab228aee4093，中文入口 16d5651920c9421787a9a8cc35bd6fd1b6f44538。前一次构建被后续提交替代，最终 build、deploy 均成功。构建期间的 HTTP 404 已消失，两个入口均 GET 200，生产浏览器测试通过。

## 交付与范围

- math/index.html、math/cn/index.html 共用 game.js、game.css、art.js、bank.json 和 split.js。静态相对路径，中文 base 指向父目录。独立本机存档 mathcraft:v1:local，按课程 ID 保留各项进度、首次答题、奖励和教具位置。采用轻量状态字段，未实现蓝图中逐题历史导出。需要允许 localStorage 才能跨页面持续保存。
- 试点覆盖一年级上册 g1t1s01、05、08、09、11、12，依次为数水晶、比较大小、分与合、十以内加减、十和一、凑十法。跳过非数感单元，不代表整册完成。每项 4 道练习，幼体、成年体、首领各 20 道。game.js 的 targets 配置首次正确率 75%、80%、90%。答对减少怪物体力，订正不改首答成绩。未达标可再战，保留已获藏品。试点每技能各发三件石英标本，完整世界里程碑留待后续。矿物资料来自 [Minerals Education Coalition](https://mineralseducationcoalition.org/minerals-database/quartz/)。
- generate.py 扩展第 0 阶段 challenge.schema.json 的 a、b 操作数字段。Python Fraction 规范化答案。种子 17 输出 6 × 64 条原创题目记录，含两种语言、错因、提示及解析。数值域有限，题型及数值会重复。bank.json gzip 约 8 KiB。核心使用 JS，无付费接口、后端、任意代码输入或服务器 Python。
- 分合教具先用 JS 更新。进入该课才加载专用 Worker，限两个整数和固定减法表达式。可选 [Pyodide 0.27.7](https://github.com/pyodide/pyodide/blob/0.27.7/LICENSE) 主项目 MPL-2.0，通过 jsDelivr 获取，第三方组件保留各自许可。五个响应经 curl --compressed 实测共约 5.57 MiB，按浏览器 HTTP 缓存策略复用。首次请求 8 秒、后续 2 秒超时终止 Worker，JS 保持可用。未验证离线能力。

## 验收记录

- [x] 六技能均可从学习完成至首领。十格框、双色计数、数轴、分合和凑十可操作。原创像素场景、可切换矿工及三档果冻兽。
- [x] 本机和线上 Chromium 各运行 test_game.py 一次通过。每次检查两个路径直达和刷新、切语保持操作与错题、384 次正确选择、18 件藏品及重载。题目遍历用 DOM 点击，非儿童实玩测评。
- [x] 种子 17 重跑 cmp 字节一致。384 条逐条校验 Schema 和三个选项互异。Python Worker 在本机实际返回 3 + 5 = 8，阻断 CDN 后 JS 可用。
- [x] 本地额外测试 Enter 启动、减弱动态模式、三档阈值各低一题重练与刚好达标。桌面 1100 × 900 和移动 360 × 800 截图检查，修复格内宝石被遮挡。原生按钮、可见焦点和读屏提示。未在真机、Safari、Firefox 或读屏器实测。
- [x] 基线至中文提交 git diff 只涉及 math/ 九个文件。线上 UFLI 两入口均 HTTP 200，未重测原有全部游戏流程。
- [ ] 用户验收。第 2 阶段须获明确批准，当前不启动。

## 复现

在仓库根目录执行。预览只复制数学目录，保留 /games/ 前缀。本机已验证 [英文](http://127.0.0.1:8765/games/math/) 和 [中文](http://127.0.0.1:8765/games/math/cn/)。

```sh
mkdir -p /tmp/mcpreview/games
cp -R math /tmp/mcpreview/games/
python3 -m http.server 8765 --bind 127.0.0.1 --directory /tmp/mcpreview
```

另开终端在仓库根目录执行。

```sh
python3 -m pip install --target /tmp/mctest playwright jsonschema
export PYTHONPATH=/tmp/mctest
python3 -m playwright install chromium --only-shell
python3 math/generate.py --seed 17 --out /tmp/mcbank
cmp math/bank.json /tmp/mcbank
python3 math/test_game.py
python3 math/test_game.py https://haishion7.github.io/games/math/
```

手动检查可选“分与合”，点击加号使两组各有 4 颗。切换 English 后刷新，确认仍是 4 + 4。开始练习，先答错再订正，完成四题进入幼体战。首次答对至少 15 题并完成 20 题，打开博物馆查看原石。成年体和首领分别需首次答对 16 和 18 题。

等待验收 / Awaiting acceptance. I will not proceed to the next stage until you approve.
