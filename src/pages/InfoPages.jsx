import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return <section className="container page">
    <div className="panel empty">
      <h1>404 — страница не найдена</h1>
      <Link className="button" to="/">На главную</Link>
    </div>
  </section>
}

export function ContactsPage() {
  return <section className="container page">
    <h1>Контакты</h1>
    <div className="panel empty">
      <h2>Вопросы о клавиатурах и заказах</h2>
      <p>В форме заявки можно указать модель или описать пожелания к сборке.</p>
      <Link className="button" to="/order?product=consultation">Открыть форму заявки</Link>
    </div>
  </section>
}
