import { BRANDS } from '../brands';
import type { BrandPackageRecord } from '../brands/types';
import type { BillingCycle } from '../../utils/calculator';

const brandMap = new Map(BRANDS.map((b) => [b.slug, b]));

function pkg(
  brandSlug: string,
  planName: string,
  priceCny: number,
  trafficGb: number,
  cycle: BillingCycle,
  cycleLabel: string,
  isFeaturedPlan = false
): BrandPackageRecord {
  const b = brandMap.get(brandSlug)!;
  return {
    id: `pkg-${brandSlug}-${planName.replace(/[^a-zA-Z0-9\u4e00-\u9fff]/g, '')}-${priceCny}`,
    brandSlug,
    brandName: b.name,
    rank: b.rank,
    planName,
    priceCny,
    trafficGb,
    cycle,
    cycleLabel,
    isFeaturedPlan,
    couponCode: b.couponCode,
    couponRule: `优惠码 ${b.couponCode}（原价展示，折后实付以结算页为准）`,
    deviceLimit: '以官方最新套餐页并发规则为准（建议核对多设备需求）',
    routeSummary: b.routeInfo,
    refundPolicy: b.refundSummary,
    verificationStatus: 'verified',
    verifiedAt: b.verifiedAt,
    dataSource: b.dataSource,
  };
}

/**
 * 11 家品牌全量原始核实套餐数据库（共 57 个原始标价套餐，1TB 按 1024GB 折算）
 * 按综合排名顺序排列：#1 光年梯 → #2 极连云 → #3 快狸 → #4 边缘节点 → #5 速界 → #6-#11
 */
export const BRAND_PACKAGES: BrandPackageRecord[] = [
  // #1 光年梯（优惠码 GNT80）
  pkg('guangnianti', '限时年付小包（主推）', 89, 50, 'annual', '年付（每月50G）', true),
  pkg('guangnianti', '不限时流量套餐（主推）', 89, 200, 'one_time', '不限时（200G用完为止）', true),
  pkg('guangnianti', '基础套餐', 18, 120, 'monthly', '月付（每月120G）'),
  pkg('guangnianti', '晋级版', 34, 220, 'monthly', '月付（每月220G）'),
  pkg('guangnianti', '专业版', 68, 450, 'monthly', '月付（每月450G）'),
  pkg('guangnianti', '至尊版', 130, 1024, 'monthly', '月付（每月1TB）'),

  // #2 极连云（优惠码 JLY888）
  pkg('jilianyun', '限时年付套餐（首推）', 96, 60, 'annual', '年付（每月60G）', true),
  pkg('jilianyun', '基础套餐', 18, 100, 'monthly', '月付（每月100G）'),
  pkg('jilianyun', '进阶套餐', 32, 200, 'monthly', '月付（每月200G）'),
  pkg('jilianyun', '旗舰套餐', 60, 500, 'monthly', '月付（每月500G）'),
  pkg('jilianyun', '尊享套餐', 122, 1024, 'monthly', '月付（每月1TB）'),
  pkg('jilianyun', '不限时套餐', 399, 600, 'one_time', '不限时（600G用完为止）'),

  // #3 快狸（优惠码 kl888）
  pkg('kuaili', '基础套餐', 15, 50, 'monthly', '月付（每月50G）', true),
  pkg('kuaili', '小狸套餐', 22, 100, 'monthly', '月付（每月100G）'),
  pkg('kuaili', '灵狸套餐', 35, 250, 'monthly', '月付（每月250G）'),
  pkg('kuaili', '夜狸套餐', 95, 500, 'monthly', '月付（每月500G）'),
  pkg('kuaili', '天狸套餐', 180, 1024, 'monthly', '月付（每月1TB）'),

  // #4 边缘节点（优惠码 xk808）
  pkg('bianyuanjiedian', '极界·标准套餐', 23.5, 120, 'monthly', '月付（每月120G）', true),
  pkg('bianyuanjiedian', '极界·专享套餐', 35, 200, 'monthly', '月付（每月200G）'),
  pkg('bianyuanjiedian', '极界·进阶套餐', 50, 250, 'monthly', '月付（每月250G）'),
  pkg('bianyuanjiedian', '极界·高级套餐', 100, 499, 'monthly', '月付（每月499G）'),
  pkg('bianyuanjiedian', '限时年付', 89, 45, 'annual', '年付（每月45G）'),

  // #5 速界（优惠码 sujie888）
  pkg('sujie', '基础套餐', 15, 50, 'monthly', '月付（每月50G）'),
  pkg('sujie', '极速版', 25, 130, 'monthly', '月付（每月130G）', true),
  pkg('sujie', '超速版', 50, 260, 'monthly', '月付（每月260G）'),
  pkg('sujie', '光速版', 99, 550, 'monthly', '月付（每月550G）'),
  pkg('sujie', '跃迁版', 200, 1024, 'monthly', '月付（每月1TB）'),

  // #6 环球梯（优惠码 hq66）
  pkg('huanqiuti', '环球轻享', 19, 110, 'monthly', '月付（每月110G）'),
  pkg('huanqiuti', '环球畅享', 29, 200, 'monthly', '月付（每月200G）'),
  pkg('huanqiuti', '环球畅游', 39, 280, 'monthly', '月付（每月280G）'),
  pkg('huanqiuti', '环球进阶', 52, 420, 'monthly', '月付（每月420G）'),
  pkg('huanqiuti', '环球学生套餐', 96, 60, 'annual', '年付（每月60G）', true),

  // #7 榴莲云（优惠码 ll88）
  pkg('liulianyun', '小榴莲', 24, 140, 'monthly', '月付（每月140G）'),
  pkg('liulianyun', '好榴莲', 40, 260, 'monthly', '月付（每月260G）'),
  pkg('liulianyun', '猫山王', 60, 420, 'monthly', '月付（每月420G）'),
  pkg('liulianyun', '大黑刺', 100, 800, 'monthly', '月付（每月800G）'),
  pkg('liulianyun', '金枕小包·年付特惠版', 96, 60, 'annual', '年付（每月60G）', true),

  // #8 云界线（优惠码 yjx888）
  pkg('yunjiexian', '性价包', 19.88, 100, 'monthly', '月付（每月100G）'),
  pkg('yunjiexian', '基础包', 24.88, 150, 'monthly', '月付（每月150G）'),
  pkg('yunjiexian', '进阶包', 38.88, 300, 'monthly', '月付（每月300G）'),
  pkg('yunjiexian', '旗舰包', 68.88, 520, 'monthly', '月付（每月520G）'),
  pkg('yunjiexian', '年付特惠', 96, 60, 'annual', '年付（每月60G）', true),

  // #9 神行加速（优惠码 sx0077）
  pkg('shenxingjiasu', '神行·性价比包', 19.88, 100, 'monthly', '月付（每月100G）'),
  pkg('shenxingjiasu', '神行·基础包', 24.88, 150, 'monthly', '月付（每月150G）'),
  pkg('shenxingjiasu', '神行·进阶包', 38.88, 300, 'monthly', '月付（每月300G）'),
  pkg('shenxingjiasu', '神行·尊享包', 68.88, 666, 'monthly', '月付（每月666G）'),
  pkg('shenxingjiasu', '神行-年付特惠版', 96, 60, 'annual', '年付（每月60G）', true),

  // #10 闪电鼠（优惠码 sd88）
  pkg('shandianshu', '闪电鼠·性价版', 19.88, 100, 'monthly', '月付（每月100G）'),
  pkg('shandianshu', '闪电鼠·进阶版', 24.88, 150, 'monthly', '月付（每月150G）'),
  pkg('shandianshu', '闪电鼠·疾速版', 38.88, 250, 'monthly', '月付（每月250G）'),
  pkg('shandianshu', '闪电鼠·雷霆版', 68.88, 500, 'monthly', '月付（每月500G）'),
  pkg('shandianshu', '限时钜惠小包', 96, 60, 'annual', '年付（每月60G）', true),

  // #11 大佬云（优惠码 dly88）
  pkg('dalaoyun', '财云·福利版', 19.99, 100, 'monthly', '月付（每月100G）'),
  pkg('dalaoyun', '初云·进阶版', 25, 150, 'monthly', '月付（每月150G）'),
  pkg('dalaoyun', '凌云·基础版', 43, 300, 'monthly', '月付（每月300G）'),
  pkg('dalaoyun', '御云·高级版', 73, 600, 'monthly', '月付（每月600G）'),
  pkg('dalaoyun', '限时福利小包', 96, 60, 'annual', '年付（每月60G）', true),
];

