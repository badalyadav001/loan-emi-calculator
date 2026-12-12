
import { useState } from 'react';
import './App.css';

function App() {
  const [loanAmount, setLoanAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [tenure, setTenure] = useState('');

  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    }).format(value);
  };

  const calculateEMI = () => {
    const principal = Number(loanAmount);
    const annualRate = Number(interestRate);
    const years = Number(tenure);

    // Input validation
    if (
      loanAmount.trim() === '' ||
      interestRate.trim() === '' ||
      tenure.trim() === ''
    ) {
      setError('Please fill in all fields.');
      setResult(null);
      return;
    }

    if (!Number.isFinite(principal) || principal <= 0) {
      setError('Loan amount must be greater than zero.');
      setResult(null);
      return;
    }

    if (!Number.isFinite(annualRate) || annualRate < 0) {
      setError('Interest rate cannot be negative.');
      setResult(null);
      return;
    }

    if (
      !Number.isFinite(years) ||
      years <= 0 ||
      !Number.isInteger(years)
    ) {
      setError('Tenure must be a positive whole number of years.');
      setResult(null);
      return;
    }

    // EMI calculation
    const monthlyRate = annualRate / 12 / 100;
    const totalMonths = years * 12;

    let monthlyEMI;

    if (monthlyRate === 0) {
      monthlyEMI = principal / totalMonths;
    } else {
      const power = Math.pow(1 + monthlyRate, totalMonths);

      monthlyEMI =
        (principal * monthlyRate * power) / (power - 1);
    }

    const totalPayment = monthlyEMI * totalMonths;
    const totalInterest = totalPayment - principal;

    setResult({
      monthlyEMI,
      principal,
      totalInterest,
      totalPayment,
    });

    setError('');
  };

  return (
    <div className="app">
      <header className="header">
        <h2>Loan<span>Wise</span></h2>
        <p>Smart Loan EMI Calculator</p>
      </header>

      <main className="calculator">
        <section className="calculator-heading">
          <h1>Calculate Your Loan EMI</h1>
          <p>Plan your finances with confidence.</p>
        </section>

        <div className="calculator-content">
          <div className="input-section">
            <h3>Loan Details</h3>

            <label htmlFor="amount">Loan Amount (₹)</label>
            <input
              id="amount"
              type="number"
              min="0"
              step="any"
              placeholder="Enter loan amount"
              value={loanAmount}
              onChange={(e) => setLoanAmount(e.target.value)}
            />

            <label htmlFor="rate">Interest Rate (% per year)</label>
            <input
              id="rate"
              type="number"
              min="0"
              step="any"
              placeholder="Enter annual interest rate"
              value={interestRate}
              onChange={(e) => setInterestRate(e.target.value)}
            />

            <label htmlFor="tenure">Loan Tenure (Years)</label>
            <input
              id="tenure"
              type="number"
              min="1"
              step="1"
              placeholder="Enter loan tenure"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
            />

            {error && (
              <p className="error-message" role="alert">
                {error}
              </p>
            )}

            <button type="button" onClick={calculateEMI}>
              Calculate EMI
            </button>
          </div>

          <div className="result-section" aria-live="polite">
            <h3>Your Loan Summary</h3>

            <p>Monthly EMI</p>

            <h1>
              {formatCurrency(result?.monthlyEMI ?? 0)}
            </h1>

            <div className="result-item">
              <span>Principal Amount</span>
              <strong>
                {formatCurrency(result?.principal ?? 0)}
              </strong>
            </div>

            <div className="result-item">
              <span>Total Interest</span>
              <strong>
                {formatCurrency(result?.totalInterest ?? 0)}
              </strong>
            </div>

            <div className="result-item">
              <span>Total Payment</span>
              <strong>
                {formatCurrency(result?.totalPayment ?? 0)}
              </strong>
            </div>
          </div>
        </div>
      </main>

      <footer>
        © 2026 LoanWise. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
