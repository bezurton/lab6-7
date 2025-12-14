const API_URL = 'https://open.er-api.com/v6/latest/';

export async function getExchangeRates(baseCurrency = 'USD') {
    const response = await fetch(`${API_URL}${baseCurrency}`);
    const data = await response.json();
    return data;
}

export function convertCurrency(amount, fromCurrency, toCurrency, ratesData) {
    const rates = ratesData.rates;
    const fromRate = rates[fromCurrency];
    const toRate = rates[toCurrency];
    const result = (amount / fromRate) * toRate;
    return {
        amount,
        fromCurrency,
        toCurrency,
        result: parseFloat(result.toFixed(4)),
        rate: parseFloat((toRate / fromRate).toFixed(6))
    };
}