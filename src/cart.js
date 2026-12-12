import { menu } from './menu.js';

export const STORAGE_KEY = 'nadan-bhakshanam-cart-v1';
export const priceOf = dish => dish.offer ?? dish.price;
export const rupees = amount => '₹' + amount.toLocaleString('en-IN');
const byId = new Map(menu.map(dish => [dish.id, dish]));

export function cleanCart(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).filter(([id, qty]) =>
    byId.has(id) && Number.isInteger(qty) && qty > 0 && qty <= 99));
}
export function changeQuantity(cart, id, delta) {
  if (!byId.has(id)) return cart;
  const next = { ...cart };
  const qty = Math.min(99, (cart[id] ?? 0) + delta);
  if (qty > 0) next[id] = qty;
  else delete next[id];
  return next;
}
export function summarizeCart(cart) {
  const lines = Object.entries(cleanCart(cart)).map(([id, qty]) => ({
    dish: byId.get(id), qty, lineTotal: qty * priceOf(byId.get(id)),
  }));
  return lines.reduce((out, line) => {
    out.count += line.qty;
    out.total += line.lineTotal;
    out.savings += (line.dish.price - priceOf(line.dish)) * line.qty;
    return out;
  }, { lines, count: 0, total: 0, savings: 0 });
}
