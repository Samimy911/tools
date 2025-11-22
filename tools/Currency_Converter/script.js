// script.js
let rates = {};

document.addEventListener('DOMContentLoaded', function() {
    fetch('https://api.exchangerate-api.com/v4/latest/USD')
        .then(response => response.json())
        .then(data => {
            rates = data.rates;
            const currencies = Object.keys(rates).sort();
            populateSelect('fromCurrency', currencies, 'USD');
            populateSelect('toCurrency', currencies, 'RWF'); // Default to RWF to match screenshot
            updateRateInfo('USD', 'RWF');
        })
        .catch(error => {
            console.error('Error fetching rates:', error);
            document.getElementById('result').innerHTML = 'Error loading exchange rates. Please try again later.';
        });

    document.getElementById('convertBtn').addEventListener('click', convertCurrency);
    document.getElementById('amount').addEventListener('input', convertCurrency); // Live conversion
    document.getElementById('fromCurrency').addEventListener('change', handleCurrencyChange);
    document.getElementById('toCurrency').addEventListener('change', handleCurrencyChange);
});

function populateSelect(selectId, currencies, defaultValue) {
    const select = document.getElementById(selectId);
    select.innerHTML = '';
    currencies.forEach(currency => {
        const option = document.createElement('option');
        option.value = currency;
        option.textContent = currency;
        if (currency === defaultValue) {
            option.selected = true;
        }
        select.appendChild(option);
    });
}

function convertCurrency() {
    const from = document.getElementById('fromCurrency').value;
    const to = document.getElementById('toCurrency').value;
    const amount = parseFloat(document.getElementById('amount').value) || 0;

    if (amount === 0) {
        document.getElementById('result').innerHTML = '';
        updateRateInfo(from, to);
        return;
    }

    let convertedAmount;
    if (from === 'USD') {
        convertedAmount = amount * (rates[to] || 1);
    } else if (to === 'USD') {
        convertedAmount = amount / (rates[from] || 1);
    } else {
        convertedAmount = amount * (rates[to] / rates[from]);
    }

    document.getElementById('result').innerHTML = `${amount.toLocaleString()} ${from} = ${convertedAmount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})} ${to}`;
    updateRateInfo(from, to);
}

function updateRateInfo(from, to) {
    if (from === 'USD') {
        document.getElementById('rateInfo').innerHTML = `1 ${from} = ${rates[to]?.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})} ${to}`;
    } else {
        const rate = 1 / rates[from];
        document.getElementById('rateInfo').innerHTML = `1 ${to} = ${rate.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})} ${from}`;
    }
}

function handleCurrencyChange() {
    convertCurrency();
    // Swap if same currency
    const from = document.getElementById('fromCurrency').value;
    const to = document.getElementById('toCurrency').value;
    if (from === to) {
        document.getElementById('result').innerHTML = '';
    }
}