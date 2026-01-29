const User = require('../models/userModel')
const express = require('express') 
const router = express.Router()
const auth = require('../middleware/isAuthrized')
const userController = require('../controllers/userController')
const {registerSchema} = require('../validators/userValidate')


// post operation 
router.post('/users',async(req,res,next)=>{
    try{
        await registerSchema.validateAsync(req.body)
        next()
    }
   catch (e) {
    return res.status(400).send({
        error: e.details ? e.details[0].message : e.message
    })
}

},userController.register)
router.post('/login',userController.login)

// // login opreation
// router.post('/login',async(req,res)=>{
//     try{
//         const user = await User.findByCredentials(req.body.email,req.body.password)
//         res.status(200).send(user)
        
//     }
//     catch(e){
//         res.status(400).send(e)
//     }
// })

module.exports=router