import express from "express"
import { addMed,listMed,removeMed } from "../controllers/pharmacyController.js"
import multer from "multer"

const medRouter = express.Router();

//image storage engine

const storage = multer.diskStorage({
    destination:"uploads",
    filename:(req,file,cb)=>{
        return cb(null,`${Date.now()}${file.originalname}`)
    }
})

const upload = multer({storage:storage})

medRouter.post("/add",upload.single("image"),addMed)
medRouter.get("/list",listMed)
medRouter.post("/remove",removeMed);







export default medRouter;