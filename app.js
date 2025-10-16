
// import express
const express = require('express');

// utilizzo di express
const app = express();
// utilizzo di express router
const router = express.Router();

// tutti i file dentro la cartella public saranno accessibili dal browser
app.use(express.static('public'));

// numero della porta che andrà nell'indirzzo http
const port = 3000;

// importo il file contenente l'array di oggetti
const posts = require('./routing/posts.js');

// Rotta Principale, lista dei post (INDEX)
router.get('/', (req, res) => {
  // constante per parametro dinamico 
  res.send('Server del mio blog');
})

// SHOW mostra un singolo post
router.get('/:id', (req, res) => {
  res.send('Ricetta numero:' + req.params.id)
})

// STORE - Creazione di un nuovo post
router.post('/', (req, res) => {
  res.send('Creazione delle ricette');
});

// UPDATE - Modifica integrale
router.put('/:id', (req, res) => {
  res.send('Modifica integrale della ricetta' + req.params.id);
});

// MODIFY - Modifica parziale
router.patch('/:id', (req, res) => {
  res.send('Modifica parziale della ricetta' + req.params.id);
})

// DELETE - Eliminazione
router.delete('/:id', (req, res) => {
  res.send('Eliminazione della ricetta' + req.params.id);
});

app.use('/posts', router)

// avvio del server
app.listen(port, () => {
  console.log(`Server in ascolto su http://localhost:${port}`);
});
