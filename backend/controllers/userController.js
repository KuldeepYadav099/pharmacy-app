import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import validator from "validator"


//login user
const loginUser = async (req,res) => {
    const {email,password} = req.body;
    try {
        const user = await userModel.findOne({email});

        if (!user) {
            return res.json({success:false,message:"User Doesn't exist"})
        }

        const isMatch = await bcrypt.compare(password,user.password);

        if (!isMatch) {
            return res.json({success:false,message:"Invalid credentials"})
        }

        const token = createToken(user._id, user.role || "customer");
        res.json({success:true,token})

    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }

}

const createToken = (id, role = "customer") => {
    return jwt.sign({ id: id.toString(), role }, process.env.JWT_SECRET, { expiresIn: "1d" })
}

// Admin login is separate from customer login. Customer accounts are rejected.
const loginAdmin = async (req, res) => {
    try {
        const email = String(req.body.email || "").trim().toLowerCase();
        const password = String(req.body.password || "");
        if (!email || !password) return res.status(400).json({ success: false, message: "Email and password are required" });
        const admin = await userModel.findOne({ email, role: "admin" });
        if (!admin) return res.status(401).json({ success: false, message: "Invalid admin credentials" });
        const matched = await bcrypt.compare(password, admin.password);
        if (!matched) return res.status(401).json({ success: false, message: "Invalid admin credentials" });
        return res.json({ success: true, token: createToken(admin._id, "admin"), admin: { name: admin.name, email: admin.email } });
    } catch (error) {
        console.error("Admin login error:", error);
        return res.status(500).json({ success: false, message: "Unable to log in right now" });
    }
}

//register user
const registerUser = async (req,res) => {
    const {name,email,password} = req.body;
    try {
        //checking is user already exists
        const exists = await userModel.findOne({email});
        if (exists) {
            return res.json({success:false,message:"User already exists"})
        }

        //validating email format & strong password
        if (!validator.isEmail(email)) {
            return res.json({success:false,message:"Please enter a valid email"})
        }

        if (password.length<8) {
            return res.json({success:false,message:"please enter a strong password"})
        }

        //hashing user password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt);

        const newUser = new userModel({
            name:name,
            email:email,
            password:hashedPassword
        })

        const user = await newUser.save()
        const token = createToken(user._id, "customer")
        res.json({success:true,token});
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
        
    }

}

export {loginUser,registerUser,loginAdmin}