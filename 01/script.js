const express = require('express');
const app = express();
app.use((req,res,next)=>{
    console.log("Hello this is a middelware");
    next();
})

app.get('/',function(req,res){
    res.send("Hello Express js!")
});

app.get('/profile',function(req,res){
    res.send("Hello this is profile route")
});

app.listen(3000,()=>{
    console.log("App is runing on http://localhost:3000")
});