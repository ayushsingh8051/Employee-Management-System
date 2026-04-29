import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
import { Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const { login, user } = useAuth();
  const navigate = useNavigate();

  //  Redirect if already logged in
  useEffect(() => {
    if (user) {
      if (user.role === "admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/employee-dashboard");
      }
    }
  }, [user, navigate]);

  const handlesubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await axios.post(
        "http://localhost:5001/api/auth/login",
        { email, password }
      );

      if (response.data.success) {
        //  Save token
        localStorage.setItem("token", response.data.token);

        //  Save user (context + localStorage)
        login({
          ...response.data.user,
          employee: response.data.employee,
        });
        localStorage.setItem(
          "user",
          JSON.stringify({
            ...response.data.user,
            employee: response.data.employee,
          })
        );

        if (response.data.employee) {
          localStorage.setItem(
            "employee",
            JSON.stringify(response.data.employee)
          );
        }

        //  Redirect based on role
        if (response.data.user.role === "admin") {
          navigate("/admin-dashboard");
        } else {
          navigate("/employee-dashboard");
        }
      }
    } catch (error) {
      if (error.response && !error.response.data.success) {
        setError(error.response.data.message);
      } else {
        setError("Server Error");
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-[#5e503f] from-50% to-[#c6ac8f] to-50% space-y-6">
      <h2 className="font-pacific text-3xl text-white">
        Employee Management System
      </h2>

      <div className="border shadow border-[#c6ac8f] p-6 w-80 bg-[#eae0d5] rounded">
        <h2 className="text-2xl font-bold mb-4">Login</h2>

        {error && <p className="text-red-500">{error}</p>}

        <form onSubmit={handlesubmit}>
          {/* Email */}
          <div className="mb-4">
            <label className="block text-gray-700">Email:</label>
            <input
              type="email"
              placeholder="Enter email"
              className="w-full px-3 py-2 border"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="block text-gray-700">Password:</label>
            <input
              type="password"
              placeholder="*********"
              className="w-full px-3 py-2 border"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Remember */}
          <div className="mb-4 flex items-center justify-between">
            <label className="inline-flex items-center">
              <input type="checkbox" className="form-checkbox" />
              <span className="ml-2 text-gray-700">
                Remember me
              </span>
            </label>

            <Link to="/forgot-password" className="text-sm text-[#5E503F]">
              Forgot Password?
            </Link>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[#5e503f] text-white py-2 rounded hover:bg-[#c6ac8f] transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
