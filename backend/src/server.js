const path = require("path");
require("dotenv").config({path:path.resolve(__dirname,"./.env")})
const app = require("./app")
const connectToDB = require("./config/database")
connectToDB()
app.listen(3000,() => {
    console.log("Server is running on port 3000")
})