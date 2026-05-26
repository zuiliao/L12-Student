const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');

// 3 upgraded default snacks with high-quality images
let snacks = [
  { id: 1, name: 'Truffle Potato Chips', image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500', tried: true },
  { id: 2, name: 'Matcha Chocolate Pocky', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=500', tried: false },
  { id: 3, name: 'Strawberry Macarons', image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500', tried: false }
];

app.get('/', (req, res) => {
  const filter = req.query.filter;
  let filteredSnacks = snacks;

  if (filter === 'not-tried') {
    filteredSnacks = snacks.filter(snack => !snack.tried);
  }

  res.render('home', { snacks: filteredSnacks, currentFilter: filter });
});

app.get('/add', (req, res) => {
  res.render('add');
});

app.post('/add', (req, res) => {
  const { name, image } = req.body;
  const newSnack = {
    id: Date.now(),
    name: name,
    image: image || 'https://images.unsplash.com/photo-1534080391025-4979a836224b?w=500',
    tried: false
  };
  snacks.push(newSnack);
  res.redirect('/');
});

app.get('/edit/:id', (req, res) => {
  const snackId = parseInt(req.params.id);
  const snackToEdit = snacks.find(s => s.id === snackId);
  
  if (!snackToEdit) {
    return res.redirect('/');
  }
  res.render('edit', { snack: snackToEdit });
});

app.post('/edit/:id', (req, res) => {
  const snackId = parseInt(req.params.id);
  const { name, image } = req.body;
  
  const snackIndex = snacks.findIndex(s => s.id === snackId);
  if (snackIndex !== -1) {
    snacks[snackIndex].name = name;
    if (image) snacks[snackIndex].image = image;
  }
  res.redirect('/');
});

app.post('/toggle-tried/:id', (req, res) => {
  const snackId = parseInt(req.params.id);
  const snack = snacks.find(s => s.id === snackId);
  if (snack) {
    snack.tried = !snack.tried;
  }
  res.redirect('/');
});

app.post('/delete/:id', (req, res) => {
  const snackId = parseInt(req.params.id);
  snacks = snacks.filter(s => s.id !== snackId);
  res.redirect('/');
});

app.listen(PORT, () => {
  console.log(`Snack List app is running at http://localhost:${PORT}`);
});