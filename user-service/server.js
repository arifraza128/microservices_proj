const express = require('express');
const app = express();

app.get('/users', (req, res) => {
  res.json([
    { id: 1, name: "Arif" },
    { id: 2, name: "John" }
  ]);
});

app.listen(5002, () => console.log("User Service running on 5002"));
