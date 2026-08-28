const express = require("express");
const Product = require("../models/product");

const router = express.Router();

const fallbackProducts = [
  {
    _id: "1",
    title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    price: 109.95,
    description: "Your perfect pack for everyday use and walks in the forest. Stashes your laptop (up to 15 inches) in the padded sleeve, your daily...",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg"
  },
  {
    _id: "2",
    title: "Mens Casual Premium Slim Fit T-Shirts",
    price: 22.3,
    description: "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing.",
    image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg"
  },
  {
    _id: "3",
    title: "Mens Cotton Jacket",
    price: 55.99,
    description: "great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, cycling, traveling or other outdoors.",
    image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg"
  },
  {
    _id: "4",
    title: "Mens Casual Slim Fit",
    price: 15.99,
    description: "The color could be slightly different between on the screen and in practice.",
    image: "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg"
  }
];

// Get all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    if (products && products.length > 0) {
      return res.json(products);
    }
    return res.json(fallbackProducts);
  } catch (err) {
    return res.json(fallbackProducts);
  }
});

// Get product by MongoDB ID
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json(product);
  } catch (err) {
    res.status(400).json({
      message: "Invalid product ID",
    });
  }
});

// Create a new product
//post

router.post('/', async (req, res) => {
  try {

    if (!req.body) res.status(400).json.apply({ message: "product details are required" })
    const { title, price, image, description } = req.body

    if (!title || !price) res.status(400).json({ message: "title and price is required" })
    const product = new Product({ title, price, image, description })
    await product.save()


    res.status(201).json({
      message: "product added",
      product: product
    })
  } catch (error) {
    res.status(404).json({ error: error.message })

  }
})

// Update product
router.patch("/:id", async (req, res) => {
  try {
    // Check if request body is empty
    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({
        message: "Request body is required",
      });
    }

    const productID = req.params.id;

    if (!productID) {
      return res.status(400).json({
        error: "Product ID is required",
      });
    }

    const product = await Product.findByIdAndUpdate(productID, req.body, {
      new: true,
      runValidators: true, // validates updated fields
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

//Delete request
router.delete("/:id", async (req, res) => {
  try {
    // Check if request body is empty

    const productID = req.params.id;

    if (!productID) {
      return res.status(400).json({
        error: "Product ID is required",
      });
    }

    const product = await Product.findByIdAndDelete(productID);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product Deleted successfully",
    });
  } catch (err) {
    console.log(error.message);
    res.status(500).json({
      message: err.message,
    });
  }
});

//AI description generstor

router.post("/generate-description", async (req, res) => {
  const { productName, keywords } = req.body;
  const prompt = `Write a compelling 2-3 sentence ecomerce product description for peoduct : ${productName}
  Keywords : ${keywords}
  Tone : persuasive,concise,no markdown.  `;
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL}:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      },
    );
    const data =await response.json()
    //const description =data?.candidates[0].parts[0].text
    const description = data?.candidates?.[0]?.content?.parts?.[0]?.text
    res.status(200).json({description})
    console.log(data)
  } catch (error) {
    console.log(error)
    res.status(500).json({error:error.message})
  }
});

module.exports = router;
