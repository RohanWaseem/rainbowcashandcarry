const mongoose = require("mongoose")


const farig = new mongoose.Schema({
    city:{
        type:String,
        required:true,
        default:"lahore"
    },
    area:{
        type:String,
        required:true,
        default:"tajpura"
    }

})


const deliver = mongoose.model("deliverydatas" , farig)

module.exports =  deliver