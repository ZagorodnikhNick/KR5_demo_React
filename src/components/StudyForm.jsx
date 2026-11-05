import { useEffect, useRef, useState } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';

const STORAGE_KEY = 'm06-demo-list-name';

function readDraft() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

// Компактная учебная форма: она проверяет ввод, но не оформляет заказ и не отправляет данные.
export default function StudyForm() {
  const [listName, setListName] = useState(readDraft);
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const nameRef = useRef(null);
  const emailRef = useRef(null);

  // В хранилище остаётся только название подборки; контактный адрес не сохраняется.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, listName);
    } catch {
      // Недоступное хранилище не мешает проверке формы.
    }
  }, [listName]);

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (listName.trim().length < 3) {
      nextErrors.listName = 'Введите не менее трёх символов.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Введите корректный адрес электронной почты.';
    }
    setErrors(nextErrors);

    if (nextErrors.listName) {
      nameRef.current?.focus();
      setMessage('');
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      setMessage('');
      return;
    }
    setMessage('Поля прошли учебную проверку. Данные не отправлены.');
  }

  return (
    <section className="study-form" aria-labelledby="form-title">
      <p className="eyebrow">Форма и доступность</p>
      <h2 id="form-title">Проверка небольшого черновика</h2>
      <p className="muted">Название сохраняется в этом браузере. E-mail используется только для проверки формата и никуда не передаётся.</p>
      <form onSubmit={handleSubmit} noValidate>
        <Stack spacing={2} sx={{ maxWidth: 480 }}>
          <TextField
            id="list-name"
            label="Название подборки"
            required
            fullWidth
            inputRef={nameRef}
            value={listName}
            onChange={(event) => {
              setListName(event.target.value);
              setErrors((current) => ({ ...current, listName: '' }));
              setMessage('');
            }}
            error={Boolean(errors.listName)}
            helperText={errors.listName || 'Не менее трёх символов'}
          />
          <TextField
            id="contact-email"
            label="Учебный e-mail"
            type="email"
            required
            fullWidth
            inputRef={emailRef}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setErrors((current) => ({ ...current, email: '' }));
              setMessage('');
            }}
            error={Boolean(errors.email)}
            helperText={errors.email || 'Проверяется только формат адреса'}
          />
          <Button type="submit" variant="contained">Проверить поля</Button>
          {message && <Alert severity="success" role="status">{message}</Alert>}
        </Stack>
      </form>
    </section>
  );
}
