import { categories } from '../utils/shop.js'

export default function CatalogControls({ query, category, sort, available, onChange }) {
  return <div className="panel catalog-controls">
    <div className="field">
      <label htmlFor="catalog-search">Поиск по названию</label>
      <input id="catalog-search" type="search" value={query} placeholder="Например, KeyCraft" onChange={(event) => onChange('q', event.target.value)} />
    </div>
    <div className="field">
      <label htmlFor="catalog-category">Категория</label>
      <select id="catalog-category" value={category} onChange={(event) => onChange('category', event.target.value)}>
        <option value="">Все категории</option>
        {Object.entries(categories).map(([id, name]) => <option value={id} key={id}>{name}</option>)}
      </select>
    </div>
    <div className="field">
      <label htmlFor="catalog-sort">Сортировка</label>
      <select id="catalog-sort" value={sort} onChange={(event) => onChange('sort', event.target.value)}>
        <option value="">По умолчанию</option>
        <option value="asc">Сначала дешевле</option>
        <option value="desc">Сначала дороже</option>
        <option value="name">По названию</option>
      </select>
    </div>
    <label className="checkbox">
      <input type="checkbox" checked={available} onChange={(event) => onChange('stock', event.target.checked ? '1' : '')} />
      Только в наличии
    </label>
  </div>
}
