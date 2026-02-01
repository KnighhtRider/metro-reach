import mongoose from "mongoose";

const stationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      index: true,
    },
    lines: [
      {
        type: String,
        index: true,
      },
    ],
    footfallPerDay: {
      type: Number,
      index: true,
    },
    isInterchange: {
      type: Boolean,
      default: false,
      index: true,
    },
    popularityScore: {
      type: Number,
      default: 0,
      index: true,
    },
    audiences: [
      {
        type: String,
        index: true,
      },
    ],
    location: {
      lat: Number,
      lng: Number,
    },
    active: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  { timestamps: true }
);

// Compound indexes (query optimization)
stationSchema.index({ lines: 1, footfallPerDay: -1 });
stationSchema.index({ audiences: 1, isInterchange: 1 });

export const Station = mongoose.model("Station", stationSchema);
