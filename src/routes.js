const express = require('express');
const path = require('path');
const router = express.Router();

// Controllers
const loginController = require('./loginController');
const clienteController = require('./clienteController');
const locacaoControler = require('./locacaoController');
const veiculoController = require('./veiculoController');
const reservaController = require('./reservaController');

// Rota Principal: Serve o index.html do Front-end
router.get('/', (req, res) => {
    // O '..' volta da pasta 'src' para a raiz, e entra em 'public/html'
    res.sendFile(path.join(__dirname, '../public/html/index.html'));
});

// --- SUAS ROTAS DE API CONTINUAM IGUAIS ---

router.post('/login', loginController.loginCliente);

// Clientes
router.get('/cliente', clienteController.listarCliente);
router.get('/cliente/:cpf', clienteController.buscarCliente);
router.get('/clientel/:email', clienteController.buscarClienteEmail);
router.post('/cliente', clienteController.adicionarCliente);
router.patch('/cliente/:cpf', clienteController.atualizarCliente);
router.delete('/cliente/:cpf', clienteController.deletarCliente);

// Locacao
router.get('/locacao', locacaoControler.listarLocacao);
router.get('/locacao/:id_locacao', locacaoControler.buscarLocacao);
router.post('/locacao', locacaoControler.adicionarLocacao);
router.patch('/locacao/:id_locacao', locacaoControler.atualizarLocacao);
router.delete('/locacao/:id_locacao', locacaoControler.deletarLocacao);

// Veiculo
router.get('/veiculo', veiculoController.listarVeiculo);
router.get('/veiculo/:placa', veiculoController.buscarVeiculo);
router.post('/veiculo', veiculoController.adicionarVeiculo);
router.patch('/veiculo/:placa', veiculoController.atualizarVeiculo);
router.delete('/veiculo/:placa', veiculoController.deletarVeiculo);

// Reserva
router.get('/reserva', reservaController.listarReserva);
router.get('/reserva/:id_reserva', reservaController.buscarReserva);
router.post('/reserva', reservaController.adicionarReserva);
router.patch('/reserva/:id_reserva', reservaController.atualizaReserva);
router.delete('/reserva/:id_reserva', reservaController.deletarReserva);

module.exports = router;