const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const passport=require("passport");


const {isLoggedIn,saveRedirectUrl}=require("../utils/middlewares.js");
const {showUserDashboard,rederSignUpForm,signIn,renderLoginForm,login,logout}=require("../controllers/user.js");

//Show dashboard
router.get("/", isLoggedIn, wrapAsync(showUserDashboard));

//Signup page
//Signing In...
router
    .route("/signup")
    .get(rederSignUpForm)
    .post(saveRedirectUrl, wrapAsync(signIn));


//login form
//logging In...
router
    .route("/login")
    .get(renderLoginForm)
    .post(saveRedirectUrl, 
        passport.authenticate(
            "local",
            {
                failureRedirect:"/user/login",
                failureFlash:true
            }
        ),
        wrapAsync(
            login
    ))


//logging out...
router.get("/logout", isLoggedIn, logout)
module.exports=router;