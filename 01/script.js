const express = require('express');
const app = express();

app.get('/',function(req,res){
    res.send("Hello Express js!")
});

app.listen(3000,()=>{
    console.log("App is runing on http://localhost:3000")
});