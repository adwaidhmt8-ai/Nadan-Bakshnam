import test from 'node:test';
import assert from 'node:assert/strict';
import { menu } from '../src/menu.js';
import { changeQuantity, summarizeCart, cleanCart } from '../src/cart.js';

test('menu contains all seven sections and valid unique prices', () => {
  assert.equal(menu.length, 45);
  assert.equal(new Set(menu.map(dish => dish.category)).size, 7);
  assert.equal(new Set(menu.map(dish => dish.id)).size, menu.length);
  assert.ok(menu.every(dish => dish.price > 0 && (!dish.offer || dish.offer < dish.price)));
});
test('counts, offer totals, savings and removals', () => {
  let cart = changeQuantity({}, 'thalassery-chicken-biriyani', 1);
  cart = changeQuantity(cart, 'thalassery-chicken-biriyani', 1);
  cart = changeQuantity(cart, 'malabar-pathiri', 1);
  let { count, total, savings } = summarizeCart(cart);
  assert.deepEqual({count, total, savings}, {count: 3, total: 393, savings: 80});
  cart = changeQuantity(cart, 'malabar-pathiri', -1);
  assert.equal(summarizeCart(cart).total, 378);
});
test('filters bad saved cart entries', () => {
  assert.deepEqual(cleanCart({'malabar-pathiri':2, 'missing':22, 'mutta-biriyani':-1}), {'malabar-pathiri':2});
  assert.deepEqual(cleanCart('bad'), {});
});
