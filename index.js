require('dotenv').config();
const express = require("express");
const connectDB = require('./connection/conectDB');
const userRoutes = require("./routes/userRoutes");
const cors = require('cors');

const url = process.env.Mongo_Url;
const app = express();

app.use(express.json());
app.use(cors());

const port = 9000;
connectDB(url);

app.use("/api/products", userRoutes)

app.listen(port, () => {
    console.log("App runing on the", port)
})