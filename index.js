require('dotenv').config()
const express = require('express') //importing express kinda

const app = express()
const port = 4000 //yha pe listen karega

app.get('/',(req, res) => {
    res.send('Hello World!')
}) //agr home p koi req aati h toh hm res m hello world send kr denge.

app.get('/twitter', (req, res)=>{
    res.send('musuhehehhe')
})

app.get('/login', (req, res) => {
    res.send('<h1>please login at chai aur code.</h1>')
})

app.get('/youtube', (req, res)=>{
    res.send("<h2>get out! bitches</h2>")
})
app.listen(process.env.PORT, () => {
    console.log(`example app listening on port ${port}`)
})
//this is a server entirely. 
//agr koi bhi code change kiya to baar baar restart krnaa pregaaa.
//install npm install dotenv and make a file named .env and write your sensitive info. there
//we will deploy it on digital ocean.