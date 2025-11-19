# 🚗 Alucar - Sistema de Locação de Veículos

![Badge Concluído](http://img.shields.io/static/v1?label=STATUS&message=CONCLUÍDO&color=GREEN&style=for-the-badge)
![Badge Senac](http://img.shields.io/static/v1?label=INSTITUIÇÃO&message=SENAC%20ARARAQUARA&color=ORANGE&style=for-the-badge)

> Projeto desenvolvido como Trabalho de Conclusão de Curso (TCC) para o curso **Técnico em Informática** do **Senac Araraquara**.

---

## 💻 Sobre o Projeto

O **Alucar** é uma aplicação web Fullstack desenvolvida para gerenciar uma locadora de veículos. O sistema permite que clientes façam cadastros e reservas, e que administradores gerenciem a frota, locações e usuários.

O objetivo principal foi aplicar na prática os conhecimentos adquiridos durante o curso, integrando um Front-end responsivo com uma API RESTful robusta no Back-end.

---

## ⚙️ Funcionalidades

* ✅ **Autenticação de Usuários:** Login seguro com criptografia de senha (Bcrypt) e geração de Tokens (JWT).
* ✅ **Gerenciamento de Veículos:** Cadastro, listagem, atualização e remoção de carros (CRUD).
* ✅ **Sistema de Reservas:** Criação de reservas vinculadas aos clientes.
* ✅ **Painel Administrativo:** Controle total sobre locações e status dos veículos.
* ✅ **Banco de Dados Portátil:** Utilização de SQLite para facilidade de uso e migração.
* ✅ **Interface Responsiva:** Layout adaptável para desktops e dispositivos móveis.

---

## 🚀 Tecnologias Utilizadas

O projeto foi desenvolvido utilizando as seguintes tecnologias:

### Back-end
* ![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white) **Node.js**: Ambiente de execução JavaScript.
* ![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB) **Express**: Framework para construção da API.
* ![SQLite](https://img.shields.io/badge/sqlite-%2307405e.svg?style=for-the-badge&logo=sqlite&logoColor=white) **SQLite3**: Banco de dados relacional leve e sem servidor.
* **JWT & Bcrypt**: Para segurança e autenticação.

### Front-end
* ![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white) **HTML5**: Estrutura semântica.
* ![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white) **CSS3**: Estilização e layouts.
* ![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E) **JavaScript (ES6+)**: Interatividade e consumo de API.
* ![jQuery](https://img.shields.io/badge/jquery-%230769AD.svg?style=for-the-badge&logo=jquery&logoColor=white) **jQuery**: Manipulação de DOM e requisições AJAX.
* **Slick Slider**: Para carrosséis de imagens.

---

## 📦 Como Rodar o Projeto

Este projeto foi configurado para ser **Zero Config**, ou seja, você não precisa instalar bancos de dados complexos na sua máquina. O SQLite criará o banco automaticamente.

### Pré-requisitos
Antes de começar, você vai precisar ter instalado em sua máquina o [Git](https://git-scm.com) e o [Node.js](https://nodejs.org/en/).

### Passo a passo

```bash
# 1. Clone este repositório
$ git clone [https://github.com/vinicius311006/alucar-sistema-web.git](https://github.com/vinicius311006/alucar-sistema-web.git)

# 2. Acesse a pasta do projeto no terminal/cmd
$ cd alucar-sistema-web

# 3. Instale as dependências
$ npm install

# 4. Execute a aplicação em modo de desenvolvimento
$ npm run dev