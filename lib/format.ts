// One place for number formatting. Change the locale/currency here.
const LOCALE = "en-US";
const CURRENCY = "USD";

export const fmt = {
  currency: (n: number) =>
    new Intl.NumberFormat(LOCALE, { style: "currency", currency: CURRENCY, maximumFractionDigits: 0 }).format(n),
  number: (n: number) => new Intl.NumberFormat(LOCALE).format(n),
  percent: (n: number) => new Intl.NumberFormat(LOCALE, { style: "percent", maximumFractionDigits: 1 }).format(n),
};
