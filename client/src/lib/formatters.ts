export const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

export function pillClass(value: string) {
  return `pill ${value.toLowerCase()}`;
}
