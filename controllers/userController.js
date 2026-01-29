const User = require('../models/userModel')
const jwt = require('jsonwebtoken')

// register 
exports.register = async(req,res)=>{
    try{
        const user = new User(req.body)
        await user.save()
        res.status(200).send(user)
    }
    catch(e){
        res.status(400).send(e.message)
    }
}

// login
exports.login = async(req,res)=>{
    try{
        const user = await User.findByCredentials(
            req.body.email,
            req.body.password
        )
        const tokens = await user.tokens.concat(token)
        await user.save()

        res.status(200).send({user,tokens})

    }
    catch(e){
        res.status(400).send(e.message)
    }
}