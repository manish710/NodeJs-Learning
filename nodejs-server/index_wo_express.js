const http = require("http");
const fs = require("fs");

const myserver = http.createServer((req, res) => {
    //console.log("New Req Recieved.")
    //console.log(req);
    //res.end("Hello from Server");

    const log = `${Date.now()}: ${req.url} Req Recieved\n`
    fs.appendFile("log.txt", log, (err , data) => {
        switch(req.url)
        {
            case "/":
                res.end("HomePage"); 
            break;
            case "/about":
                res.end("I am Manish Dubey");
            break;
            default:
                res.end("404 Not Found");
        }
    })
});

myserver.listen(8000,()=> console.log("Server Started!!"));
