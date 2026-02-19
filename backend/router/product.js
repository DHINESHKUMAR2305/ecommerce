
const express = require("express")
const { products, product } = require("../controller/productcontroller")

const router = express.Router()

router.route("/products").get(products)
router.route("/product/:id").get(product)

module.exports = router;