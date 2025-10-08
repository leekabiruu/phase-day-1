import { useState } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import logo from "../assets/image/logo.png";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function RecruiterSignup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_BASE_URL}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, role: "recruiter" }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("🎉 Signup successful!");

        if (data.access_token) localStorage.setItem("access_token", data.access_token);
        if (data.user) {
          localStorage.setItem("user", JSON.stringify(data.user));
          localStorage.setItem("role", data.user.role);
        }

        setForm({ name: "", email: "", password: "" });
        navigate("/dashboard"); 
      } else {
        toast.error(data.message || "Signup failed. Try again.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Oops! Something went wrong.");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#12283f] text-white items-center justify-center px-4">
      <div className="max-w-md w-full p-10 bg-[#112D44] rounded-xl shadow-xl space-y-6">
        {/* Logo and Header */}
        <div className="text-center space-y-2">
          <img src={logo} alt="Logo" className="mx-auto w-20 h-20 rounded-full shadow-md" />
          <h2 className="text-3xl font-extrabold text-cyan-400">Staff Sign Up</h2>
          <p className="text-gray-300 text-sm">Create a new staff account</p>
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          {[
            { label: "Name", name: "name", type: "text", placeholder: "Full name" },
            { label: "Email", name: "email", type: "email", placeholder: "Email address" },
            { label: "Password", name: "password", type: "password", placeholder: "Create a password" },
          ].map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                {field.label} <span className="text-red-500">*</span>
              </label>
              <input
                type={field.type}
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                className="w-full px-4 py-3 border border-cyan-400 bg-[#0D1B2A] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
                required
              />
            </div>
          ))}

          <button
            type="submit"
            className="w-full py-3 bg-cyan-400 hover:bg-cyan-500 text-[#0D1B2A] font-semibold rounded-lg transition duration-200"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}
