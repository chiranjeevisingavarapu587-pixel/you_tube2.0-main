
import multer from "multer";
import fs from "fs";
import path from "path";

const uploadDir = "uploads";

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);

    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  if (
    file.fieldname === "file" &&
    file.mimetype === "video/mp4"
  ) {
    return cb(null, true);
  }

  if (
    file.fieldname === "thumbnail" &&
    ["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)
  ) {
    return cb(null, true);
  }

  cb(new Error("Unsupported video or thumbnail format"));
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 500 * 1024 * 1024,
    files: 2,
  },
});

export default upload;
