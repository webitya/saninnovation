const fs = require("fs");
const path = require("path");

// Manually load .env.local
try {
  const dotenvContent = fs.readFileSync(path.join(__dirname, ".env.local"), "utf-8");
  dotenvContent.split("\n").forEach((line) => {
    const parts = line.split("=");
    if (parts.length >= 2 && !line.trim().startsWith("#")) {
      const key = parts[0].trim();
      const value = parts.slice(1).join("=").trim();
      process.env[key] = value;
    }
  });
  console.log("Loaded env variables.");
} catch (e) {
  console.error("Failed to load .env.local", e);
}

const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

console.log("Cloudinary Configured:", {
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET ? "PRESENT" : "MISSING",
});

// A tiny 1x1 transparent pixel in base64
const testImage = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

async function runTest() {
  try {
    console.log("Starting test upload...");
    const res = await cloudinary.uploader.upload(testImage, {
      folder: "saninnovation/test",
    });
    console.log("Upload SUCCESS!", res);
  } catch (err) {
    console.error("Upload FAILED!", err);
  }
}

runTest();
