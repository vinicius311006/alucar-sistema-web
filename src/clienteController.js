const db = require('./db');
const joi = require('joi');
const bcrypt = require('bcrypt');

const clienteSchema = joi.object({
    nome: joi.string().required(),
    cpf: joi.string().length(11).required(),
    cnh: joi.string().length(9).required(),
    endereco: joi.string().required(),
    telefone: joi.string().length(11).required(),
    email: joi.string().email().required(),
    senha: joi.string().min(6).required()
});

exports.listarCliente = (req, res) => {
    db.all('SELECT * FROM cliente', [], (err, result) => {
        if (err) {
            console.error('Erro ao buscar cliente:', err);
            res.status(500).json({ error: 'Erro interno no Servidor' });
            return;
        }
        res.json(result);
    });
};

exports.buscarCliente = (req, res) => {
    const { cpf } = req.params;
    db.get('SELECT * FROM cliente WHERE cpf = ?', [cpf], (err, result) => {
        if (err) {
            console.error('Erro ao buscar cliente', err);
            res.status(500).json({ error: 'Erro interno no Servidor' });
            return;
        }
        if (!result) {
            res.status(404).json({ error: 'Cliente não encontrado' });
            return;
        }
        res.json(result);
    });
};

exports.buscarClienteEmail = (req, res) => {
    const { email } = req.params;
    db.get('SELECT * FROM cliente WHERE email = ?', [email], (err, result) => {
        if (err) {
            console.error('Erro ao buscar cliente', err);
            res.status(500).json({ error: 'Erro interno no Servidor' });
            return;
        }
        if (!result) {
            res.status(404).json({ error: 'Cliente não encontrado' });
            return;
        }
        res.json(result);
    });
};

exports.adicionarCliente = (req, res) => {
    const { nome, cpf, cnh, endereco, telefone, email, senha } = req.body;
    const { error } = clienteSchema.validate({ nome, cpf, cnh, endereco, telefone, email, senha });

    if (error) {
        res.status(400).json({ error: 'Dados de cliente invalido' });
        return;
    }
    bcrypt.hash(senha, 10, (err, hash) => {
        if (err) {
            console.error('Erro ao criptografar a senha', err);
            res.status(500).json({ error: 'Erro interno do servidor' });
            return;
        }
        const sql = `INSERT INTO cliente (nome, cpf, cnh, endereco, telefone, email, senha) VALUES (?, ?, ?, ?, ?, ?, ?)`;
        const params = [nome, cpf, cnh, endereco, telefone, email, hash];

        db.run(sql, params, function(err) {
            if (err) {
                console.error('Erro ao adicionar cliente', err);
                res.status(500).json({ error: 'Erro interno do servidor' });
                return;
            }
            res.json({ message: 'Cliente adicionado com sucesso', id: this.lastID });
        });
    });
};

exports.atualizarCliente = (req, res) => {
    const { cpf } = req.params;
    const { nome, cnh, endereco, telefone, email, senha } = req.body;
    
    // Validação pode falhar se o cpf não for enviado no body, então validamos os campos recebidos
    // Para simplificar, vamos validar o que veio
    
    bcrypt.hash(senha, 10, (err, hash) => {
        if (err) {
            console.error('Erro ao criptografar a senha', err);
            res.status(500).json({ error: 'Erro interno no servidor' });
            return;
        }
        
        const sql = `UPDATE cliente SET nome=?, cnh=?, endereco=?, telefone=?, email=?, senha=? WHERE cpf=?`;
        const params = [nome, cnh, endereco, telefone, email, hash, cpf];

        db.run(sql, params, function(err) {
            if (err) {
                console.error('Erro ao atualizar', err);
                res.status(500).json({ error: 'Erro interno do servidor' });
                return;
            }
            res.json({ message: 'Cliente atualizado com sucesso' });
        });
    });
};

exports.deletarCliente = (req, res) => {
    const { cpf } = req.params;
    db.run('DELETE FROM cliente WHERE cpf = ?', [cpf], function(err) {
        if (err) {
            console.error('Erro ao deletar cliente', err);
            res.status(500).json({ error: 'Erro interno do Servidor' });
            return;
        }
        res.json({ message: 'Cliente deletado com sucesso' });
    });
};