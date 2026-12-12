# LoanWise – Loan EMI Calculator

A simple and responsive Loan EMI Calculator built using React.js and Vite. It helps users calculate their monthly loan installments, total interest payable, and total repayment amount.

# Features

- Calculate monthly loan EMI.
- Accept loan amount, annual interest rate, and loan tenure.
- Display total interest and total payment.
- Input validation for empty and invalid values.
- Handles zero-interest loans.
- Responsive design for mobile and desktop.
- Indian Rupee currency formatting.

# Tech Stack

- React.js
- JavaScript (ES6+)
- Vite
- CSS3
- React Hooks (useState)

# EMI Formula

EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)

Where:
- P = Principal loan amount
- R = Monthly interest rate
- N = Total number of monthly installments

For zero interest rates, EMI = Principal / Number of installments.

# Getting Started

Clone the repository:

```bash
```
git clone git remote add origin https://github.com/badalyadav001/loan-emi-calculator.git
```
```

Navigate to the project directory:

```bash
cd loan-emi-calculator
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

# Project Structure

loan-emi-calculator/
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md


# Author

Badal Yadav

GitHub: https://github.com/badalyadav001

Portfolio: https://badal-portfolio-7hwd.vercel.app/
