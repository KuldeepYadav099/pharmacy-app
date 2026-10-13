import pharmacyModel from "../models/pharmacyModel.js";
import fs from 'fs'


//add med item

const addMed = async (req,res) =>{
    if (!req.file) {
    return res.json({ success: false, message: "Image upload failed: no file provided" });
  }

    let image_filename = `${req.file.filename}`;

    const med = new pharmacyModel({
        name:req.body.name,
        description:req.body.description,
        price:req.body.price,
        category:req.body.category,
        image:image_filename
    })
    try {
        await med.save();
        res.json({success:true,message:"Med Added"})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
    }

}

//all med list
const listMed = async(req,res)=>{
    try {
        const meds = await pharmacyModel.find({});
        res.json({success:true,data:meds})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }

}

//remove med item
const removeMed = async(req,res) =>{
    try {
        const med = await pharmacyModel.findById(req.body.id);
        fs.unlink(`uploads/${med.image}`,()=>{})

        await pharmacyModel.findByIdAndDelete(req.body.id);
        res.json({success:true,message:"Med Removed"})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }

}

export {addMed,listMed,removeMed}