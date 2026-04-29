import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Pages
import Login from "./pages/login";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import ForgotPassword from "./pages/ForgotPassword";

// Auth
import PrivateRoutes from "./utils/PrivateRoutes";
import RoleBaseRoutes from "./utils/RoleBaseRoutes";

// Admin Components
import AdminSummary from "./components/dashboard/AdminSummary";

// Department
import DepartmentList from "./components/department/DepartmentList";
import AddDepartment from "./components/department/AddDepartment";
import EditDepartment from "./components/department/EditDepartment";

// Employee
import EmployeeList from "./components/employee/EmployeeList";
import AddEmployee from "./components/employee/AddEmployee";
import EditEmployee from "./components/employee/EditEmployee";

import MyProfile from "./components/profile/MyProfile";

// ✅ NEW PAGES (Create these)
import ViewEmployee from "./components/employee/ViewEmployee";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* 🔁 Redirect Root */}
        <Route path="/" element={<Navigate to="/admin-dashboard" replace />} />

        

        {/* 🔐 Login */}
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        {/* ================= ADMIN ================= */}
        <Route
          path="/admin-dashboard"
          element={
            <PrivateRoutes>
              <RoleBaseRoutes requiredRoles={["admin"]}>
                <AdminDashboard />
              </RoleBaseRoutes>
            </PrivateRoutes>
          }
        >
          {/* 📊 Dashboard */}
          <Route index element={<AdminSummary />} />

          {/* 🏢 Department */}
          <Route path="departments" element={<DepartmentList />} />
          <Route path="add-department" element={<AddDepartment />} />
          <Route path="department/:id" element={<EditDepartment />} />

          {/* 👨‍💼 Employee */}
          <Route path="employees" element={<EmployeeList />} />
          <Route path="add-employee" element={<AddEmployee />} />

          {/* ✅ FIXED: use employees/ */}
          <Route path="employees/edit/:id" element={<EditEmployee />} />
          <Route path="employees/view/:id" element={<ViewEmployee />} />
        </Route>

        {/* ================= EMPLOYEE ================= */}
        <Route
          path="/employee-dashboard"
          element={
            <PrivateRoutes>
              <RoleBaseRoutes requiredRoles={["employee"]}>
                <EmployeeDashboard />
              </RoleBaseRoutes>
            </PrivateRoutes>
          }
        >
          {/* <Route index element={<div />} /> */}

          {/* 👤 My Profile */}
          <Route path="profile" element={<MyProfile />} />
        </Route>

        {/* ❌ 404 */}
        <Route
          path="*"
          element={
            <div className="flex justify-center items-center h-screen text-2xl font-bold">
              404 | Page Not Found
            </div>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;