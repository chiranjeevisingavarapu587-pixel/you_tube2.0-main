
import dotenv from "dotenv";
import mongoose from "mongoose";
import Video from "./Modals/video.js";

dotenv.config();

const updateThumbnails = async () => {
  try {
    await mongoose.connect(process.env.DB_URI);

    if (mongoose.connection.name !== "test") {
      throw new Error("Wrong database. Expected test.");
    }

    const result = await Video.updateMany(
      { thumbnail: "" },
      { $set: { thumbnail: "thumb1.jpg" } }
    );

    console.log("Database:", mongoose.connection.name);
    console.log("Matched:", result.matchedCount);
    console.log("Updated:", result.modifiedCount);

  } catch (error) {
    console.error("Thumbnail update failed:", error);
  } finally {
    await mongoose.disconnect();
  }
};

updateThumbnails();
