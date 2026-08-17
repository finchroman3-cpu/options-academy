export type OptionType = "call" | "put";

function erf(x: number) {
  const sign = x >= 0 ? 1 : -1;
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  const abs = Math.abs(x);
  const t = 1 / (1 + p * abs);
  const y = 1 - (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-abs * abs));
  return sign * y;
}

export function normCdf(x: number) {
  return 0.5 * (1 + erf(x / Math.SQRT2));
}

export function normPdf(x: number) {
  return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
}

function d1(S: number, K: number, T: number, r: number, sigma: number) {
  if (T <= 0 || sigma <= 0) return 0;
  return (Math.log(S / K) + (r + 0.5 * sigma * sigma) * T) / (sigma * Math.sqrt(T));
}

function d2(S: number, K: number, T: number, r: number, sigma: number) {
  return d1(S, K, T, r, sigma) - sigma * Math.sqrt(Math.max(T, 0));
}

export function blackScholes(type: OptionType, S: number, K: number, T: number, r = 0.045, sigma = 0.3) {
  if (T <= 0) return Math.max(type === "call" ? S - K : K - S, 0);
  const one = d1(S, K, T, r, sigma);
  const two = d2(S, K, T, r, sigma);
  if (type === "call") return S * normCdf(one) - K * Math.exp(-r * T) * normCdf(two);
  return K * Math.exp(-r * T) * normCdf(-two) - S * normCdf(-one);
}

export function delta(type: OptionType, S: number, K: number, T: number, r = 0.045, sigma = 0.3) {
  const one = d1(S, K, T, r, sigma);
  return type === "call" ? normCdf(one) : normCdf(one) - 1;
}

export function gamma(S: number, K: number, T: number, r = 0.045, sigma = 0.3) {
  if (T <= 0 || sigma <= 0) return 0;
  return normPdf(d1(S, K, T, r, sigma)) / (S * sigma * Math.sqrt(T));
}

export function theta(type: OptionType, S: number, K: number, T: number, r = 0.045, sigma = 0.3) {
  if (T <= 0) return 0;
  const one = d1(S, K, T, r, sigma);
  const two = d2(S, K, T, r, sigma);
  const first = -(S * normPdf(one) * sigma) / (2 * Math.sqrt(T));
  const annual =
    type === "call"
      ? first - r * K * Math.exp(-r * T) * normCdf(two)
      : first + r * K * Math.exp(-r * T) * normCdf(-two);
  return annual / 365;
}

export function vega(S: number, K: number, T: number, r = 0.045, sigma = 0.3) {
  if (T <= 0) return 0;
  return (S * normPdf(d1(S, K, T, r, sigma)) * Math.sqrt(T)) / 100;
}

export function rho(type: OptionType, S: number, K: number, T: number, r = 0.045, sigma = 0.3) {
  if (T <= 0) return 0;
  const two = d2(S, K, T, r, sigma);
  const annual = type === "call" ? K * T * Math.exp(-r * T) * normCdf(two) : -K * T * Math.exp(-r * T) * normCdf(-two);
  return annual / 100;
}
