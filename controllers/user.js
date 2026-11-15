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

module.exports.signIn=async(req,res,next)=>{    
    try{
        let {email,username,password}=req.body;
        let newUser=new User({email,username});
        let registeredUser=await User.register(newUser,password);
        const redirectUrl=res.locals.redirectUrl||"/events";
        let id=res.locals.currEventId;
        delete req.session.currEventId;
        delete req.session.redirectUrl;
        await new Promise((resolve, reject) => {
            req.login(registeredUser, (err) => {
                if (err) return reject(err);
                resolve();
            });
        });
        req.flash("success","Signup successfull and loggedin");
        if(id){
            let newRegistration=new Registration({
                participant:req.user._id,
                eventReg:id
            })
            await newRegistration.save();
            req.flash("success","You have registered successfullly!");
            return res.redirect(`/events/${id}`);
        }
        res.redirect(redirectUrl);       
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
    let id=res.locals.currEventId;
    delete req.session.currEventId;
    let redirectUrl=res.locals.redirectUrl||"/events";

        if(id){
            let result=await Registration.find({
                eventReg:id,
                participant:req.user._id
            })
            if(result && result.length>0){
                req.flash("error","You have alredy registered");
                return res.redirect(`/events/${id}`);
            }


            let newRegistration=new Registration({
                participant:req.user._id,
                eventReg:id
            })
            await newRegistration.save();
            req.flash("success","You have registered successfullly!");
            return res.redirect(`/events/${id}`);
        }
    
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