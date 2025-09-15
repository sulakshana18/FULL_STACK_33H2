function compoundInterest(p, r, t, y) {
    // p: initial amount
    // r: annual interest rate (as decimal, e.g., 0.05 for 5%)
    // t: number of times interest is compounded per year
    // y: number of years
    return p * Math.pow((1 + r / t), t * y);
}

// Example usage:
const p = 1000;
const r = 0.05; // 5%
const t = 4; // quarterly
const y = 10;

const amount = compoundInterest(p, r, t, y);
console.log(`Compound Interest Amount: $${amount.toFixed(2)}`);