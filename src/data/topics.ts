export interface TopicPageData {
  slug: string;
  name: string;
  title: string;
  h1: string;
  description: string;
  primaryKeyword: string;
  eyebrow: string;
  intro: string;
  criteria: string[];
  recommendedApproach: string;
  relatedArticleSlugs: string[];
}

export const TOPICS: TopicPageData[] = [
  {
    slug: 'airport-recommend',
    name: '2026-2027 机场推荐指南',
    title: '2026-2027机场推荐：高速、稳定、性价比机场选购总览 | 机场clash',
    h1: '2026-2027机场推荐：主流品牌档案、线路判断与选购总览',
    description: '面向 2026-2027 年的机场推荐专题页，系统整理边缘节点等 12 家收录品牌资料、短周期试错建议与 Clash 适配要点。',
    primaryKeyword: '2026-2027机场推荐',
    eyebrow: 'TOPIC · 01',
    intro: '选择机场服务的核心不是看广告口号，而是结合本地宽带运营商、日常使用客户端（如 Clash Verge Rev）以及预算周期，挑选协议兼容且线路冗余充足的服务。',
    criteria: [
      '优先从月付或短周期套餐开始验证本地晚高峰连通性',
      '确认是否提供标准 Clash / Mihomo YAML 订阅链接与定时更新',
      '核对节点倍率标识，避免高频地区默认 2x–5x 消耗导致流量提前耗尽',
      '建议保留至少 1 个主用机场 + 1 个备用订阅应对突发维护',
    ],
    recommendedApproach: '本站唯一重点商业主推品牌为「边缘节点（EdgeNova）」，其余 11 家收录品牌按统一标准建档供横向对比。',
    relatedArticleSlugs: ['airport-recommend-complete-guide', 'clash-usage-guide', 'airport-plans-comparison-guide'],
  },
  {
    slug: 'high-speed-airport',
    name: '高速机场推荐',
    title: '高速机场推荐：低延迟线路架构与带宽瓶颈排查指南 | 机场clash',
    h1: '高速机场推荐：如何辨别真实低延迟线路与避免带宽瓶颈',
    description: '聚焦高速机场推荐的核心技术指标：国内中转入口、IEPL/IPLC 专线架构、客户端并发连接与本地宽带匹配方法。',
    primaryKeyword: '高速机场推荐',
    eyebrow: 'TOPIC · 02',
    intro: '“高速”不仅取决于服务端带宽，更受国内入口运营商（电信/联通/移动）、晚高峰拥塞控制以及客户端协议开销影响。',
    criteria: [
      '关注国内入口是否针对三网做了 BGP 或多线优化',
      '在 Clash 中使用“真连接延迟（URL Test）”而非单纯 ICMP Ping 测试节点',
      '避免在百兆宽带下盲目追求虚假测速截图，重点观察 4K 视频起播与拉取稳定性',
    ],
    recommendedApproach: '可先通过边缘节点等支持标准 Clash 测速组的品牌完成晚高峰实测，再结合本地线路选择固定主用节点。',
    relatedArticleSlugs: ['high-speed-airport-guide', 'node-latency-explained', 'iplc-vs-iepl-guide'],
  },
  {
    slug: 'stable-airport',
    name: '稳定机场推荐',
    title: '稳定机场推荐：长期可用性判断标准与多线容灾思路 | 机场clash',
    h1: '稳定机场推荐：判断机场长期稳定性的 5 个可核验维度',
    description: '稳定机场推荐专题，解析如何通过协议栈多样性、节点冗余度、公告透明度与订阅更新机制评估机场稳定性。',
    primaryKeyword: '稳定机场推荐',
    eyebrow: 'TOPIC · 03',
    intro: '稳定性意味着在跨年度周期与特殊时期仍能保持可用通道，这依赖于多入口容灾与及时的协议维护，而非单一节点跑分。',
    criteria: [
      '观察是否同时提供多地区节点与多组备用入口',
      '协议是否涵盖 Trojan / VLESS / Shadowsocks 等主流抗封锁方案',
      '订阅域名是否支持自动更新与备用拉取地址',
      '避免将全部预算押注在超低价年付或一次性不限时套餐上',
    ],
    recommendedApproach: '主用选择 Clash 兼容性好的重点推荐品牌（如边缘节点），同时搭配 1 家收录备选品牌形成双线冗余。',
    relatedArticleSlugs: ['stable-airport-guide', 'subscription-update-failed-fix', 'node-timeout-troubleshooting'],
  },
  {
    slug: 'cost-effective-airport',
    name: '性价比机场推荐',
    title: '性价比机场推荐：单 GB 成本、倍率陷阱与周期折算 | 机场clash',
    h1: '性价比机场推荐：如何科学计算真实流量成本与避开倍率坑',
    description: '性价比机场推荐指南，教你拆解月付单价、流量倍率、设备数限制与无效节点比例，找到高性价比方案。',
    primaryKeyword: '性价比机场推荐',
    eyebrow: 'TOPIC · 04',
    intro: '真正的性价比不等于“全网最低价”，而是单位有效流量成本、可用节点比例与日常少折腾时间的综合平衡。',
    criteria: [
      '用“套餐价格 ÷ (月流量 ÷ 常用节点平均倍率)”计算真实可用单价',
      '核实同时在线设备数是否覆盖电脑与手机日常协同',
      '警惕 10 元以下大流量宣传背后的晚高峰限速或超售风险',
    ],
    recommendedApproach: '在对比边缘节点与极连云、光年梯等收录品牌时，优先比较入门月付档位与常用地区倍率。',
    relatedArticleSlugs: ['cost-effective-airport-guide', 'budget-airport-guide', 'airport-plans-comparison-guide'],
  },
  {
    slug: 'easy-to-use-airport',
    name: '好用机场推荐',
    title: '好用机场推荐：新手开箱体验与 Clash 一键配置评估 | 机场clash',
    h1: '好用机场推荐：面向新手与日常办公的高省心度选购清单',
    description: '好用机场推荐专题，聚焦控制台易用性、Clash 一键导入体验、规则分流预设与移动端协同。',
    primaryKeyword: '好用机场推荐',
    eyebrow: 'TOPIC · 05',
    intro: '对于大多数日常用户而言，“好用”意味着注册后 3 分钟内即可完成 Clash 导入，且规则分流开箱可用，无需反复手动改 YAML。',
    criteria: [
      '后台提供清晰的“一键导入 Clash”按钮与标准订阅地址',
      '自带合理的国内外分流规则（Rule），国内直连不绕路',
      '客服工单或文档说明完整，遇到订阅异常可快速定位',
    ],
    recommendedApproach: '推荐搭配 Clash Verge Rev 客户端，配合边缘节点等支持标准 Clash 订阅的品牌快速完成部署。',
    relatedArticleSlugs: ['easy-to-use-airport-guide', 'clash-subscription-import', 'clash-verge-rev-guide'],
  },
  {
    slug: 'clash-airport',
    name: 'Clash机场推荐',
    title: 'Clash机场推荐：适配 Clash Verge Rev 与 Mihomo 内核指南 | 机场clash',
    h1: 'Clash机场推荐：Mihomo 内核兼容、订阅规范与分流配置要点',
    description: 'Clash机场推荐专题，专为 Clash Verge Rev、Mihomo Party、Stash 用户整理订阅兼容性与 TUN 模式配合技巧。',
    primaryKeyword: 'Clash机场推荐',
    eyebrow: 'TOPIC · 06',
    intro: '并非所有代理订阅都对 Clash 生态同样友好。优秀的 Clash 机场应下发规范的 YAML 节点组、支持 URL-Test 自动测速并兼容 Mihomo 新特性。',
    criteria: [
      '订阅下发标准 Clash YAML 配置，而非仅支持单一私有 App',
      '支持 Mihomo 内核常用协议（SS/Trojan/VLESS/Hysteria2）',
      '节点命名包含地区与倍率标识，便于 Clash 策略组正则筛选',
    ],
    recommendedApproach: '边缘节点及本站收录的 12 家品牌均支持标准 Clash 订阅导入，建议结合 Clash 专区教程使用。',
    relatedArticleSlugs: ['clash-airport-guide', 'mihomo-core-guide', 'clash-rule-mode-guide'],
  },
  {
    slug: 'monthly-airport',
    name: '月付机场推荐',
    title: '月付机场推荐：低风险试错周期与续费控制策略 | 机场clash',
    h1: '月付机场推荐：为什么 2026-2027 年依然优先建议按月购买',
    description: '月付机场推荐专题，解析按月付费在降低沉没成本、灵活切换运营商线路以及规避长期跑路风险上的核心优势。',
    primaryKeyword: '月付机场推荐',
    eyebrow: 'TOPIC · 07',
    intro: '在跨境网络环境动态变化的背景下，月付套餐是最稳妥的入场方式，能够以最小成本验证当前宽带下的真实可用性。',
    criteria: [
      '首月务必选择月付基础档位测试本地电信/联通/移动适配度',
      '关注流量重置日是按购买日算还是自然月 1 号清零',
      '确认稳定使用 1–2 个月后再考虑季付或半年付折扣',
    ],
    recommendedApproach: '所有收录品牌均建议优先从月付档位入手，避免初次注册即购买多年期大额套餐。',
    relatedArticleSlugs: ['monthly-vs-annual-plans', 'annual-airport-risk-guide', 'airport-beginner-checklist'],
  },
  {
    slug: 'iplc-airport',
    name: '专线机场推荐',
    title: '专线机场推荐：IPLC 与 IEPL 跨境专线原理与选购要点 | 机场clash',
    h1: '专线机场推荐：看懂 IPLC / IEPL 专线与普通中转的核心差异',
    description: '专线机场推荐专题，客观科普 IPLC 与 IEPL 跨境专线的网络路径特征、晚高峰表现与成本结构。',
    primaryKeyword: '专线机场推荐',
    eyebrow: 'TOPIC · 08',
    intro: 'IPLC（国际专线）与 IEPL（以太网专线）通过运营商内网直连跨境节点，减少了公网国际出口拥塞与阻断干扰，但带宽成本也明显高于普通直连。',
    criteria: [
      '了解专线通常以国内 BGP 入口 + 跨境专线 + 海外落地组成',
      '合理看待专线倍率（部分高成本专线节点会设置 1.5x–2x 倍率）',
      '不迷信“全线 IPLC”宣传词，以实际晚高峰丢包率与延迟抖动为准',
    ],
    recommendedApproach: '若日常对会议、开发 SSH 或低抖动连接要求高，可重点考察标注专线架构的品牌并做短周期实测。',
    relatedArticleSlugs: ['dedicated-line-airport-guide', 'iplc-vs-iepl-guide', 'node-latency-explained'],
  },
  {
    slug: 'high-traffic-airport',
    name: '大流量机场推荐',
    title: '大流量机场推荐：高流量需求、多设备协同与倍率核算 | 机场clash',
    h1: '大流量机场推荐：面向视频、云端同步与多终端的流量规划',
    description: '大流量机场推荐专题，针对每月 300GB 以上消耗用户，讲解流量倍率、设备限制与防误耗流量的 Clash 规则配置。',
    primaryKeyword: '大流量机场推荐',
    eyebrow: 'TOPIC · 09',
    intro: '大流量用户最容易忽视的不是套餐总 GB 数，而是 Clash 规则分流是否把国内视频、网盘下载和系统更新误走了代理通道。',
    criteria: [
      '务必开启 Clash 规则模式（Rule），确保国内流量直连（DIRECT）',
      '核对高倍率节点，避免 4K 流媒体消耗触发 3x–5x 倍率扣除',
      '留意单月流量上限与同时在线设备数是否匹配家庭/工作室需求',
    ],
    recommendedApproach: '先优化 Clash 分流规则杜绝跑偏流量，再对比各家高流量月付档位与倍率政策。',
    relatedArticleSlugs: ['high-traffic-airport-guide', 'clash-rule-mode-guide', 'streaming-ai-unlock-guide'],
  },
];
