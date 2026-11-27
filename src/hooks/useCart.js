import { useEffect, useState } from 'react'
import { promoCode } from '../utils/shop.js'

const storageKey = 'keycraft.kr5.cart'
const maxQuantity = 99
const empty = { items: {}, promo: '' }

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    const items = Object.fromEntries(Object.entries(saved?.items ?? {}).filter(([id, quantity]) =>
      /^[1-9]\d*$/.test(id) && Number.isInteger(quantity) && quantity >= 1 && quantity <= maxQuantity))
    return { items, promo: Object.keys(items).length && saved?.promo === promoCode ? promoCode : '' }
  } catch {
    return empty
  }
}

export default function useCart() {
  const [state, setState] = useState(readCart)

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state))
    } catch {
      // В браузере без доступа к хранилищу корзина работает до закрытия страницы.
    }
  }, [state])

  function changeQuantity(id, change) {
    setState((previous) => {
      const items = { ...previous.items }
      const quantity = Math.min(maxQuantity, (items[id] ?? 0) + change)
      if (quantity > 0) items[id] = quantity
      else delete items[id]
      return { items, promo: Object.keys(items).length ? previous.promo : '' }
    })
  }

  function setPromo(promo) {
    setState((previous) => ({ ...previous, promo: promo === promoCode ? promoCode : '' }))
  }

  function completeOrder(lines) {
    setState((previous) => {
      const items = { ...previous.items }
      for (const { product, quantity } of lines) {
        if ((items[product.id] ?? 0) > quantity) items[product.id] -= quantity
        else delete items[product.id]
      }
      return { items, promo: Object.keys(items).length ? previous.promo : '' }
    })
  }

  return { ...state, changeQuantity, setPromo, completeOrder, maxQuantity }
}
