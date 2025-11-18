import Navbar from "../components/Navbar";

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="pt-28 max-w-6xl mx-auto px-6">{children}</div>
    </div>
  );
}
