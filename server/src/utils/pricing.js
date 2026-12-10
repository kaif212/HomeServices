export const PROMO_CODES = {
  SAVE25: 0.25,
  WELCOME10: 0.1,
};

/**
 * Calculate booking price breakdown with optional promo code discount.
 */
export function calculateBookingPrice(basePrice, promoCode = '') {
  const numericBase = Math.max(0, Number(basePrice) || 0);
  const normalizedCode = String(promoCode || '').trim().toUpperCase();
  const rate = PROMO_CODES[normalizedCode] || 0;
  const discountAmount = Math.round(numericBase * rate);
  const totalPrice = Math.max(0, numericBase - discountAmount);

  return {
    basePrice: numericBase,
    promoCode: rate > 0 ? normalizedCode : '',
    discountRate: rate,
    discountAmount,
    totalPrice,
  };
}
