import type { SectionSlug } from '../content.config';

export const SITE = {
  domain: 'https://2027jichangtuijian.cc',
  brandZh: '机场选购研究所',
  brandEn: "AIRPORT BUYER'S GUIDE",
  edition: '2027 EDITION · VOL. 01',
  homeH1: '2027机场选购指南',
  homeSeoTitle: '2027机场选购指南｜套餐价格、线路选择、稳定性与品牌比较',
  homeDescription:
    '2027机场选购研究所提供机场购买指南、套餐价格对比、月付年付选择、IEPL与BGP线路知识、机场品牌资料、Clash客户端教程、AI网络环境及购买注意事项，帮助用户根据预算、设备和使用需求选择合适的机场服务。',
  indexNowKey: '2027abg9c4e7f1a8d3b5027jichangtuijian',
  disclosureShort:
    '商业关系披露：本站部分品牌资料页在收录经核实的官方注册入口时，可能包含推广链接并标注 rel="nofollow sponsored noopener"。推广合作不影响编辑部的套餐核算、风险提示与选购结论。',
  editorialStatement:
    '机场选购研究所采用消费者决策指南模式：不虚构测速、不虚构线路与退款记录、不使用未经核实的注册链接。所有价格测算与资料标注核实时间及来源状态。',
} as const;

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; desc?: string }[];
}

export const MAIN_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '机场推荐',
    href: '/provider-library/',
    children: [
      { label: '#1 光年梯', href: '/provider-library/guangnianti/', desc: '稳健首选 · 89元年付/不限时 · 码 GNT80' },
      { label: '#2 极连云', href: '/provider-library/jilianyun/', desc: '年付标杆 · 96元年付60G/月 · 码 JLY888' },
      { label: '#3 快狸', href: '/provider-library/kuaili/', desc: '15元月付试水 · 250G均衡 · 码 kl888' },
      { label: '#4 边缘节点', href: '/provider-library/bianyuanjiedian/', desc: '品质线路 · 23.5元起/89元年付 · 码 xk808' },
      { label: '#5 速界', href: '/provider-library/sujie/', desc: '纯月付灵活梯度 · 15元起 · 码 sujie888' },
      { label: '#6 环球梯', href: '/provider-library/huanqiuti/', desc: '19元起 · 52元420G/96元学生包 · 码 hq66' },
      { label: '#7 榴莲云', href: '/provider-library/liulianyun/', desc: '大流量影音 · 100元800G · 码 ll88' },
      { label: '#8 云界线', href: '/provider-library/yunjiexian/', desc: '38.88元300G性价档 · 码 yjx888' },
      { label: '#9 神行加速', href: '/provider-library/shenxingjiasu/', desc: '68.88元666G大流量 · 码 sx0077' },
      { label: '#10 闪电鼠', href: '/provider-library/shandianshu/', desc: '19.88元起四档规整 · 码 sd88' },
      { label: '#11 大佬云', href: '/provider-library/dalaoyun/', desc: '19.99元起/73元600G · 码 dly88' },
      { label: '全部 11 家对比 →', href: '/provider-library/', desc: '查看完整排序、57套原价与测评' },
    ],
  },
  {
    label: '机场选购',
    href: '/buying-guide/',
    children: [
      { label: '新手购买指南', href: '/buying-guide/beginner-buying-guide/', desc: '零基础从需求到下单的完整路径' },
      { label: '机场怎么选择', href: '/buying-guide/how-to-choose-airport/', desc: '五维决策模型与选购核心标准' },
      { label: '预算与套餐', href: '/buying-guide/budget-and-plan-selection/', desc: '15元至50元不同预算档位分配' },
      { label: '月付与年付', href: '/buying-guide/monthly-vs-annual-plans/', desc: '现金流、跑路风险与折扣平衡' },
      { label: '购买注意事项', href: '/buying-guide/purchase-precautions-pitfalls/', desc: '常见营销话术与避坑要点' },
    ],
  },
  {
    label: '套餐比较',
    href: '/price-guide/',
    children: [
      { label: '套餐价格', href: '/price-guide/plan-pricing-guide/', desc: '2027年主流价格区间与结构拆解' },
      { label: '流量成本', href: '/price-guide/per-gb-cost-analysis/', desc: '每GB参考成本与隐性倍率核算' },
      { label: '年付分析', href: '/price-guide/annual-plan-risk-analysis/', desc: '季付、半年付与年付的风险收益比' },
      { label: '不限时套餐', href: '/price-guide/unlimited-time-data-plans/', desc: '按量计费与月度重置套餐怎么选' },
      { label: '优惠码规则', href: '/price-guide/coupon-and-renewal-rules/', desc: '首购折扣、循环优惠与续费陷阱' },
    ],
  },
  {
    label: '线路知识',
    href: '/route-guide/',
    children: [
      { label: 'IEPL', href: '/route-guide/iepl-dedicated-line-guide/', desc: '以太网专线原理与识别方式' },
      { label: 'IPLC', href: '/route-guide/iplc-vs-iepl-guide/', desc: 'IPLC与IEPL架构差异解析' },
      { label: 'BGP', href: '/route-guide/bgp-routing-explained/', desc: 'BGP多线智能选路机制说明' },
      { label: '中转', href: '/route-guide/relay-vs-iepl-guide/', desc: '国内中转与公网转发稳定性分析' },
      { label: '直连', href: '/route-guide/direct-vs-bgp-guide/', desc: '直连线路晚高峰表现与适用场景' },
      { label: '原生IP', href: '/route-guide/native-ip-and-unlocking/', desc: '原生IP、放送IP与流媒体识别' },
      { label: '家宽IP', href: '/route-guide/residential-isp-ip-guide/', desc: '家宽IP、静态住宅IP与机房IP区别' },
    ],
  },
  { label: '品牌资料', href: '/provider-library/' },
  {
    label: '客户端指南',
    href: '/client-guide/',
    children: [
      { label: 'Windows', href: '/client-guide/windows-clients-guide/', desc: 'Clash Verge Rev、V2RayN、FlClash' },
      { label: 'macOS', href: '/client-guide/macos-clients-guide/', desc: 'Mihomo Party、FlClash、sing-box' },
      { label: 'Android', href: '/client-guide/android-clients-guide/', desc: 'v2rayNG、Clash Meta、FlClash' },
      { label: 'iOS', href: '/client-guide/ios-clients-guide/', desc: 'Shadowrocket、Stash、Quantumult X' },
      { label: 'Linux', href: '/client-guide/linux-clients-guide/', desc: 'Ubuntu/桌面与命令行代理配置' },
      { label: 'Clash', href: '/client-guide/clash-mihomo-ecosystem-guide/', desc: 'Clash Meta / Mihomo 核心配置要点' },
      { label: 'Shadowrocket', href: '/client-guide/shadowrocket-ios-guide/', desc: '小火箭订阅管理与分流规则' },
      { label: 'V2RayN', href: '/client-guide/v2rayn-windows-guide/', desc: 'V2RayN内核切换与路由设置' },
    ],
  },
  { label: 'AI指南', href: '/ai-guide/' },
  { label: '网络问题', href: '/troubleshooting/' },
];

