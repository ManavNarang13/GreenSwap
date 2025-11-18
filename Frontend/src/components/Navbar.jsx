import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Plants", path: "/plants" },
    { name: "Marketplace", path: "/products" },
    { name: "Add Plant", path: "/add-plant" },
    { name: "Add Product", path: "/add-product" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Login", path: "/login" },
  ];

  return (
    <nav className="w-full backdrop-blur-xl bg-white/70 shadow-sm fixed top-0 left-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/" className="text-3xl font-semibold text-green-700 tracking-tight">
          GreenSwap
        </Link>

        {/* Nav Links */}
        <div className="flex space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-lg transition-all ${
                pathname === item.path
                  ? "text-green-700 font-semibold"
                  : "text-gray-700 hover:text-green-600"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
