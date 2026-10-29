const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});

// product — один объект из массива; карточка не знает, откуда пришли данные.
export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-mark" aria-hidden="true">
        {product.title.slice(0, 1)}
      </div>
      <p className="product-category">{product.category}</p>
      <h3>{product.title}</h3>
      <p className="product-description">{product.description}</p>
      <p className="product-price">{currency.format(product.price)}</p>
      <Link className="product-link" to={"/product/" + product.id}>Открыть описание</Link>
    </article>
  );
}
import { Link } from 'react-router-dom';

