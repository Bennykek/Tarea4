const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// 📦 aquí se guardan pedidos en memoria
let orders = [];

// 🍔 crear pedido
app.post('/orders', (req, res) => {
  const order = req.body;

  orders.push(order);

  res.json({
    message: 'Order received successfully',
    order
  });
});

// 📋 ver pedidos
app.get('/orders', (req, res) => {
  res.json(orders);
});

app.listen(3000, () => {
  console.log('🚀 Backend running on http://localhost:3000');
});