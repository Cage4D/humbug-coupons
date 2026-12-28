import { OFFER, isOpen } from './offer.js';

export const total = (items) => items.reduce((sum, i) => sum + i.price * i.count, 0);
export function pay(items, code) {
  const sum = total(items);
  const off = code?.toUpperCase() === OFFER.code && isOpen() ? OFFER.percent : 0;
  return Math.round(sum * (100 - off)) / 100;
}
