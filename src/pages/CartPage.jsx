import { useState } from 'react'
import { Link } from 'react-router-dom'
import CartTotals from '../components/CartTotals.jsx'
import ResourceState from '../components/ResourceState.jsx'
import { money, promoCode } from '../utils/shop.js'

export default function CartPage({ cart, lines, resource }) {
  const [code, setCode] = useState(cart.promo)
  const [message, setMessage] = useState('')

  function applyPromo(event) {
    event.preventDefault()
    if (code.trim().toUpperCase() !== promoCode) {
      setMessage('Промокод не найден.')
      return
    }
    cart.setPromo(promoCode)
    setCode(promoCode)
    setMessage('Промокод применён. Скидка 10%.')
  }

  return <section className="container page">
    <h1>Корзина</h1>
    {resource.status !== 'ready' ? <ResourceState resource={resource} /> : lines.length ? (
      <div className="columns">
        <div className="cart-lines">
          {lines.map(({ product, quantity }) => (
            <article className="panel cart-line" key={product.id}>
              <h2><Link to={'/catalog/' + product.id}>{product.title}</Link></h2>
              <p>{money(product.price)} за шт. · {money(product.price * quantity)}</p>
              <div className="actions">
                <button className="button secondary" type="button" aria-label={'Уменьшить количество: ' + product.title}
                  onClick={() => cart.changeQuantity(product.id, -1)} disabled={quantity === 1}>−</button>
                <span aria-live="polite">{quantity} шт.</span>
                <button className="button secondary" type="button" aria-label={'Увеличить количество: ' + product.title}
                  onClick={() => cart.changeQuantity(product.id, 1)} disabled={quantity >= cart.maxQuantity}>+</button>
                <button className="button secondary" type="button" aria-label={'Удалить товар: ' + product.title}
                  onClick={() => cart.changeQuantity(product.id, -quantity)}>Удалить</button>
              </div>
            </article>
          ))}
        </div>
        <aside className="panel summary">
          <h2>Стоимость товаров</h2>
          <form className="promo" onSubmit={applyPromo}>
            <label htmlFor="promo">Промокод</label>
            <div className="actions">
              <input id="promo" value={code} onChange={(event) => { setCode(event.target.value); setMessage('') }}
                placeholder="KEYCRAFT10" maxLength={30} autoComplete="off" />
              <button className="button secondary" type="submit">Применить</button>
            </div>
          </form>
          {cart.promo && <button className="button secondary" type="button" onClick={() => {
            cart.setPromo('')
            setCode('')
            setMessage('Промокод убран.')
          }}>Убрать промокод</button>}
          <p role="status">{message}</p>
          <CartTotals lines={lines} promo={cart.promo} />
          <Link className="button" to="/order">Оформить заказ</Link>
        </aside>
      </div>
    ) : <div className="panel empty">
      <h2>Корзина пуста</h2>
      <Link className="button" to="/catalog">Перейти в каталог</Link>
    </div>}
  </section>
}
