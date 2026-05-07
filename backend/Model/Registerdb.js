const mongoose = require("mongoose")

const farig = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:["client" , "owner" , "employee"],
        default:"client"
    }
})

const   register = mongoose.model("signupdata", farig)
module.exports = register;