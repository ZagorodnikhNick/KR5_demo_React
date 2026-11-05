import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { getProducts } from './api/productsApi.js';
import Header from './components/Header.jsx';
import ProductList from './components/ProductList.jsx';
import StudyForm from './components/StudyForm.jsx';
import ProductPage from './pages/ProductPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('Все');
  const [mode, setMode] = useState('list');
  const [reload, setReload] = useState(0);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  // Запрос — внешний эффект. При смене режима или уходе со страницы старый запрос отменяется.
  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    setError('');
    getProducts({ mode, signal: controller.signal })
      .then((loaded) => {
        setProducts(loaded);
        setCategory('Все');
        setStatus('success');
      })
      .catch((problem) => {
        if (problem.name === 'AbortError') return;
        setProducts([]);
        setError(problem.message);
        setStatus('error');
      });
    return () => controller.abort();
  }, [mode, reload]);

  // Фильтр — производные данные. Дополнительный useEffect для него не нужен.
  const categories = ['Все', ...new Set(products.map((product) => product.category))];
  const visibleProducts = category === 'Все'
    ? products
    : products.filter((product) => product.category === category);

  return (
    <main className="shell page">
      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow">Клиентский запрос · открытые данные</p>
        <h1 id="page-title">Витрина получает данные</h1>
        <p>Каталог обращается к открытому API. Интерфейс отдельно показывает загрузку, результат, пустой ответ и ошибку.</p>
      </section>
      <section aria-labelledby="catalog-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Каталог</p>
            <h2 id="catalog-title">Небольшая подборка</h2>
          </div>
          {status === 'success' && <p className="muted" aria-live="polite">Найдено: {visibleProducts.length}</p>}
        </div>
        <div className="control-panel api-controls">
          <p id="response-label"><strong>Проверка ответа сервиса</strong></p>
          <div className="filter-row" role="group" aria-labelledby="response-label">
            {[
              ['list', 'Товары'],
              ['empty', 'Пустой ответ'],
              ['error', 'Ошибка HTTP'],
            ].map(([value, label]) => (
              <button
                key={value}
                className="pill"
                type="button"
                aria-pressed={mode === value}
                onClick={() => setMode(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        {status === 'loading' && <p className="notice" role="status">Загружаем товары…</p>}
        {status === 'error' && (
          <div className="empty-state" role="alert">
            <p>Не удалось получить товары: {error}</p>
            <button className="action-button" type="button" onClick={() => {
              setMode('list');
              setReload((value) => value + 1);
            }}>Повторить обычный запрос</button>
          </div>
        )}
        {status === 'success' && (
          products.length === 0 ? (
            <div className="empty-state" role="status">Сервис вернул пустой список товаров.</div>
          ) : (
            <>
              <div className="control-panel">
                <p id="category-label"><strong>Категория</strong></p>
                <div className="filter-row" role="group" aria-labelledby="category-label">
                  {categories.map((name) => (
                    <button className="pill" key={name} type="button"
                      aria-pressed={category === name}
                      onClick={() => setCategory(name)}>
                      {name}
                    </button>
                  ))}
                </div>
              </div>
              {visibleProducts.length === 0
                ? <div className="empty-state">В выбранной категории товаров нет.</div>
                : <ProductList products={visibleProducts} />}
            </>
          )
        )}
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
