import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import authRouter from "./routes/auth.js";
import departmentRouter from "./routes/department.js";
import employeeRoutes from "./routes/employee.js";
import connectToDatabase from "./db/db.js";

const app = express();

// ✅ FIX __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ MIDDLEWARE
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

// ✅ STATIC FOLDER (IMPORTANT FOR IMAGES)
app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

// ✅ ROUTES
app.use("/api/auth", authRouter);
app.use("/api/departments", departmentRouter);
app.use("/api/employees", employeeRoutes);

// ✅ START SERVER
const startServer = async () => {
  try {
    await connectToDatabase();
    console.log("Database connected");

    const PORT = process.env.PORT || 5001;
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server failed to start:", error);
  }
};

startServer();