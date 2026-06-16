require("dotenv").config();

const express = require("express");
const app = express();
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();

const PORT = process.env.PORT || 8080;



app.get("/", (req, res) => {
    res.send("Server is Running");
});



app.use("/auth", authRoutes);
app.use("/", userRoutes);

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});