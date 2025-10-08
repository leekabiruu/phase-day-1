import { useState, useEffect } from "react";
import IntervieweeResultsPage from "../components/IntervieweeResultsPage";
import IntervieweeAssessmentsPage from "./IntervieweeAssessmentPage";
import ChallengeFetcher from "../components/ChallengeFetcher";
import NotificationIcon from "../components/Notification";
import logo from "../assets/image/logo.png";
import { Link } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function IntervieweeDashboard() {
  const [activeSection, setActiveSection] = useState("details");
  const [profileData, setProfileData] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) return;

    const fetchProfile = async () => {
      try {
        const res = await fetch(`${BASE_URL}/profile/self`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setProfileData(Array.isArray(data) ? data[0] : data);
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      } finally {
        setLoadingProfile(false);
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const SidebarButton = ({ label, section, icon }) => (
    <button
      onClick={() => setActiveSection(section)}
      className={`flex items-center gap-3 w-full text-left px-4 py-2 rounded-md transition ${
        activeSection === section
          ? "bg-cyan-500 text-[#0D1B2A] font-semibold"
          : "text-gray-300 hover:bg-cyan-700 hover:text-white"
      }`}
    >
      {icon && <span className="text-lg">{icon}</span>}
      {label}
    </button>
  );

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#0D1B2A] via-[#12283f] to-[#0D1B2A] text-white">
      {/* ===== Sidebar ===== */}
      <aside className="w-64 bg-[#0D1B2A]/90 backdrop-blur-md p-6 space-y-8 hidden md:flex flex-col justify-between shadow-2xl">
        {/* Logo + User Info */}
        <div className="flex flex-col items-center text-center space-y-3">
          <img
            src={logo}
            alt="App Logo"
            className="w-20 h-20 object-contain rounded-full shadow-md border-2 border-cyan-400"
          />
          <h2 className="text-2xl font-bold text-cyan-400 tracking-wide">
            Interviewee Panel
          </h2>
          <p className="text-sm text-gray-400">{profileData?.name || "User"}</p>
        </div>

        {/* Navigation */}
        <nav className="space-y-3">
          <SidebarButton label="Dashboard" section="details" />
          <SidebarButton label="My Results" section="results" />
          <SidebarButton label="Assessments" section="assessments" />
          <SidebarButton label="Trial Challenges" section="challenges" />
          <Link
            to="/profile"
            className="block w-full text-left px-4 py-2 rounded-md text-gray-300 hover:bg-cyan-700 hover:text-white transition"
          >
            Profile
          </Link>
        </nav>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full px-4 py-2 text-red-400 hover:text-white hover:bg-red-600 rounded-md transition font-medium"
        >
          Logout
        </button>
      </aside>

      {/* ===== Main Content ===== */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        {loadingProfile ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-300 animate-pulse text-lg">
              Loading your profile...
            </p>
          </div>
        ) : (
          <section className="space-y-10">
            {/* Greeting Header */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <h1 className="text-3xl font-bold">
                {getGreeting()},{" "}
                <span className="text-cyan-400">{profileData?.name}</span>
              </h1>
              <NotificationIcon />
            </div>

            {/* === Dashboard Details === */}
            {activeSection === "details" && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { label: "Previous Company", value: profileData?.company },
                  { label: "Interested Role", value: profileData?.role },
                  { label: "Location", value: profileData?.location },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-[#112D44]/80 rounded-xl shadow-md p-5 hover:shadow-cyan-500/30 transition-all"
                  >
                    <p className="text-gray-300 text-sm">{item.label}</p>
                    <p className="text-xl font-semibold text-cyan-400 mt-1">
                      {item.value || "N/A"}
                    </p>
                  </div>
                ))}

                {["skills", "education", "experience"].map((field) => {
                  if (!profileData?.[field]) return null;
                  return (
                    <div
                      key={field}
                      className="bg-[#112D44]/80 rounded-xl shadow-md p-5 md:col-span-2 hover:shadow-cyan-500/30 transition-all"
                    >
                      <h3 className="text-xl font-semibold text-cyan-400 mb-2 capitalize">
                        {field}
                      </h3>
                      <ul className="list-disc list-inside text-gray-300 space-y-1">
                        {profileData[field].split(",").map((item, i) => (
                          <li key={i}>{item.trim()}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            )}

            {activeSection === "results" && <IntervieweeResultsPage />}
            {activeSection === "assessments" && <IntervieweeAssessmentsPage />}
            {activeSection === "challenges" && (
              <ChallengeFetcher
                username={
                  profileData?.codewarsUsername || profileData?.name || "guest-user"
                }
              />
            )}
          </section>
        )}
      </main>
    </div>
  );
}
