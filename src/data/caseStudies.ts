import { CaseStudySpecial } from '../types/domain';

export const CASE_STUDIES: CaseStudySpecial[] = [
  {
    id: 'smartphone-profit-pool',
    title: '智能手机利润池之战：为什么苹果拿走绝大部分利润？',
    subtitle: '拆解 Apple、Samsung、Huawei、Xiaomi 四种截然不同的硬件与生态路线',
    category: '科技与生态竞争',
    readingMinutes: 8,
    coreQuestion: '同样是卖手机，为什么苹果硬件出货量不是绝对多数，却长期占据全球智能手机行业绝大部分营业利润？',
    involvedCompanyIds: ['apple', 'samsung', 'huawei', 'xiaomi', 'tsmc', 'qualcomm'],
    relatedCourseIds: ['gross-margin', 'switching-costs', 'supply-chain', 'pricing-strategy'],
    sections: [
      {
        heading: '1. 两种根本分歧的架构：垂直闭环 vs 开放分工',
        body: '安卓阵营采用“Google 提供操作系统 + 高通/联发科提供芯片 + 众多手机厂拼硬件参数与渠道”的水平分工模式。这套架构迅速压低了智能手机价格、普及了全球十亿级用户，但也导致安卓厂商之间产品高度同质化，不得不陷入参数与价格竞争。苹果则坚持 A/M 系列芯片自研、iOS 封闭系统与 App Store 生态一体化，将所有体验红利留在单一品牌内。',
        keyFact: '商业底层逻辑：水平分工扩大行业总规模，垂直闭环独享超额利润池。',
      },
      {
        heading: '2. 商业模式分层：苹果卖高端生态，小米卖效率与 IoT 入口，三星赚全产业链',
        body: '小米早期主动承诺硬件综合净利率不超过 5%，以极致性价比抢占海量用户基数，再通过 IoT 生态链（家电、穿戴）与互联网广告/服务变现，近年正向高端机与智能电动车突破。三星电子则凭借存储芯片、OLED 屏幕等核心上游元器件的垂直自供能力，哪怕手机竞争激烈也能通过上游部件向全行业（包括苹果）收税。华为则以底层通信技术、自研芯片与鸿蒙生态攻占高端心智。',
      },
      {
        heading: '3. 真正的印钞机藏在手机售出之后',
        body: '苹果服务业务（App Store 抽成、iCloud、AppleCare、谷歌默认搜索分成等）毛利率远高于硬件本身。当全球活跃设备存量突破十亿级后，高毛利服务收入成为平滑硬件换机周期波动的“稳定器”。',
      },
    ],
    comparisonTable: {
      headers: ['对比维度', 'Apple 苹果', 'Samsung 三星电子', 'Xiaomi 小米'],
      rows: [
        ['核心商业定位', '高端软硬件闭环 + 高毛利服务生态', '全产业链垂直巨头（上游屏/芯 + 终端）', '高性价比硬件入口 + 人车家 IoT 生态'],
        ['操作系统与生态', '自研封闭 iOS + App Store', 'Android + 自研硬件器件主导', 'HyperOS（基于开源生态自研整合）'],
        ['毛利率特征', '硬件较高，服务业务毛利率极高', '随半导体存储周期波动显著', '硬件克制毛利，靠 IoT 与互联网服务补利润'],
        ['核心护城河', '品牌溢价 + 多设备转换成本', '重资产半导体/显示制造规模', '供应链成本效率 + 生态链复购'],
      ],
    },
    takeaways: [
      '单纯比“销量第一”容易误判商业含金量，必须看利润池在产业链和价格带中的分布。',
      '硬件本身天然存在折旧与换机周期，能把硬件转化为高毛利持续服务入口的企业估值与盈利质量截然不同。',
    ],
    sources: ['Apple SEC Form 10-K', 'Samsung Electronics Annual Report', 'Xiaomi HKEX Annual Report'],
    updatedAt: '2026-12',
  },
  {
    id: 'cola-century-duopoly',
    title: '百年可乐双雄：轻资产浓缩液之王 vs 饮料零食帝国',
    subtitle: 'Coca-Cola 与 PepsiCo 如何用截然不同的资本结构赢得百年竞争',
    category: '消费品商业模式',
    readingMinutes: 7,
    coreQuestion: '看起来都是卖汽水的死对头，为什么两家公司的毛利率、资产轻重和营收规模相差悬殊？',
    involvedCompanyIds: ['coca-cola', 'pepsico', 'nestle', 'mondelez'],
    relatedCourseIds: ['business-model', 'gross-margin', 'brand-premium', 'balance-sheet'],
    sections: [
      {
        heading: '1. 可口可乐的秘密：它主要不卖瓶装水，而卖“浓缩糖浆”',
        body: '很多人以为可口可乐在全球自己建满灌装厂和卡车队。实际上，可口可乐核心母公司把最重资产、低毛利的装瓶、运输和终端铺货大量剥离给独立的特许装瓶合作伙伴，自己牢牢抓住品牌营销与高毛利浓缩液配方。因此可口可乐营收绝对值低于百事，但毛利率与净资产回报率长期极其亮眼。',
        keyFact: '轻资产浓缩液模式 = 把重资本搬运留给装瓶商，把最高毛利的品牌与配方留在总部。',
      },
      {
        heading: '2. 百事的逆袭：用“乐事薯片 + 桂格燕麦”改写战场',
        body: '在纯碳酸饮料心智上，百事长期处于挑战者位置。但百事通过整合菲多利（Frito-Lay，旗下乐事、多力多滋等）与桂格，打造出全球领先的咸味零食业务。零食不仅毛利丰厚、复购极高，还让百事在商超货架谈判中拥有“饮料 + 零食”组合筹码，营收体量反超可口可乐。',
      },
      {
        heading: '3. 1985 年 New Coke 教训：品牌心智不属于企业，属于消费者',
        body: '1985 年可口可乐因盲测输给偏甜的百事而贸然停产原味配方推出 New Coke，引发全美消费者强烈抗议，79 天后被迫恢复经典配方。这证明饮料竞争早已超越单纯味觉，进入集体记忆与文化资产层面。',
      },
    ],
    comparisonTable: {
      headers: ['对比维度', 'Coca-Cola 可口可乐', 'PepsiCo 百事公司'],
      rows: [
        ['核心收入构成', '高度聚焦饮品（浓缩液为主 + 成品）', '饮料 + 菲多利零食/食品双引擎'],
        ['资产轻重', '高度轻资产（特许装瓶网络分工）', '相对偏重（自控大量食品制造与直配）'],
        ['毛利率与盈利结构', '毛利率与营业利润率显著更高', '总营收体量更大，跨品类抗单品波动'],
        ['核心护城河', '百年品牌资产 + 全球终端触达网络', '零食赛道统治力 + 商超货架协同'],
      ],
    },
    takeaways: [
      '同类消费品之间，通过拆分产业链重资产环节（特许装瓶）可以彻底改写财务报表质量。',
      '当主赛道老大哥护城河太深时，像百事那样用关联高频品类（零食）开辟第二利润池往往比硬碰硬更有效。',
    ],
    sources: ['The Coca-Cola Company SEC Form 10-K', 'PepsiCo SEC Form 10-K'],
    updatedAt: '2026-12',
  },
  {
    id: 'luxury-scarcity-economics',
    title: '奢侈品稀缺经济学：爱马仕、LVMH 与开云的三条增长曲线',
    subtitle: '为什么奢侈品越涨价越难买，以及单一爆款依赖为何极其危险',
    category: '奢侈品与品牌溢价',
    readingMinutes: 8,
    coreQuestion: '同样卖顶级包包与时装，为什么爱马仕估值与抗跌性独一档，LVMH 稳如航母，而开云集团却经历剧烈周期波动？',
    involvedCompanyIds: ['hermes', 'lvmh', 'kering', 'gucci', 'chanel', 'prada', 'burberry'],
    relatedCourseIds: ['brand-premium', 'pricing-strategy', 'mergers-acquisitions', 'gross-margin'],
    sections: [
      {
        heading: '1. 爱马仕：以“供给天花板”换取穿越周期的绝对定价权',
        body: '普通消费品恨不得销量翻十倍，爱马仕却故意让手工艺人培养周期成为产能硬约束。Birkin 和 Kelly 等核心皮具从不打折、不做大规模线上促销，需求永远远高于供给。当全球宏观经济放缓、中产削减入门奢侈品开支时，爱马仕服务的是价格敏感度极低的金字塔尖客群，业绩依然保持稳健韧性。',
      },
      {
        heading: '2. LVMH：多品牌矩阵对冲“时尚审美周期”',
        body: '时尚审美天然存在波峰波谷，没有哪位设计师能保证永远踩中潮流。LVMH 坐拥横跨皮具时装（LV、Dior）、珠宝腕表（Tiffany、Bulgari）、酒业、美妆零售（Sephora）的 70+ 品牌。哪怕某一品类遇冷，其他板块和顶级零售地产谈判力仍能稳住集团整体盈利。',
      },
      {
        heading: '3. 开云与 Gucci 的警示：单核依赖与潮流化陷阱',
        body: '在 Alessandro Michele 极繁主义时期，Gucci 曾贡献开云集团过半营收与更高比例的营业利润，增长迅猛。但高度潮流化的审美容易让消费者疲劳，一旦品牌进入转型换帅期，缺乏像 LV/Dior 那样多个百亿级引擎兜底的集团就会遭遇显著业绩承压。',
      },
    ],
    comparisonTable: {
      headers: ['维度', 'Hermès 爱马仕', 'LVMH 路威酩轩', 'Kering 开云集团'],
      rows: [
        ['增长哲学', '极致单品牌工艺稀缺与控量提价', '多品牌并购矩阵 + 全球直营规模', '核心品牌 Gucci 驱动 + 多品牌培育'],
        ['客群抗周期性', '极强（超高净值客群主导）', '较强（跨品类与全奢侈价位覆盖）', '中等（受时尚趋势与入门客群波动影响大）'],
        ['直营渠道控制', '极高（几乎不打折、严控批发）', '极高（全球顶级商圈黄金铺位优势）', '正持续削减批发、提升直营比例'],
      ],
    },
    takeaways: [
      '顶级奢侈品的核心财务公式不是“放量摊成本”，而是“控量保稀缺 → 持续提价 → 维持超高毛利”。',
      '在创意与时尚行业，单品牌单风格爆发虽快，但多品牌组合和经典永恒款式才是穿越十年的关键。',
    ],
    sources: ['Hermès Universal Registration Document', 'LVMH URD', 'Kering URD'],
    updatedAt: '2026-12',
  },
  {
    id: 'ev-manufacturing-revolution',
    title: '汽车百年大变局：丰田精益、特斯拉软件化与比亚迪垂直整合',
    subtitle: '新能源与智能化如何改写全球汽车业的成本曲线与护城河',
    category: '汽车与先进制造',
    readingMinutes: 9,
    coreQuestion: '传统车企积累了百年的发动机与变速箱壁垒，为什么在电动化浪潮中被特斯拉和比亚迪迅速撕开缺口？',
    involvedCompanyIds: ['toyota', 'tesla', 'byd', 'volkswagen', 'catl', 'bmw', 'mercedes-benz'],
    relatedCourseIds: ['supply-chain', 'economies-of-scale', 'economic-moat', 'cash-flow'],
    sections: [
      {
        heading: '1. 动力总成范式切换：旧护城河瞬间贬值',
        body: '燃油车时代，内燃机与多挡位自动变速箱拥有数万个精密机械零件和厚重专利网，新玩家几乎不可能追上丰田、大众和 BBA。进入纯电与插混时代，核心价值转移到三电系统（电池、电机、电控）与电子电气架构，机械门槛骤降，动力电池与软件成为新命脉。',
      },
      {
        heading: '2. 三种顶峰制造哲学正面交锋',
        body: '丰田以 TPS 精益制造与混合动力稳守全球销量与利润基本盘；特斯拉用一体化压铸、极简 SKU、直营模式与 OTA/智驾软件重塑汽车利润结构；比亚迪则把垂直整合做到极致——从刀片电池、电驱、半导体 IGBT 到整车总装高度自研自产，凭借庞大年销量将新能源车拉入与燃油车同价甚至更低的区间。',
      },
      {
        heading: '3. 传统巨头的阵痛：软件组织与燃油包袱',
        body: '以大众集团为例，旗下 CARIAD 软件部门屡次延期导致新车型上市推迟，说明机械时代的分层供应商外包体系极难直接转型为高迭代的软件定义汽车（SDV）组织；同时传统巨头必须平衡庞大经销商网络与燃油产线折旧，转型阻力远大于轻装上阵的新势力。',
      },
    ],
    comparisonTable: {
      headers: ['维度', 'Toyota 丰田', 'Tesla 特斯拉', 'BYD 比亚迪'],
      rows: [
        ['核心制造哲学', 'TPS 精益生产 + 顶级质量可靠性', '第一性原理 + 一体化压铸 + 极简车型', '深度垂直整合（电池/芯片/整车自研）'],
        ['渠道模式', '全球成熟经销商网络', '全直营 + 线上透明定价', '经销商主导 + 规模化网点覆盖'],
        ['技术路线焦点', '混动（HEV）称王 + 多路径渐进电动', '纯电 + 自动驾驶软件 + 储能生态', '纯电 + DM-i 插混双轮全价位覆盖'],
      ],
    },
    takeaways: [
      '当底层技术范式发生切换时，上一代最宽的护城河（精密发动机专利与经销商资产）往往会变成最沉重的转型包袱。',
      '汽车业是极度残酷的规模经济战场，能否跨越百万辆年产销门槛并掌控电池成本，直接决定生死。',
    ],
    sources: ['Toyota Annual Report (Form 20-F)', 'Tesla SEC Form 10-K', 'BYD HKEX Annual Report', 'Volkswagen Annual Report'],
    updatedAt: '2026-12',
  },
  {
    id: 'semiconductor-chokepoints',
    title: 'AI 算力时代的黄金链条：ASML、台积电与英伟达如何瓜分利润',
    subtitle: '理解全球分工最精密、壁垒最高的高科技产业链',
    category: '科技与半导体',
    readingMinutes: 8,
    coreQuestion: '为什么造一颗顶级 AI 芯片需要横跨美、欧、亚三大洲协作，而这三个关键节点几乎无可替代？',
    involvedCompanyIds: ['asml', 'tsmc', 'nvidia', 'amd', 'intel', 'samsung', 'broadcom'],
    relatedCourseIds: ['economic-moat', 'supply-chain', 'switching-costs', 'economies-of-scale'],
    sections: [
      {
        heading: '1. 上游卡脖子之王：ASML 的 EUV 光刻机垄断',
        body: '7 纳米及以下先进制程芯片离不开极紫外（EUV）光刻机，而荷兰 ASML 是全球唯一能够商业化量产该设备的企业。这背后不是单一公司之力，而是德国蔡司镜片、美国光源与数千家精密供应商数十年深度绑定的系统工程。',
      },
      {
        heading: '2. 中游制造枢纽：台积电的纯代工规模飞轮',
        body: '台积电坚持不与客户竞争，聚集了苹果、英伟达、AMD、高通、博通等全部顶级设计大厂的先进制程订单。订单越多 → 良率数据越丰富 → 资本开支摊薄越低 → 下一代制程领先越快，从而把曾经垂直一体化的英特尔与兼做终端的三星甩在身后。',
      },
      {
        heading: '3. 价值捕手：英伟达靠 GPU + CUDA + 网络系统拿走最高毛利',
        body: '虽然芯片由台积电代工，但英伟达凭借芯片架构创新、高速互联 NVLink 以及经营十余年的 CUDA 软件开发生态，成为全球大模型训练与推理的算力标准，把硬件升级为“算力数据中心平台”。',
      },
    ],
    takeaways: [
      '在复杂产业链里，单靠砸钱买设备无法一夜复制系统级工艺良率（台积电）和开发者软件生态（CUDA）。',
      '远离价格战的终极方法是成为产业链中“客户离开你就无法交付产品”的稀缺瓶颈节点。',
    ],
    sources: ['ASML Annual Report (Form 20-F)', 'TSMC Form 20-F', 'NVIDIA SEC Form 10-K'],
    updatedAt: '2026-12',
  },
  {
    id: 'retail-working-capital',
    title: '负营运资本奇迹：Costco、沃尔玛与亚马逊如何靠现金流称王',
    subtitle: '为什么看起来“毛利很薄”的零售巨头反而是最恐怖的复利机器',
    category: '消费与零售',
    readingMinutes: 7,
    coreQuestion: '商超毛利率通常只有百分之十几甚至二十几，为什么 Costco 和沃尔玛能成为穿越数十年的长牛企业？',
    involvedCompanyIds: ['costco', 'walmart', 'amazon', 'ikea', 'jd'],
    relatedCourseIds: ['cash-flow', 'economies-of-scale', 'business-model', 'supply-chain'],
    sections: [
      {
        heading: '1. 零售的底层密码：毛利率 × 存货周转率',
        body: '假设一家店毛利率 40%，一年库存只周转 2 次；另一家店毛利率 12%，但库存一年周转 12 次。后者不仅对投入资本的回报率更高，还能用极低价格彻底击穿对手防线。Costco 通过把单店 SKU 精简到约 4000 个（普通大卖场动辄数万个），把单品采购量做到极致，实现了惊人的高周转。',
      },
      {
        heading: '2. 免费使用供应商的钱扩张：负营运资本',
        body: '消费者在 Costco、沃尔玛、亚马逊或京东购物时是即时付款（甚至提前交了会员费），而巨头通常在 30 至 60 天后才向供应商结款。只要库存能在结款前卖掉，企业手里就会沉淀巨额免息经营现金。',
      },
      {
        heading: '3. 会员费与高毛利副业放大盈利',
        body: 'Costco 靠高续费会员年费贡献核心营业利润；亚马逊则用零售流量孵化出 AWS 云计算与站内高毛利广告；沃尔玛近年也通过 Walmart Connect 广告与会员体系提升利润率。',
      },
    ],
    takeaways: [
      '分析零售企业绝不能只盯毛利率高低，必须结合存货周转天数、应付账款周期与会员续费率综合评估。',
      '把“卖货流量”转化为高毛利的会员费、自有品牌或数字广告，是现代零售进化的共同终点。',
    ],
    sources: ['Costco SEC Form 10-K', 'Walmart SEC Form 10-K', 'Amazon SEC Form 10-K'],
    updatedAt: '2026-12',
  },
  {
    id: 'china-internet-evolution',
    title: '中国互联网三极博弈：社交、货架、算法与本地履约的护城河边界',
    subtitle: '腾讯、阿里、字节跳动、美团与拼多多如何各自守住核心阵地',
    category: '互联网与平台经济',
    readingMinutes: 8,
    coreQuestion: '为什么中国互联网巨头频繁互相跨界进攻，但绝大多数跨界都以撤退告终？',
    involvedCompanyIds: ['tencent', 'alibaba', 'bytedance', 'meituan', 'pinduoduo', 'jd'],
    relatedCourseIds: ['network-effects', 'platform-economics', 'economies-of-scale', 'marketing-strategy'],
    sections: [
      {
        heading: '1. 流量并非万能：每种核心业务需要完全不同的组织基因',
        body: '过去十五年，腾讯尝试过自营拍拍电商，阿里尝试过来往社交，字节跳动重金试水重度游戏与教育，美团试水网约车。结果反复验证：坐拥十亿级入口流量可以快速做出冷启动，但如果底层商业能力（履约调度、商家生态运营、内容研发或熟人关系链）不匹配，高昂的补贴终究难以为继。',
      },
      {
        heading: '2. 算法推荐与极致性价比如何打破传统货架垄断',
        body: '阿里曾凭借“搜索货架电商 + 支付宝”占据压倒性份额，但拼多多从微信社交拼团与低价源头白牌切入，抖音（字节跳动）则从沉浸式短视频兴趣触发切入，两者绕开了传统“人找货”搜索心智，重塑了中国电商三分天下的新稳态。',
      },
      {
        heading: '3. 线下重履约的护城河：美团与京东的苦活壁垒',
        body: '线上流量可以一夜转移，但覆盖全国数千城县的数百万骑手即时调度网络（美团）以及自建仓储物流体系（京东），需要十年以上的重投入与极致精细化管理，形成了极难被纯线上内容平台替代的物理护城河。',
      },
    ],
    takeaways: [
      '判断平台跨界能否成功，先看“原业务的核心能力”能不能直接复用到新战场，而不只是“能不能导流量”。',
      '在存量竞争时代，效率（拼多多供应链、美团履约密度）与用户时长（微信、抖音）是两大终极抓手。',
    ],
    sources: ['腾讯/阿里/美团港交所年报', 'PDD & JD SEC Form 20-F', '公开行业资料'],
    updatedAt: '2026-12',
  },
  {
    id: 'streaming-and-gaming-economics',
    title: '娱乐工业的钱袋子：为什么游戏平台与长线 IP 比纯影视流媒体更好赚？',
    subtitle: '对比 Nintendo、Valve、Disney、Netflix 与 Spotify 的内容经济学',
    category: '游戏、媒体与娱乐',
    readingMinutes: 8,
    coreQuestion: '同样争夺全球消费者的业余时间，为什么音乐流媒体毛利偏低、影视流媒体烧钱剧烈，而头部游戏与 IP 平台利润丰厚？',
    involvedCompanyIds: ['nintendo', 'valve', 'disney', 'netflix', 'spotify', 'ea', 'rockstar'],
    relatedCourseIds: ['net-margin', 'business-model', 'network-effects', 'pricing-strategy'],
    sections: [
      {
        heading: '1. 内容保质期决定现金流质量',
        body: '一部高成本影视剧观众通常只看一遍，为了防止订户退订，Netflix 和 Disney+ 必须年复一年持续砸入百亿美元拍新剧（内容摊销压力巨大）。相比之下，像《GTA V》《马力欧赛车 8》《EA Sports FC》这样的顶级游戏，一套研发投入可以持续售卖甚至长线内购运营长达十年。',
      },
      {
        heading: '2. 上游版权格局决定毛利上限',
        body: 'Spotify 面临环球、索尼、华纳三大唱片公司高度集中的上游供给，几乎每一笔收入都要按固定高比例支付版税，导致毛利率长期受限。相反，Valve 的 Steam 面对的是高度分散的数万家全球游戏开发商，平台牢牢掌握玩家入口和议价权。',
      },
      {
        heading: '3. 迪士尼与任天堂的终极武器：IP 跨媒介复利',
        body: '单纯卖一张电影票或游戏卡带收入有天花板，迪士尼与任天堂将角色沉淀为跨代际文化符号，延伸至主题乐园、周边授权、电影与续作循环，极大拉长了每一次创意成功的回报周期。',
      },
    ],
    takeaways: [
      '评估内容与文娱企业时，紧盯两个关键问题：内容能否长期反复变现（长尾复利）？上游版权/创作者是否高度分散？',
      '卖铲子与搭台子的平台（Steam、应用商店）风险通常远低于押注单部爆款的纯内容制作方。',
    ],
    sources: ['Netflix/Disney/EA SEC Form 10-K', 'Spotify Form 20-F', 'Nintendo Annual Report'],
    updatedAt: '2026-12',
  },
  {
    id: 'fast-fashion-agile-chain',
    title: '服装业的供应链革命：Zara、优衣库与 SHEIN 的三种效率解',
    subtitle: '库存是服装业的头号杀手，看三大巨头如何各显神通化解滞销难题',
    category: '消费与零售',
    readingMinutes: 7,
    coreQuestion: '服装行业流行趋势瞬息万变、退货与换季打折极易吞噬利润，全球最赚钱的三家大众服装公司如何破解“库存魔咒”？',
    involvedCompanyIds: ['inditex', 'uniqlo', 'shein', 'nike', 'lululemon'],
    relatedCourseIds: ['supply-chain', 'cash-flow', 'economies-of-scale', 'brand-premium'],
    sections: [
      {
        heading: '1. Inditex (Zara)：近岸小批快反 + 黄金商圈门店即广告',
        body: 'Zara 不靠预测半年后的流行色，而是把相当比例的生产留在西班牙、葡萄牙、摩洛哥与土耳其等近岸基地。门店每天回传销售反馈，卖得好的款式两周内极速补单，卖不动的立刻停产，大幅提升正价售罄率。',
      },
      {
        heading: '2. 优衣库 (Fast Retailing)：反其道而行之的“科技基础款”',
        body: '优衣库干脆退出转瞬即逝的时尚追逐战，把服装当成“科技消费品”来做：与日本东丽等化工巨头联合研发 HEATTECH、AIRism、轻型羽绒服，用极少经典款叠加千万件级超大规模采购，既不怕过季滞销又能把品质与性价比做到极致。',
      },
      {
        heading: '3. SHEIN：把快反数字化到极致的小单测款网络',
        body: 'SHEIN 通过自研数字化供应链系统直连珠三角数千家柔性成衣厂，新款首单往往仅生产百件级上架测款，根据实时点击与加购数据瞬间触发返单，用算法和柔性产能将滞销库存率压至极低。',
      },
    ],
    takeaways: [
      '同一个行业的终极痛点（库存滞销）并不只有唯一解法：既可以像 Zara/SHEIN 做到极致快反，也可以像优衣库做跨季基础款消除时尚波动。',
    ],
    sources: ['Inditex Annual Report', 'Fast Retailing Annual Report', '公开行业研究资料'],
    updatedAt: '2026-12',
  },
  {
    id: 'iconic-corporate-failures',
    title: '商业失败警示录：巨头为何在最辉煌时踩下致命陷阱？',
    subtitle: '复盘英特尔制程失误、波音文化滑坡、戴姆勒跨界并购与柯达式傲慢',
    category: '战略与风险复盘',
    readingMinutes: 8,
    coreQuestion: '手握顶级人才、海量现金与市场垄断地位的巨头，究竟是如何一步步把一手好牌打烂的？',
    involvedCompanyIds: ['intel', 'boeing', 'volkswagen', 'mercedes-benz', 'burberry', 'wbd'],
    relatedCourseIds: ['economic-moat', 'mergers-acquisitions', 'balance-sheet', 'corporate-financing'],
    sections: [
      {
        heading: '1. 财务短期主义取代工程信仰（波音 737 MAX 教训）',
        body: '波音曾是全球航空工程皇冠上的明珠，但 1997 年合并麦道后企业重心逐步向股价回报、外包降本和股票回购倾斜。在面对空客 A320neo 竞争压力时仓促魔改老平台 737 MAX，叠加安全与质检防线松懈，引发两起惨痛空难、全球停飞与数年的现金流和声誉重创。',
      },
      {
        heading: '2. 技术路径傲慢与错失范式转移（英特尔 10nm 延误）',
        body: '英特尔曾连续数十年引领摩尔定律，但先是在移动时代放弃苹果 iPhone 芯片代工/供应机会，后在 10nm 制程上过于激进设定工艺指标且迟迟未能大规模引入 EUV，导致连续多年延期，亲手把先进制造王座拱手让给台积电，数据中心份额也被 AMD 与英伟达大举蚕食。',
      },
      {
        heading: '3. 盲目溢价并购与高杠杆反噬（戴姆勒-克莱斯勒 & 华纳兄弟探索）',
        body: '1998 年梅赛德斯母公司戴姆勒耗巨资合并克莱斯勒，试图通吃豪华与大众市场，最终因企业文化与定位严重冲突在 2007 年大幅折价剥离；华纳兄弟探索合并后则背负沉重有息债务，不得不在行业转型期大幅收缩投入优先还债。',
      },
    ],
    takeaways: [
      '安全、品质与底层研发是制造业与科技公司的生命线，一旦被短期财务指标压倒，反噬代价往往是十年级。',
      '警惕巨头在顺风期盲目加杠杆跨界并购：协同效应写在 PPT 里很容易，落在组织文化里极难。',
    ],
    sources: ['Boeing / Intel / WBD SEC Form 10-K', 'Mercedes-Benz & Volkswagen Historical Annual Reports'],
    updatedAt: '2026-12',
  },
];
