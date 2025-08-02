import React from 'react';
import { Book } from '../types/Book';

interface BookItemProps {
  book: Book;
  onDelete: (id: string) => void;
}

const BookItem: React.FC<BookItemProps> = ({ book, onDelete }) => {
  return (
    <div style={{ border: '1px solid #ddd', padding: 10, marginBottom: 10 }}>
      <h3>{book.title}</h3>
      <p><b>Autor:</b> {book.author}</p>
      <p><b>Status:</b> {book.status}</p>
      <button onClick={() => onDelete(book._id!)}>Remover</button>
    </div>
  );
};

export default BookItem;
