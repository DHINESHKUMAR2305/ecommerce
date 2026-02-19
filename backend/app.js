

const express = require("express")
const dotenv = require("dotenv")
const path = require("path")
const orderrouter = require("./router/order")
const productrouter = require("./router/product")
const connectiondatabase = require("./config/connectiondatabase")
const cors = require("cors")

const app = express();
dotenv.config({path:path.join(__dirname,"config","config.env")})
connectiondatabase();
app.use(express.json());
app.use(cors())
app.use("/app/",orderrouter)
app.use("/app/",productrouter)



app.listen(process.env.PORT_NO,()=>
{
    console.log(`your port no is ${process.env.PORT_NO}`)
})