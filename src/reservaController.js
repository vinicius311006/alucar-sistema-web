const db = require('./db');
const joi = require('joi');

const reservaShema = joi.object({
    status_reserva: joi.string().required(),
    valor_reserva: joi.string().required(),
    data_reserva: joi.date().required(),
    id_cliente: joi.string(),
    id_reserva: joi.string()
});

exports.listarReserva = (req, res) => {
    db.all('SELECT * FROM reserva', [], (err, result) => {
        if (err) {
            console.error('ERRO ao buscar pedido:', err);
            res.status(500).json({ erro: 'Erro interno do servidor' });
            return;
        }
        res.json(result);
    });
};

exports.buscarReserva = (req, res) => {
    const { id_reserva } = req.params;
    db.get('SELECT * FROM reserva WHERE id_reserva = ?', [id_reserva], (err, result) => {
        if (err) {
            console.error('ERRO ao buscar reserva:', err);
            res.status(500).json({ erro: 'Erro interno' });
            return;
        }
        if (!result) {
            res.status(404).json({ error: 'reserva não encontrada' });
            return;
        }
        res.json(result);
    });
};

exports.adicionarReserva = (req, res) => {
    const { status_reserva, valor_reserva, data_reserva, id_cliente } = req.body;
    const { error } = reservaShema.validate({ status_reserva, valor_reserva, data_reserva, id_cliente });
    
    if (error) {
        res.status(400).json({ error: 'Dados de reserva invalidos', details: error.details });
        return;
    }

    const sql = `INSERT INTO reserva (status_reserva, valor_reserva, data_reserva, id_cliente) VALUES (?, ?, ?, ?)`;
    const params = [status_reserva, valor_reserva, data_reserva, id_cliente];

    db.run(sql, params, function(err) {
        if (err) {
            console.error('Erro ao adicionar reserva:', err);
            res.status(500).json({ error: 'erro interno do servidor' });
            return;
        }
        res.json({ massege: 'reserva adicionada com sucesso', id: this.lastID });
    });
};

exports.atualizaReserva = (req, res) => {
    const { id_reserva } = req.params;
    const { status_reserva, valor_reserva, data_reserva } = req.body;
    
    const sql = `UPDATE reserva SET status_reserva=?, valor_reserva=?, data_reserva=? WHERE id_reserva=?`;
    const params = [status_reserva, valor_reserva, data_reserva, id_reserva];

    db.run(sql, params, function(err) {
        if (err) {
            console.error('Erro ao atualizar reserva', err);
            res.status(500).json({ error: 'Erro interno do servido' });
            return;
        }
        res.json({ message: 'reserva atualizada com sucesso' });
    });
};

exports.deletarReserva = (req, res) => {
    const { id_reserva } = req.params;
    db.run('DELETE FROM reserva WHERE id_reserva = ?', [id_reserva], function(err) {
        if (err) {
            console.error('Erro ao deletar item:', err);
            res.status(500).json({ error: 'erro interno no servidor' });
            return;
        }
        res.json({ message: 'RESERVA DELETADA COM SUCESSO' });
    });
};