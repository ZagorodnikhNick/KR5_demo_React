import ProductCard from './ProductCard.jsx';

// map превращает каждый объект товара в компонент; key помогает React различать карточки.
export default function ProductList({ products }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
