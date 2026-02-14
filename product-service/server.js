const express = require('express');
const app = express();

app.get('/products', (req, res) => {
  res.json([
    { id: 1, name: "Laptop", price: 80000 },
    { id: 2, name: "Phone", price: 30000 }
  ]);
});

app.listen(5001, () => console.log("Product Service running on 5001"));
