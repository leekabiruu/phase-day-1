import { useState, useEffect } from "react";
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function RankedIntervieweesPage() {
  const [ranked, setRanked] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) return;

    fetch(`${BASE_URL}/interviewee-rankings`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setRanked(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#0D1B2A] text-white py-12 px-6 sm:px-10">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-cyan-400 mb-2">
            🏆 Assessment Rankings
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">
            View ranked interviewees based on performance and completion status.
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="flex flex-col items-center">
              <div className="animate-spin h-12 w-12 border-t-2 border-b-2 border-cyan-500 rounded-full"></div>
              <p className="mt-4 text-gray-400">Loading rankings...</p>
            </div>
          </div>
        ) : ranked.length === 0 ? (
          <div className="text-center text-gray-400 py-20">
            No ranking data available yet.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl shadow-lg border border-cyan-900/30 bg-[#112D44]/60 backdrop-blur-md">
            <table className="min-w-full divide-y divide-gray-700">
              <thead className="bg-cyan-600/20">
                <tr>
                  {["Rank", "Name", "Score", "Status"].map((head) => (
                    <th
                      key={head}
                      className="px-6 py-4 text-left text-sm font-semibold text-cyan-300 uppercase tracking-wider"
                    >
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {ranked.map((r, i) => (
                  <tr
                    key={i}
                    className="hover:bg-cyan-600/10 transition duration-300"
                  >
                    <td className="px-6 py-4 font-bold text-cyan-400">
                      {r.rank ?? i + 1}
                    </td>
                    <td className="px-6 py-4 text-gray-200 font-medium">
                      {r.name || "Unknown"}
                    </td>
                    <td className="px-6 py-4 font-semibold text-cyan-300">
                      {r.score ?? "N/A"}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          r.pass_status
                            ? "bg-green-500/20 text-green-400 border border-green-500/40"
                            : "bg-red-500/20 text-red-400 border border-red-500/40"
                        }`}
                      >
                        {r.pass_status ? "Passed ✅" : "Failed ❌"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
