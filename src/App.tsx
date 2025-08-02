import React, { useEffect, useState } from 'react';
import { Book } from './types/Book';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import * as bookService from './api/bookService';

const App: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);

  const fetchBooks = async () => {
    const data = await bookService.getBooks();
    setBooks(data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleAddBook = async (book: Book) => {
    const newBook = await bookService.addBook(book);
    if (newBook) {
      setBooks((prev) => [...prev, newBook]);
    }
  };

  const handleDeleteBook = async (id: string) => {
    const success = await bookService.deleteBook(id);
    if (success) {
      setBooks((prev) => prev.filter((book) => book._id !== id));
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Minha Biblioteca</h1>
      <BookForm onAdd={handleAddBook} />
      <BookList books={books} onDelete={handleDeleteBook} />
    </div>
  );
};

export default App;
