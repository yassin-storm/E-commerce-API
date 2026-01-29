const jwt = require('jsonwebtoken')
const User = require('../models/userModel')

const auth = async(req,res,next)=>{
    try{
        const authHeader = req.headers.authorization
        console.log(`Auth Header ${authHeader}`)

        if(!authHeader){
            throw new Error('no authorization header')
        }

        const token = authHeader.split(' ')[1]
        console.log(`only token ${token}`)

        const decoded = jwt.verify(token,'yassin')
        console.log(`decoded : ${decoded}`)

         const user = await User.findOne({
            _id:decoded._id,
            'tokens.token':token
         })
         console.log(`USER: ${user}`)

         if(!user){
            throw new Error(`not found user`)
        }

        req.user=user
        req.token=token

        next()

    }
    catch(e){
        console.log('ERROR! to authenticate ' , e.message)
        res.status(401).send('please authenticate! ')
    }
}

module.exports=auth