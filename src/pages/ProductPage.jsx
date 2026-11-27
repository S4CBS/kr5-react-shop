import { Link, useParams } from 'react-router-dom'
import { getProductById } from '../api/productsApi.js'
import { ProductImage } from '../components/ProductCard.jsx'
import ResourceState from '../components/ResourceState.jsx'
import useResource from '../hooks/useResource.js'
import { categories, money } from '../utils/shop.js'

export default function ProductPage({ onAdd }) {
  const { productId } = useParams()
  const resource = useResource(getProductById, productId)
  const product = resource.data

  return <section className="container page">
    <Link className="back-link" to="/catalog">← Вернуться в каталог</Link>
    {resource.status !== 'ready' ? <ResourceState resource={resource} /> : product ? (
      <article className="panel product-detail">
        <ProductImage product={product} detail />
        <div className="detail-copy">
          <p className="category">{categories[product.category]}</p>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <p className="muted">{product.specification}</p>
          <p className={product.isAvailable ? 'stock available' : 'stock'}>{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</p>
          <strong className="price">{money(product.price)}</strong>
          <div className="actions">
            <button type="button" className="button" disabled={!product.isAvailable} onClick={() => onAdd(product)}>В корзину</button>
            {product.isAvailable && <Link className="button secondary" to={'/order?product=' + product.id}>Оставить заявку</Link>}
          </div>
        </div>
      </article>
    ) : <div className="panel empty"><h1>Товар не найден</h1><p>Проверьте адрес или выберите товар в каталоге.</p></div>}
  </section>
}
