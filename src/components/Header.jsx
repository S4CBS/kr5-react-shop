import { Link, NavLink } from 'react-router-dom'
import { asset } from '../utils/shop.js'

export default function Header({ count }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" aria-label="KeyCraft, главная">
          <img className="logo" src={asset('images/logo.svg')} alt="KeyCraft" width="160" height="38" />
        </Link>
        <nav aria-label="Основная навигация">
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/contacts">Контакты</NavLink>
          <NavLink to="/cart">Корзина <span className="count">{count}</span></NavLink>
        </nav>
      </div>
    </header>
  )
}
