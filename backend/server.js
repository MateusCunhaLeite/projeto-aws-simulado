const express = require('express');
const multer = require('multer');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(cors());
app.use(express.json());

// Banco (simula RDS)
const db = new sqlite3.Database('./database.db');

db.run(`
CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    imagem TEXT
)
`);

// Upload (simula S3)
const storage = multer.diskStorage({
    destination: '../uploads/',
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage });

// Rota (simula Lambda)
app.post('/usuarios', upload.single('imagem'), (req, res) => {
    const { nome } = req.body;
    const imagem = req.file.filename;

    db.run(
        `INSERT INTO usuarios (nome, imagem) VALUES (?, ?)`,
        [nome, imagem],
        function (err) {
            if (err) return res.status(500).send(err);
            res.send({ id: this.lastID, nome, imagem });
        }
    );
});

// Listar usuários
app.get('/usuarios', (req, res) => {
    db.all(`SELECT * FROM usuarios`, [], (err, rows) => {
        if (err) return res.status(500).send(err);
        res.send(rows);
    });
});

app.listen(3000, () => console.log('Servidor rodando na porta 3000'));  