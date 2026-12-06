import React, { useId, useState } from 'react';
import { calculateEmi, validateLoan } from './emi.js';
import './LoanEmiCalculator.css';

const initialValues = { amount: '500000', annualRate: '9.5', months: '60' };
const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
});

const fields = [
  { name: 'amount', label: 'Loan amount', unit: '₹', spokenUnit: 'rupees', min: '0.01', step: 'any' },
  { name: 'annualRate', label: 'Annual interest rate', unit: '%', spokenUnit: 'percent', min: '0', step: 'any' },
  { name: 'months', label: 'Loan tenure', unit: 'months', spokenUnit: 'months', min: '1', step: '1' },
];

function getEstimate(values) {
  const { amount, annualRate, months } = values;
  return calculateEmi(Number(amount), Number(annualRate), Number(months));
}

export function LoanEmiCalculator() {
  const id = useId();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [calculationError, setCalculationError] = useState('');
  const [estimate, setEstimate] = useState(() => ({
    values: initialValues,
    ...getEstimate(initialValues),
  }));
  const needsCalculation = fields.some(({ name }) => values[name] !== estimate.values[name]);
  const principalShare = Number(estimate.values.amount) / estimate.totalRepayment * 100;

  function updateValue(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setCalculationError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors = validateLoan(values);
    setErrors(nextErrors);
    setCalculationError('');

    const firstInvalid = fields.find(({ name }) => nextErrors[name]);
    if (firstInvalid) {
      requestAnimationFrame(() => form.elements.namedItem(firstInvalid.name)?.focus());
      return;
    }

    const result = getEstimate(values);
    if (!Number.isFinite(result.totalRepayment)) {
      setCalculationError('This estimate is too large. Try a smaller loan amount, rate, or tenure.');
      return;
    }

    setEstimate({ values, ...result });
  }

  return (
    <section className="emi-calculator" aria-labelledby={`${id}-title`}>
      <header className="emi-header">
        <h1 id={`${id}-title`}>Loan EMI calculator</h1>
        <p>See what you’ll pay each month and over the life of your loan.</p>
      </header>

      <div className="emi-grid">
        <form className="emi-form" onSubmit={handleSubmit} noValidate>
          <h2>Loan details</h2>
          {fields.map(({ name, label, unit, spokenUnit, min, step }) => {
            const inputId = `${id}-${name}`;
            const errorId = `${inputId}-error`;
            return (
              <div className="emi-field" key={name}>
                <label htmlFor={inputId}>
                  {label}<span className="emi-unit-label"> in {spokenUnit}</span>
                </label>
                <div className="emi-input">
                  {name === 'amount' && <span aria-hidden="true">{unit}</span>}
                  <input
                    id={inputId}
                    name={name}
                    type="number"
                    inputMode={step === '1' ? 'numeric' : 'decimal'}
                    min={min}
                    step={step}
                    required
                    value={values[name]}
                    onChange={updateValue}
                    aria-invalid={errors[name] ? true : undefined}
                    aria-describedby={errors[name] ? errorId : undefined}
                  />
                  {name !== 'amount' && <span aria-hidden="true">{unit}</span>}
                </div>
                {errors[name] && <p className="emi-error" id={errorId}>{errors[name]}</p>}
              </div>
            );
          })}
          <button type="submit">Calculate EMI</button>
          {calculationError && <p className="emi-error" role="alert">{calculationError}</p>}
        </form>

        <section className="emi-results" aria-labelledby={`${id}-results`}>
          <h2 id={`${id}-results`}>Repayment estimate</h2>
          <div className="emi-announcement" aria-live="polite" aria-atomic="true">
            <dl className="emi-monthly">
              <dt>Monthly EMI</dt>
              <dd>{currency.format(estimate.monthlyEmi)}</dd>
            </dl>
            <dl className="emi-totals">
              <div>
                <dt><span className="emi-key emi-key-principal" />Principal</dt>
                <dd>{currency.format(Number(estimate.values.amount))}</dd>
              </div>
              <div>
                <dt><span className="emi-key emi-key-interest" />Total interest</dt>
                <dd>{currency.format(estimate.totalInterest)}</dd>
              </div>
              <div className="emi-repayment">
                <dt>Total repayment</dt>
                <dd>{currency.format(estimate.totalRepayment)}</dd>
              </div>
            </dl>
          </div>
          <div className="emi-breakdown" aria-hidden="true">
            <div style={{ width: `${principalShare}%` }} />
          </div>
          {needsCalculation && <p className="emi-outdated">Calculate again to update this estimate.</p>}
        </section>
      </div>
      <p className="emi-assumption">Assumes a fixed interest rate and equal monthly payments. Fees are excluded.</p>
    </section>
  );
}
