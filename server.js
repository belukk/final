const express = require("express");
const app = express();

const animales = [
  { id: 1, nombre: "Perro" },
  { id: 2, nombre: "Gato" },
  { id: 3, nombre: "Conejo" }
];

app.get("/animales", (req, res) => {
  res.json(animales);
});

app.listen(3000, () => console.log("Servidor en http://localhost:3000"));
