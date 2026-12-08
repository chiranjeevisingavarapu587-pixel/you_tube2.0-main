
import dotenv from "dotenv";
import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import Video from "./Modals/video.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const migrateVideos = async () => {
  try {
    await mongoose.connect(process.env.DB_URI);

    console.log("MongoDB connected:", mongoose.connection.name);

    // Safety check: only insert into the expected database
    if (mongoose.connection.name !== "test") {
      throw new Error("Wrong database! Expected test. No videos inserted.");
    }

    const uploadsPath = path.join(__dirname, "uploads");

    const files = fs.readdirSync(uploadsPath, {
      withFileTypes: true,
    });

    const videoFiles = files.filter(
      (file) =>
        file.isFile() &&
        path.extname(file.name).toLowerCase() === ".mp4"
    );

    console.log("MP4 files found:", videoFiles.length);

    let inserted = 0;
    let skipped = 0;

    for (const [index, file] of videoFiles.entries()) {
      const filename = file.name;
      const filePath = path.join(uploadsPath, filename);

      // Avoid duplicate database records
      const existing = await Video.findOne({ filename });

      if (existing) {
        console.log("Already exists, skipped:", filename);
        skipped++;
        continue;
      }

      const stats = fs.statSync(filePath);

      const newVideo = new Video({
        title: `Video ${index + 1}`,
        filename: filename,
        filepath: filename,
        filetype: "video/mp4",
        filesize: stats.size,
        thumbnail: "",
        videochannel: "YourTube",
      });

      await newVideo.save();

      console.log("Inserted:", filename);
      inserted++;
    }

    console.log("-------------------------");
    console.log("Migration completed!");
    console.log("Inserted:", inserted);
    console.log("Skipped:", skipped);
    console.log("-------------------------");

  } catch (error) {
    console.error("Migration failed:", error);
  } finally {
    await mongoose.disconnect();
  }
};

migrateVideos();
