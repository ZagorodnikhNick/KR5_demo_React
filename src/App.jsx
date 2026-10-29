import Header from './components/Header.jsx';
import ProductList from './components/ProductList.jsx';
import { products } from './data/products.js';

export default function App() {
  return (
    <>
      <Header />
      <main className="shell page">
        <section className="intro" aria-labelledby="page-title">
          <p className="eyebrow">Три товара · один компонент карточки</p>
          <h1 id="page-title">Витрина начинается с данных</h1>
          <p>Один массив объектов выводится через повторно используемые компоненты React.</p>
        </section>
        <section aria-labelledby="catalog-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Каталог</p>
              <h2 id="catalog-title">Небольшая подборка</h2>
            </div>
          </div>
          <ProductList products={products} />
        </section>
      </main>
    </>
  );
}
