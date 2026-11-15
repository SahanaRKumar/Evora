require("dotenv").config();

const mongoose=require("mongoose");
const Event=require("../models/Event.js")


let allData=require("./data.js");


main()
.then(()=>console.log("index.js connected to db")).catch(err => console.log(err));

async function main() {
  await mongoose.connect(process.env.ATLAS_DB_URL);
}

let initDatabase=async()=>{
    await Event.deleteMany();
    await Event.insertMany(allData);
    console.log("the database is initialized.")
}
initDatabase();