require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Conexión a MongoDB local
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Conectado a MongoDB local"))
  .catch(err => console.error("❌ Error de conexión:", err));

// Eventos de conexión
mongoose.connection.on("connected", () => {
  console.log("🔗 Conexión establecida con MongoDB");
});

mongoose.connection.on("error", (err) => {
  console.error("❌ Error en la conexión:", err);
});

mongoose.connection.on("disconnected", () => {
  console.log("⚠️ Conexión con MongoDB perdida");
});

// Modelo de Propiedad
const HouseSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  image: String
});

const House = mongoose.model("House", HouseSchema);

// Rutas
app.get("/api/houses", async (req, res) => {
  try {
    const houses = await House.find();
    res.json(houses);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener casas" });
  }
});

app.post("/api/houses", async (req, res) => {
  try {
    const newHouse = new House(req.body);
    await newHouse.save();
    res.json(newHouse);
  } catch (err) {
    res.status(500).json({ error: "Error al guardar casa" });
  }
});

// Servidor
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`));