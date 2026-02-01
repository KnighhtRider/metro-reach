import mongoose from "mongoose";

const pricingSchema = new mongoose.Schema(
  {
    inventoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Inventory",
      required: true,
      index: true,
    },
    basePrice: {
      type: Number,
      required: true,
      min: 0,
      index: true,
    },
    duration: {
      type: Number,
      required: true,
      // Duration in days (e.g. 30, 60, 90)
      index: true,
    },
    discounts: {
      type: Number,
      default: 0,
      // Percentage (0–100)
    },
    active: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  { timestamps: true }
);

// Prevent duplicate pricing for same inventory & duration
pricingSchema.index(
  { inventoryId: 1, duration: 1 },
  { unique: true }
);

export const Pricing = mongoose.model("Pricing", pricingSchema);
