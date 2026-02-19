
const mongoose = require("mongoose")
const productschema = new mongoose.Schema(
    {
        name:String,
        price:String,
        description:String,
        rating:String,
        images:[
            {image:String}
        ],
        category:String,
        seller:String,
        stock:String,
        numOfReviews:String,
        createdAt:Date
    }
)

const productmodule = mongoose.model("products",productschema)

module.exports = productmodule