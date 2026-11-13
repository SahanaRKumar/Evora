const mongoose=require("mongoose");


const registrationSchema=new mongoose.Schema({
    participant:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    eventReg:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Event",
        required:true
    }
})

const Registration=mongoose.model("Registration",registrationSchema);

module.exports=Registration;