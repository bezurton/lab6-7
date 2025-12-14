import { getExchangeRates, convertCurrency } from './api.js';
import { saveCurrencySettings, loadCurrencySettings } from './storage.js';

const CURRENCIES = [
    { code: 'USD', name: 'Доллар США' },
    { code: 'EUR', name: 'Евро' },
    { code: 'RUB', name: 'Российский рубль' },
    { code: 'GBP', name: 'Фунт стерлингов' },
    { code: 'JPY', name: 'Японская иена' }
];

let currentRates = null;

document.addEventListener('DOMContentLoaded', async () => {
    const amountInput = document.getElementById('amount');
    const fromSelect = document.getElementById('fromCurrency');
    const toSelect = document.getElementById('toCurrency');
    const resultDiv = document.getElementById('result');

    CURRENCIES.forEach(currency => {
        const option1 = document.createElement('option');
        option1.value = currency.code;
        option1.textContent = `${currency.code} - ${currency.name}`;
        fromSelect.appendChild(option1);
    
        const option2 = document.createElement('option');
        option2.value = currency.code;
        option2.textContent = `${currency.code} - ${currency.name}`;
        toSelect.appendChild(option2);
    });

    const saved = loadCurrencySettings();
    fromSelect.value = saved.from;
    toSelect.value = saved.to;

    const convert = async () => {
        currentRates = await getExchangeRates(fromSelect.value);
        const amount = parseFloat(amountInput.value) || 0;
        const result = convertCurrency(amount, fromSelect.value, toSelect.value, currentRates).result;
        
        resultDiv.textContent = `${amount.toFixed(2)} ${fromSelect.value} = ${result.toFixed(2)} ${toSelect.value}`;
        resultDiv.style.color = 'green';
    };

    amountInput.addEventListener('input', convert);
    fromSelect.addEventListener('change', () => {
        saveCurrencySettings(fromSelect.value, toSelect.value);
        convert();
    });
    toSelect.addEventListener('change', () => {
        saveCurrencySettings(fromSelect.value, toSelect.value);
        convert();
    });

    await convert();
});