// const getLoginRedirectUrl=(req)=>{
//     if(req.method==="GET"){
//         return req.originalUrl;
//     }

//     const referer=req.get("referer");
//     const host=req.get("host");
//     if(!referer || !host){
//         return "/events";
//     }

//     try{
//         const refererUrl=new URL(referer,`${req.protocol}://${host}`);
//         if(refererUrl.host.toLowerCase()===host.toLowerCase()){
//             return `${refererUrl.pathname}${refererUrl.search}`;
//         }
//     }catch(error){
//         if(!(error instanceof TypeError)){
//             throw error;
//         }
//     }

//     return "/events";
// }

const getRedirectUrl=(req)=>{
    let {id}=req.params;
    req.session.currEventId=id;
    return req.originalUrl||`/events/${id}`||"/events";
}

module.exports.isLoggedIn=(req,res,next)=>{
    if(!req.isAuthenticated()){
        // console.log(req.originalUrl);
        req.session.redirectUrl=getRedirectUrl(req);     
        req.flash("error","Yor were not Logged In")
        res.redirect("/user/login");
        return;
    }
    next();
}

module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }
    if(req.session.currEventId){
        res.locals.currEventId=req.session.currEventId;
        
    }
    next();
    
}
const ExpressError=require("../utils/ExpressError.js")
const {eventSchema}=require("../schema.js");
module.exports.validateEvent=(req,res,next)=>{    
    let {error}=eventSchema.validate(req.body);
    if(error){
        throw new ExpressError(400,error.message);
    }
    next();
}

const Event=require("../models/Event.js");
module.exports.isOwner=async(req,res,next)=>{
    let {id}=req.params;
    let currEvent=await Event.findById(id);
    // console.log(currEvent);
    if(!currEvent.owner._id.equals(res.locals.currUser._id)){
        req.flash("error","You don't own this post.");
        return res.redirect(`/events/${id}`);
    }
    next();
}

module.exports.isNotOwner=async(req,res,next)=>{
    let {id}=req.params;
    // console.log(id);
    let currEvent=await Event.findById(id);
    if(res.locals.currUser._id.equals(currEvent.owner._id)){
        req.flash("error","You cannot Participate, you are the OWNER");
        return res.redirect(`/events/${currEvent._id}`);
    }
    next();
}

const Registration=require("../models/Registrations.js");
module.exports.hasParticipated=async(req,res,next)=>{
    let {id}=req.params;
    let currUserId=res.locals.currUser._id;
    let result=await Registration.find({
        eventReg:id,
        participant:currUserId
    })

    if(result.length>0){
         req.flash("error","You are already participating!!");
        return res.redirect(`/events/${id}`);
    }    
   next();
}