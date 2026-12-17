import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv"

dotenv.config();
const app = express();
app.use(express.json());

import dns from "node:dns/promises"
import { error } from "node:console";
import { connect } from "node:http2";
dns.setServers(["1.1.1.1","8.8.8.8"])

async function ConnectDB() {
  try{
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected")
  } catch (error) {
    console.log("MongoDB connection error:", error)
  }
}

ConnectDB();

let products = [
  {
    id: 1,
    name: "MSI GeForce RTX 4060",
    price: 4500,
    imageUrl:
      "https://lh5.googleusercontent.com/proxy/zJII73E73KhVKw6LG10FnvKWGsYnQaKabgvjFkJR_x0BYmYKNSFehAwp2cM_H2HVsXJt1Yz4XFXiYednc3NACNKduIaaJfkL-fYRXdnYFA4j6fcUj9jZR8gHEIno4ck4CMJmaNg",
    desc: "The MSI GeForce RTX 4060 VENTUS 2X BLACK 8G OC is a high-performance graphics card designed for gaming, streaming, and content creation",
  },
  {
    id: 2,
    name: "MSI GeForce RTX 4060",
    price: 4500,
    imageUrl:
      "https://ronin.pk/cdn/shop/files/05MicroUSB.webp?v=1782111053&width=3840",
    desc: "The R-615 Charger is a versatile and efficient charging solution designed for modern devices. With its compact design, it easily fits into any space, making it perfect for home, office, or travel use.",
  },
];

app.get("/products", (req, res) => {
  try {
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: "something went wrong" });
  }
});

app.post("/products", (req, res) => {
  const newProducts = req.body;
  products.push(newProducts);
  res.status(201).json(newProducts);
});

app.delete("/products/:id", (req,res)=>{
  const {id} = req.params;
  products = products.filter((product) => product.id !== parseInt(id))
  res.status(204).send()
})

app.put("/products/:id",(req,res)=>{
  const {id} =req.params;
  const updateProduct = req.body;

  const index = products.findIndex((product)=>product.id === parseInt(id))
  if (index !==-1){
    products[index] = {...products[index], ...updateProduct};
    res.json(products[index]);
  } else {
    res.status(404).json({message: "product not found"})
  }
})

app.listen(5050, () => {
  console.log("Server running on http://localhost:5050");
});
