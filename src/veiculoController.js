const db = require('./db');
const joi = require('joi');

const veiculoSchema = joi.object({
    num_chassi: joi.string().required(),
    ano: joi.string().required(),
    marca: joi.string().required(),
    cor: joi.string().required(),
    modelo: joi.string().required(),
    placa: joi.string().required(),
    diaria: joi.string().required(),
    imagem: joi.string().allow(''),
    descricao: joi.string().allow('')
});

exports.listarVeiculo = (req, res) => {
    db.all('SELECT * FROM veiculo', [], (err, result) => {
        if (err) {
            console.error('Erro ao buscar veiculo', err);
            res.status(500).json({ error: 'Erro interno do servidor' });
            return;
        }
        res.json(result);
    });
};

exports.buscarVeiculo = (req, res) => {
    const { placa } = req.params;

    db.get('SELECT * FROM veiculo WHERE placa = ?', [placa], (err, result) => {
        if (err) {
            console.error('Erro ao buscar veiculo:', err);
            res.status(500).json({ error: 'Erro interno do servidor' });
            return;
        }
        if (!result) {
            res.status(404).json({ error: 'Veiculo não encontrado' });
            return;
        }
        res.json(result);
    });
};

exports.adicionarVeiculo = (req, res) => {
    const { num_chassi, ano, marca, cor, modelo, placa, diaria, imagem, descricao } = req.body;
    const { error } = veiculoSchema.validate({ num_chassi, ano, marca, cor, modelo, placa, diaria, imagem, descricao});
    
    if (error) {
        res.status(400).json({ error: 'Dados do Veiculo inválidos', details: error.details });
        return;
    }

    const sql = `INSERT INTO veiculo (num_chassi, ano, marca, cor, modelo, placa, diaria, imagem, descricao) VALUES (?,?,?,?,?,?,?,?,?)`;
    const params = [num_chassi, ano, marca, cor, modelo, placa, diaria, imagem, descricao];

    db.run(sql, params, function(err) {
        if (err) {
            console.error('Erro ao adicionar Veiculo', err);
            res.status(500).json({ error: 'Erro interno no servidor' });
            return;
        }
        res.json({ message: 'Veiculo adicionado com sucesso' });
    });
};

exports.atualizarVeiculo = (req, res) => {
    const { placa } = req.params;
    const { num_chassi, ano, marca, cor, modelo, diaria, imagem, descricao } = req.body;
    
    const sql = `UPDATE veiculo SET num_chassi=?, ano=?, marca=?, cor=?, modelo=?, diaria=?, imagem=?, descricao=? WHERE placa=?`;
    const params = [num_chassi, ano, marca, cor, modelo, diaria, imagem, descricao, placa];

    db.run(sql, params, function(err) {
        if (err) {
            console.error('Erro ao atualizar veiculo:', err);
            res.status(500).json({ error: 'Erro interno do servidor' });
            return;
        }
        res.json({ message: 'Veiculo atualizado com sucesso' });
    });
};

exports.deletarVeiculo = (req, res) => {
    const { placa } = req.params;
    db.run('DELETE FROM veiculo WHERE placa = ?', [placa], function(err) {
        if (err) {
            console.error('Erro ao deletar veiculo:', err);
            res.status(500).json({ error: 'Erro interno do servidor' });
            return;
        }
        res.json({ message: 'Veiculo deletado com sucesso' });
    });
};