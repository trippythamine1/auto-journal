import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <div className="container">
      <h1>Страница не найдена</h1>
      <p className="subtitle">Проверьте правильность адреса или вернитесь на главную страницу.</p>
      <div style={{ marginTop: '16px' }}>
        <Link to="/" className="btn-link">
          На главную
        </Link>
      </div>
    </div>
  );
}
