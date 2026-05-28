const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");

// GET / — Homepage
router.get("/", productController.getHomepage);

// GET /men
router.get("/men", productController.getMen);

// GET /women
router.get("/women", productController.getWomen);

// GET /kids
router.get("/kids", productController.getKids);

// GET /sale
router.get("/sale", productController.getSale);

module.exports = router;
