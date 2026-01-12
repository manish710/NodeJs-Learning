const User = require("../models/user");

async function handleUserSignup(req, res) {
    const { fullName, email, password } = req.body;
    await User.create({
        fullName,
        email,
        password,
    });
    return res.redirect("/");
  }
  
  async function handleUserSignIn(req, res) {
    const { email, password } = req.body;
     //console.log(req.body);
    try {
      const token = await User.matchPasswordAndGenerateToken(email, password);
  
      return res.cookie("token", token).redirect("/");
    } catch (error) {
      return res.render("signin", {
        error: "Incorrect Email or Password",
      });
    }
  }
  



  module.exports = {
    handleUserSignup,
    handleUserSignIn,
  };
  