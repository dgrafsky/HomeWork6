import { useEffect, useState } from 'react';
import { BookList, type Book } from './BookList';
import { BookForm } from './BookForm';

export function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadBooks() {
      try {
        const response = await fetch('/api/books');
        if (!response.ok) throw new Error();
        setBooks(await response.json());
      } catch {
        setError('Не удалось загрузить книги. Проверьте сервер и обновите страницу.');
      } finally {
        setLoading(false);
      }
    }
    void loadBooks();
  }, []);

  async function addBook(title: string) {
    setError('');
    try {
      const response = await fetch('/api/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });
      if (!response.ok) throw new Error();
      const book: Book = await response.json();
      setBooks((current) => [...current, book]);
      return true;
    } catch {
      setError('Не удалось добавить книгу. Проверьте сервер.');
      return false;
    }
  }

  return (
    <main>
      <h1>Домашняя библиотека</h1>
      {loading && <p role="status">Загрузка…</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && <BookForm onAdd={addBook} />}
      {!loading && (!error || books.length > 0) && <BookList books={books} />}
    </main>
  );
}
