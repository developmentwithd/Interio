import { cloudinary } from "../utils/cloudinary.js"; // Ensure this is correctly configured
import fs from "fs"; // To clean up the file after uploading

export const uploadFile = async (req, res, next) => {
  try {
    const file = req.file;

    if (!file) {
      return res
        .status(400)
        .json({ success: false, message: "No file uploaded" });
    }

    // Upload file to Cloudinary
    const result = await cloudinary.uploader.upload(file.path, {
      folder: "uploads", // Optional: specify folder in Cloudinary
    });

    // Clean up local file
    fs.unlinkSync(file.path);

    return res.status(200).json({
      success: true,
      message: "File uploaded successfully!",
      data: result,
    });
  } catch (error) {
    console.error("Upload error details:", error);

    // Clean up local file in case of error
    if (req.file && req.file.path) {
      fs.unlinkSync(req.file.path);
    }

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message, // Provide detailed error message
    });
  }
};
