const db = require('./db')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const SECRET = 'vinicius'

exports.loginCliente = (req, res) => {
    const { email, senha } = req.body

    db.get('SELECT * FROM cliente WHERE email = ?', [email], (err, cliente) => {
        if (err) {
            console.error('Erro ao buscar cliente:', err);
            res.status(500).json({ error: 'Erro interno do servidor' })
            return
        }
        if (!cliente) {
            res.status(404).json({ error: 'Cliente não encontrado' })
            return
        }
        
        bcrypt.compare(senha, cliente.senha, (err, passwordMatch) => {
            if (err || !passwordMatch) {
                res.status(401).json({ error: 'Credenciais inválida' })
            } else {
                const token = jwt.sign({ cpf: cliente.cpf }, SECRET, { expiresIn: '1h' })
                res.status(200).json({
                    auth: true,
                    token,
                    message: 'Usuario Logado'
                })
            }
        })
    })
}

exports.autenticarToken = (req, res, next) => {
    const token = req.header('Authorization')
    if (!token) {
        return res.status(401).json({ error: 'Token não fornecido' })
    }
    jwt.verify(token, SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).json({ error: 'Token inválido' })
        }
        req.usuario = decoded
        next()
    })
}