const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const path = require("path")
const app = express();

app.use(express.json());
app.use(express.static("public"));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'KKkira67_',
    database: 'sistema_login'
});
db.connect((err) => {
    if(err){
        console.error("Erro ao conectar: " + err.stack);
        return;

    }
    console.log("Conectado ao MySQL.")

});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, 'public', "index.html"))
});
app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

app.post('/register', async (req, res) => {
    const { nome, email, senha } = req.body;
    const hash = await bcrypt.hash(senha, 10);

    // Corrigido de 'emial' para 'email'
    db.query("INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)",
        [nome, email, hash], (err, result) => {
            if (err) return res.status(500).send({ message: "Erro ao criar usuário" });
            res.status(201).send({ message : "Usuario criado"});
        }
    );
});

app.post("/login", (req, res) => {
    const { email, senha } = req.body;

    db.query('SELECT * FROM usuarios WHERE email = ?', [email], async (err, results) => {
        // Corrigido: erro ou usuário não encontrado deve retornar 401
        if(err || results.length === 0) return res.status(401).send({ message: 'Falha na autenticação' });

        const match = await bcrypt.compare(senha, results[0].senha);
        if(match) {
            res.send({message: "Login bem-sucessido."});
        } else {
            // Corrigido de .statusCode(401) para .status(401)
            res.status(401).send({ message: "Senha incorreta!" });
        }
    });
});

app.listen(3000, ()=> {
    console.log("Servidor rodando em http://localhost:3000")
})