const express = require('express');
const app = express();

app.set("view engine","ejs")
app.use(express.static("./public"));

app.get('/',function(req,res){
    res.render("index",{data:"New"})
});
app.get('/contact',function(req,res){
    res.render("contact")
});

app.listen(3000,()=>{
    console.log("App is runing on http://localhost:3000")
});