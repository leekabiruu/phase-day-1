import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="bg-gradient-to-r from-[#0D1B2A] via-[#112A46] to-[#0D1B2A] text-white shadow-lg sticky top-0 z-50">
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        {/* Logo + Name */}
        <div className="flex items-center space-x-4">
          <img
            src="./src/assets/image/logo.png"
            alt="Logo"
            className="h-14 w-14 rounded-full shadow-md border border-cyan-400"
          />
          <p className="text-2xl font-bold text-cyan-400 tracking-wide">
            Smart Recruiter
          </p>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link
            to="/login"
            className="bg-cyan-400 hover:bg-cyan-500 text-[#0D1B2A] font-semibold px-5 py-2 rounded-full transition-all duration-300 shadow-md hover:shadow-cyan-400/40"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="bg-transparent border border-cyan-400 hover:bg-cyan-400 hover:text-[#0D1B2A] font-semibold px-5 py-2 rounded-full transition-all duration-300 shadow-md hover:shadow-cyan-400/40"
          >
            Sign Up
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
