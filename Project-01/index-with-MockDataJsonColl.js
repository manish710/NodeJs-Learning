const express = require("express");
const fs = require("fs");
const users = require("./MOCK_DATA.json");
const { type } = require("os");

const app = express();
const PORT = 8000;


//Middleware - Plugin
app.use(express.urlencoded({ extended: false }));


// ROUTES
app.get("/users", (req, res) => {
  const html = `
    <ul>
        ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
    </ul>
    `;
  res.send(html);
});

// Rest API
app.get("/api/users", (req, res) => {
  return res.json(users);
});

app
  .route("/api/users/:id")
  .get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    return res.json(user);
  })
  .patch((req, res) => {
    const id = Number(req.params.id);
    const body = req.body;
    console.log(body);
    const user = users.find((user) => user.id === id);
    console.log(user);

    user.first_name=body.first_name,
    user.last_name=body.last_name,
    user.email=body.email
    user.gender=body.gender,
    user.job_title=body.job_title

    fs.writeFile("./MOCK_DATA.json",JSON.stringify(users),(err, data)=> {
        if(err) throw err;
        return res.json({ status: "Success", id: user.id });
    });
    //return res.json({ status: "Pending" });
  })
  .delete((req, res) => {
    // TODO : Delete User with ID
    const id = Number(req.params.id);
    return res.json({ status: "Pending" });
  });

/// Below Request can be written as above since they gave common uRL route except HTTP method
// app.patch("/api/users/:id", (req,res) => {
//     // TODO : Edit User with ID
//     const id = Number(req.params.id);
//     return res.json({status : "Pending ${Id}"});
// });

// app.delete("/api/users/:id", (req,res) => {
//     // TODO : Delete User with ID
//     const id = Number(req.params.id);
//     return res.json({status : "Pending ${Id}"});
// });

app.post("/api/users", (req, res) => {
  const body = req.body;
  //console.log("body", body);
 
    users.push({...body, id: users.length+1});
    fs.appendFile("./MOCK_DATA.json",JSON.stringify(users),(err, data)=> {
        return res.json({ status: "Success", id: users.length });
    });
});

app.listen(PORT, () => console.log(`Server Started at PORT:${PORT}`));
