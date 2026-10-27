import pharmacyModel from "../models/pharmacyModel.js"
import cloudinary from "../config/cloudinary.js"

// Add medicine
const addMed = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Image upload failed: no file provided"
            })
        }

        const med = new pharmacyModel({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            category: req.body.category,
            image: req.file.path
        })

        await med.save();

        res.json({
            success: true,
            message: "Med Added"
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Error adding medicine"
        })
    }
}

// Get all medicines
const listMed = async (req, res) => {
    try {
        const meds = await pharmacyModel.find({});
        res.json({
            success: true,
            data: meds
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Error fetching medicines"
        })
    }
}

// Remove medicine
const removeMed = async (req, res) => {
    try {
        const med = await pharmacyModel.findById(req.body.id);

        if (!med) {
            return res.status(404).json({
                success: false,
                message: "Medicine not found"
            })
        }

        // Delete from Cloudinary only if this is a Cloudinary URL
        if (med.image && med.image.includes("res.cloudinary.com")) {
            try {
                const urlParts = med.image.split("/upload/");
                if (urlParts.length === 2) {
                    const publicIdWithVersion = urlParts[1].replace(/\.[^/.]+$/, "");
                    const publicId = publicIdWithVersion.replace(/^v\d+\//, "");
                    await cloudinary.uploader.destroy(publicId);
                }
            } catch (cloudinaryError) {
                console.log("Cloudinary image deletion failed:", cloudinaryError);
            }
        }

        await pharmacyModel.findByIdAndDelete(req.body.id);

        res.json({
            success: true,
            message: "Med Removed"
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Error removing medicine"
        })
    }
}

export { addMed, listMed, removeMed };
