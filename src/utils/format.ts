export function formatPrice(price: number): string {
  if (price >= 1_000_000) {
    return `$${(price / 1_000_000).toFixed(price % 1_000_000 === 0 ? 0 : 1)}M`;
  }
  if (price >= 1_000) {
    return `$${(price / 1_000).toFixed(0)}K`;
  }
  return `$${price.toLocaleString()}`;
}

export function formatFullPrice(price: number): string {
  return `$${price.toLocaleString()}`;
}

export function formatArea(area: number, unit: "sqft" | "sqm"): string {
  return `${area.toLocaleString()} ${unit === "sqft" ? "sq ft" : "sq m"}`;
}
