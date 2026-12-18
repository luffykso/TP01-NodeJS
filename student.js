const http = require('http');

const students = [
  { id: 1, nom: 'Alami', prenom: 'Sara', filiere: 'DEV' },
  { id: 2, nom: 'Bennani', prenom: 'Youssef', filiere: 'DEV' },
  { id: 3, nom: 'Chraibi', prenom: 'Amina', filiere: 'ID' },
  { id: 4, nom: 'Idrissi', prenom: 'Omar', filiere: 'DEV' },
  { id: 5, nom: 'Tazi', prenom: 'Salma', filiere: 'ID' }
];

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    res.end('Bienvenue sur Student API');
  } else if (req.method === 'GET' && req.url === '/students') {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(students));
  } else if (req.method === 'GET' && req.url === '/about') {
    res.end('Application de gestion des etudiants - TP01 Node.js');
  } else if (req.method === 'GET' && req.url === '/health') {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ status: 'OK', port: PORT }));
  } else {
    res.statusCode = 404;
    res.end('Page introuvable');
  }
});

const PORT = Number(process.env.PORT || 3000);

server.listen(PORT, () => {
  console.log(`Student API : ${PORT}`);
});