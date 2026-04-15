const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();

app.use(express.json());

// uploads (simulando S3)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

const caminhoArquivo = path.join(__dirname, 'usuarios.json');

// ler usuários
function lerUsuarios() {
    const dados = fs.readFileSync(caminhoArquivo, 'utf-8');
    return JSON.parse(dados);
}

// salvar usuários
function salvarUsuarios(usuarios) {
    fs.writeFileSync(caminhoArquivo, JSON.stringify(usuarios, null, 2));
}

// rota principal
app.get('/', (req, res) => {
    res.send('API rodando 🚀');
});

// GET usuarios
app.get('/usuarios', (req, res) => {
    const usuarios = lerUsuarios();
    res.json(usuarios);
});

// POST usuarios
app.post('/usuarios', (req, res) => {
    const usuarios = lerUsuarios();
    const novoUsuario = req.body;

    usuarios.push(novoUsuario);

    salvarUsuarios(usuarios);

    res.json({
        mensagem: 'Usuário cadastrado com sucesso',
        usuario: novoUsuario
    });
});

// PUT - atualizar usuário
app.put('/usuarios/:id', (req, res) => {
    const usuarios = lerUsuarios();
    const id = parseInt(req.params.id);
    const dadosAtualizados = req.body;

    const index = usuarios.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({ mensagem: 'Usuário não encontrado' });
    }

    usuarios[index] = { ...usuarios[index], ...dadosAtualizados };

    salvarUsuarios(usuarios);

    res.json({
        mensagem: 'Usuário atualizado com sucesso',
        usuario: usuarios[index]
    });
});

// DELETE - remover usuário
app.delete('/usuarios/:id', (req, res) => {
    const usuarios = lerUsuarios();
    const id = parseInt(req.params.id);

    const novosUsuarios = usuarios.filter(u => u.id !== id);

    salvarUsuarios(novosUsuarios);

    res.json({
        mensagem: 'Usuário removido com sucesso'
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});

app.get('/usuarios/:id', (req, res) => {
    const usuarios = lerUsuarios();
    const id = parseInt(req.params.id);

    const usuario = usuarios.find(u => u.id === id);

    if (!usuario) {
        return res.status(404).json({ mensagem: 'Usuário não encontrado' });
    }

    res.json(usuario);
});