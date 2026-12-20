const fs = require("fs");

// fs.writeFile("hello.txt","Hello World!",function(err){
//     if(err) console.log(err)
//     else console.log("Done")
// })

fs.appendFile("hello.txt","Hello This is a appended text",function(err){
    if(err) console.log(err)
    else console.log("Done")
})