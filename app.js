const express=require('express'); // express module require garda it return function
const app=express() //express function gets call and the returned resources(method) are stored in app variable


app.get("/",(req,res)=>{
res.json({
  message:"hello bro"
})
})
app.get("/about",(req,res)=>{
res.json({
message:"This is about page"
})
})
 


// listen vaneko euta method ho
app.listen(3799,()=>{
  console.log(`Successfully server started at portnumber ${3799}`)
})