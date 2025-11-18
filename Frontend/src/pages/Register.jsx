import { Link } from "react-router-dom";
import { useState } from "react";

export default function Register() {
  const [loading, setLoading] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      // API integration will come later
      setLoading(false);
      alert("Register API will connect soon!");
    }, 1200);
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-md bg-white">
        
        {/* Title */}
        <h2 className="text-3xl font-semibold text-center mb-6">
          Create Your Account
        </h2>

        {/* Register Form */}
        <form onSubmit={handleRegister} className="space-y-5">
          
          {/* Full Name */}
          <div>
            <label>Full Name</label>
            <input
              type="text"
              required
              placeholder="Manav Narang"
              className="w-full px-4 py-3 mt-1 border rounded-lg"
            />
          </div>

          {/* Email */}
          <div>
            <label>Email</label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="w-full px-4 py-3 mt-1 border rounded-lg"
            />
          </div>

          {/* Password */}
          <div>
            <label>Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              className="w-full px-4 py-3 mt-1 border rounded-lg"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label>Confirm Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              className="w-full px-4 py-3 mt-1 border rounded-lg"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-black text-white"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        {/* Bottom Link */}
        <p className="text-center mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600">
            Login here
          </Link>
        </p>

      </div>
    </div>
  );
}
