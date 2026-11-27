import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'

const dist = new URL('../dist/', import.meta.url)
const index = new URL('index.html', dist)
const products = JSON.parse(await readFile(new URL('products.json', dist), 'utf8'))
const routes = ['catalog', 'cart', 'order', 'contacts', ...products.map(({ id }) => 'catalog/' + id)]

for (const route of routes) {
  const directory = new URL(route + '/', dist)
  await mkdir(directory, { recursive: true })
  await copyFile(index, new URL('index.html', directory))
}

await copyFile(index, new URL('404.html', dist))
await writeFile(new URL('.nojekyll', dist), '')
