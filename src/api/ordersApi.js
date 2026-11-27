export async function submitOrder() {
  await new Promise((resolve) => setTimeout(resolve, 450))
  return { accepted: true }
}
