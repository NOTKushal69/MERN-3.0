const mongoose=require('mongoose');

async function  connectionToDatabase(){

await mongoose.connect(process.env.MONGODB_URI).then(()=>{
  console.log("Connect bhayo")
}).catch((error)=>{
  console.log("Error aayo",error);
})

}

module.exports=connectionToDatabase