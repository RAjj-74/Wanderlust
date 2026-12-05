require("dotenv").config();
const mongoose=require('mongoose');
const listing=require("../Models/listings");
const initdata= require("./data.js")

main()
.then((res)=>{console.log(res)})
.catch((err)=>{console.log(err)});


async function main(){
    const connection=await mongoose.connect(process.env.ATLAS_URL);
    console.log("Connected to host:", mongoose.connection.host);
    console.log("Database name:", mongoose.connection.name);
}
const initDB=async()=>{
    await listing.deleteMany({});
    await listing.insertMany(initdata.data);
    console.log("Data Initialization successful");
}

initDB();

