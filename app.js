require("dotenv").config();

const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);


const express=require("express");
const mongoose=require("mongoose");
const path=require("path");
const methodOverride = require('method-override');
const ejsMate=require("ejs-mate");
const passport=require("passport");
const LocalStrategy=require("passport-local");
const session=require("express-session");
const { MongoStore }=require("connect-mongo");
const flash=require("connect-flash");


const ExpressError=require("./utils/ExpressError.js");
const User=require("./models/User.js");
const eventRouter=require("./routes/events.js");
const userRouter=require("./routes/user.js");



//app,database setup,view engine
const app=express();
const port=3000;
const DB_URL=process.env.ATLAS_DB_URL;

app.use(methodOverride('_method'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));
app.engine("ejs",ejsMate);

const store=MongoStore.create({
    mongoUrl:DB_URL,
    crypto:{
        secret:process.env.SECRET
    },
    touchAfter:24*60*60
})

store.on("error",(err)=>{
    console.error("Mongo session store error:",err);
})

const sessionOptions={
    store,
    secret:process.env.SECRET,
    resave:false, 
    saveUninitialized:true
};



app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()))
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


//res.local variables
app.use((req,res,next)=>{
    res.locals.successMsg=req.flash("success");
    res.locals.failureMsg=req.flash("error");
    res.locals.currUser=req.user;
    // console.log(req.user);
    next();
})


// Routes
app.get("/",(req,res)=>{
    res.render("home.ejs",{
        showBack:true,
        showCreate:true
    });
});


//API calls (router)
app.use("/events",eventRouter);
app.use("/user",userRouter)




//Error Handeling
app.use((req,res,next)=>{
    next(new ExpressError(404,"Page Not Found"));
})
app.use((err,req,res,next)=>{
    let {statusCode=500,message="Something went wrong"}=err;
    res.status(statusCode).render("./error.ejs",{
        message,
        showBack:true, 
        showCreate:false})
})

async function startServer() {
  await mongoose.connect(DB_URL);
  console.log("connected to db");

  

  app.listen(port, () => {
    console.log(`server listening at port: ${port}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
