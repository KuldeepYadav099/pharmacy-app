import mongoose from "mongoose";

const pharmacySchema = new mongoose.Schema({
    name:{type:String,required:true},
    description:{type:String,required:true},
    price:{type:Number,required:true},
    image:{type:String,required:true},
    category:{type:String,required:true}
})

const pharmacyModel = mongoose.models.pharmacy || mongoose.model("pharmacy",pharmacySchema)

export default pharmacyModel;