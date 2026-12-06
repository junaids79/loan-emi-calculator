# Loan EMI Calculator

Enter the loan amount in rupees, the annual interest rate, and the number of months. The calculator shows the monthly payment (EMI), total interest, and total repayment.

## Run locally

Requirements are Node.js 20.19 or newer on the 20.x line, or Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open the local URL that Vite prints. Use `npm run build` to create a production build in `dist/`.

The app starts with an example loan of ₹5,00,000 at 9.5% for 60 months. The payment is ₹10,500.93 a month and the total interest is ₹1,30,055.84.

## How it works

The monthly rate is the annual percentage rate divided by 1,200. For principal `P`, monthly rate `r`, and term `n` months, the payment is `P × r / (1 − (1 + r)⁻ⁿ)`. At 0%, divide the principal by the number of months.

To get total interest, multiply the unrounded monthly payment by the number of months and subtract the principal. The estimate assumes a fixed rate and equal monthly payments. Fees are excluded.

The calculation and input checks are in `src/emi.js`. The form and results are in `src/LoanEmiCalculator.jsx`.
