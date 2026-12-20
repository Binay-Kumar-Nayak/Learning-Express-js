const express = require("express")

const app = express()

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/profile',(req,res,next)=>{
    return next(new Error("Something went wrong"))
})
app.use((err,req,res,next)=>{
    console.error(err.stack)
    res.status(500).send("Something Broke!")
})
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})