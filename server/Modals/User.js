
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // Basic user details
    name: {
      type: String,
      default: "",
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      default: "",
    },
    mobile: {
      type: String,
      default: "",
    },
    image: {
      type: String,
      default: "",
    },

    // Channel profile details
    channelname: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      default: "",
    },

    // OTP verification
    otp: {
      type: String,
      default: "",
    },
    otpExpires: {
      type: Date,
      default: null,
    },

    // Premium details
    plan: {
      type: String,
      enum: ["free", "bronze", "silver", "gold"],
      default: "free",
    },
    premiumExpiry: {
      type: Date,
      default: null,
    },

    joinedon: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema, "users");
