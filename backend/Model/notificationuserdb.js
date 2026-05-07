const mongoose = require("mongoose");

const pushNotificationSchema = new mongoose.Schema({
  subscription: {
    endpoint: String,
    expirationTime: mongoose.Schema.Types.Mixed,
    keys: {
      p256dh: String,
      auth: String,
    }
  }
});

module.exports = mongoose.model("Pushnotification", pushNotificationSchema);
