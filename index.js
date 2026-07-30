// Boilerplate code:
const express = require('express');
const app = express();
const { resolve } = require('path');
const port = 3000;
// Middleware:
app.use(express.static("pages"));
app.use(express.json());  
// Routes:
app.get("/reqURL", (req, res) => {
  res.send("Response")
})
app.get("/filereq", (req, res) => {
  res.sendFile(resolve("pages/response.html"))
})
app.get("/top", (req, res) => {
  const size = req.query.size
  res.send(`<a href="/order?topping=cheese&size=${size}">Cheese</a>
  <a href="/order?topping=vegetable&size=${size}">Vegetable</a>
  <a href="/order?topping=meat&size=${size}">Meat</a>`)

})
app.get("/order", (req, res) => {
  const topping = req.query.topping
  const size = req.query.size
  res.json({size, topping})
})

// Port Config:
app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
