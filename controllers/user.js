const Registration=require("../models/Registrations.js");
const Event=require("../models/Event.js");
const User=require("../models/User.js");



module.exports.showUserDashboard=async(req,res)=>{
    const hostedEvents=await Event.find({owner:req.user._id}).sort({date:1});
    const registrations=await Registration.find({participant:req.user._id})
        .populate("eventReg")
        .sort({ _id: -1 });
    const participatingEvents=registrations
        .map(registration=>registration.eventReg)
        .filter(Boolean);
    res.render("./users/dashboard.ejs",{
        hostedEvents,
        participatingEvents,
        showBack:true,
        showCreate:false
    });
}

module.exports.rederSignUpForm=(req,res)=>{
    res.render("./users/signup.ejs",{showBack:true,showCreate:false}  );
}

module.exports.signIn=async(req,res)=>{    
    try{
        let {email,username,password}=req.body;
        let newUser=new User({email,username});
        let registeredUser=await User.register(newUser,password);
        let redirectUrl=res.locals.redirectUrl||"/events";
        req.login(registeredUser,(err)=>{
            if(err){
                return next(err);
            }
            req.flash("success","Signup successfull and loggedin");
            res.redirect("redirectUrl");
        });        
    }catch(e){
        req.flash("error",e.message);
        res.redirect("/user/signup");
    }    
}

module.exports.renderLoginForm=(req,res)=>{
    res.render("./users/login.ejs",
        {showBack:true,showCreate:false});
}

module.exports.login=async(req,res)=>{
    req.flash("success","login succesful")
    let redirectUrl=res.locals.redirectUrl||"/events";
    delete req.session.redirectUrl;
    res.redirect(redirectUrl);
}

module.exports.logout=(req,res,next)=>{
    req.logout((err)=>{
        if(err){
            next(err);
            return;
        }
        req.flash("success","You are Logged OUT");
        res.redirect("/events");
    })
}