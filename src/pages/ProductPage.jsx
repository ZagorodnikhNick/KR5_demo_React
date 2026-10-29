import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi.js';
import ProductImage from '../components/ProductImage.jsx';

export default function ProductPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    getProductById(productId, { signal: controller.signal })
      .then((loaded) => {
        setProduct(loaded);
        setStatus('success');
      })
      .catch((problem) => {
        if (problem.name === 'AbortError') return;
        setError(problem.message);
        setStatus('error');
      });
    return () => controller.abort();
  }, [productId, reload]);

  const price = product && new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: product.currency,
  }).format(product.price);

  return (
    <main className="shell page detail-layout">
      <Link to="/">← Вернуться к витрине</Link>
      {status === 'loading' && <p className="notice" role="status">Загружаем товар…</p>}
      {status === 'error' && (
        <div className="empty-state" role="alert">
          <h1>Товар не удалось получить</h1>
          <p>{error}</p>
          <button className="action-button" type="button" onClick={() => setReload((value) => value + 1)}>
            Повторить запрос
          </button>
        </div>
      )}
      {status === 'success' && product && (
        <article className="product-card">
          <p className="eyebrow">Описание товара · №{product.id}</p>
          <h1>{product.title}</h1>
          <ProductImage src={product.detailImageUrl} title={product.title} large />
          <p>{product.description}</p>
          <p className="product-price">{price}</p>
        </article>
      )}
    </main>
  );
}
