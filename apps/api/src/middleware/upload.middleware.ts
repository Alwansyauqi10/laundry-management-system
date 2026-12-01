import multer from "multer";
import path from "path";
import type { Request, Response, NextFunction } from "express";

const allowedExtensions = [".jpg", ".jpeg", ".png", ".gif"];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 1024 * 1024,
    files: 1,
  },
  fileFilter: (_req, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const allowedMimeTypes = ["image/jpeg", "image/png", "image/gif"];

    if (
      !allowedExtensions.includes(extension) ||
      !allowedMimeTypes.includes(file.mimetype)
    ) {
      callback(new Error("Only JPG, JPEG, PNG, and GIF images are allowed"));
      return;
    }

    callback(null, true);
  },
});

const uploadAvatar = upload.single("avatar");

export function handleAvatarUpload(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  uploadAvatar(req, res, (error) => {
    if (error instanceof multer.MulterError) {
      const message =
        error.code === "LIMIT_FILE_SIZE"
          ? "Image size must not exceed 1MB"
          : "Unable to upload image";

      res.status(400).json({ message });
      return;
    }

    if (error) {
      res.status(400).json({
        message: error.message || "Invalid image file",
      });
      return;
    }

    next();
  });
}
