// models/Cart.js
const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"signupdata",
    required:true
  

  },
  productId: String,
  name: String,
  weight: String,
  price: Number,
  quantity: Number,
  image: String,
  public_id: String,
});

module.exports = mongoose.model("Cart", cartSchema);
