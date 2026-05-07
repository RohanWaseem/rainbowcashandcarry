const mongoose = require("mongoose");

const farig = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
    image: {
    type: String,
    required: true,
    },
    publicId:{
      type:String,
      required:true
    }
});

const Category = mongoose.model("mainbanner", farig);
module.exports = Category;