import mongoose from "mongoose";

export const connectDB = async () =>{
    await mongoose.connect('mongodb+srv://yvirendrasingh3_db_user:uS8eTGTCk50K3ZAn@cluster0.0hoiq4y.mongodb.net/pharmacy-app').then(()=>console.log("DB Connected"));
}