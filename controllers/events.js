const Event=require("../models/Event.js");
const Registration=require("../models/Registrations.js");

module.exports.index=async(req,res)=>{
    let allEvents=await Event.find();
    res.render("./events/showAllEvents.ejs",{
        allEvents,
        showBack:true,
        showCreate:true
    });
}

module.exports.renderNewForm=(req,res)=>{    
        res.render(
            "./events/newEvent.ejs",{
            showBack: true,
            showCreate: false   
        });
}

module.exports.createEvent=async (req,res)=>{
    let singleEvent=new Event(req.body);
    singleEvent.owner=req.user._id;
    await singleEvent.save()   
    res.redirect("/events");    
}

module.exports.showEvent=async(req,res)=>{    
    let {id}=req.params;
    let event=await Event.findById(id).populate("owner");
    res.render("./events/showEvent.ejs",{
        event,
        showBack: true,
        showCreate: true
    });
}

module.exports.renderEditForm=async(req,res)=>{
    let {id}=req.params;
    let event=await Event.findById(id);    
    res.render("./events/editEvent.ejs",{
        event,
        showBack: true,
        showCreate: false
    });
}

module.exports.updateEvent=async(req,res)=>{
    let {id}=req.params;
    let editedEvent =req.body;
    await Event.findByIdAndUpdate(id,editedEvent,{runValidators:true});
    req.flash("success","Event Updated Scuccessfully!")
    res.redirect(`/events/${id}`);
}

module.exports.deleteEvent=async(req,res)=>{
    let {id}=req.params;
    
    let deletedParticipants=await Registration.deleteMany({eventReg:id});

    let deletedEvent=await Event.findByIdAndDelete(id);
        console.log(deletedEvent);
        req.flash("success","Event Deleted Successfully.")
        return res.redirect("/events");  
    
}

module.exports.participantRegistration=async(req,res)=>{
    let {id}=req.params;
    let newRegistration=new Registration({
        participant:res.locals.currUser._id,
        eventReg:id
    })
    await newRegistration.save();
    req.flash("success","You have registered successfullly!");
    res.redirect(`/events/${id}`);
}

module.exports.participantList=async(req,res)=>{
    let {id}=req.params;
    let hostedEvent=await Event.findById(id);
    let allParticipants=await Registration.find({eventReg:id}).populate("participant");
    res.render("participation/registrations.ejs",{allParticipants,hostedEvent,showBack:true,showCreate:true});
}