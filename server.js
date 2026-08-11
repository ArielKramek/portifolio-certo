const express = require('express');
const app = express();
const db = require('./views/database/db.js');

// Configura o Express para usar o EJS como motor de templates
app.set('view engine', 'ejs');

// Rota principal (Endpoint /)
app.get('/', (req, res) => {
    // Renderiza o ficheiro views/portfolio.ejs passando os dados do db.js
    res.render('portfolio', { dados: db });
});

// Configuração da porta (usa a porta do servidor da nuvem ou a 3000 localmente)
const PORT = process.env.PORT || 3000;

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor a rodar na porta ${PORT}`);
});