# alucar-sistema-web
Sistema completo de gestão de locadora de veículos

# 🚗 Alucar - Sistema de Locação de Veículos

Projeto desenvolvido como trabalho de conclusão do curso Técnico em Informática do Senac. O sistema permite o gerenciamento de aluguel de carros, cadastro de clientes e reservas.

## 📸 Demonstração
*(Coloque aqui um print da tela inicial do seu site, fica muito profissional)*

## 🚀 Tecnologias Utilizadas
* **Front-end:** HTML5, CSS3, JavaScript
* **Back-end:** Node.js, Express
* **Banco de Dados:** MySQL

## 📂 Estrutura do Projeto
O projeto está dividido em:
* `/public`: Interface do usuário (Front-end)
* `/src`: Lógica do servidor e APIs (Back-end)
* `/database`: Scripts SQL para criação do banco

## ⚙️ Como rodar o projeto

### Pré-requisitos
* Node.js instalado
* MySQL instalado e rodando

### Passo a passo
1.  Clone o repositório:
    ```bash
    git clone [https://github.com/SEU-USUARIO/alucar.git](https://github.com/SEU-USUARIO/alucar.git)
    ```
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  Configure o Banco de Dados:
    * Execute o script que está em `database/schema.sql` no seu MySQL Workbench ou terminal.
    * Verifique o arquivo `src/db.js` para garantir que a senha do banco está correta.
4.  Inicie o servidor:
    ```bash
    node index.js
    ```
5.  Acesse `http://localhost:3000` no seu navegador.

## 👨‍💻 Autor
Feito por **Vinicius** (seu sobrenome).
[Link para seu LinkedIn]