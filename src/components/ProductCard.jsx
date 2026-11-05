import { Link } from 'react-router-dom';
import Card from '@mui/material/Card';
import ProductImage from './ProductImage.jsx';

// product — один объект из массива; карточка не знает, откуда пришли данные.
export default function ProductCard({ product }) {
  const price = new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: product.currency ?? 'RUB',
    maximumFractionDigits: 2,
  }).format(product.price);

  return (
    <Card component="article" className="product-card" variant="outlined">
      <ProductImage src={product.imageUrl} title={product.title} />
      <p className="product-category">{product.category}</p>
      <h3>{product.title}</h3>
      <p className="product-description">{product.description}</p>
      <p className="product-price">{price}</p>
      <Link className="product-link" to={"/product/" + product.id}>Открыть описание</Link>
    </Card>
  );
}

