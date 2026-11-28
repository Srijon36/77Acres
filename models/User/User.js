
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true,
      select: false
    },

    phone: {
      type: String,
      default: ""
    },

    // A user can have multiple roles
    roles: {
      type: [{
        type: String,
        enum: ["buyer", "tenant", "owner", "admin"]
      }],
      default: ["buyer", "tenant"]
    },

    profileImage: {
      type: String,
      default: ""
    },

    // Individual or business account
    accountType: {
      type: String,
      enum: ["individual", "business"],
      default: "individual"
    },

    businessName: {
      type: String,
      default: ""
    },

    isVerified: {
      type: Boolean,
      default: false
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);
