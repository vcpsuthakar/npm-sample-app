// Fee rules for the sample payment service.
// percent is applied to the amount, fixed is added on top (both in MYR).
const FEE_RULES = {
  DUITNOW: { percent: 0, fixed: 0 },
  FPX: { percent: 0, fixed: 0.5 },
  CARD: { percent: 1.5, fixed: 0 },
};

export const SUPPORTED_METHODS = Object.keys(FEE_RULES);

export function calculateFee(amount, method) {
  if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
    throw new RangeError("amount must be a positive number");
  }

  const rule = FEE_RULES[method];
  if (!rule) {
    throw new RangeError(`unsupported payment method: ${method}`);
  }

  const fee = (amount * rule.percent) / 100 + rule.fixed;
  return Math.round(fee * 100) / 100;
}
