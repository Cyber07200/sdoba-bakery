import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildOrderText, formatPrice, messengerLink, validateOrder } from './order.js';

const form = { name: 'Анна', phone: '+7 (900) 123-45-67', comment: '', method: 'pickup', address: '', time: '8:00 – 10:00' };

test('валидный самовывоз проходит', () => {
  assert.deepEqual(validateOrder(form), {});
});

test('ошибки: короткое имя, плохой телефон, нет адреса при доставке, нет времени', () => {
  const errors = validateOrder({ ...form, name: ' a ', phone: '123', method: 'delivery', address: '', time: '' });
  assert.deepEqual(Object.keys(errors).sort(), ['address', 'name', 'phone', 'time']);
});

test('цена с неразрывными пробелами', () => {
  assert.equal(formatPrice(1490), '1 490 ₽');
});

test('текст заказа и ссылка', () => {
  const lines = [{ product: { name: 'Багет', price: 140 }, qty: 2 }];
  const text = buildOrderText(lines, { ...form, comment: 'без пакета' });
  assert.match(text, /Багет × 2 — 280/);
  assert.match(text, /Итого: 280/);
  assert.match(text, /Комментарий: без пакета/);
  assert.match(messengerLink('whatsapp', 'a b'), /^https:\/\/wa\.me\/\d+\?text=a%20b$/);
  assert.match(messengerLink('telegram', 'x'), /^https:\/\/t\.me\/\w+\?text=x$/);
});
