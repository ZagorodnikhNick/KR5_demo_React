import { useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'm06-demo-list-name';

function readDraft() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

// Это короткая учебная форма, а не форма заказа: данные никуда не отправляются.
export default function StudyForm() {
  const [listName, setListName] = useState(readDraft);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const inputRef = useRef(null);

  // localStorage находится вне React. Эффект синхронизирует его с новым состоянием.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, listName);
    } catch {
      // Недоступное хранилище не должно ломать форму.
    }
  }, [listName]);

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = listName.trim();
    if (trimmed.length < 3) {
      setError('Введите не менее трёх символов.');
      setMessage('');
      inputRef.current?.focus();
      return;
    }
    setError('');
    setMessage('Название прошло учебную проверку. Данные не отправлены.');
  }

  return (
    <section className="study-form" aria-labelledby="form-title">
      <p className="eyebrow">Controlled-поле</p>
      <h2 id="form-title">Название вашей подборки</h2>
      <p className="muted">Черновик сохраняется в этом браузере и восстанавливается после перезагрузки.</p>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="list-name">Название</label>
          <input
            id="list-name"
            ref={inputRef}
            value={listName}
            onChange={(event) => {
              setListName(event.target.value);
              setError('');
              setMessage('');
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'list-name-error' : undefined}
          />
          {error && <span className="field-error" id="list-name-error">{error}</span>}
        </div>
        <button type="submit" className="action-button">Проверить название</button>
        {message && <p className="notice" role="status">{message}</p>}
      </form>
    </section>
  );
}
