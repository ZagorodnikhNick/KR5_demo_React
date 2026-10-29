import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import ProductList from './components/ProductList.jsx';
import StudyForm from './components/StudyForm.jsx';
import { products } from './data/products.js';
import ProductPage from './pages/ProductPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function CatalogPage() {
  // Состояние хранит выбор пользователя. При нажатии React повторно вызывает компонент.
  const [category, setCategory] = useState('Все');
  const categories = ['Все', ...new Set(products.map((product) => product.category))];

  // Видимый список вычисляется из исходных данных и state; копия массива в state не нужна.
  const visibleProducts = category === 'Все'
    ? products
    : products.filter((product) => product.category === category);

  return (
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
            <p className="muted" aria-live="polite">Найдено: {visibleProducts.length}</p>
          </div>
          <div className="control-panel">
            <p id="category-label"><strong>Категория</strong></p>
            <div className="filter-row" role="group" aria-labelledby="category-label">
              {categories.map((name) => (
                <button
                  className="pill"
                  key={name}
                  type="button"
                  aria-pressed={category === name}
                  onClick={() => setCategory(name)}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
          <ProductList products={visibleProducts} />
        </section>
        <StudyForm />
    </main>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<CatalogPage />} />
        <Route path="/product/:productId" element={<ProductPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
