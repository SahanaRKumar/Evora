const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const {isLoggedIn,validateEvent,isOwner,isNotOwner,hasParticipated}=require("../utils/middlewares.js");
const {index,renderNewForm,createEvent,showEvent,renderEditForm,updateEvent,deleteEvent, participantRegistration,participantList}=require("../controllers/events.js")

//Index route
//Create route
router
    .route("/")
    .get(wrapAsync(index))
    .post(isLoggedIn, validateEvent,wrapAsync(createEvent));

//New Event
router.get("/new",isLoggedIn, renderNewForm);

//Show route
//Delete route
//Update Route
router
    .route("/:id")
    .get(wrapAsync(showEvent))
    .put(isLoggedIn, validateEvent, isOwner, wrapAsync(updateEvent))
    .delete(isLoggedIn, isOwner, wrapAsync(deleteEvent));
    

//Edit route
router.get("/:id/edit", isLoggedIn, wrapAsync(renderEditForm));


//List of Participants
//Participant Registering...
router
    .route("/:id/registrations")
    .get(isLoggedIn, isOwner, wrapAsync(participantList))
    .post( isLoggedIn, isNotOwner, hasParticipated, wrapAsync(participantRegistration));

module.exports=router;