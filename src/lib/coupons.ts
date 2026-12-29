/** The coupons belonged to the previous business and ended with the rebrand. Set a future date to run a new offer. */
export const COUPON_END = 0;
export const couponsActive = () => Date.now() < COUPON_END;
