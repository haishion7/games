# 数学矿工：宝石探险 / MathCraft: Gem Quest
## 第 0 阶段审计与课程蓝图 · 2026-12-29 UTC

**待验收。** 建议以 12 册、123 个编号单元为范围，首版规划 318 关。[双语索引](curriculum.md)供审阅，[结构化清单](curriculum.json)供工具使用。每条记录只提炼一个代表性学习目标。关卡数量可在逐课拆分后调整。

本地工作区原为空，按指定 Pages 地址定位并浅克隆 [haishion7/games](https://github.com/haishion7/games/tree/601f8f62e9ff5e8f2ec8b6f6efb9ff58fbe099e2) 至 games/。审计基线 main @ 601f8f62e9ff5e8f2ec8b6f6efb9ff58fbe099e2。未发现 AGENTS.md、仓库 README、既有数学验收报告或统一文档目录，故新建 docs/math/。已读 [UFLI 课程记录](../../phonics-island/course-log.md)，其中 128 关的复核结论属于原作者记录。未修改游戏、提交、推送或部署。

### 证据与缺口

[苏教版源目录](https://github.com/TapXWorld/ChinaTextbook/tree/master/小学/数学/苏教版)的 12 个文件均取得。每册记录文件路径、Git blob SHA-1、封面审定年、总页数、目录 PDF 页和页差。以文件哈希锁定具体修订，master 链接可能变化。封面一年级审定于 2012 年，其余为 2013 年。未确认具体印次或与新版教材等价。未在仓库保存原书、页面图或原题库。

共 1,396 个 PDF 页面。用 Poppler 渲染封面和目录，目视核对审定标识，用 pypdf 提取目录及正文并检查 1,346 个连续页码（含附页）。一年级上册目录 PDF 3–4，印刷 2 对应 PDF 6，PDF 5 空白。其余目录 PDF 3，印刷 1 对应 PDF 4。页码均从 1 开始。目录点线有乱码，脚本按标题字符顺序和起始数字匹配，再核对页尾，辅以起页内容检查。六下总复习三个专题起点为 68、86、101。示例可查一年级上册第十单元印刷 88 / PDF 92，以及五年级下册第七单元印刷 105 / PDF 108。

**核验范围**为目录、单元或活动起页和页序。90 个常规单元、12 个复习单元（拆为 14 条）与 33 个实践活动共 137 条。每条通过 book 关联年级、学期和版本，通过 format 关联双语表征及两类题型。技能、英文译名、先修和关数是教学设计建议。尚未逐例题标注技能覆盖、核验每个子技能页段、单独编排附页或完成教师与双语审校。实践项目使用虚构数据，保留线下操作建议。关卡发布前需补逐技能证据及错因样本。

### 六个世界与博物馆

| 年级与世界 | 上册 | 下册 | 合计 | 藏品主题 | 世界首领考查示例 |
|---|---:|---:|---:|---|---|
| 1 晨光矿谷 / Dawn Valley |29|21|50|水晶 / Rock crystal|用凑十法计算并解释购物差额|
| 2 铜绿洞厅 / Green Cavern |24|25|49|孔雀石 / Malachite|分组后解释余数|
| 3 潮汐石岸 / Tidal Cliffs |26|30|56|海蓝宝石 / Aquamarine|区分铺地面积与围栏周长|
| 4 星轨峡谷 / Star Canyon |27|28|55|紫水晶 / Amethyst|用数对和旋转描述路径|
| 5 熔岩台地 / Lava Plateau |28|28|56|石榴石 / Garnet|比较圆形与多边形面积|
| 6 云顶晶峰 / Cloud Peak |25|27|52|蓝宝石 / Sapphire|按比例尺绘图并解释误差|

实践活动 1 关。单一概念用模型和独立应用 2 关，复习用综合与迁移 2 关。涉及表征转换或多步推理加 1 关，多种算法、跨位运算或多图形综合再加 1 关。例：一上“分与合”拆为分物、补数、逆向组合，三下“两位数乘两位数”拆为整十、部分积、进位和估算检验。每关内部的教学、练习与战斗不重复计关。

每世界首次幼体胜利收原石，上册末成年挑战收加工或观察标本，下册世界首领达标得大师展签。按世界与里程碑去重，重试保留奖励。大师代表学习成果，不暗示天然矿物品级。矿物事实、适宜加工方式和来源需在制作藏品卡时单独核实，不适合抛光时用观察图。原创像素矿工、友好方块怪和矿景，不复用 Minecraft 素材、商标或 UFLI 美术。

### 仓库与部署

- [根入口](../../index.html)与[中文入口](../../cn/index.html)分别转发至 phonics-island/ 和 phonics-island/cn/，保留查询串及片段。两份 UFLI HTML 都声明 zh-CN，后者加相对 base 指向父目录。主文件第 7296 行载入带版本的 [course.js](../../phonics-island/course.js)，其追加约定保护已保存的题号。沿用稳定 ID 与静态双入口。现有 HTML 各约 28 MB，包含内嵌图音，不宜复制到数学游戏。
- [主实现](../../phonics-island/index.html) 的 learn → visitWord / courseWords（995）、firstQuestion（2296）、readyToFight（6973）、fightMenu / fight / nextTurn（7394–7402）可借鉴状态转换。金币、语音、反应速度、扣心规则不迁移。fresh / profiles（1066）、save（7298）提供初始化与持久化边界参考。独立本地存档，不访问 island-user-v1、云账户或录音。沿用 dialog、aria-pressed、role=status 及 gentleBattle（2377）减少动态效果的做法。
- 根目录 .nojekyll，未找到 package.json、Makefile 或仓库内 Pages workflow。[公开部署记录](https://api.github.com/repos/haishion7/games/deployments?per_page=1) 的 github-pages 环境 ref 为 main，SHA 与基线一致。Pages 设置 API 返回 404，发布根目录依据线上文件和仓库路径一致推定。两个 UFLI 文件经 GET 比对 SHA-1 分别为 b2c13f800140180ecbd38d2d9ab31970f00530e7 与 985b14b9132055dd89284bd61b61903657110659。
- 计划新增 math/index.html 与 math/cn/index.html，共用 math/assets/ 和按册拆分的 data/。入口分别引用 ./assets/app.js 和 ../assets/app.js，模块用 new URL('../data/', import.meta.url) 解析数据。保留 /games/math/ 前缀，活动用片段标识，刷新无需重写。切换语言先保存再用相对地址跳转，保留 skill、level、phase、challengeId、seed、草稿、首次记录和奖励。进度键 mathcraft:v1:<本机档案ID> 不含语言。禁用存储时提示本次会话模式，旧版本迁移失败保留原记录。两种语言共用量值与正确答案，人民币知识点保留人民币。界面、读屏标签、提示、解析、题干、藏品分别校对，缺译阻止发布。

### 数据与运行边界

- [清单契约](curriculum.schema.json)定义目录与先修图。[题目契约](challenge.schema.json)与[原创数值样例](challenge.example.json)示范同一 seed 的双语题干、提示、解析、精确答案和错因。[存档契约](progress.schema.json)与[样例](progress.example.json)示范单个活动快照。后续需扩展几何交互载荷、分关历史、迁移和战斗回放。所有 ID 一经发布不得重排复用。
- Python 构建端按生成器版本、技能和种子确定数据，使用 Fraction / Decimal，排除零分母、歧义解和等值干扰项。题库为原创双语模板。规范化全角字符、空白、负号、有限小数与分数，统一单位后精确比较，近似题显式指定舍入规则。Schema 和数学属性校验通过后按稳定顺序导出静态 JSON。浏览器 JS 负责显示、输入、判分和保存，用整数分子分母精确比对。所有核心活动可直接用静态数据及 JS 交互，无服务器 Python、付费 API 或密钥。
- 可选实验才按需启动 Pyodide Worker，仅接受白名单模块和结构化参数，如分数条等分或面积拼合。禁止执行学习者代码。[Pyodide 主项目许可](https://github.com/pyodide/pyodide/blob/main/LICENSE)为 MPL-2.0。拟自托管固定版本，运行时、解释器和依赖分别归档许可及通知，版本、实际许可证清单和传输量未核验，核验前关闭。压缩传输上限 15 MiB，按版本缓存，冷启动 8 秒、单次执行 2 秒超时即终止。断网、CDN 失败、无 Worker、预算超限均保留原题，用 JS 分数条、网格或静态步骤表继续。未验证离线运行。
- 首次作答按每阶段一组 20 个不同题目 ID 统计。幼体、成年、首领建议 15/20、16/20、18/20，阈值可配置，首答提交后不可改写。答对发动攻击，订正可推进战斗，未达标可重练新组，保留已学内容和藏品。无强制计时。键盘和触屏等价，拖放可点选，焦点回到触发点，数学图有文字或表格等价物，反馈不只靠颜色。减少动态效果时跳过震屏与闪烁。
- 目标预算为首屏压缩资源 ≤ 500 KiB，每册数据 ≤ 300 KiB，按需加载图音。在 4 倍 CPU 降速、4 Mbps、150 ms 往返下测冷启动 ≤ 3 秒和操作反馈 ≤ 200 ms。上述为验收目标，尚无运行数据。

### 入口与手动复查

| 环境 | 路径 | 本次结果 |
|---|---|---|
| 生产数学英文 | [English](https://haishion7.github.io/games/math/) | HTTP 404，未部署 |
| 生产数学中文 | [简体中文](https://haishion7.github.io/games/math/cn/) | HTTP 404，未部署 |
| 生产 UFLI | [默认](https://haishion7.github.io/games/phonics-island/) · [中文路径](https://haishion7.github.io/games/phonics-island/cn/) | 均 HTTP 200，HTML 与基线一致，未实玩 |
| 本机 UFLI | [默认](http://127.0.0.1:8765/games/phonics-island/) · [中文路径](http://127.0.0.1:8765/games/phonics-island/cn/) | 两入口及 course.js 均 GET 200，核查后服务已停止 |
| 本机数学 | /games/math/ 和 /games/math/cn/ | 均 GET 404，本阶段无可玩版本 |

从包含 games 的目录启动，保留与生产相同的前缀。

```sh
cd "$HOME/Documents/ChatGPT/EduGames"
python3 -m http.server 8765 --bind 127.0.0.1 --directory .
```

打开本机 UFLI 默认页，检查学习入口、练习任务和探险按钮的解锁说明。再直达中文路径、刷新并确认课程仍可加载。可用浏览器隐私窗口避免影响日常存档。终端按 Ctrl+C 停止。数学阶段验收可在索引查 g1t1s12，核对其两项先修、凑十法示例和印刷第 88 页，再抽查六下三个复习专题。

### 自动复核与后续测试

```sh
cd "$HOME/Documents/ChatGPT/EduGames"/games/docs/math
python3 -m venv /tmp/math-stage0-venv
/tmp/math-stage0-venv/bin/python -m pip install jsonschema==4.26.0 pypdf==7.4.2 fonttools
/tmp/math-stage0-venv/bin/python validate.py
# 可选，参数为存放 12 册原名 PDF 的目录
/tmp/math-stage0-venv/bin/python validate.py "/path/to/苏教版"
```

本次用 Python 3.12 和临时目录依赖执行同一脚本。无参数检查三个 Schema、清单与样例、ID、先修顺序、格式、页差、每世界关数、样例答案和错项；带目录另核对 PDF 文件哈希、目录顺序、起点和连续印刷页码。检查结果如下。

```text
PASS | 3 schemas | 12 books | 137 entries | 318 levels | PDFs: False
PASS | 3 schemas | 12 books | 137 entries | 318 levels | PDFs: True
```

后续计划按模板至少测 100 个固定种子，复跑比较导出字节，检查唯一答案、误解项、双语量值和 Python/JS 判分一致性。覆盖阈值前后各一题、重复点击、重试、切语、刷新、迁移、存储失败、缓存过期、Worker 超时与禁止 CDN。用桌面 Chromium、Firefox、iOS Safari、安卓 Chrome 测直接深链、320 px 宽屏幕、键盘、读屏、减少动态效果和首屏预算，并回归 UFLI 两入口。上述游戏测试尚未执行。

### 验收与变更

- [x] 核对 12 册来源、页码和修订标识，列明覆盖粒度与缺口。
- [x] 双语清单、代表性技能与先修、表征、题型、六世界关数及奖励方案。
- [x] 对照仓库确认路径、部署分支和可复用模式，记录双语、持久化、无障碍、性能、测试和 Python 回退设计。
- [x] 仅新增 docs/math/ 下 README.md、curriculum.md、curriculum.json、curriculum.schema.json、challenge.schema.json、challenge.example.json、progress.schema.json、progress.example.json 和 validate.py。无生产代码、原书、题库、发布操作或新提交。
- [ ] 用户验收蓝图。下一阶段以明确批准为前提，随后才制作首个可玩样例。
- [ ] 后续实现并实测双语切换、共享进度、无惩罚战斗、矿物资料、静态回退、浏览器兼容性和性能。发布另需授权。

等待验收 / Awaiting acceptance. I will not proceed to the next stage until you approve.
