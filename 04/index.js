const express = require("express")
const path = require('path')
require('dotenv').config()
const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,'public')))
app.set('view engine','ejs')

app.get('/', (req, res) => {
  res.render('index')
})

app.get('/profile/:username', (req, res) => {
  let user = req.params.username
  res.send(`welcome ${user}`)
})
app.listen(process.env.PORT, () => {
  console.log(`Server is running on ${process.env.PORT}`)
})