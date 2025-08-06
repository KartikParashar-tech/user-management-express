const express = require('express');
const router = require('./routes');
const mongoose = require("mongoose");
const app = express();
const port = 3000
const dotenv= require("dotenv")
dotenv.config()

app.use(express.json())
app.use("/v1", router)

mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log("connected to mongodb")

}).catch(() => {
    console.log("mongodb connection failed")

});
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
