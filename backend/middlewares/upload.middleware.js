import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    return cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const extName = path.extname(file.originalname);
    cb(null, `${Date.now()}${extName}`);
  },
});

export const uploads = multer({ storage });
