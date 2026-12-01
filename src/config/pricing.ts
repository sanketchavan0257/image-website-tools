/**
 * SINGLE SOURCE OF TRUTH FOR MEMBERSHIP PRICES.
 *
 * This file is imported by BOTH the website (razorpayService.ts) and the server (server.ts).
 * The server calculates the real amount from here, so a user who edits the price in
 * browser Inspect / DevTools only changes what THEY see - Razorpay still charges the real price,
 * and the server refuses to activate a plan if the paid amount is lower than the price below.
 *
 * Do not import anything browser-only here (no window, no localStorage).
 */
import {
  SUPPORTED_CURRENCIES,
  convertUSDToCurrency,
  getCurrencyConfig,
  roundCurrencyAmount,
  toRazorpayMinorUnits,
} from './currencies';

export type PaidPlanId = 'pro' | 'max' | 'ultra';
export type CycleId = 'monthly' | '3months' | '6months' | 'yearly';

/**
 * ✏️ PRICE FAKT YETHE BADLA (1 month cha price, India madhe ₹).
 * Baki sarv deshanche price (USD, GBP, EUR ...) ya ₹ price pasun auto-convert hotat.
 */
export const MONTHLY_PRICE_INR: Record<PaidPlanId, number> = {
  pro: 199,
  max: 399,
  ultra: 799,
};

export const CYCLE_RULES: Record<CycleId, { months: number; discountPercent: number }> = {
  monthly: { months: 1, discountPercent: 0 },
  '3months': { months: 3, discountPercent: 10 },
  '6months': { months: 6, discountPercent: 20 },
  yearly: { months: 12, discountPercent: 30 },
};

export function isPaidPlan(value: unknown): value is PaidPlanId {
  return value === 'pro' || value === 'max' || value === 'ultra';
}

export function isCycle(value: unknown): value is CycleId {
  return value === 'monthly' || value === '3months' || value === '6months' || value === 'yearly';
}

/** Monthly price in USD, derived from the INR price (so every country follows the same base price). */
export function getMonthlyUSD(plan: PaidPlanId): number {
  return MONTHLY_PRICE_INR[plan] / SUPPORTED_CURRENCIES.INR.rateFromUSD;
}

export interface ComputedPlanPrice {
  currency: string;
  totalAmount: number;
  originalAmount: number;
  perMonthAmount: number;
  savingsAmount: number;
}

export function computePlanPrice(
  plan: PaidPlanId,
  cycle: CycleId,
  currencyCode: string = 'INR'
): ComputedPlanPrice {
  const cfg = getCurrencyConfig(currencyCode || 'INR');
  const rule = CYCLE_RULES[cycle] || CYCLE_RULES.monthly;
  const isInr = cfg.code === 'INR';

  const monthlyLocal = isInr
    ? MONTHLY_PRICE_INR[plan]
    : convertUSDToCurrency(getMonthlyUSD(plan), cfg.code);

  // INR is always a whole rupee amount (no paise); other currencies use their normal rounding.
  const round = (v: number) => (isInr ? Math.round(v) : roundCurrencyAmount(v, cfg.code));

  const originalAmount = round(monthlyLocal * rule.months);
  const totalAmount = round(originalAmount * (1 - rule.discountPercent / 100));
  const perMonthAmount = round(totalAmount / rule.months);
  const savingsAmount = round(Math.max(0, originalAmount - totalAmount));

  return { currency: cfg.code, totalAmount, originalAmount, perMonthAmount, savingsAmount };
}

/**
 * SERVER CHECK: did the customer really pay at least the price of the plan they claim?
 * paidMinor = amount exactly as Razorpay reports it (paise / cents / yen ...).
 * Unknown plan or cycle -> false. Never trust a plan name without this check.
 */
export function isPaidAmountEnough(
  plan: unknown,
  cycle: unknown,
  currencyCode: unknown,
  paidMinor: unknown
): boolean {
  if (!isPaidPlan(plan) || !isCycle(cycle)) return false;
  const cfg = getCurrencyConfig(String(currencyCode || 'INR'));
  const expectedMinor = toRazorpayMinorUnits(computePlanPrice(plan, cycle, cfg.code).totalAmount, cfg.code);
  const tolerance = cfg.decimals === 3 ? 10 : 1; // allow 1 minor unit of rounding difference
  const paid = Number(paidMinor);
  return Number.isFinite(paid) && paid > 0 && paid >= expectedMinor - tolerance;
}
