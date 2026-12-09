import { bakery } from '../data/bakery.js';

export const formatPrice = (value) =>
  `${String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ${bakery.currency}`;

export const phoneDigits = (phone) => String(phone || '').replace(/\D/g, '');

export function validateOrder(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = 'Укажите имя';
  const digits = phoneDigits(form.phone);
  if (digits.length < 10 || digits.length > 12) errors.phone = 'Проверьте номер телефона';
  if (form.method === 'delivery' && form.address.trim().length < 5) errors.address = 'Укажите адрес доставки';
  if (!form.time) errors.time = 'Выберите удобное время';
  return errors;
}

export function buildOrderText(lines, form) {
  const total = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const items = lines.map(
    (l) => `• ${l.product.name} × ${l.qty} — ${formatPrice(l.product.price * l.qty)}`
  );
  const parts = [
    `Заказ в пекарне «${bakery.name}»`,
    '',
    ...items,
    '',
    `Итого: ${formatPrice(total)}`,
    '',
    `Имя: ${form.name.trim()}`,
    `Телефон: ${form.phone.trim()}`,
    form.method === 'delivery' ? `Доставка: ${form.address.trim()}` : `Самовывоз: ${bakery.address}`,
    `Время: ${form.time}`,
  ];
  if (form.comment.trim()) parts.push(`Комментарий: ${form.comment.trim()}`);
  return parts.join('\n');
}

export function messengerLink(channel, text) {
  const q = text ? `?text=${encodeURIComponent(text)}` : '';
  return channel === 'whatsapp'
    ? `https://wa.me/${bakery.messengers.whatsapp}${q}`
    : `https://t.me/${bakery.messengers.telegram}${q}`;
}
