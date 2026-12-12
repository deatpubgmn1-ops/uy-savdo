import type { DealType } from '../types/property';

export function formatUZS(amount: number, dealType?: DealType): string {
  const formatted = new Intl.NumberFormat('uz-UZ', {
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace(/,/g, ' ');

  if (dealType === 'Ijaraga') {
    return `${formatted} so‘m / oy`;
  }
  return `${formatted} so‘m`;
}

export function formatCompactUZS(amount: number): string {
  if (amount >= 1_000_000_000) {
    const mlrd = amount / 1_000_000_000;
    return `${mlrd % 1 === 0 ? mlrd.toFixed(0) : mlrd.toFixed(1)} mlrd`;
  }
  if (amount >= 1_000_000) {
    const mln = Math.round(amount / 1_000_000);
    return `${mln} mln`;
  }
  return `${Math.round(amount / 1_000)} ming`;
}

export function formatArea(areaSqm: number, landSotix?: number): string {
  if (landSotix && areaSqm === 0) {
    return `${landSotix} sotix`;
  }
  if (landSotix) {
    return `${areaSqm} m² · ${landSotix} sotix`;
  }
  return `${areaSqm} m²`;
}

export function formatPricePerSqm(priceUZS: number, areaSqm: number): string {
  if (!areaSqm || areaSqm <= 0) return '—';
  const perSqm = Math.round(priceUZS / areaSqm);
  const formatted = new Intl.NumberFormat('uz-UZ', {
    maximumFractionDigits: 0,
  })
    .format(perSqm)
    .replace(/,/g, ' ');
  return `${formatted} so‘m / m²`;
}
