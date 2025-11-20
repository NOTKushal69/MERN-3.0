const express=require('express'); // express module require garda it return function
require('dotenv').config();
const connectionToDatabase = require('./database/connection');
const app=express() //express function gets call and the returned resources(method) are stored in app variable
connectionToDatabase()
app.get("/",(req,res)=>{
res.status(200).json({
  message:"hello bro"
})
})
app.get("/about",(req,res)=>{
res.json({
message:"This is about page"
})
})
 


// listen vaneko euta method ho
app.listen(process.env.PORT,()=>{
  console.log(`Successfully server started at portnumber ${process.env.PORT}`)
})
//connecting string mongodb+srv://kushaltimilsina51_db_user:horizon123@cluster0.lxflgjo.mongodb.net/?appName=Cluster0