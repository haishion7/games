# 数学矿工 · 第 6 阶段发布说明与验收记录

**验收结论**　用户已确认第六阶段验收通过，六个开发阶段的验收均已完成。第四至六阶段已一并上线，正式站回归通过。

本地发布候选版本 `618d7af01bdadce4e3f77518b659a2ce4cf028be`。第四、五阶段已获用户验收。已合入远端 `0d335b53e97fb8a52cd1f1b61a665e1fee2d1674`。相对该版本的变更仅在 math/ 和 docs/math/。后续已同步远端 1072ca9，粤语游戏更新完整保留。

| 环境 | 入口 | 验证结果 |
|---|---|---|
| 本机第六阶段 | [中文](http://127.0.0.1:8765/games/math/cn/) · [English](http://127.0.0.1:8765/games/math/) | 直接访问和刷新均为 200。12 册、137 项、411 个技能奖励 |
| GitHub Pages | [中文](https://haishion7.github.io/games/math/cn/) · [English](https://haishion7.github.io/games/math/) | 两页直达和刷新均为 200，完整 12 册、137 项及 411 个技能奖励已上线 |

## 正式上线记录

通过已登录的 GitHub 网页提交[十二册课程和博物馆](https://github.com/haishion7/games/commit/dda9c263280ec0322ff418a82edf72e3e051527a)和[中文入口](https://github.com/haishion7/games/commit/8203fea798d72da26061182b4a69366f88fda07a)。后续 UFLI 提交 4577119 包含两次数学提交，[Pages 构建成功](https://github.com/haishion7/games/actions/runs/53216355935)。正式站 math/ 与本地验收版本无差异。

[正式站复测日志](stage-6/production.txt)记录 13 个静态资源逐字节比对和完整回归，旧版本仍在缓存期间的轮询输出已略去。线上 12 册全部通关、三种宽度下的 18 次 axe 扫描、UFLI 两个游客入口均通过。账号接口仍使用模拟响应。以下本地验证记录与正式站复测相互独立。

## 本次变更

- math/museum.js 和 game.css 提供六个年级的原创像素展柜。每个年级可获原石、抛光样品、大师徽章各一件。矿物、宝石品种与游戏奖励分开说明，图片是示意图。未获得的展品显示实际进度，下一站可直达所需课程。
- game.js、engine.js、trails.js 和 account.js 更新进度统计、存档兼容、导航与弹窗名称。双入口 index.html、cn/index.html 引用同一组带版本号的资源。沿用 UFLI 的学习、练习、战斗流程及共享账号，数学进度按浏览器和账号分开保存。游客切换到登录状态不会合并存档。
- 技能奖励按技能 ID 与档位组合标识。原石要求本年级任一幼体胜利，抛光样品要求上册每项至少通过成年体，大师徽章要求全年级每项通过首领。六个年级分母为 22、21、24、24、23、23。王冠仅认可五六年级四个学期的有效胜利记录。全部集齐后展示钻石王冠。展示从已有记录计算，不新增可重复领取的库存。
- 新增 math/test_release.py。保留[第四阶段](stage-4.md)、[第五阶段](stage-5.md)的生成和测试方案。范围为[已核验清单](curriculum.md)的 137 项代表性目标，早期 318 关为设计估算。作答位置含重复巩固。未分发原教材。

## 来源与许可

像素角色、场景和展品由本项目代码绘制。未使用第三方游戏素材、宝石照片或教材页图。以下只核对矿物事实，图片未取自这些来源。

- 石英的成分为二氧化硅，紫水晶属于石英品种。[Minerals Education Coalition](https://mineralseducationcoalition.org/minerals-database/quartz/) · [GIA 紫水晶](https://www.gia.edu/amethyst)
- 孔雀石是绿色的碱式碳酸铜矿物，可制成弧面饰石。[James Madison University](https://csmgeo.csm.jmu.edu/geollab/kearns/Minerals/Malachite.html)
- 红宝石与蓝色蓝宝石都属于刚玉，红宝石中的铬与其红色有关。[GIA 蓝宝石](https://www.gia.edu/sapphire) · [GIA 红宝石](https://www.gia.edu/ruby)
- 钻石的矿物成分为碳。[GIA 钻石](https://www.gia.edu/diamond)
- 核心为静态 HTML、JS、JSON。实验室使用可选的 [Pyodide 0.27.7](https://github.com/pyodide/pyodide/blob/0.27.7/LICENSE)，主项目 MPL-2.0，各组件保留其各自许可。沿用[阶段二](stage-2.md)的 jsDelivr 白名单 Worker、约 5.57 MiB 运行时传输估算、HTTP 缓存、8 秒冷启动与 2 秒热调用超时。失败时 JS 继续教学。未把运行时打包到仓库。axe-core 4.10.3 仅在本机扫描时注入，核对安装包 LICENSE 为 MPL-2.0，不随页面分发。学生无需安装 Python。

## 验收结果

[完整本地测试日志](stage-6/results.txt) · [发布前旧版实测](stage-6/live.txt) · [电脑截图](stage-6/museum-1280.png) · [中文手机截图](stage-6/museum-360.png) · [窄屏截图](stage-6/museum-320.png)。截图使用隔离测试存档模拟满收藏。

- [x] 全量重建 bank.json、activities.json、split.js、primary.json 后无差异。3 个结构定义、12 册、137 项映射及先修关系通过。沿用第 0 阶段教材核验，此次没有重新读取 PDF。所有 JS 文件通过语法检查。
- [x] 四个种子分别验算三四年级 3,120 条和五六年级 2,990 条。每组覆盖 17 条等值多答案记录。种子重建、数字、双语选项及单位一致性通过，不替代人工逐题审校。
- [x] 英文走完 137 项共 8,768 个作答位置。中文遍历全课程题图，完整走完三至六年级各册第一站，另有旧六项 384 次作答回归。首答目标 75%、80%、90%，验证纠错、切语、刷新、旧档迁移和四次累计首领挑战的 8/10 与 9/10 边界。
- [x] 411 个档位的重复答对检查、18 件展品门槛、4 枚王冠和最终王冠通过。模拟增加一项课程后，相应上册与全年级奖励门槛自动变化。433 个档位、展品和学期王冠标识唯一。
- [x] Chromium 1280、360、320 像素宽度下检查首页、空展柜、地图、练习、满展柜和实验室共 18 次 axe 扫描，未报告违规。覆盖键盘打开、Esc 关闭、焦点返回、减少动态效果设置和页面宽度。修复了课程控制区标记不合规的问题。
- [x] 759 组 JS/Python 计算对照、9 种教具、108 个挑战、取消和阻断 CDN 回退通过。断网后已加载的课程能继续答题和查看收藏。未实现或承诺离线首次访问、断网刷新、断网登录。
- [x] UFLI 两入口游客进入学习广场第一课通过。共享身份测试使用模拟响应，验证注册、登录、冻结、管理入口、退出和存档隔离，未提交真实账号。没有对 UFLI 全部关卡重测。
- [x] 从 Git 导出 .nojekyll 和 math/，与本地测试目录逐文件对比一致。真实静态入口和中文相对 base 均在 /games/math/ 下验证。
- [ ] 未进行真实手机、读屏器、Safari、Firefox、真实账号和儿童试用。未发现阻塞本机关卡的缺陷。
- [x] 正式发布与新版线上复测通过。第六阶段是现有任务书最后一阶段，后续变更须另行确认。

## 启动与复现

在 games 仓库根目录运行，当前本机预览已经启动。重启以下命令时应使用未占用的 8765 端口。

```sh
python3 -m pip install --target /tmp/mctest playwright jsonschema
export PYTHONPATH=/tmp/mctest
python3 -m playwright install chromium --only-shell
mkdir -p /tmp/math6qa /tmp/mcpreview/games
curl -fsSL https://registry.npmjs.org/axe-core/-/axe-core-4.10.3.tgz | tar -xz -C /tmp/math6qa package/axe.min.js package/LICENSE
(cd docs/math && python3 -B validate.py)
python3 -B math/build.py --seed 17
python3 -B math/primary.py --seed 17
git diff --exit-code -- math/bank.json math/activities.json math/split.js math/primary.json
for f in math/*.js; do node --check "$f" || exit 1; done
python3 -B math/test_upper.py
python3 -B math/test_summit.py
cp -R math phonics-island /tmp/mcpreview/games/
python3 -m http.server 8765 --bind 127.0.0.1 --directory /tmp/mcpreview
```

另开终端，仍从 games 根目录运行。

```sh
export PYTHONPATH=/tmp/mctest
base=http://127.0.0.1:8765/games/math/
python3 -Bu math/test_primary.py "$base"
python3 -B math/test_game.py "$base"
python3 -Bu math/test_engine.py "$base" --python
python3 -B math/test_account.py
python3 -Bu math/test_release.py "$base" --axe /tmp/math6qa/package/axe.min.js
```

手动验收可从博物馆点击下一站，完成幼体战，确认原石只解锁一次。切换语言并刷新，检查进度。再选六下扇形统计图，调整滑块并进入累计首领，检查博物馆王冠计数。

## 发布与回退

在有该仓库写入权限的 Git 环境中执行。下列命令供后续发布参考，本次已通过网页提交。若远端再次前进，以下检查将停止发布，应先合并和复测，禁止强制推送。

```sh
git fetch origin main &&
git merge-base --is-ancestor origin/main HEAD &&
git diff --exit-code origin/main HEAD -- . ':(exclude)math' ':(exclude)docs/math' &&
git push origin HEAD:main
```

等待 [Pages 构建](https://github.com/haishion7/games/actions) 成功。将上述 base 改为 https://haishion7.github.io/games/math/ 后重跑浏览器测试，账号测试增加 --live，身份响应仍使用模拟数据。核对以下内容。

```sh
base=https://haishion7.github.io/games/math/
curl -fsSL "$base" | cmp - math/index.html
curl -fsSL "${base}cn/" | cmp - math/cn/index.html
curl -fsSL "${base}primary.json?v=6" | cmp - math/primary.json
curl -fsSL "${base}museum.js?v=6" | cmp - math/museum.js
```

若本次发布出现严重回归，在最新 main 的干净工作区确认没有后续 math/ 修改，恢复此前已上线的数学目录。保留其他游戏和验收文档，不清空学习记录。旧版只展示一二年级，回退前应保留浏览器数据并暂停新课程练习，避免旧版写入进度。

```sh
git fetch origin main &&
git merge --ff-only origin/main &&
test -z "$(git status --porcelain)" &&
git diff --exit-code 8203fea HEAD -- math &&
git restore --source=1072ca9 --staged --worktree -- math &&
git commit -m "Restore previous MathCraft release" &&
git push origin HEAD:main
```

再次检查 Pages 构建与两个入口，确认回到 4 册、129 个档位，并测试 UFLI 游客入口。

用户验收及正式发布均已完成 / Accepted, deployed and verified.
