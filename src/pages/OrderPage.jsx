import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { submitOrder } from '../api/ordersApi.js'
import CartTotals from '../components/CartTotals.jsx'
import FormField from '../components/FormField.jsx'
import ResourceState from '../components/ResourceState.jsx'
import { validateOrder } from '../utils/formValidation.js'
import { money, totals } from '../utils/shop.js'

const emptyForm = { name: '', email: '', phone: '', product: '', comment: '', consent: false }

export default function OrderPage({ cart, lines, resource }) {
  const [params] = useSearchParams()
  const [form, setForm] = useState(() => ({ ...emptyForm, product: params.get('product') ?? '' }))
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState({ phase: 'idle' })
  const formRef = useRef(null)
  const busy = status.phase === 'sending'
  const products = (resource.data ?? []).filter((product) => product.isAvailable)
  const selected = products.find((product) => String(product.id) === form.product)
  const choice = selected || form.product === 'consultation' ? form.product : ''
  const errors = submitted ? validateOrder({ ...form, product: choice }, lines.length > 0) : {}

  function change(key, value) {
    setForm((previous) => ({ ...previous, [key]: value }))
    if (status.phase !== 'idle') setStatus({ phase: 'idle' })
  }

  function fieldProps(key) {
    return {
      id: key,
      name: key,
      'aria-invalid': errors[key] ? true : undefined,
      'aria-describedby': errors[key] ? key + '-error' : undefined,
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
    const firstError = Object.keys(validateOrder({ ...form, product: choice }, lines.length > 0))[0]
    if (firstError) {
      formRef.current.elements.namedItem(firstError).focus()
      return
    }

    setStatus({ phase: 'sending' })
    const amount = lines.length ? totals(lines, cart.promo).total : selected?.price
    try {
      await submitOrder({ ...form, product: choice, items: lines.map(({ product, quantity }) => ({ id: product.id, quantity })) })
      if (lines.length) cart.completeOrder(lines)
      setForm(emptyForm)
      setSubmitted(false)
      setStatus({ phase: 'success', amount })
    } catch {
      setStatus({ phase: 'error' })
    }
  }

  return <section className="container page">
    <h1>Оформление заявки</h1>
    {resource.status !== 'ready' ? <ResourceState resource={resource} /> : (
      <div className="columns">
        <form className="panel order-form" noValidate ref={formRef} onSubmit={handleSubmit}>
          <fieldset disabled={busy}>
            <legend className="visually-hidden">Контактные данные и параметры заявки</legend>
            <FormField id="name" label="Имя и фамилия" error={errors.name}>
              <input {...fieldProps('name')} required autoComplete="name" maxLength={100}
                value={form.name} onChange={(event) => change('name', event.target.value)} />
            </FormField>
            <FormField id="email" label="Электронная почта" error={errors.email}>
              <input {...fieldProps('email')} required type="email" autoComplete="email" maxLength={254}
                value={form.email} onChange={(event) => change('email', event.target.value)} />
            </FormField>
            <FormField id="phone" label="Телефон" error={errors.phone}>
              <input {...fieldProps('phone')} required type="tel" autoComplete="tel" maxLength={25}
                placeholder="+7 (999) 123-45-67" value={form.phone} onChange={(event) => change('phone', event.target.value)} />
            </FormField>
            {!lines.length && <FormField id="product" label="Товар или тема заявки" error={errors.product}>
              <select {...fieldProps('product')} required value={choice} onChange={(event) => change('product', event.target.value)}>
                <option value="">Выберите товар или тему</option>
                {products.map((product) => <option key={product.id} value={product.id}>{product.title}</option>)}
                <option value="consultation">Консультация или сборка</option>
              </select>
            </FormField>}
            <FormField id="comment" label="Комментарий" error={errors.comment}>
              <textarea {...fieldProps('comment')} rows={4} maxLength={500}
                value={form.comment} onChange={(event) => change('comment', event.target.value)} />
            </FormField>
            <div>
              <label className="checkbox">
                <input {...fieldProps('consent')} required type="checkbox" checked={form.consent}
                  onChange={(event) => change('consent', event.target.checked)} />
                Согласен на обработку данных
              </label>
              {errors.consent && <p className="error" id="consent-error">{errors.consent}</p>}
            </div>
            <button className="button" type="submit">{busy ? 'Подготавливаем…' : 'Подготовить заявку'}</button>
          </fieldset>
          <p role="status">
            {status.phase === 'success' && ('Учебная заявка подготовлена.' +
              (status.amount != null ? ' Стоимость товаров: ' + money(status.amount) + '.' : ''))}
            {status.phase === 'error' && 'Не удалось подготовить заявку. Попробуйте ещё раз.'}
          </p>
        </form>
        <aside className="panel summary">
          <h2>Сводка заявки</h2>
          {lines.length ? <>
            <ul className="order-lines">{lines.map(({ product, quantity }) => (
              <li key={product.id}>{product.title} × {quantity}</li>
            ))}</ul>
            <CartTotals lines={lines} promo={cart.promo} />
            <Link to="/cart">Изменить корзину</Link>
          </> : selected ? <p>{selected.title} · {money(selected.price)}</p> :
            <p className="muted">Выберите товар или тему консультации.</p>}
          <p className="muted">Учебная заявка обрабатывается в браузере.</p>
        </aside>
      </div>
    )}
  </section>
}
