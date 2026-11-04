import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";

// Admin-only middleware. Re-check the database role so a demoted account
// cannot continue using an old JWT until it expires.
const adminAuth = async (req, res, next) => {
  try {
    const token = req.headers.token || req.headers.authorization?.replace(/^Bearer\s+/i, "");
    if (!token) return res.status(401).json({ success: false, message: "Admin login required" });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "admin" || !decoded.id) {
      return res.status(403).json({ success: false, message: "Admin access only" });
    }
    const admin = await userModel.findById(decoded.id).select("_id role");
    if (!admin || admin.role !== "admin") {
      return res.status(403).json({ success: false, message: "Admin access revoked" });
    }
    req.admin = { id: admin._id.toString(), role: admin.role };
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid or expired admin session" });
  }
};

export default adminAuth;
