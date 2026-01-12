// Here we will apply MVC architechture for project Project-01
// We will refactor the index.js class from Project-01 project
const express = require("express");
const { connectMongoDB } = require("./connection");

const { logReqRes } = require("./middlerwares");

const userRouter = require('./routes/user');

const app = express();
const PORT = 8000;

// Connection
connectMongoDB("mongodb://localhost:27017/youtube-app-1")
.then(()=> console.log("MongoDB Connected"))
.catch((err)=>console.log("Mongo Error", err));

//Middleware - Plugin
app.use(express.urlencoded({ extended: false }));
app.use(logReqRes("log.txt"));

// ROUTES
app.use("/api/users", userRouter);

app.listen(PORT, () => console.log(`Server Started at PORT:${PORT}`));