export interface SectionMeta {
  slug: SectionSlug;
  index: string;
  title: string;
  enTitle: string;
  seoTitle: string;
  description: string;
  intro: string;
}

export const SECTION_META: Record<SectionSlug, SectionMeta> = {
  'buying-guide': {
    slug: 'buying-guide',
    index: '01',
    title: '机场选购指南',
    enTitle: 'BUYING GUIDE',
    seoTitle: '机场选购指南｜新手购买流程、选择标准与避坑要点 - 机场选购研究所',
    description:
      '系统化的机场选购指南，涵盖新手购买流程、五维选择标准、预算档位划分、月付与年付权衡及购买前避坑注意事项。',
    intro: '先明确设备数量、月均流量与稳定性预期，再对比套餐与线路。本栏目以消费者视角拆解从零开始的完整选购方法论。',
  },
  'price-guide': {
    slug: 'price-guide',
    index: '02',
    title: '套餐价格与成本比较',
    enTitle: 'PRICE & PLANS',
    seoTitle: '机场套餐价格比较｜每GB流量成本、年付分析与优惠码规则 - 机场选购研究所',
    description:
      '拆解机场套餐价格体系，对比便宜机场与高性价比方案、计算每GB真实成本，解析不限时套餐、优惠码规则与续费价格陷阱。',
    intro: '低标价不等于低单位成本。通过每GB参考成本、节点倍率、重置周期与续费规则四项指标，看清套餐真实开销。',
  },
  'traffic-guide': {
    slug: 'traffic-guide',
    index: '03',
    title: '流量需求与档位测算',
    enTitle: 'TRAFFIC SIZING',
    seoTitle: '机场流量需求计算｜50GB到1TB各档位适用场景指南 - 机场选购研究所',
    description:
      '根据日常网页检索、AI对话编程、高清视频与多设备同步场景，科学估算50GB、100GB、200GB、500GB至1TB的月度流量需求。',
    intro: '买少了月底断粮，买多了长期闲置。按实际使用场景拆解各应用流量消耗，找到最贴合个人习惯的流量档位。',
  },
  'route-guide': {
    slug: 'route-guide',
    index: '04',
    title: '线路与出口IP知识库',
    enTitle: 'ROUTES & EXIT IP',
    seoTitle: '机场线路知识｜IEPL、IPLC、BGP、中转直连与原生家宽IP解析 - 机场选购研究所',
    description:
      '深入解析IEPL、IPLC、BGP、中转与直连线路的技术原理及晚高峰表现，辨析原生IP、家宽IP、ISP IP与机房IP的真实差异。',
    intro: '听懂线路术语是避免花冤枉钱的关键。本栏目厘清传输层架构与出口IP属性，帮助你识别真假专线与晚高峰稳定性。',
  },
  'protocol-guide': {
    slug: 'protocol-guide',
    index: '05',
    title: '代理协议与内核指南',
    enTitle: 'PROTOCOLS',
    seoTitle: '机场代理协议指南｜SS、Trojan、VLESS、Hysteria2与sing-box解析 - 机场选购研究所',
    description:
      '全面解析Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC与sing-box协议特征、加密开销及客户端兼容要求。',
    intro: '不同协议决定了加密效率、弱网穿透力以及客户端支持范围。了解协议差异，避免买到客户端不兼容的订阅。',
  },
  'provider-library': {
    slug: 'provider-library',
    index: '06',
    title: '机场品牌资料库',
    enTitle: 'PROVIDER ARCHIVE',
    seoTitle: '机场品牌资料库｜客观参数档案、套餐核实状态与适用人群 - 机场选购研究所',
    description:
      '以统一资料档案结构收录机场品牌公开信息、套餐规格、线路声明、客户端支持与核实时间，拒绝虚构测速与黑箱排行。',
    intro: '本资料库以中立档案形式记录各品牌基础参数、待核实项与商业披露，支持与自定义报价同屏对比，不做主观强推。',
  },
  'client-guide': {
    slug: 'client-guide',
    index: '07',
    title: '全平台客户端兼容指南',
    enTitle: 'CLIENT MATRIX',
    seoTitle: '机场客户端指南｜Windows、macOS、Android、iOS、Linux与Clash教程 - 机场选购研究所',
    description:
      '覆盖Windows、macOS、Android、iOS与Linux五大平台，详解Clash Verge Rev、Mihomo、V2RayN、Shadowrocket、v2rayNG与sing-box配置要点。',
    intro: '选对客户端与分流规则，往往比更换套餐更能立竿见影改善体验。按操作系统查阅选型建议与基础排障步骤。',
  },
  'ai-guide': {
    slug: 'ai-guide',
    index: '08',
    title: 'AI与流媒体网络环境指南',
    enTitle: 'AI & STREAMING',
    seoTitle: 'AI与流媒体网络环境指南｜ChatGPT、Claude、Gemini、Netflix出口IP配置 - 机场选购研究所',
    description:
      '针对ChatGPT、Claude、Gemini、Codex及Netflix、Disney+、YouTube、TikTok的地区与风控机制，讲解出口IP纯净度与分流策略。',
    intro: 'AI服务与流媒体平台对出口IP信誉、ASN类型与地区一致性高度敏感。本栏目聚焦合规分流与风控规避原理。',
  },
  troubleshooting: {
    slug: 'troubleshooting',
    index: '09',
    title: '售后、退款与网络故障排查',
    enTitle: 'TROUBLESHOOTING',
    seoTitle: '机场售后与网络故障排查｜退款规则、订阅失效与无法连接解决指南 - 机场选购研究所',
    description:
      '汇总购买后无法使用、订阅失效、自动续费争议、退款规则解读及服务商跑路风险识别方法，提供结构化排障清单。',
    intro: '遇到节点超时、订阅拉取失败或售后纠纷时，按步骤定位是本地客户端问题、规则冲突还是服务端故障。',
  },
  'purchase-checklist': {
    slug: 'purchase-checklist',
    index: '10',
    title: '购买前风险检查清单',
    enTitle: 'PRE-PURCHASE CHECK',
    seoTitle: '机场购买前检查清单｜下单前8项风险自检工具与风控指南 - 机场选购研究所',
    description:
      '使用交互式购买前检查工具，逐项核对套餐周期、流量重置、设备限制、客户端兼容、优惠码与退款条款，降低试错成本。',
    intro: '在点击支付前的三分钟内完成8项核心核对，可规避绝大多数由误解规则、设备不兼容或冲动年付引发的损失。',
  },
};