export interface CalculatorPreset {
  id: string;
  label: string;
  scenario: string;
  priceCny: number;
  trafficGb: number;
  cycle: BillingCycle;
  multiplier: number;
  discountRate: number;
  estimatedMonths?: number;
}

/**
 * 成本计算器一键导入预设（基于真实核实原价方案，折后请按优惠码自行调整折扣率）
 */
export const CALCULATOR_PRESETS: CalculatorPreset[] = [
  {
    id: 'preset-gnt-annual',
    label: '#1 光年梯·限时年付小包（89元/年·50G/月）',
    scenario: '主推轻中度年付，原价核算（结算可用优惠码 GNT80）',
    priceCny: 89,
    trafficGb: 50,
    cycle: 'annual',
    multiplier: 1,
    discountRate: 1,
  },
  {
    id: 'preset-gnt-onetime',
    label: '#1 光年梯·不限时200G（89元）',
    scenario: '主推不限时按量包，按6个月使用折算（优惠码 GNT80）',
    priceCny: 89,
    trafficGb: 200,
    cycle: 'one_time',
    multiplier: 1,
    discountRate: 1,
    estimatedMonths: 6,
  },
  {
    id: 'preset-jly-annual',
    label: '#2 极连云·限时年付（96元/年·60G/月）',
    scenario: '首推年付限时套餐，原价核算（结算可用优惠码 JLY888）',
    priceCny: 96,
    trafficGb: 60,
    cycle: 'annual',
    multiplier: 1,
    discountRate: 1,
  },
  {
    id: 'preset-kl-base',
    label: '#3 快狸·基础月付（15元/月·50G）',
    scenario: '低门槛月付试水方案（优惠码 kl888）',
    priceCny: 15,
    trafficGb: 50,
    cycle: 'monthly',
    multiplier: 1,
    discountRate: 1,
  },
  {
    id: 'preset-by-std',
    label: '#4 边缘节点·极界标准（23.5元/月·120G）',
    scenario: '中端品质路线月付方案（优惠码 xk808）',
    priceCny: 23.5,
    trafficGb: 120,
    cycle: 'monthly',
    multiplier: 1,
    discountRate: 1,
  },
  {
    id: 'preset-sj-fast',
    label: '#5 速界·极速版（25元/月·130G）',
    scenario: '均衡月付办公档（优惠码 sujie888）',
    priceCny: 25,
    trafficGb: 130,
    cycle: 'monthly',
    multiplier: 1,
    discountRate: 1,
  },
];
