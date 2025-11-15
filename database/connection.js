const mongoose=require('mongoose');

async function  connectionToDatabase(){

await mongoose.connect("mongodb+srv://kushaltimilsina51_db_user:horizon123@cluster0.lxflgjo.mongodb.net/?appName=Cluster0").then(()=>{
  console.log("Connect bhayo")
}).catch((error)=>{
  console.log("Error aayo",error);
})

}

module.exports=connectionToDatabase