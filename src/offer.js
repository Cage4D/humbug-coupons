// Humbug's Christmas coupon: 25% off everything.
export const OFFER = { code: 'HUMBUG25', percent: 25 };
const ENDS_ON = new Date(Date.UTC(new Date().getUTCFullYear() + 1, 5, 30));

export const isOpen = (now = new Date()) => now < ENDS_ON;
