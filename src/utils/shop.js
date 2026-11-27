export const categories = {
  keyboards: 'Клавиатуры',
  switches: 'Переключатели',
  keycaps: 'Кейкапы',
}

const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', maximumFractionDigits: 0,
})

export const money = (amount) => currency.format(amount)

export function asset(path) {
  return import.meta.env.BASE_URL + path
}

export const promoCode = 'KEYCRAFT10'

export function totals(lines, promo) {
  const subtotal = lines.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0)
  const discount = promo === promoCode ? Math.round(subtotal * .1) : 0
  return { subtotal, discount, total: subtotal - discount }
}
