const express = require("express");
const {connectToMongoDB} = require("./connect");
const urlRoute = require("./routes/url");

const app = express();
const PORT = 8001;

// Connection
connectToMongoDB('mongodb://localhost:27017/short-url')
.then(()=> console.log("MongoDB Connected"))
.catch((err)=>console.log("Mongo Error", err));

//Middleware - Plugin
app.use(express.json());

// ROUTES
app.use("/url", urlRoute);


app.listen(PORT, () => console.log(`Server Started as PORT:${PORT}`));