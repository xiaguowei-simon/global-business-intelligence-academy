import { SectorMeta } from '../types/domain';

export const SECTORS: SectorMeta[] = [
  {
    id: 'tech',
    nameZh: '科技与半导体',
    nameEn: 'Technology & Semiconductors',
    tagline: '算力底座、操作系统、云基础设施与软件订阅的利润高地',
    accentColor: '#1D4ED8',
    keyMetricsFocus: ['研发费用率', '软件/云毛利率', '转换成本与生态锁定', '资本开支周期'],
  },
  {
    id: 'consumer',
    nameZh: '消费与零售',
    nameEn: 'Consumer & Retail',
    tagline: '高复购品牌心智、全球供应链周转与负营运资本现金流机器',
    accentColor: '#0284C7',
    keyMetricsFocus: ['同店增长', '存货周转天数', '毛利率与品牌定价权', '现金转换周期'],
  },
  {
    id: 'luxury',
    nameZh: '奢侈品与高端消费',
    nameEn: 'Luxury & Prestige',
    tagline: '跨越百年的工艺稀缺、主动控量与穿越通胀的顶级定价权',
    accentColor: '#1E3A8A',
    keyMetricsFocus: ['直营渠道占比', '超高毛利率', '品牌稀缺度与提价权', '多品牌矩阵抗周期性'],
  },
  {
    id: 'auto',
    nameZh: '汽车与先进制造',
    nameEn: 'Automotive & Manufacturing',
    tagline: '重资产规模经济、精益生产、电动智能化重构与全生命周期服务',
    accentColor: '#0F766E',
    keyMetricsFocus: ['单车毛利与产能利用率', '垂直整合深度', '研发资本化与折旧', '售后与能源服务占比'],
  },
  {
    id: 'china-internet',
    nameZh: '互联网与中国企业',
    nameEn: 'Internet & China Champions',
    tagline: '超级应用网络效应、高频履约密度与全球化供应链出海范式',
    accentColor: '#2563EB',
    keyMetricsFocus: ['流量获客与留存', '货币化率 (Take Rate)', '履约成本与规模密度', '海外营收占比'],
  },
  {
    id: 'gaming-media',
    nameZh: '游戏、媒体与娱乐',
    nameEn: 'Gaming, Media & Entertainment',
    tagline: '顶级 IP 长周期复利、内容摊销杠杆与平台分成双边市场',
    accentColor: '#4338CA',
    keyMetricsFocus: ['长线运营流水 (Live Service)', '内容摊销与订阅留存', 'IP 衍生变现乘数', '平台分成抽佣'],
  },
];

export const SECTOR_MAP = Object.fromEntries(SECTORS.map((s) => [s.id, s])) as Record<
  SectorMeta['id'],
  SectorMeta
>;
