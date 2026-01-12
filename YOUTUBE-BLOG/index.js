const path = require("path");
const express = require("express");
const { connectToMongoDB } = require("./connect");
const cookieParser = require("cookie-parser");

const userRoute = require('./routes/user');
const { checkForAuthenticationCookie } = require("./middlewares/authentication");

const app = express();
const PORT = 8000;

connectToMongoDB(process.env.MONGODB ?? "mongodb://localhost:27017/blogify").then(() =>
    console.log("Mongodb connected")
  );

//Middleware
app.set("view engine","ejs");
app.set("views", path.resolve("./views"));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthenticationCookie('token'));

//Routes
app.get("/",(req,res)=>{
    res.render("home", {
      user: req.user,
    });
});

app.use("/user",userRoute);



app.listen(PORT,() => console.log(`Server Started at PORT: ${PORT}`));