const ordermodel = require("../modal/ordermodel")
const productmodule = require("../modal/productmodel")

exports.order = async (req, res) => {
    try {
        const cartItems = req.body;

        // 1️⃣ Stock check
        for (const item of cartItems) {
            const product = await productmodule.findById(item.product._id);

            if (product.stock < item.qty) {
                return res.status(400).json({
                    success: false,
                    message: `${product.name} has only ${product.stock} items left`
                });
            }
        }

        // 2️⃣ Reduce stock
        for (const item of cartItems) {
            const product = await productmodule.findById(item.product._id);
            product.stock -= item.qty;
            await product.save();
        }

        // 3️⃣ Calculate amount
        const amount = Number(
            cartItems.reduce(
                (acc, item) => acc + item.product.price * item.qty,
                0
            ).toFixed(2)
        );

        // 4️⃣ Create order
        const order = await ordermodel.create({
            cartItems,
            amount,
            status: "pending"
        });

        res.json({
            success: true,
            order
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};