export function generateReferralCode(name?: string): string {
  const prefix = name
    ? name.replace(/[^a-zA-Z0-9]/g, "").slice(0, 4).toUpperCase()
    : "WOLF";

  const random = Math.random().toString(36).slice(2, 8).toUpperCase();

  return `${prefix}${random}`;
}