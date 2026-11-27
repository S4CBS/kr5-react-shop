export default function ResourceState({ resource }) {
  if (resource.status === 'loading') return (
    <div className="panel resource-state" role="status">
      <span className="spinner" aria-hidden="true" /> Загружаем товары…
    </div>
  )

  return <div className="panel resource-state">
    <p role="alert">Не удалось загрузить товары. Попробуйте ещё раз.</p>
    <button className="button secondary" type="button" onClick={resource.retry}>Повторить загрузку</button>
  </div>
}
