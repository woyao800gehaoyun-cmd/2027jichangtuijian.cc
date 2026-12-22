export type BillingCycle = 'monthly' | 'quarterly' | 'semiannual' | 'annual' | 'one_time';

export interface PlanCostInput {
  /** 套餐标价（人民币元） */
  priceCny: number;
  /** 流量（GB）。对于周期性套餐为每月可用流量；对于不限时一次性套餐为总流量 */
  trafficGb: number;
  /** 计费周期 */
  cycle: BillingCycle;
  /** 节点平均倍率，默认 1 */
  multiplier?: number;
  /** 优惠折扣（例如 0.8 表示八折，1 表示无折扣） */
  discountRate?: number;
  /** 仅用于不限时套餐：预计使用月数（默认 6 个月） */
  estimatedMonths?: number;
}

export interface PlanCostResult {
  effectivePrice: number;
  cycleMonths: number;
  totalTrafficGb: number;
  effectiveTrafficGb: number;
  costPerGb: number;
  monthlyCost: number;
  annualizedCost: number;
}

export const CYCLE_MONTHS: Record<Exclude<BillingCycle, 'one_time'>, number> = {
  monthly: 1,
  quarterly: 3,
  semiannual: 6,
  annual: 12,
};

export const CYCLE_LABELS: Record<BillingCycle, string> = {
  monthly: '月付（1个月）',
  quarterly: '季付（3个月）',
  semiannual: '半年付（6个月）',
  annual: '年付（12个月）',
  one_time: '不限时按量套餐',
};

/**
 * 计算机场套餐的单位流量成本、月均支出与年化支出。
 * 纯函数，同时用于前端交互计算器与自动化单元测试。
 */
export function calculatePlanCost(input: PlanCostInput): PlanCostResult {
  const price = Math.max(0, Number(input.priceCny) || 0);
  const traffic = Math.max(0.001, Number(input.trafficGb) || 0.001);
  const multiplier = Math.max(0.1, Number(input.multiplier ?? 1) || 1);
  const discountRate = Math.min(1, Math.max(0.05, Number(input.discountRate ?? 1) || 1));

  const effectivePrice = round2(price * discountRate);

  let cycleMonths: number;
  let totalTrafficGb: number;

  if (input.cycle === 'one_time') {
    cycleMonths = Math.max(1, Number(input.estimatedMonths ?? 6) || 6);
    totalTrafficGb = traffic;
  } else {
    cycleMonths = CYCLE_MONTHS[input.cycle];
    totalTrafficGb = traffic * cycleMonths;
  }

  const effectiveTrafficGb = round2(totalTrafficGb / multiplier);
  const costPerGb = round4(effectivePrice / Math.max(0.001, effectiveTrafficGb));
  const monthlyCost = round2(effectivePrice / cycleMonths);
  const annualizedCost = round2(monthlyCost * 12);

  return {
    effectivePrice,
    cycleMonths,
    totalTrafficGb: round2(totalTrafficGb),
    effectiveTrafficGb,
    costPerGb,
    monthlyCost,
    annualizedCost,
  };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}
