import { useState } from 'react';

type Props = { onAdd: (title: string) => Promise<boolean> };

export function BookForm({ onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  return (
    <form onSubmit={async (event) => {
      event.preventDefault();
      if (!title.trim()) {
        setError('Введите название книги.');
        return;
      }
      setError('');
      setSending(true);
      if (await onAdd(title.trim())) setTitle('');
      setSending(false);
    }}>
      <label>Название книги <input disabled={sending} value={title}
        onChange={(event) => {
  setTitle(event.target.value);
  if (event.target.value.trim() !== '') {
    setError('');
  }
}} /></label>
      <button disabled={sending}>Добавить</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
