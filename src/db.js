const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Cria o arquivo do banco na raiz do projeto
const dbPath = path.resolve(__dirname, '../database.db');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Erro ao conectar ao SQLite:', err.message);
    } else {
        console.log('Conectado ao banco de dados SQLite.');
        inicializarTabelas();
    }
});

function inicializarTabelas() {
    db.serialize(() => {
        // Tabela Cliente
        db.run(`
            CREATE TABLE IF NOT EXISTS cliente (
                cpf TEXT PRIMARY KEY,
                nome TEXT,
                cnh TEXT,
                endereco TEXT,
                telefone TEXT,
                email TEXT,
                senha TEXT
            )
        `);

        // Tabela Veiculo
        db.run(`
            CREATE TABLE IF NOT EXISTS veiculo (
                placa TEXT PRIMARY KEY,
                num_chassi TEXT,
                ano TEXT,
                marca TEXT,
                cor TEXT,
                modelo TEXT,
                diaria TEXT,
                imagem TEXT,
                descricao TEXT
            )
        `);

        // Tabela Reserva
        db.run(`
            CREATE TABLE IF NOT EXISTS reserva (
                id_reserva INTEGER PRIMARY KEY AUTOINCREMENT,
                status_reserva TEXT,
                valor_reserva TEXT,
                data_reserva TEXT,
                id_cliente TEXT
            )
        `);

        // Tabela Locacao
        db.run(`
            CREATE TABLE IF NOT EXISTS locacao (
                id_locacao INTEGER PRIMARY KEY AUTOINCREMENT,
                data_inicial TEXT,
                data_final TEXT,
                forma_pagamento TEXT,
                valor_total TEXT,
                placa TEXT,
                id_reserva TEXT
            )
        `);
    });
}

module.exports = db;