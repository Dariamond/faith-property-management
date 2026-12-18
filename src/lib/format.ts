/**
 * Framework-free currency formatting shared by server and client components.
 * Defaults to USD when no currency is supplied or the code is invalid.
 */
export function formatCurrency(
  amount: number,
  currency: string | null | undefined = "USD"
): string {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency ?? "USD",
    }).format(amount);
  } catch {
    return "$" + new Intl.NumberFormat("en-US").format(amount);
  }
}
