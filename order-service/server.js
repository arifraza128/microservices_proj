const express = require('express');
const app = express();

app.get('/orders', (req, res) => {
  res.json([
    { id: 101, product: "Laptop", quantity: 1 },
    { id: 102, product: "Phone", quantity: 2 }
  ]);
});

app.listen(5003, () => console.log("Order Service running on 5003"));
