
const express = require("express")
const { order } = require("../controller/ordercontroller")


const router = express.Router()

router.route("/order").post(order)

module.exports = router
