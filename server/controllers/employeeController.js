import Employee from "../models/Employee.js";
import User from "../models/user.js";
import bcrypt from "bcryptjs";

// ✅ GET ALL EMPLOYEES
const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().populate("department");

    return res.status(200).json({
      success: true,
      employees,
    });
  } catch (error) {
    console.error("Get Employees Error:", error);
    return res.status(500).json({
      success: false,
      error: "Get employees server error",
    });
  }
};

// ✅ ADD EMPLOYEE (FINAL FIXED)
const addEmployee = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      salary,
      department,
      role,
      dob,
      password,
    } = req.body;

    // 🔥 Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: "User already exists",
      });
    }

    // ✅ 1. Create Employee
    const newEmployee = new Employee({
      name,
      email,
      phone,
      salary,
      department,
      role,
      dob: dob ? new Date(dob) : null,
      image: req.file ? req.file.filename : null,
    });

    await newEmployee.save();

    // 🔐 2. Hash password (default if not provided)
    const hashedPassword = await bcrypt.hash(
      password || "123456",
      10
    );

    // 🔗 3. Create User & LINK employee
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role: role || "employee",
      employeeId: newEmployee._id, // ✅ IMPORTANT LINK
      profileImage: newEmployee.image,
    });

    await newUser.save();

    return res.status(201).json({
      success: true,
      employee: newEmployee,
      message: "Employee + User created successfully",
    });

  } catch (error) {
    console.error("Add Employee Error:", error);
    return res.status(500).json({
      success: false,
      error: "Add employee server error",
    });
  }
};

export const getEmployeeCount = async (req, res) => {
  try {
    const count = await Employee.countDocuments();

    res.json({
      success: true,
      count,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ✅ GET SINGLE EMPLOYEE
const getEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findById(id).populate("department");

    if (!employee) {
      return res.status(404).json({
        success: false,
        error: "Employee not found",
      });
    }

    return res.status(200).json({
      success: true,
      employee,
    });
  } catch (error) {
    console.error("Get Employee Error:", error);
    return res.status(500).json({
      success: false,
      error: "Get employee server error",
    });
  }
};

// ✅ UPDATE EMPLOYEE
const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const updateData = {
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      salary: req.body.salary,
      department: req.body.department,
      role: req.body.role,
      dob: req.body.dob ? new Date(req.body.dob) : null,
    };

    if (req.file) {
      updateData.image = req.file.filename;
    }

    const updatedEmployee = await Employee.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    if (!updatedEmployee) {
      return res.status(404).json({
        success: false,
        error: "Employee not found",
      });
    }

    return res.status(200).json({
      success: true,
      employee: updatedEmployee,
    });

  } catch (error) {
    console.error("Update Employee Error:", error);
    return res.status(500).json({
      success: false,
      error: "Update employee server error",
    });
  }
};

// ✅ DELETE EMPLOYEE (ALSO DELETE USER)
const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedEmployee = await Employee.findByIdAndDelete(id);

    if (!deletedEmployee) {
      return res.status(404).json({
        success: false,
        error: "Employee not found",
      });
    }

    // 🔥 ALSO DELETE LINKED USER
    await User.findOneAndDelete({ employeeId: id });

    return res.status(200).json({
      success: true,
      message: "Employee and user deleted successfully",
    });

  } catch (error) {
    console.error("Delete Employee Error:", error);
    return res.status(500).json({
      success: false,
      error: "Delete employee server error",
    });
  }
};

export const getMyProfile = async (req, res) => {
  try {
    const employee = req.user.employeeId; // ✅ FROM POPULATED USER

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    return res.status(200).json({
      success: true,
      employee,
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export {
  getEmployees,
  addEmployee,
  getEmployee,
  updateEmployee,
  deleteEmployee,
};