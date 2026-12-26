/**
 * URL 段落别名表：vault 里的中文段落 → 站内 URL 用的 ASCII 代号。
 *
 * 为什么需要：`slugify()` 保留 `\p{L}`（中文），而浏览器把每个中文字符百分号编码成 9 个字符，
 * 于是 `signals/数字电路与系统/第3章-逻辑函数及其简化` 会变成 168 字符的 URL。
 * 本站要的是短、稳定、纯 ASCII 的路径，所以中文段落在这里统一换成代号。
 *
 * 键 = **原文段落**（笔记标题或目录名，一字不差，包括 `&`、`（）`、全角引号）。
 * 值 = URL 片段，只允许小写字母 / 数字 / 连字符（selftest 会校验）；
 *      空串 `''` 表示这一段不进入 URL（由上级目录充当叶子，用于「一篇一个目录」的论文笔记）。
 * 章节类（`第3章 …` / `第九章 …` / `附录`）由 sync-obsidian.mjs 的规则自动处理，**不要写在这里**；
 * 表里的键优先于规则，所以想让某一章自定义（如 `ch9-oscillation`）也可以直接写一行覆盖。
 *
 * 命名风格：短、可读、全小写连字符；目录里已经写明的信息不重复（`nndl/` 下的笔记不再带 `nndl-` 前缀）。
 * 新增笔记若含中文却没进这张表，同步脚本会在结尾用 warn 把段落原文列出来，照着补一行即可。
 */
