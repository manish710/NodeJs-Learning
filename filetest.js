const fs = require("fs");

//Sync Write Method
console.log("1 Sync Write Start");
// const status = fs.writeFileSync("./test.txt","Hey there Sync");
// console.log(status);
console.log("2 Sync Write End*********************");

//--------------------------------------------------------------------------------------------

//Async Write Method
console.log("1 Async Write Start");
// fs.writeFile("./testasync.txt","Hey there Async",(err,result)=>{
//     if(err)
//     {
//         console.log("Error:",err);
//     }
//     else
//     {
//         console.log(result);
//     }
// });
console.log("2 Async Write End*********************");

//--------------------------------------------------------------------------------------------

//Sync File Read
console.log("1 Sync Read Start");
// const result = fs.readFileSync("./test.txt","utf-8");
// console.log(result);
console.log("2 Sync Read End*********************")

//--------------------------------------------------------------------------------------------

//Async File Read
console.log("1 ASync Read Start");
// fs.readFile("./testasync.txt","utf-8",(err,result)=>{
//     if(err)
//     {
//         console.log("Error:",err);
//     }
//     else
//     {
//         console.log(result);
//     }
// });
console.log("2 ASync Read End*********************");

//--------------------------------------------------------------------------------------------

//Sync File Append
console.log("1 Sync Append Start");
fs.appendFileSync("./test.txt",`\n${new Date().getDate().toLocaleString()} ${Math.floor(Math.random() * 11)}\n`);
console.log("2 Sync Append End*********************")

//Async File Read
console.log("1 Async Append Start");
fs.readFile("./testasync.txt",`\n${Date.now()} ${Math.floor(Math.random() * 11)}\n`,(err,result)=>{
    if(err)
    {
        console.log("Error:",err);
    }
    else
    {
        console.log(result);
    }
});
console.log("2 Async Append End*********************");

//--------------------------------------------------------------------------------------------

fs
