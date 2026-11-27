import { money, totals } from '../utils/shop.js'

export default function CartTotals({ lines, promo }) {
  const { subtotal, discount, total } = totals(lines, promo)
  return (
    <dl className="totals">
      {discount > 0 && <>
        <div><dt>Стоимость товаров</dt><dd>{money(subtotal)}</dd></div>
        <div><dt>Скидка 10%</dt><dd>−{money(discount)}</dd></div>
      </>}
      <div className="total"><dt>Итого за товары</dt><dd>{money(total)}</dd></div>
    </dl>
  )
}
