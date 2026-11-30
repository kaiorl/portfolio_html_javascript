const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
app.use(express.json());
app.use(cors());


app.post('/cadastrar', (req, res) => {
    const novoUsuario = req.body;
    

    const banco = fs.existsSync('usuarios.json') ? JSON.parse(fs.readFileSync('usuarios.json')) : [];
    banco.push(novoUsuario);
    fs.writeFileSync('usuarios.json', JSON.stringify(banco, null, 2));

    res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso!' });
});

app.listen(3000, () => {
    console.log('Back-end rodando em http://localhost:3000');
});
