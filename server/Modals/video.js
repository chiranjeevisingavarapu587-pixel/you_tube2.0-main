
import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    filename: {
      type: String,
      required: true,
    },
    filetype: {
      type: String,
      required: true,
    },
    filepath: {
      type: String,
      required: true,
    },
    thumbnail: {
      type: String,
      default: "",
    },
    filesize: {
      type: Number,
      required: true,
    },
    videochannel: {
      type: String,
      required: true,
    },
    likes: {
      type: Number,
      default: 0,
    },
    views: {
      type: Number,
      default: 0,
    },
    uploader: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("videofiles", videoSchema, "videofiles");
