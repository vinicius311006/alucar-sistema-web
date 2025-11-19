const express = require('express');
const cors = require('cors');
const path = require('path'); // Certifique-se de importar o 'path'
const app = express();
const routes = require('./routes');
const db = require('./db'); // Seu arquivo de conexão

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Configuração do CORS
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE');
    app.use(cors());
    next();
});

// --- ADIÇÃO IMPORTANTE: Servir arquivos estáticos ---
// Isso permite que o navegador acesse css, js e imagens dentro da pasta 'public'
app.use(express.static(path.join(__dirname, '../public')));

app.use('/', routes);

app.listen(3333, () => {
    console.log("SERVIDOR RODANDO NA PORTA 3333");
});