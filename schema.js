const Joi=require("joi");

module.exports.eventSchema=Joi.object({
    
        title: Joi.string().required(),
        description: Joi.string().required(),
        teamSize: Joi.string().required(),
        location: Joi.string().required(),
        mode: Joi.string().valid("Online","Offline").required(),
        date: Joi.date().required(),
        bannerImage: Joi.string().uri({
            scheme: ['http', 'https']
        }).allow("",null).optional()
    
});