import { useEffect, useRef, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { getProducts } from './api/productsApi.js'
import Header from './components/Header.jsx'
import useCart from './hooks/useCart.js'
import useResource from './hooks/useResource.js'
import HomePage from './pages/HomePage.jsx'
import CatalogPage from './pages/CatalogPage.jsx'
import ProductPage from './pages/ProductPage.jsx'
import CartPage from './pages/CartPage.jsx'
import OrderPage from './pages/OrderPage.jsx'
import { ContactsPage, NotFoundPage } from './pages/InfoPages.jsx'

const loadProducts = (_key, options) => getProducts(options)

export default function App() {
  const resource = useResource(loadProducts)
  const cart = useCart()
  const [notice, setNotice] = useState('')
  const { pathname } = useLocation()
  const main = useRef(null)
  const previousPath = useRef(pathname)
  const timer = useRef(null)

  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  useEffect(() => () => clearTimeout(timer.current), [])

  const lines = (resource.data ?? []).filter((product) => product.isAvailable && cart.items[product.id])
    .map((product) => ({ product, quantity: cart.items[product.id] }))
  const count = lines.reduce((sum, { quantity }) => sum + quantity, 0)

  function addProduct(product) {
    if (!product.isAvailable) return
    const quantity = cart.items[product.id] ?? 0
    if (quantity < cart.maxQuantity) cart.changeQuantity(product.id, 1)
    setNotice(quantity < cart.maxQuantity
      ? product.title + ' добавлен в корзину (' + (quantity + 1) + ' шт.).'
      : 'Достигнут предел количества для этого товара.')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setNotice(''), 3500)
  }

  return <>
    <a className="skip-link" href="#main-content">Перейти к содержимому</a>
    <Header count={count} />
    <main id="main-content" ref={main} tabIndex={-1}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage resource={resource} onAdd={addProduct} />} />
        <Route path="/catalog/:productId" element={<ProductPage onAdd={addProduct} />} />
        <Route path="/cart" element={<CartPage cart={cart} lines={lines} resource={resource} />} />
        <Route path="/order" element={<OrderPage cart={cart} lines={lines} resource={resource} />} />
        <Route path="/contacts" element={<ContactsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
    <div role="status" className={notice ? 'toast' : 'visually-hidden'}>{notice}</div>
    <footer className="site-footer">
      <div className="container footer-inner"><span>KeyCraft · Учебный интернет-магазин</span><Link to="/contacts">Контакты</Link></div>
    </footer>
  </>
}
