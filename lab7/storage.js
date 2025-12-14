const SETTINGS_KEY = 'currency_converter_settings';

export function saveCurrencySettings(fromCurrency, toCurrency) {
    const settings = {
        from: fromCurrency,
        to: toCurrency
    };
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function loadCurrencySettings() {
    const saved = localStorage.getItem(SETTINGS_KEY);
    if (saved) {
        return JSON.parse(saved);
    }
    return {
        from: 'USD',
        to: 'RUB'
    };
}