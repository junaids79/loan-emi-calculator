export function estimateLoan(values) {
  const amount = parseInput(values.amount);
  const annualRate = parseInput(values.annualRate);
  const months = parseInput(values.months);
  const errors = {};

  if (!Number.isFinite(amount) || amount < 0.01) {
    errors.amount = 'Enter a loan amount of at least ₹0.01.';
  }
  if (!Number.isFinite(annualRate) || annualRate < 0) {
    errors.annualRate = 'Enter an annual interest rate of 0% or more.';
  }
  if (!Number.isSafeInteger(months) || months < 1) {
    errors.months = 'Enter at least 1 month, using a whole number.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  const result = calculateEmi(amount, annualRate, months);
  if (!Number.isFinite(result.totalRepayment)) {
    return { errors: { form: 'Use a smaller loan amount, interest rate, or tenure.' } };
  }

  return { errors, estimate: { ...result, principal: amount } };
}

function parseInput(value) {
  return value.trim() === '' ? NaN : Number(value);
}

export function calculateEmi(amount, annualRate, months) {
  const monthlyRate = annualRate / 1200;
  if (monthlyRate === 0) {
    return { monthlyEmi: amount / months, totalInterest: 0, totalRepayment: amount };
  }

  // This form of 1 - (1 + monthlyRate) ** -months is stable near 0%.
  const discount = -Math.expm1(-months * Math.log1p(monthlyRate));
  const monthlyEmi = amount * (monthlyRate / discount);
  const totalRepayment = Math.max(amount, monthlyEmi * months);
  const totalInterest = totalRepayment - amount;

  return { monthlyEmi, totalInterest, totalRepayment };
}
