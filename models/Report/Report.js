
const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
      required: true
    },

    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    category: {
      type: String,
      enum: [
        "fake_listing",
        "deposit_fraud",
        "misleading_information",
        "ownership_concern",
        "maintenance",
        "other"
      ],
      required: true
    },

    description: {
      type: String,
      required: true,
      maxlength: 3000
    },

    status: {
      type: String,
      enum: [
        "pending",
        "under_review",
        "substantiated",
        "dismissed"
      ],
      default: "pending"
    },

    moderatorNote: {
      type: String,
      default: ""
    },

    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    reviewedAt: {
      type: Date
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Report", reportSchema);
