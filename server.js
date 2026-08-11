const express = require('express');
const path = require('path');
const app = express();
const db = require('./views/database/db.js');

// Define o caminho absoluto exato para a pasta 'views'
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Rota principal
app.get('/', (req, res) => {
    res.render('portfolio', { dados: db });
});

// Porta dinâmica para a nuvem
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