export const SEGMENT_ALIASES = {
  // ---- 目录 ----
  '数字电路与系统': 'dcs',
  '电子电路基础': 'ecb',

  // ---- 数字电路与系统 ----
  '《数字电路与系统》李文渊第2版 习题&解答': 'dcs-exercises',
  '器件端口术语表': 'device-ports',
  '期中复习（一）': 'midterm-review-1',
  '期末设计题专项（组合 + 同步时序）': 'final-design-problems', // frontmatter title 带空格
  '期末设计题专项（组合+同步时序）': 'final-design-problems', // 文件名兜底

  // ---- 电子电路基础（模拟部分）----
  // 目录已压成 ecb/，文件名里的「电子电路基础 」前缀不再进 URL
  '电子电路基础 基本放大器': 'basic-amplifier',
  '电子电路基础 差分放大器': 'differential-amplifier',
  '小信号模型': 'small-signal-model',
  '小信号模型速算': 'small-signal-quick',
  '电子电路基础 25-26 期中选填 批改与加练': 'midterm-25-26-fill-in',
  '电子电路基础 习题分类 第4章': 'exercise-ch4',
  '电子电路基础 习题分类 第5-6章': 'exercise-ch5-6',
  '电子电路基础 多级放大器': 'multi-stage-amplifier',
  '电子电路基础 负反馈放大器': 'negative-feedback-amplifier',
  '电子电路基础 集成运放及其应用': 'integrated-op-amp',
  '电子电路基础 公式背诵表 4.1-4.4': 'formula-sheet-4-1',
  '电子电路基础 模拟卷 A B（4.4 及以前）': 'mock-exam-a-b',
  '结型场效应管 直流工作点': 'jfet-bias',

  // ---- 复变函数（Complex）----
  // 笔记改过两次名：第一次作业 → 复变函数 - 第一次作业 → 复变函数 - 第1次作业。
  // 三个名字都要留在表里：改标题不该让 URL 变（那在网站上等于新发一篇文章），
  // 而旧名字留在表里不占成本，还能兜住 vault 侧再改回去的情况。
  '复变函数 - 第1次作业': 'assignment-1',
  '复变函数 - 第2次作业': 'assignment-2',
  '复变函数 - 第3次作业': 'assignment-3',
  '复变函数 - 第4次作业': 'assignment-4',
  '复变函数 - 第5次作业': 'assignment-5',
  '复变函数 - 第6次作业': 'assignment-6',
  '复变函数 - 第7次作业': 'assignment-7',
  '复变函数 - 第8次作业': 'assignment-8',
  '复变函数 - 第一次作业': 'assignment-1',
  '第一次作业': 'assignment-1',
  // 课堂笔记在 vault 里自成一个子目录（第一章 … 第七章 + 附录 + 总目录）：
  // 目录名压成 lectures，章节走规则（第一章 → ch1），MOC 走 toc。
  '复变函数': 'lectures',
  '复变函数 总目录': 'toc',
  // 定理公式总结在 vault 里自成一个子目录：目录名压成 formulas，
  // 章节走规则（第一章 → ch1），MOC 沿用总目录的 toc —— 与物理「公式总结」同一套读法。
  '复变函数定理公式总结': 'formulas',
  '《复变函数》定理公式总结': 'toc',
  // 「核心题型汇总」同样是「子目录 + 同名 MOC」：目录压成 core-problems，MOC 走 toc。
  '复变函数核心题型汇总': 'core-problems',
  '《复变函数》核心题型汇总': 'toc',
  // 历年期末试卷自成一个子目录：目录压成 final-exams，四份按学年后缀命名
  '复变函数期末试卷': 'final-exams',
  '复变函数期末试卷 21-22': '21-22',
  '复变函数期末试卷 22-23': '22-23',
  '复变函数期末试卷 23-24': '23-24',
  '复变函数期末试卷 24-25': '24-25',

  // ---- 信号与系统 ----
  'Signals & System 总目录': 'toc',
  '信号与系统阅读随记': 'reading-notes',

  // ---- 物理 ----
  '《物理学》下册公式总结': 'formulas-vol2',
  // Physics/Exercise/ 下一章不止一篇（教材习题 + 各讲作业 + 周作业），而「第N章 …」规则
  // 会把它们统统压成 ch9 / ch10 / ch11，一撞车同步直接抛错。所以作业类逐篇给代号：
  // 章节号打头（与已上线的 physics/exercise/ch9-hw1 等对齐），后缀是作业轮次。
  // 2026-11 vault 把习题从平铺改成按章分目录、文件名去掉章名前缀：
  // 章目录一律置空串（章节号已在代号里，physics/exercise/ch9/ch9-hw1 只是重复），
  // 新键沿用旧代号，线上 URL 不变；旧键一个不删，兜住改回去的情况。
  '第九章 振动': '',
  '第十章 波动': '',
  '第十一章 光学': '',
  '振动 习题': 'ch9',
  '单元测验 振动部分': 'quiz-osc-wave',
  '波动 习题': 'ch10',
  '单元测验 波动部分': 'quiz-wave',
  '第1次作业（9-8 ~ 9-30）': 'ch9-hw1',
  '第2次作业（9-21 ~ 9-35）': 'ch9-hw2',
  '第6次作业 振动复习（9-17 ~ 9-41）': 'ch9-hw5',
  '第3次作业（10-9 ~ 10-15）': 'ch10-hw3',
  '第4次作业 波的能量 波的干涉（10-21 ~ 10-24）': 'ch10-hw4',
  '第5次作业 驻波 多普勒效应（10-26 ~ 10-34）': 'ch10-hw5',
  '第6次作业 杨氏双缝干涉（11-10 ~ 11-12）': 'ch11-hw5',
  '第7次作业 薄膜干涉 单缝衍射（11-14 ~ 11-28）': 'ch11-hw6',
  '第8次作业 圆孔衍射 光栅衍射（11-30 ~ 11-35）': 'ch11-hw7',
  // 2026-12 起习题按章分目录后，文件名里的「第N次作业」是课程内连续编号（不是章内编号），
  // 代号就用它自己的次数：第9次 → ch11-hw9、第10~12次 → ch12-hw10~12、第13~15次 → ch13-hw13~15。
  '第9次作业 偏振光（11-37 ~ 11-40）': 'ch11-hw9',
  '第10次作业 理想气体状态方程 压强和温度的微观本质（12-8 ~ 12-12）': 'ch12-hw10',
  '第11次作业 能量均分定理 麦克斯韦速率分布（12-19 ~ 12-27）': 'ch12-hw11',
  '第12次作业 玻尔兹曼能量分布 分子的碰撞（12-29 ~ 12-33）': 'ch12-hw12',
  '第13次作业 热力学第一定律及其在准静态过程中的应用（13-13 ~ 13-23）': 'ch13-hw13',
  '第14次作业 循环过程与卡诺循环（13-24 ~ 13-34）': 'ch13-hw14',
  '第15次作业 熵变的计算 黑体热辐射（13-36 ~ 15-10）': 'ch13-hw15',
  '第16次作业 康普顿散射 氢原子光谱与玻尔理论（15-14 ~ 15-18）': 'ch15-hw16',
  // 热学单元测验不挂章节（vault 里单独放在 Physics/Exercise/热学/）：目录压成 thermal，
  // 与「振动 / 波动」两篇测验的 quiz-* 命名对齐。
  '热学': 'thermal',
  '单元测验 热学部分': 'quiz-thermal',
  // 旧键（改名前）
  '第九章 振动 第1讲作业（9-8 ~ 9-30）': 'ch9-hw1',
  '第九章 振动 第2讲作业（9-21 ~ 9-35）': 'ch9-hw2',
  '第九章 振动 第五周作业 振动复习 杨氏双缝干涉（9-17 ~ 11-12）': 'ch9-hw5',
  '第十章 波动 第3讲作业（10-9 ~ 10-15）': 'ch10-hw3',
  '第十章 波动 第4次作业 波的能量 波的干涉（10-21 ~ 10-24）': 'ch10-hw4',
  '第十章 波动 第5次作业 驻波 多普勒效应（10-26 ~ 10-34）': 'ch10-hw5',
  '第十一章 光学 第六周作业 薄膜干涉 单缝衍射（11-14 ~ 11-28）': 'ch11-hw6',
  '第十一章 光学 第七周作业 圆孔衍射 光栅衍射（11-30 ~ 11-35）': 'ch11-hw7',
  // 测验与复盘不挂在某一章的作业序列里，单独起名
  '单元测验-振动波动': 'quiz-osc-wave',
  '错题复盘 光学': 'exam2-optics',
  '月考二 错题复盘 光学': 'exam2-optics',
  // 半波带 / 缺级 / 光谱重叠专题（Physics 根目录下）
  '衍射波带重叠 专题（半波带·缺级·光谱重叠）': 'zone-overlap',

  // ---- 机器学习 / 深度学习（目录已经是 nndl/，故不再重复前缀）----
  'NNDL 26-09-03 Logistic回归练习': '26-09-03-logistic',
  'NNDL 26-09-08 前馈神经网络练习（第一部分）': '26-09-08-fnn-1',
  'NNDL 26-09-08 前馈神经网络练习（第二部分）': '26-09-08-fnn-2',
  'NNDL 26-09-16 卷积神经网络练习': '26-09-16-cnn',
  'NNDL 26-09-26 循环神经网络练习': '26-09-26-rnn',
  'NNDL 26-10-13 手写 Transformer': '26-10-13-transformer',
  // 不是 NNDL 作业，是给 Transformer 演示视频写的提示词，所以不带日期前缀
  'Transformer 视频演示 prompt': 'transformer-video-prompt',

  // ---- Python / Numpy / Pandas ----
  // Python 下分了三个子系列目录（Numpy Things / Pandas / Python 杂记，见 vault 的 MOC）：
  // 「Numpy Things」与「Pandas」本身就是 ASCII，不用别名；只有「Python 杂记」要一个短代号。
  'Python 杂记': 'misc',
  'Numpy 函数汇总': 'numpy-functions',
  'Numpy 对话总结 I': 'numpy-dialogue-i',
  'Numpy 对话总结 II': 'numpy-dialogue-ii',
  'Numpy 综合案例': 'numpy-examples',
  'Numpy, Scipy 复数总结': 'numpy-scipy-complex',
  'Pandas 函数汇总': 'pandas-functions',
  'Pandas 对话总结': 'pandas-dialogue',
  'Tensor & Numpy 函数对比': 'tensor-numpy-compare',
  // 杂记按 vault 的编号命名（Python 杂记 01 - …），目录已经叫 misc/，文件名不再重复前缀
  'Python 杂记 01 - fromfunction 与可变参数': '01-fromfunction',
  'Python 杂记 02 - assert 与 tensor.uniform_': '02-assert-uniform',
  'Python 杂记 03 - plt.xlabel 报错与 hasattr': '03-plt-xlabel-hasattr',
  'Python 杂记 04 - torch.cat 与 torch.stack': '04-cat-stack',
  'Python 杂记 05 - torch.squeeze 与转置': '05-squeeze-transpose',
  'Python 杂记 06 - functools.partial 与 randperm': '06-partial-randperm',
  'Python 杂记 07 - nn.Sequential 与 flatten': '07-sequential-flatten',
  'Python 杂记 08 - pathlib 与 os': '08-pathlib-os',
  'Python 杂记 09 - Path 常用方法': '09-path-methods',
  'Python 杂记 10 - ignore_index(-100) 与 CrossEntropy': '10-ignore-index',
  'Python 杂记 11 - register_buffer': '11-register-buffer',
  'Python 杂记 12 - einsum': '12-einsum',
  'Python 杂记 13 - 梯度监控': '13-gradient-monitor',
  'Pytorch 练习': 'pytorch-practice',

  // ---- 英语 ----
  '数学英语词汇': 'math-vocab',

  // ---- C++ 基础（二级）----
  '二级C++上机综合案例三例': 'c2-exam-cases',
  '二级C++选择题公共基础知识速补': 'c2-basics',

  // ---- C++ 例题 ----
  '去旅行': 'travel',
  '数字反转': 'reverse-number',
  '完全平方数计数': 'count-perfect-squares',
  '合并两个有序数组': 'merge-sorted-arrays',
  '求第 n 位数字': 'nth-digit',
  '禁止在int乘int时不开long long': 'int-mul-overflow',
  '复古游戏的“背包消耗”算法': 'retro-game-inventory',
  '温度转换': 'temperature-conversion',
  '星际探测器状态引擎': 'probe-state-engine',
  '智能网关数据解析器': 'gateway-parser',

  // ---- C++ 技巧 ----
  '位运算': 'bitwise',
  '逗号表达式': 'comma-operator',

  // ---- Text-to-Audio / Papers ----
  // 论文笔记按 vault 的「一篇一个目录」存放（Papers/<短标识>/<短标识>.md），
  // 目录本身已经是 ASCII 短标识，所以标题这一段直接置空 —— 路径就是
  // text-to-audio/papers/audiodlm，而不是再重复一遍 60 字的论文全名。
  // 空串 = 该段落不进 URL（上级目录当叶子），撞车仍会被 slug 冲突检查拦下。
  'AudioLDM: Text-to-Audio Generation with Latent Diffusion Models': '',
  'CLAP: Learning Audio Concepts From Natural Language Supervision': '',
  'BEATs: Audio Pre-Training with Acoustic Tokenizers': '',
  'Pushing the Frontier of Audiovisual Perception with Large-Scale Multimodal Correspondence Learning': '',
  'SCLAP: Temporal Structural Alignment Improves Localization in Long-Form Audio': '',
  'The TMU System for the XACLE Challenge: Training Large Audio Language Models with CLAP Pseudo-Labels': '',
  // 追问记录挂在主笔记目录下：papers/clap/qna、papers/beats/qna …
  // 三篇的追问笔记在 vault 里都叫「…追问记录」，各自的父目录不同，共用 qna 不会撞车。
  'CLAP 追问记录': 'qna',
  'BEATs 追问记录': 'qna',
  'PE-A-Frame 追问记录': 'qna',
  'SCLAP 追问记录': 'qna',
  '论文简称 追问记录': 'qna',
  // 阅读清单直接躺在 Papers/ 下；这篇目前是 publish: false（个人阅读路径不进站），
  // 代号留着：万一以后要发，URL 也不会变成中文。
  'X-LANCE 研读清单': 'reading-list',
};
