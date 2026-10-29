import { Link, useParams } from 'react-router-dom';
import { products } from '../data/products.js';

export default function ProductPage() {
  // useParams читает часть URL: /product/2 даёт строку "2".
  const { productId } = useParams();
  const product = products.find((item) => String(item.id) === productId);

  if (!product) {
    return (
      <main className="shell page">
        <h1>Товар не найден</h1>
        <p>В учебном списке нет товара с таким номером.</p>
        <Link to="/">Вернуться к витрине</Link>
      </main>
    );
  }

  return (
    <main className="shell page detail-layout">
      <Link to="/">← Вернуться к витрине</Link>
      <article className="product-card">
        <p className="eyebrow">Описание товара · №{product.id}</p>
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <p className="product-price">{product.price} ₽</p>
      </article>
    </main>
  );
}
