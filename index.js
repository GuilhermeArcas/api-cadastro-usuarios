const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json()); // Para entender JSON nas requisições

// Rota raiz
app.get('/', (req, res) => {
    res.send('API de Cadastro de Usuários funcionando!');
});

// "Banco de dados" temporário
let usuarios = [];
let id = 1;

// CREATE - Adicionar usuário
app.post('/usuarios', (req, res) => {
    const { nome, email } = req.body;

    if (!nome || !email) {
        return res.status(400).json({erro: "Nome e E-mail são obrigatórios"});
    }

    const usuario = { id: id++, nome, email };
    usuarios.push(usuario);

    res.status(201).json(usuario);
});

// READ - Listar todos os usuários
app.get('/usuarios', (req, res) => {
    res.json(usuarios);
});

// READ - Buscar usuário pelo ID
app.get('/usuarios/:id', (req, res) => {
    const usuario = usuarios.find(u => u.id === parseInt(req.params.id));

    if(!usuario) return res.status(404).json({erro: "Usuário não encontrado"});

    res.json(usuario);
});

// UPDATE - Atualizar usuário pelo ID
app.put('/usuarios/:id', (req, res) => {
    const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
    if (!usuario) return res.status(404).json({erro: "Usuário não encontrado"});

    const { nome, email } = req.body;
    if (nome) usuario.nome = nome;
    if (email) usuario.email = email;

    res.json(usuario);
});

// DELETE - Deletar usuário pelo ID
app.delete('/usuarios/:id', (req, res) => {
    const index = usuarios.findIndex(u => u.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({erro: "Usuário não encontrado"});

    usuarios.splice(index, 1);
    res.json({mensagem: "Usuário deletado com sucesso!"});
});

// Inicializar servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
