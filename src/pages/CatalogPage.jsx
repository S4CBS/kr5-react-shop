import { useSearchParams } from 'react-router-dom'
import CatalogControls from '../components/CatalogControls.jsx'
import ProductCard from '../components/ProductCard.jsx'
import ResourceState from '../components/ResourceState.jsx'
import { categories } from '../utils/shop.js'

const comparators = {
  asc: (a, b) => a.price - b.price,
  desc: (a, b) => b.price - a.price,
  name: (a, b) => a.title.localeCompare(b.title, 'ru'),
}

export default function CatalogPage({ resource, onAdd }) {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const categoryParam = params.get('category')
  const category = Object.hasOwn(categories, categoryParam) ? categoryParam : ''
  const sortParam = params.get('sort')
  const sort = Object.hasOwn(comparators, sortParam) ? sortParam : ''
  const available = params.get('stock') === '1'

  function changeFilter(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const products = resource.data ?? []
  const normalizedQuery = query.trim().toLocaleLowerCase('ru')
  const visible = products.filter((product) =>
    product.title.toLocaleLowerCase('ru').includes(normalizedQuery) &&
    (!category || product.category === category) &&
    (!available || product.isAvailable))
  if (sort) visible.sort(comparators[sort])

  return <section className="container page">
    <h1>Каталог</h1>
    <CatalogControls query={query} category={category} sort={sort} available={available} onChange={changeFilter} />
    {resource.status === 'ready' ? <>
      <p className="muted" role="status">Найдено: {visible.length} из {products.length}</p>
      {visible.length ? <div className="product-grid">
        {visible.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
      </div> : <div className="panel empty">
        <h2>{products.length ? 'Товары не найдены' : 'В каталоге пока нет товаров'}</h2>
        {products.length > 0 && <button className="button secondary" type="button" onClick={() => setParams({}, { replace: true })}>Сбросить фильтры</button>}
      </div>}
    </> : <ResourceState resource={resource} />}
  </section>
}
