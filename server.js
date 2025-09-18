const express = require('express');
const app = express();

app.use(express.json());

const palavrasPermitidas = ['Barbearia', 'Hospital', 'Pedreiro'];

app.post('/validar', (req, res) => {
    const palavraChave = req.body.palavraChave;
    
    if (palavrasPermitidas.includes(palavraChave)) {
        res.status(200).send('OK');
    } else {
        res.status(400).send('Inválida');
    }
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
    console.log('Pronto para o n8n!');
});