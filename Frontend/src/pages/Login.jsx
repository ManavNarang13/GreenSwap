import { Link } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      // API connect baad me karenge
      setLoading(false);
      alert("Login API will connect soon!");
    }, 1200);
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-xl shadow-xl 
                      rounded-2xl p-8 border border-white/40">

        {/* Title */}
        <h2 className="text-3xl font-semibold text-green-700 text-center mb-6">
          Welcome Back 🌿
        </h2>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5">

          {/* Email */}
          <div>
            <label className="text-gray-700 font-medium">Email</label>
            <input
              type="email"
              required
              className="w-full mt-1 px-4 py-3 rounded-xl bg-gray-100 border 
                         border-gray-300 focus:ring-2 focus:ring-green-500 
                         outline-none transition-all"
              placeholder="you@example.com"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-gray-700 font-medium">Password</label>
            <input
              type="password"
              required
              className="w-full mt-1 px-4 py-3 rounded-xl bg-gray-100 border 
                         border-gray-300 focus:ring-2 focus:ring-green-500 
                         outline-none transition-all"
              placeholder="••••••••"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl text-lg text-white font-medium 
                       bg-green-700 hover:bg-green-800 transition-all shadow-md
                       ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        {/* Bottom link */}
        <p className="text-center text-gray-600 mt-6">
          New here?{" "}
          <Link to="/register" className="text-green-700 font-medium hover:underline">
            Create an account
          </Link>
        </p>

      </div>
    </div>
  );
}
