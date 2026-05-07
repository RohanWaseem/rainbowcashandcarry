const mongoose = require("mongoose")

const set = new mongoose.Schema({
    category:{
        type:String,
        required:true
    },
    name:{
        type:String,
        required:true,

    },
    image:{
        type:String,
        required:true
    },
    brand:{
        type:String,
        required:true,
    },
    price:{
        type:String,
        required:true
    },
    weight:{
        type:String,
        required:true
    },
    section:{
        type:String,
        required:true
    },
    publicId:{
        type:String,
        required:true
    }
})

const Productdetail = new mongoose.model("allitems",set)
module.exports =  Productdetail;