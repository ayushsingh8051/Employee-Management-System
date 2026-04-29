import jwt from "jsonwebtoken";
import User from "../models/user.js";

const verifyUser = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // ❌ No token
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        error: "No token provided",
      });
    }

    // ✅ Extract token
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        error: "Invalid token format",
      });
    }

    // ✅ Verify token
    const decoded = jwt.verify(token, process.env.JWT_KEY);

    // 🔥 IMPORTANT: Populate employee + department
    const user = await User.findById(decoded._id)
      .select("-password")
      .populate({
        path: "employeeId",
        populate: { path: "department" },
      });

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      });
    }

    // ✅ Attach user
    req.user = user;

    next();

  } catch (error) {
    console.error("Auth Middleware Error:", error);

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        error: "Token expired, please login again",
      });
    }

    return res.status(401).json({
      success: false,
      error: "Invalid token",
    });
  }
};

// ✅ ADMIN CHECK
export const isAdmin = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: "Unauthorized",
      });
    }

    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        error: "Access denied (Admin only)",
      });
    }

    next();

  } catch (error) {
    console.error("Admin Middleware Error:", error);
    return res.status(500).json({
      success: false,
      error: "Server error",
    });
  }
};

export default verifyUser;