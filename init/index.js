const mongoose=require("mongoose");
const Event=require("../models/Event.js")
const MONGO_URL="mongodb://127.0.0.1:27017/Evora"

let allData=require("./data.js");


main()
.then(()=>console.log("index.js connected to db")).catch(err => console.log(err));

async function main() {
  await mongoose.connect(MONGO_URL);
}

let initDatabase=async()=>{
    await Event.deleteMany();
    allData=allData.map((obj)=>({...obj,owner:"6af326174cf1cf7232f920eb"}))
    await Event.insertMany(allData);
    console.log("the database is initialized.")
}
initDatabase();