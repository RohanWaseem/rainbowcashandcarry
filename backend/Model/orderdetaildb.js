const mongoose = require("mongoose")

const OrderSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  number: { type: String, required: true },
  address: { type: String, required: true },
  addressregion: { type: String },
  deliverytime: { type: String, required: true },
  instruction: { type: String, default: "" },
  items: [
    {
      name: String,
      price: Number,
      quantity: Number,
      image: String
    }
  ]
}, { timestamps: true });

const detailorder = mongoose.model("orders", OrderSchema)
module.exports = detailorder;