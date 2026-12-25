const express = require('express');
const app = express();

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers',
        'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    next();
});

app.use(express.json());

const stuff = [
    {
        _id: '1', title: 'Ordinateur portable',
        description: 'Ordinateur HP Core i5',
        imageUrl: 'https://example.com/ordinateur.jpg',
        price: 4900, userId: 'user1'
    },
    {
        _id: '2', title: 'ecran Samsung',
        description: 'ecran de 24 pouces',
        imageUrl: 'https://example.com/ecran.jpg',
        price: 1500, userId: 'user1'
    }
];

app.get('/', (req, res) => {
    res.send('Bienvenue dans mon application Express');
});

app.get('/api/stuff', (req, res) => {
    res.status(200).json(stuff);
});

app.post('/api/stuff', (req, res) => {
    console.log(req.body);
    res.status(201).json({ message: 'Objet cree' });
});

module.exports = app;
