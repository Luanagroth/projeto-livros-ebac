const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const port = 5000;

app.use(cors());  // Habilitar CORS no servidor
app.use(express.json());  // Para lidar com o corpo JSON das requisições POST

const API_URL = 'https://crudcrud.com/api/25c092639e74405689508e99dbe98c1a/livros'; // Substitua "SEU_ENDPOINT" com o seu código

// Rota para listar livros
// Rota para listar livros
app.get('/livros', async (req, res) => {
  console.log("Requisição GET recebida");
  try {
    const response = await axios.get(API_URL);
    console.log("Livros recebidos:", response.data);  // Logando os dados recebidos
    res.json(response.data);
  } catch (error) {
    console.error("Erro ao buscar livros:", error);
    res.status(500).json({ error: 'Erro ao buscar livros' });
  }
});


// Rota para adicionar livro
app.post('/livros', async (req, res) => {
  try {
    const newBook = req.body;
    const response = await axios.post(API_URL, newBook);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao adicionar livro' });
  }
});

// Rota para remover livro
app.delete('/livros/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await axios.delete(`${API_URL}/${id}`);
    res.status(204).end();
  } catch (error) {
    res.status(500).json({ error: 'Erro ao deletar livro' });
  }
});

// Rota para atualizar status do livro (opcional)
app.put('/livros/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updatedBook = req.body;
    const response = await axios.put(`${API_URL}/${id}`, updatedBook);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar livro' });
  }
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
