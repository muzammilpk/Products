const express = require("express");
const Category = require("../models/category");

const router = express.Router();


  // GET /categories
  router.get("/", async (req, res) => {
    try {
      const categories = await Category.find();

      res.status(200).json(categories);
    } catch (err) {
      res.status(500).json({
        message: err.message,
      });
    }
  });

//Get Category by id
router.get("/:id", async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    res.status(200).json(category);
  } catch (err) {
    res.status(400).json({
      message: "Invalid category ID",
    });
  }
});

//POST

router.post("/", async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Category Name is Missing!",
      });
    }

    const exist = await Category.findOne({ name });

    if (exist) {
      return res.status(400).json({
        message: "Category Already Exists",
      });
    }

    const category = await Category.create({ name });

    return res.status(201).json({
      message: "Category created successfully",
      category,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
});



// PUT /categories/:id
router.put("/:id", async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Category name is required",
      });
    }

    const updatedCategory = await Category.findByIdAndUpdate(
      req.params.id,
      { name },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedCategory) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    res.status(200).json({
      message: "Category updated successfully",
      category: updatedCategory,
    });
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
});


//delete product by name
// categories/nid
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const exists = await Category.findById(id);

    if (!exists) {
      return res.status(404).json({
        message: "Category does not exist",
      });
    }

    await Category.findByIdAndDelete(id);

     res.status(200).json({
      message: `Category  id:"+${id}+" deleted successfully`,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
});


module.exports = router;
