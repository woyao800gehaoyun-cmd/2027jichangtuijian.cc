import { execFileSync } from 'node:child_process';

const testCode = `
import assert from 'node:assert/strict';
import { calculatePlanCost } from './src/utils/calculator.ts';

// 1. Standard monthly plan: 20元 / 100GB
const r1 = calculatePlanCost({ priceCny: 20, trafficGb: 100, cycle: 'monthly' });
assert.equal(r1.effectivePrice, 20);
assert.equal(r1.costPerGb, 0.2);
assert.equal(r1.monthlyCost, 20);
assert.equal(r1.annualizedCost, 240);

// 2. Multiplier 2x doubles real per-GB cost
const r2 = calculatePlanCost({ priceCny: 20, trafficGb: 100, cycle: 'monthly', multiplier: 2 });
assert.equal(r2.effectiveTrafficGb, 50);
assert.equal(r2.costPerGb, 0.4);

// 3. Annual plan with 10% discount (0.9): 240元 * 0.9 = 216元, 150GB/mo * 12 = 1800GB
const r3 = calculatePlanCost({ priceCny: 240, trafficGb: 150, cycle: 'annual', discountRate: 0.9 });
assert.equal(r3.effectivePrice, 216);
assert.equal(r3.totalTrafficGb, 1800);
assert.equal(r3.monthlyCost, 18);
assert.equal(r3.annualizedCost, 216);
assert.equal(r3.costPerGb, 0.12);

// 4. One-time unlimited-time plan: 60元 / 300GB over 6 estimated months
const r4 = calculatePlanCost({ priceCny: 60, trafficGb: 300, cycle: 'one_time', estimatedMonths: 6 });
assert.equal(r4.costPerGb, 0.2);
assert.equal(r4.monthlyCost, 10);
assert.equal(r4.annualizedCost, 120);

console.log('[Price Calc Test] PASSED: All 4 calculation test suites succeeded.');
`;

execFileSync(process.execPath, ['--input-type=module', '--import', 'tsx', '-e', testCode], {
  stdio: 'inherit',
});
