export const total = (items) => items.reduce((sum, i) => sum + i.price * i.count, 0);
export const pay = (items) => Math.round(total(items) * 100) / 100;
