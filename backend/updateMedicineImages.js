import "dotenv/config";
import { connectDB } from "./config/db.js";
import cloudinary from "./config/cloudinary.js";
import pharmacyModel from "./models/pharmacyModel.js";
import path from "path";

const normalize = (name) =>
  path.posix.basename(name)
    .replace(/\.[^.]+$/, "")
    .toLowerCase();

const updateMedicineImages = async () => {
  try {
    await connectDB();

    // Get every uploaded image from Cloudinary, including later pages.
    let resources = [];
    let nextCursor;

    do {
      const result = await cloudinary.api.resources({
        resource_type: "image",
        type: "upload",
        max_results: 500,
        next_cursor: nextCursor,
      });

      resources.push(...result.resources);
      nextCursor = result.next_cursor;
    } while (nextCursor);

    const imageMap = new Map();

    for (const resource of resources) {
      const key = normalize(resource.public_id);

      // Avoid accidentally choosing between duplicate filenames.
      if (imageMap.has(key)) {
        imageMap.set(key, null);
      } else {
        imageMap.set(key, resource.secure_url);
      }
    }

    const medicines = await pharmacyModel.find({});
    let updated = 0;
    const unmatched = [];

    for (const medicine of medicines) {
      const key = normalize(medicine.image);
      const imageUrl = imageMap.get(key);

      if (imageUrl) {
        medicine.image = imageUrl;
        await medicine.save();
        updated++;
        console.log("Updated:", medicine.name);
      } else {
        unmatched.push(`${medicine.name}: ${medicine.image}`);
      }
    }

    console.log(`\nFinished. Updated ${updated} of ${medicines.length} medicines.`);

    if (unmatched.length) {
      console.log("\nImages not matched (left unchanged):");
      unmatched.forEach((item) => console.log(item));
    }

    process.exit(0);
  } catch (error) {
    console.error("Image update failed:", error.message);
    process.exit(1);
  }
};

updateMedicineImages();
