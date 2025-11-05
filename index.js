const express = require('express')
const app = express()

const port = 7000


app.listen(port, ()=>{
    console.log("run this server 70000");
    
})


app.get("/team", (req , res)=>{
    res.send("bar bar try korar poro success hoic")
})


app.post("/about" , (req , res)=>{
    res.send( "etao kore feleci postmathoe theke")
})