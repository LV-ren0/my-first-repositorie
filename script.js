document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('calculator-form');
    const resultDiv = document.getElementById('result');
    const amountSpan = document.getElementById('amount');
    const interestSpan = document.getElementById('interest');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get input values
        const principal = parseFloat(document.getElementById('principal').value);
        const rate = parseFloat(document.getElementById('rate').value);
        const years = parseInt(document.getElementById('years').value);
        const frequency = parseInt(document.getElementById('frequency').value);

        // Validation
        if (isNaN(principal) || isNaN(rate) || isNaN(years) || isNaN(frequency)) {
            alert('请输入有效的数值');
            return;
        }

        // Calculation: A = P(1 + r/n)^(nt)
        const r = rate / 100;
        const n = frequency;
        const t = years;

        const amount = principal * Math.pow((1 + r / n), (n * t));
        const totalInterest = amount - principal;

        // Display results
        amountSpan.textContent = amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        interestSpan.textContent = totalInterest.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        resultDiv.classList.remove('hidden');
    });
});
