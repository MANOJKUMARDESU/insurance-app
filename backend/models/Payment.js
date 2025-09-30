const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  userPolicyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "UserPolicy",
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  method: {
    type: String,
    enum: ["CARD", "NET BANKING", "OFFLINE", "SIMULATED","DEBIT CARD"],
    required: true,
  },
  reference: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Payment", paymentSchema);