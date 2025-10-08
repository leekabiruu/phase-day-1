function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#0D1B2A] via-[#112A46] to-[#0D1B2A] text-gray-300 mt-10 border-t border-cyan-400/20 shadow-inner">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between">
        {/* Copyright */}
        <p className="text-sm text-center md:text-left">
          &copy; {new Date().getFullYear()} <span className="text-cyan-400 font-semibold">Smart Recruiter</span>. All rights reserved.
        </p>

        {/* Links */}
        <div className="flex space-x-6 mt-3 md:mt-0 text-sm">
          <a
            href="#"
            className="hover:text-cyan-400 transition-colors duration-300"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="hover:text-cyan-400 transition-colors duration-300"
          >
            Terms of Service
          </a>
          <a
            href="#"
            className="hover:text-cyan-400 transition-colors duration-300"
          >
            Contact Us
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
