const express = require("express");
const mongoose = require("mongoose");
const categoryRoutes = require("./routers/categoryRouter");
const productRoutes = require("./routers/productRouter");
const Product = require("./models/product");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

// API Routes
app.use("/products", productRoutes);
app.use("/categories", categoryRoutes);

const seedInitialData = async () => {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany([
        {
          title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
          price: 109.95,
          description: "Your perfect pack for everyday use and walks in the forest. Stashes your laptop (up to 15 inches) in the padded sleeve, your daily...",
          image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg"
        },
        {
          title: "Mens Casual Premium Slim Fit T-Shirts",
          price: 22.3,
          description: "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing.",
          image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg"
        },
        {
          title: "Mens Cotton Jacket",
          price: 55.99,
          description: "great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, cycling, traveling or other outdoors.",
          image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg"
        },
        {
          title: "Mens Casual Slim Fit",
          price: 15.99,
          description: "The color could be slightly different between on the screen and in practice.",
          image: "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg"
        }
      ]);
      console.log("🌱 Sample data seeded!");
    }
  } catch (err) {
    console.error("Seeding error:", err.message);
  }
};

const connectDB = async () => {
  const uris = [
    process.env.MONGODB_URL,
    "mongodb://127.0.0.1:27017/product_db"
  ].filter(Boolean);

  for (const uri of uris) {
    try {
      console.log(`Connecting to MongoDB...`);
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
      console.log("✅ MongoDB Connected successfully");
      await seedInitialData();
      return;
    } catch (err) {
      console.warn(`⚠️ DB connection attempt skipped/failed:`, err.message);
      await mongoose.disconnect().catch(() => {});
    }
  }
  console.log("ℹ️ Server running with in-memory fallback data support.");
};

app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
  connectDB();
});