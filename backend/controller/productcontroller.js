
const productmodule = require("../modal/productmodel")

exports.products =async (req,res,next)=>
{

    const query = req.query.keyword?{name : 
        {
            $regex : req.query.keyword,
            $options : 'i'
        }
    }:{}

    const products =await productmodule.find(query)
    res.json({
        success : true,
        products
    })
}

exports.product = async (req,res,next)=>
{
    try
    {
        const product = await productmodule.findById(req.params.id)
        res.json({
            success : true,
            product
        })
    }
    catch(err)
    {
        res.status(404).json({
            success : false,
            message : "Unable to get the product ID"
        })
    }
}