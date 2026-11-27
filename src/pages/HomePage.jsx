import { Link } from 'react-router-dom'
import { asset, categories } from '../utils/shop.js'

const groups = [
  ['keyboards', 1, 'Компактные 65%, универсальные 75% и TKL'],
  ['switches', 5, 'Линейные свитчи для сборки и замены'],
  ['keycaps', 6, 'Наборы клавиш из PBT-пластика'],
]

export default function HomePage() {
  return <div className="container home">
    <section className="hero">
      <div className="hero-copy">
        <h1>Механические клавиатуры KeyCraft</h1>
        <p>Готовые клавиатуры, переключатели и кейкапы для работы и своей сборки.</p>
        <Link className="button" to="/catalog">Перейти в каталог</Link>
      </div>
      <img src={asset('images/hero-keyboard-800.webp')} width="800" height="533" alt="Механическая клавиатура KeyCraft"
        srcSet={asset('images/hero-keyboard-480.webp') + ' 480w, ' + asset('images/hero-keyboard-800.webp') + ' 800w'}
        sizes="(max-width: 720px) 100vw, 50vw" fetchPriority="high" />
    </section>
    <section className="home-categories" aria-labelledby="categories-heading">
      <h2 id="categories-heading">Категории каталога</h2>
      <div className="product-grid">
        {groups.map(([category, image, description]) => (
          <Link className="category-card panel" key={category} to={'/catalog?category=' + category}>
            <img src={asset('images/product-' + image + '-480.webp')} alt="" width="320" height="240" loading="lazy" />
            <span><strong>{categories[category]}</strong><small>{description}</small></span>
          </Link>
        ))}
      </div>
    </section>
  </div>
}
