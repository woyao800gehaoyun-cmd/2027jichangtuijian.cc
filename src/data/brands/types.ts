import type { BillingCycle } from '../../utils/calculator';

export type VerificationStatus = 'verified' | 'partial' | 'pending_raw_data';

export interface BrandPackageRecord {
  id: string;
  brandSlug: string;
  brandName: string;
  rank: number;
  planName: string;
  /** 原始核实打折前标价（人民币元） */
  priceCny: number;
  /** 原始核实流量（GB；1TB 按 1024GB 核算） */
  trafficGb: number;
  cycle: BillingCycle;
  cycleLabel: string;
  isFeaturedPlan?: boolean;
  couponCode: string;
  couponRule: string;
  deviceLimit: string;
  routeSummary: string;
  refundPolicy: string;
  verificationStatus: VerificationStatus;
  verifiedAt: string;
  dataSource: string;
}

export interface BrandProfile {
  slug: string;
  name: string;
  code: string;
  rank: number;
  rankBadge: string;
  positioning: string;
  /** 经确认的官方推广注册链接 */
  affiliateUrl: string;
  /** 官方优惠码 */
  couponCode: string;
  /** 主推套餐说明 */
  featuredPlanNote: string;
  /** 核心排名依据（稳定性、线路、速度、客服处理效率） */
  rankingReason: string;
  routeInfo: string;
  stabilityScore: string;
  speedNote: string;
  supportNote: string;
  clients: string[];
  couponSummary: string;
  refundSummary: string;
  suitableFor: string[];
  dataSource: string;
  verifiedAt: string;
  verificationStatus: VerificationStatus;
  editorialNote: string;
}
