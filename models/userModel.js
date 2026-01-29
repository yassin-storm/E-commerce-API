const mongoose = require('mongoose')
const validator = require('validator')
const bcryptjs = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { type } = require('node:os')

const userSchema = new mongoose.Schema({
    userName:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        trim:true,
        lowercase:true,
        unique:true,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error(`this is not a rigth format for email try again ${value}`)
            }
        }
    },
    ID:{
        type:Number,
        required:true,
        minlength:3,
        maxlength:4,
        trim:true
    },
    password:{
        type:String,
        minlength:8,
        trim:true,
        required:true,
        validate(value){
            let password = new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])')
            if(!password.test(value)){
                throw new Error('must include number upper small letter and special charecter')
            }
        }
    },
    city:{
        type:String,
        trim:true,
        maxlength:15
    },
    age:{
        type:Number,
        trim:true,
        default:18,
        validate(value){
            if(value<0){
                throw new Error('invalid age must be positive ')
            }
        }
    },
    tokens:[{
        type:String,
        required:true
    }],
    role:{
        type:String,
        enum:['admin','user','guest'],
        default:'user'    
    }
    
})

// hash password 
userSchema.pre('save',async function (){
    const user = this
    console.log(user)

    if(user.isModified('password')){
        user.password = await bcryptjs.hash(user.password,8)
    }
})

// login method 
userSchema.statics.findByCredentials = async(email,password)=>{
    const user = await User.findOne({email:email})
    if(!user){
        throw new Error('unable to login there is a problem in password or email!')
    }
    const isMatch = await bcryptjs.compare(password,user.password)
    if(!isMatch){
        throw new Error('unable to login there is a problem in password or email!')
    }
    return user
}


const User = mongoose.model('User',userSchema)

module.exports=User