
const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    // Basic property information
    title: {
      type: String,
      required: true,
      trim: true
    },

    propertyType: {
      type: String,
      enum: [
        "house",
        "flat",
        "godown",
        "warehouse",
        "shop",
        "office",
        "land"
      ],
      required: true
    },

    // Sale or rental listing
    listingType: {
      type: String,
      enum: ["sale", "rent"],
      required: true
    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    // Property location
    address: {
      type: String,
      required: true
    },

    city: {
      type: String,
      required: true,
      index: true
    },

    state: {
      type: String,
      required: true
    },

    pincode: {
      type: String,
      default: ""
    },

    // Price information
    price: {
      type: Number,
      required: true,
      min: 0
    },

    securityDeposit: {
      type: Number,
      default: 0,
      min: 0
    },

    // Property size and residential details
    areaSqFt: {
      type: Number,
      min: 0
    },

    bedrooms: {
      type: Number,
      min: 0
    },

    bathrooms: {
      type: Number,
      min: 0
    },

    furnishing: {
      type: String,
      enum: [
        "furnished",
        "semi-furnished",
        "unfurnished",
        "not-applicable"
      ],
      default: "not-applicable"
    },

    // General facilities
    amenities: [{
      type: String,
      trim: true
    }],

    // Godown and warehouse details
    warehouseDetails: {
      storageCapacity: {
        type: String,
        default: ""
      },

      truckAccess: {
        type: Boolean,
        default: false
      },

      loadingDock: {
        type: Boolean,
        default: false
      },

      ceilingHeight: {
        type: Number,
        min: 0
      },

      permittedGoods: [{
        type: String
      }]
    },

    // Commercial property details
    commercialDetails: {
      floorNumber: {
        type: Number
      },

      parkingAvailable: {
        type: Boolean,
        default: false
      },

      roadFacing: {
        type: Boolean,
        default: false
      },

      electricityBackup: {
        type: Boolean,
        default: false
      }
    },

    // Property images
images: [
  {
    url: {
      type: String,
      required: true
    },
    publicId: {
      type: String,
      required: true
    }
  }
],

    // Property owner
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    // Property verification
    verificationStatus: {
      type: String,
      enum: [
        "unverified",
        "pending",
        "verified",
        "rejected"
      ],
      default: "unverified"
    },

    // Listing status
    listingStatus: {
      type: String,
      enum: [
        "active",
        "sold",
        "rented",
        "hidden"
      ],
      default: "active"
    }
  },
  {
    timestamps: true
  }
);

// Search indexes
propertySchema.index({
  city: 1,
  propertyType: 1,
  listingType: 1,
  price: 1
});

propertySchema.index({
  owner: 1,
  listingStatus: 1
});

module.exports = mongoose.model("Property", propertySchema);
