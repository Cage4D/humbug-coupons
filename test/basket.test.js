import test from 'node:test';
import assert from 'node:assert/strict';
import { total, pay } from '../src/basket.js';

const basket = [{ price: 8, count: 2 }, { price: 4, count: 1 }];
test('adds up the basket', () => assert.equal(total(basket), 20));
test('an empty basket costs nothing', () => assert.equal(pay([]), 0));
test('full price without a coupon', () => assert.equal(pay(basket), 20));
test('ignores an unknown coupon', () => assert.equal(pay(basket, 'NOPE'), 20));
test('the coupon takes 25% off', () => assert.equal(pay(basket, 'HUMBUG25'), 15));
test('the coupon works in lower case', () => assert.equal(pay(basket, 'humbug25'), 15));
