import express from 'express'
const app= express()

// app.use((req,res,next)=>{
//     console.log("user accesing"+req.url+"page")
//     next();
// })

function ageCheck(req,res,next){
    if(!req.query.age || req.query.age<18){
        res.send("you are not allowed to access this page")
    }
    else{
        next();}
}

app.use(ageCheck)

app.get('/',(req,res)=>{
    res.send("welcome to home page")
})

app.get('/login',(req,res)=>{
    res.send("welcome to login page")
})

app.get('/admin',(req,res)=>{
    res.send("welcome to admin page")
})

app.listen(3001)