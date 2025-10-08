import { useState } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = import.meta.env.VITE_API_URL;
console.log("API Base URL:", API_BASE_URL);

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("recruiter"); // default role
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_BASE_URL}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });

      if (!res.ok) {
        let errorMsg = "Signup failed";
        try {
          const data = await res.json();
          if (data?.message) errorMsg = data.message;
        } catch {}
        throw new Error(errorMsg);
      }

      const data = await res.json();

      if (data.access_token) localStorage.setItem("access_token", data.access_token);
      if (data.user) localStorage.setItem("user", JSON.stringify(data.user));

      toast.success("Signup successful!");
      navigate("/login");

    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#12283f] text-white">
      <form onSubmit={handleSubmit} className="bg-[#112D44] p-8 rounded-xl space-y-4 w-full max-w-md">
        <h2 className="text-2xl font-bold text-cyan-400 text-center">Sign Up</h2>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-2 rounded bg-[#0D1B2A] border border-cyan-400 text-white"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 rounded bg-[#0D1B2A] border border-cyan-400 text-white"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-2 rounded bg-[#0D1B2A] border border-cyan-400 text-white"
          required
        />

        {/* ✅ Role selection added here */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full px-4 py-2 rounded bg-[#0D1B2A] border border-cyan-400 text-white"
          required
        >
          <option value="recruiter">Recruiter</option>
          <option value="interviewee">Interviewee</option>
        </select>

        <button
          type="submit"
          className="w-full py-2 bg-cyan-400 text-[#0D1B2A] font-semibold rounded hover:bg-cyan-500 transition"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}
