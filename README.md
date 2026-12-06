# Loan EMI Calculator

A small React calculator for a fixed-rate loan in Indian rupees. Enter the principal, annual interest rate, and tenure in months to see the monthly EMI, total interest, and total repayment.

## Run locally

Use Node.js 20.19+ on the 20.x line, or Node.js 22.12+.

```sh
npm ci
npm run dev
```

`npm run build` creates a production build in `dist/`.

The starting example uses ₹5,00,000 at 9.5% for 60 months. It shows ₹10,500.93 per month and ₹1,30,055.84 in total interest.

## How it works

For principal `P`, monthly rate `r = annualRate / 1200`, and tenure `n` in months, the monthly payment is `P × r / (1 − (1 + r)⁻ⁿ)`. At 0% interest it is `P / n`. Total interest is `EMI × n − P`, using the unrounded EMI. The estimate assumes equal monthly payments and excludes fees.

The form checks for a positive amount of at least ₹0.01, a nonnegative annual rate, and a positive whole-month tenure. The React component is in `src/LoanEmiCalculator.jsx` and the calculation is in `src/emi.js`.
