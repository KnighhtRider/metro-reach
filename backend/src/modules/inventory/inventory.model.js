import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema(
  {
    stationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Station",
      required: true,
      index: true,
    },
    format: {
      type: String,
      required: true,
      index: true,
      // Example: Digital Screen, Pillar Wrap, Train Inside
    },
    size: {
      type: String,
      required: true,
      // Example: 6x4 ft, 10x3 ft
    },
    totalUnits: {
      type: Number,
      required: true,
      min: 1,
    },
    availableUnits: {
      type: Number,
      required: true,
      min: 0,
    },
    pricingType: {
      type: String,
      enum: ["DAILY", "MONTHLY"],
      required: true,
      index: true,
    },
    visibilityScore: {
      type: Number,
      default: 0,
      index: true,
    },
    active: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  { timestamps: true }
);

// Indexes for discovery & filtering
inventorySchema.index({ format: 1, pricingType: 1 });
inventorySchema.index({ visibilityScore: -1 });
inventorySchema.index({ stationId: 1, active: 1 });

export const Inventory = mongoose.model("Inventory", inventorySchema);
