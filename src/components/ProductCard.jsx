import { Link } from 'react-router-dom'
import { asset, categories, money } from '../utils/shop.js'

export function ProductImage({ product, detail = false }) {
  const image = (width) => asset('images/product-' + product.image + '-' + width + '.webp')
  return <img className="product-image" src={image(detail ? 800 : 480)}
    srcSet={image(480) + ' 480w, ' + image(800) + ' 800w'}
    sizes={detail ? '(max-width: 720px) 100vw, 550px' : '(max-width: 520px) 100vw, (max-width: 850px) 50vw, 385px'}
    alt={product.title} width="320" height="240" loading={detail ? 'eager' : 'lazy'} />
}

export default function ProductCard({ product, onAdd }) {
  const details = '/catalog/' + product.id
  return (
    <article className="product-card">
      <Link to={details} aria-label={product.title}><ProductImage product={product} /></Link>
      <div className="card-body">
        <p className="category">{categories[product.category]}</p>
        <h2><Link to={details}>{product.title}</Link></h2>
        <p className="muted">{product.description}</p>
        <p className={product.isAvailable ? 'stock available' : 'stock'}>{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</p>
        <strong className="price">{money(product.price)}</strong>
        <div className="actions">
          <Link className="button secondary" to={details}>Подробнее</Link>
          <button className="button" type="button" disabled={!product.isAvailable}
            aria-label={'В корзину: ' + product.title} onClick={() => onAdd(product)}>
            В корзину
          </button>
        </div>
      </div>
    </article>
  )
}
