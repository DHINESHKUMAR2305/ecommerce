
const mongoose = require("mongoose")

const connectiondatabase = ()=>
{
    mongoose.connect(process.env.databaselink).then((con)=>
    {
        console.log(con.connection.host)
    })
}
module.exports = connectiondatabase