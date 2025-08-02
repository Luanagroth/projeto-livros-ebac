import axios from 'axios';
import { Book } from '../types/Book';

// A URL da API, substitua pelo seu endpoint obtido em https://crudcrud.com
const API_URL = 'http://localhost:5000/livros';

// Função para pegar os livros
export const getBooks = async (): Promise<Book[]> => {
  try {
    const response = await axios.get<Book[]>(API_URL);
    return response.data;
  } catch (error) {
    console.error('Erro ao buscar livros:', error);
    return [];
  }
};

// Função para adicionar um livro
export const addBook = async (book: Book): Promise<Book | null> => {
  try {
    const response = await axios.post<Book>(API_URL, book);
    return response.data;
  } catch (error) {
    console.error('Erro ao adicionar livro:', error);
    return null;
  }
};

// Função para deletar um livro
export const deleteBook = async (id: string): Promise<boolean> => {
  try {
    await axios.delete(`${API_URL}/${id}`);
    return true;
  } catch (error) {
    console.error('Erro ao deletar livro:', error);
    return false;
  }
};
