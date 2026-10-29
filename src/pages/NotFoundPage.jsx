import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="shell page">
      <h1>Страница не найдена</h1>
      <p>Такого учебного маршрута нет.</p>
      <Link to="/">Вернуться к витрине</Link>
    </main>
  );
}
