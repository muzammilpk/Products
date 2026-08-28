require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/product");

const mongoUri = process.env.MONGODB_URL || "mongodb+srv://25mp2430_db_user:10HNVu0QYVmxzv99@cluster0.4gv1ebk.mongodb.net/RITDB";

async function seed() {
    try {
        await mongoose.connect(mongoUri);
        console.log("Connected to DB...");

        const product = new Product({
            title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
            price: 109.95,
            description: "Your perfect pack for everyday use and walks in the forest. Stashes your laptop (up to 15 inches) in the padded sleeve, your daily...",
            image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg"
        });

        await product.save();
        console.log("Successfully added product to DB:", product);
    } catch (error) {
        console.error("Error seeding product:", error);
    } finally {
        await mongoose.disconnect();
        console.log("Disconnected from DB");
    }
}

seed();
