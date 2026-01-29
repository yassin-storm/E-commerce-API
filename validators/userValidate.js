const Joi = require('joi')

exports.registerSchema = Joi.object({
    userName: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    age: Joi.number().min(18).default(18),
    city: Joi.string().max(15),
    role: Joi.string().valid('user', 'admin', 'guest').default('user'),
    ID: Joi.number().min(10).max(9999).required()
})
