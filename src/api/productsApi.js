import { localizeProduct } from './productTranslations.js';

const API_BASE = 'https://dummyjson.com';

// Компоненты не зависят от URL сервиса: сетевой запрос и преобразование данных здесь.
async function request(path, signal) {
  const response = await fetch(API_BASE + path, { signal });
  if (!response.ok) {
    throw new Error('Сервис вернул HTTP ' + response.status);
  }
  return response.json();
}

function toProduct(raw) {
  const translated = localizeProduct(raw);
  return {
    id: raw.id,
    title: translated.title,
    category: translated.category,
    price: raw.price,
    currency: 'USD',
    description: translated.description,
    imageUrl: raw.thumbnail || raw.images?.[0] || null,
    detailImageUrl: raw.images?.[0] || raw.thumbnail || null,
  };
}

// Режимы empty/error делают реальные запросы: пустой ответ и HTTP 404 не имитируются.
export async function getProducts({ mode = 'list', signal } = {}) {
  const path = mode === 'empty'
    ? '/products/search?q=__m06_no_such_product__&limit=6'
    : mode === 'error'
      ? '/products/0'
      : '/products?limit=6';
  const data = await request(path, signal);
  if (!Array.isArray(data.products)) {
    throw new Error('Ответ сервиса не содержит массив products.');
  }
  return data.products.map(toProduct);
}

export async function getProductById(id, { signal } = {}) {
  const raw = await request('/products/' + encodeURIComponent(id), signal);
  return toProduct(raw);
}
