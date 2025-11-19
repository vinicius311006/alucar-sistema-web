const db = require('./db')
const joi = require('joi')

const locacaoSchema = joi.object({
    data_inicial: joi.date().required(),
    data_final: joi.date().required(),
    forma_pagamento: joi.string().required(),
    valor_total: joi.string().required(),
    placa: joi.string(),
    id_locacao: joi.string(),
    id_reserva: joi.string()
})

exports.listarLocacao = (req, res) => {
    db.all('SELECT * FROM locacao', [], (err, result) => {
        if (err) {
            console.error('Erro ao buscar locação', err);
            res.status(500).json({ error: 'Erro interno do Servidor' })
            return
        }
        res.json(result)
    })
}

exports.buscarLocacao = (req, res) => {
    const { id_locacao } = req.params
    db.get('SELECT * FROM locacao WHERE id_locacao = ?', [id_locacao], (err, result) => {
        if (err) {
            console.error('Erro ao buscar locação', err);
            res.status(500).json({ error: 'Erro interno do servidor' })
            return
        }
        if (!result) {
            res.status(404).json({ error: 'Locação não encontrada' })
            return
        }
        res.json(result)
    })
}

exports.adicionarLocacao = (req, res) => {
    const { data_inicial, data_final, forma_pagamento, valor_total, placa, id_reserva} = req.body
    const { error } = locacaoSchema.validate({ data_inicial, data_final, forma_pagamento, valor_total, placa, id_reserva})
    if (error) {
        res.status(400).json({ error: 'Dados da locação invalido', details: error.details })
        return
    }

    const sql = `INSERT INTO locacao (data_inicial, data_final, forma_pagamento, valor_total, placa, id_reserva) VALUES (?, ?, ?, ?, ?, ?)`;
    const params = [data_inicial, data_final, forma_pagamento, valor_total, placa, id_reserva];

    db.run(sql, params, function(err) {
        if (err) {
            console.error('Erro ao adicionar Locação', err);
            res.status(500).json({ error: 'Erro interno do servidor', details: err.message })
            return
        }
        res.json({ message: 'Locação adicionada com sucesso', id: this.lastID })
    })
}

exports.atualizarLocacao = (req, res) => {
    const { id_locacao } = req.params
    const { data_inicial, data_final, forma_pagamento, valor_total } = req.body
    
    const sql = `UPDATE locacao SET data_inicial=?, data_final=?, forma_pagamento=?, valor_total=? WHERE id_locacao=?`;
    const params = [data_inicial, data_final, forma_pagamento, valor_total, id_locacao];

    db.run(sql, params, function(err) {
        if (err) {
            console.error(err);
            res.status(500).json({ error: 'Erro interno do servidor' })
            return
        }
        res.json({ message: 'Locação atualizado com sucesso' })
    })
}

exports.deletarLocacao = (req, res) => {
    const { id_locacao } = req.params
    db.run('DELETE FROM locacao WHERE id_locacao = ?', [id_locacao], function(err) {
        if (err) {
            console.error('Erro ao deletar locação:', err);
            res.status(500).json({ error: 'Erro interno do servidor' })
            return
        }
        res.json({ message: 'locação deletado com sucesso' })
    })
}