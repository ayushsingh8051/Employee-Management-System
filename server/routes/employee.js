import express from "express";
import authMiddleware, { isAdmin } from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";
import { getEmployeeCount } from "../controllers/employeeController.js";

import {
  getEmployees,
  addEmployee,
  getEmployee,
  updateEmployee,
  deleteEmployee,
  getMyProfile,
} from "../controllers/employeeController.js";

const router = express.Router();

router.get("/profile/me", authMiddleware, getMyProfile);

router.get("/", authMiddleware, getEmployees);

router.get("/count", authMiddleware, getEmployeeCount);

router.post(
  "/add",
  authMiddleware,
  isAdmin,
  upload.single("image"),
  addEmployee
);

router.get("/:id", authMiddleware, getEmployee);

router.put(
  "/edit/:id",
  authMiddleware,
  isAdmin,
  upload.single("image"),
  updateEmployee
);

router.delete("/:id", authMiddleware, isAdmin, deleteEmployee);

export default router;
