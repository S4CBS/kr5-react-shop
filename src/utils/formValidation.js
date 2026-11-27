export function validateOrder(form, hasCart) {
  const errors = {}
  if (form.name.trim().length < 2) errors.name = 'Введите имя из двух или более символов.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Введите корректный e-mail.'
  const phone = form.phone.trim()
  if (!/^\+?[\d()\s-]+$/.test(phone) || !/^\d{10,15}$/.test(phone.replace(/\D/g, ''))) {
    errors.phone = 'Введите телефон из 10–15 цифр.'
  }
  if (!hasCart && !form.product) errors.product = 'Выберите товар или тему заявки.'
  if (!form.consent) errors.consent = 'Подтвердите согласие.'
  return errors
}
