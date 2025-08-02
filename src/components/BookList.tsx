import React from 'react';
import { Book } from '../types/Book';
import BookItem from './BookItem';

interface BookListProps {
  books: Book[];
  onDelete: (id: string) => void;
}

const BookList: React.FC<BookListProps> = ({ books, onDelete }) => {
  if (books.length === 0) return <p>Nenhum livro cadastrado.</p>;

  return (
    <div>
      {books.map((book) => (
        <BookItem key={book._id} book={book} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default BookList;
