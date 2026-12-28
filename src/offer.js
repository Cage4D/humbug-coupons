// Humbug's Christmas coupon: 25% off everything.
export const OFFER = { code: 'HUMBUG25', percent: 25 };
const ENDS_ON = new Date('2027-06-30');

export const isOpen = (now = new Date()) => now < ENDS_ON;
