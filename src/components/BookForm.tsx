import React, { useState } from 'react';
import { Book } from '../types/Book';

interface BookFormProps {
  onAdd: (book: Book) => void;
}

const BookForm: React.FC<BookFormProps> = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [status, setStatus] = useState<'Lido' | 'Não lido'>('Não lido');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !author.trim()) {
      alert('Preencha título e autor.');
      return;
    }

    onAdd({ title, author, status });

    // Limpar os campos após o envio
    setTitle('');
    setAuthor('');
    setStatus('Não lido');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <div>
        <label>Título:</label><br />
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Autor:</label><br />
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Status:</label><br />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as 'Lido' | 'Não lido')}
        >
          <option value="Lido">Lido</option>
          <option value="Não lido">Não lido</option>
        </select>
      </div>

      <button type="submit" style={{ marginTop: 10 }}>Adicionar Livro</button>
    </form>
  );
};

export default BookForm;
