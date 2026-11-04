import express from "express"
import multer from "multer"
import { CloudinaryStorage } from "multer-storage-cloudinary"
import cloudinary from "../config/cloudinary.js"
import adminAuth from "../middleware/adminAuth.js"
import {addMed,listMed,removeMed} from "../controllers/pharmacyController.js"

const medRouter = express.Router();

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "pharmacy-medicines",
        allowed_formats: ["jpg", "jpeg", "png", "webp"]
    }
})

const upload = multer({ storage });

medRouter.post("/add", adminAuth, upload.single("image"), addMed);
medRouter.get("/list", listMed);
medRouter.post("/remove", adminAuth, removeMed);

export default medRouter;
