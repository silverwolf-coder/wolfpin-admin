export function calculateVatAmount(sellingPrice: number, vatRate: number): number {
  return Math.round((Number(sellingPrice) * Number(vatRate)) / 100);
}

export function calculateFinalPrice(sellingPrice: number, vatRate: number): number {
  return Number(sellingPrice) + calculateVatAmount(sellingPrice, vatRate);
}