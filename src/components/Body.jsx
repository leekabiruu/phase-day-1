import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";

function Body() {
  return (
    <section className="text-white py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-20">
        {/* Left: Text Section */}
        <div className="md:w-1/2 text-center md:text-left space-y-6 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            <span className="text-cyan-400">Smart Hiring</span>
            <br /> Starts Here
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed max-w-lg mx-auto md:mx-0">
            Empower your recruitment process with AI-driven coding challenges, analytics,
            and intelligent candidate matching — everything you need to hire faster and smarter.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
            <Link
              to="/login"
              className="bg-cyan-400 hover:bg-cyan-500 text-[#0D1B2A] font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-cyan-400/30 transition-all duration-300"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-[#0D1B2A] px-8 py-3 rounded-full font-semibold shadow-md hover:shadow-cyan-400/30 transition-all duration-300"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Right: Hero Image with Glow */}
        <div className="md:w-1/2 relative animate-fade-in-slow">
          <div className="absolute -inset-6 bg-cyan-400/10 rounded-3xl blur-3xl"></div>
          <img
            src="https://www.ismartrecruit.com/upload/blog/main_image/Executive_Recruiter_Roles_and_Responsibilities.webp"
            alt="Tech hiring illustration"
            className="relative rounded-3xl shadow-2xl w-full object-cover"
          />
        </div>
      </div>

      {/* Mission */}
      <div className="mt-20 text-center">
        <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
          Simplifying technical hiring — <span className="text-cyan-400 font-semibold">smarter</span>, 
          <span className="text-cyan-400 font-semibold"> faster</span>, and 
          <span className="text-cyan-400 font-semibold"> bias-free</span>.
        </p>
      </div>

      {/* Social Links */}
      <div className="mt-16 text-center">
        <p className="text-gray-400 mb-3 uppercase tracking-widest text-sm">Follow Us</p>
        <div className="flex justify-center gap-8 text-cyan-400 text-3xl">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <FaFacebook className="hover:text-blue-500 hover:scale-110 transition-all duration-300" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="hover:text-pink-500 hover:scale-110 transition-all duration-300" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <FaTwitter className="hover:text-sky-400 hover:scale-110 transition-all duration-300" />
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
            <FaYoutube className="hover:text-red-500 hover:scale-110 transition-all duration-300" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Body;
