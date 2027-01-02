// lib/currency.ts
import { GLOBAL_MARKET_MATRIX } from "../middleware";

export const NGN_EXCHANGE_RATES: Record<string, number> = {
  NGN: 1,
  USD: 0.00073,
  EUR: 0.00070,
  GBP: 0.00060,
  BSD: 0.00063,
  CAD: 0.00085,
  MXN: 0.01200,
  PAB: 0.00063,
  ARS: 0.55000,
  BRL: 0.00330,
  CLP: 0.58000,
  COP: 2.65000,
  UYU: 0.02500,
  BGN: 0.00110,
  CZK: 0.01450,
  DKK: 0.00440,
  NOK: 0.00680,
  PLN: 0.00260,
  RON: 0.00290,
  SEK: 0.00670,
  CHF: 0.00056,
  TRY: 0.02100,
  AUD: 0.00096,
  CNY: 0.00450,
  HKD: 0.00490,
  IDR: 9.85000,
  JPY: 0.09600,
  MOP: 0.00510,
  MYR: 0.00280,
  NZD: 0.00105,
  PHP: 0.03600,
  SGD: 0.00084,
  KRW: 0.85000,
  TWD: 0.02000,
  THB: 0.02200,
  VND: 15.60000,
  INR: 0.05200,
  KZT: 0.28000,
  BHD: 0.00023,
  KWD: 0.00019,
  QAR: 0.00230,
  SAR: 0.00230,
  AED: 0.00230,
  MAD: 0.00630,
  ZAR: 0.01100,
  EGP: 0.03000,
  DZD: 0.08400,
  XOF: 0.39000,
  TND: 0.00190,
  GHS: 0.00920,
  XAF: 0.39000,
};

export function getLocalizedPrice(amount: number, localeKey: string): string {
  const normalizedLocale = (localeKey || "ng").toLowerCase();
  const market = GLOBAL_MARKET_MATRIX[normalizedLocale] || GLOBAL_MARKET_MATRIX["int"];

  let languageFormattingCode = `en-${market.localeCode.toUpperCase()}`;
  if (market.localeCode === "ng") languageFormattingCode = "en-NG";
  if (market.localeCode === "fr") languageFormattingCode = "fr-FR";
  if (market.localeCode === "ae") languageFormattingCode = "en-AE";
  if (market.localeCode === "cn") languageFormattingCode = "zh-CN";
  if (market.localeCode === "jp") languageFormattingCode = "ja-JP";

  const targetCurrency = market.currency || "USD";
  const conversionFactor =
    NGN_EXCHANGE_RATES[targetCurrency] !== undefined
      ? NGN_EXCHANGE_RATES[targetCurrency]
      : 0.00063;

  const convertedAmount = amount * conversionFactor;

  try {
    return new Intl.NumberFormat(languageFormattingCode, {
      style: "currency",
      currency: targetCurrency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(convertedAmount);
  } catch {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: targetCurrency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(convertedAmount);
  }
}