const mongoose=require("mongoose");

const IMG_URL= "https://plus.unsplash.com/premium_vector-1729167596439-ca7755aaf3a2?q=80&w=991&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

const EventSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
        maxLength:50
    },
    description:{
        type:String,
        maxLength:1000,
        required:true
    },
    teamSize:{
        type:String,
        min:1,
        required:true
    },
    location:{
        type:String,
        maxLength:100,
        required:true
    },
    mode:{
        type:String,
        enum:["Online","Offline"],
        required:true
    },
    date:{
        type:Date,
        default:Date.now()
    },
    bannerImage: {
    type: String,
    default: IMG_URL,
    set: (value) => value === "" ? IMG_URL : value,
    validate: {
        validator: (value) => {
            try {
                const url = new URL(value);
                return url.protocol === "http:" || url.protocol === "https:";
            } catch {
                return false;
            }
        },
        message: "Please provide a valid HTTP or HTTPS URL."
    }},
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
})
const Event =mongoose.model("Event",EventSchema);
module.exports=Event;