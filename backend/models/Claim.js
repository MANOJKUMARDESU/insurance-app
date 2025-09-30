const mongoose = require("mongoose");

const ClaimSchema = new mongoose.Schema(
  {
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
    incidentDate: {
      type: Date,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    amountClaimed: {
      type: Number,
      required: true,
    },
    assignedAgentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED"],
      default: "Pending",
    },
    decisionNotes: {
      type: String,
    },
    decidedByAgentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Claim", ClaimSchema);
