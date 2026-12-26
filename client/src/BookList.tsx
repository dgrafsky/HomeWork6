export type Book = { id: number; title: string };
type BookListProps = { books: Book[] };

export function BookList({ books }: BookListProps) {
  return (
    <section>
      <h2>Список книг</h2>
      <p>Всего книг: {books.length}</p>
      {books.length === 0 ? (
        <p>Книг пока нет</p>
      ) : (
        <ul>
          {books.map((book) => (
            <li key={book.id}>{book.title}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
