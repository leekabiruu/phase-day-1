import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function InvitePage() {
  const [form, setForm] = useState({
    assessment_id: "",
    interviewee_email: "",
    expires_in_days: 7,
  });
  const [assessments, setAssessments] = useState([]);
  const [invites, setInvites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    const token = localStorage.getItem("access_token");
    if (!token) {
      toast.error("Please log in");
      return;
    }

    try {
      const [assessmentsRes, invitesRes] = await Promise.all([
        fetch(`${BASE_URL}/assessments`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch(`${BASE_URL}/invites`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      const [assessmentsData, invitesData] = await Promise.all([
        assessmentsRes.json(),
        invitesRes.json(),
      ]);

      setAssessments(assessmentsData);
      setInvites(invitesData);
    } catch (error) {
      toast.error("Failed to load data: " + error.message);
    } finally {
      setLoading(false);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === "assessment_id" || name === "expires_in_days"
          ? Number(value)
          : value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const token = localStorage.getItem("access_token");
    if (!token) {
      toast.error("Please log in");
      return;
    }

    const loadingToast = toast.loading("Sending invite...");

    try {
      const response = await fetch(`${BASE_URL}/invites`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to send invite");
      }

      const result = await response.json();
      toast.dismiss(loadingToast);
      toast.success("Invite sent successfully!");

      setInvites((prev) => [result.invite, ...prev]);
      setForm({
        assessment_id: "",
        interviewee_email: "",
        expires_in_days: 7,
      });
    } catch (error) {
      toast.dismiss(loadingToast);
      toast.error(error.message || "Error sending invite");
    }
  }

  function formatDate(dateString) {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      return isNaN(date) ? "Invalid Date" : date.toLocaleString();
    } catch (error) {
      return "Invalid Date";
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0D1B2A] flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
          <p className="text-gray-300 mt-4">Loading invitations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D1B2A] text-white py-12 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-cyan-400 mb-2">
            Manage Assessment Invites
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">
            Send, track, and manage candidate invitations with ease.
          </p>
        </div>

        {/* Invite Form */}
        <div className="bg-[#112D44] p-6 sm:p-8 rounded-2xl shadow-lg space-y-6 border border-cyan-900/30 hover:border-cyan-600/30 transition">
          <h2 className="text-xl font-semibold text-cyan-300">
            ✉️ Send a New Invitation
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-300 mb-2 font-medium">
                  Assessment
                </label>
                <select
                  name="assessment_id"
                  value={form.assessment_id}
                  onChange={handleChange}
                  className="w-full bg-[#0d1b2a] text-white p-3 rounded-lg border border-gray-700 focus:border-cyan-500 focus:outline-none"
                  required
                >
                  <option value="">Select an assessment</option>
                  {assessments.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-300 mb-2 font-medium">
                  Interviewee Email
                </label>
                <input
                  type="email"
                  name="interviewee_email"
                  value={form.interviewee_email}
                  onChange={handleChange}
                  placeholder="e.g. johndoe@email.com"
                  className="w-full bg-[#0d1b2a] text-white p-3 rounded-lg border border-gray-700 focus:border-cyan-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="max-w-xs">
              <label className="block text-gray-300 mb-2 font-medium">
                Expiration (Days)
              </label>
              <input
                type="number"
                name="expires_in_days"
                value={form.expires_in_days}
                onChange={handleChange}
                min="1"
                max="30"
                className="w-full bg-[#0d1b2a] text-white p-3 rounded-lg border border-gray-700 focus:border-cyan-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-2 px-8 rounded-lg transition duration-300"
            >
              Send Invitation
            </button>
          </form>
        </div>

        {/* Sent Invites */}
        <div className="bg-[#112D44] p-6 sm:p-8 rounded-2xl shadow-lg border border-cyan-900/30">
          <h2 className="text-xl font-semibold text-cyan-300 mb-4">
            📋 Sent Invitations
          </h2>

          {invites.length === 0 ? (
            <div className="text-center text-gray-400 py-8">
              No invites sent yet. Start by inviting candidates above.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg">
              <table className="min-w-full divide-y divide-gray-800">
                <thead className="bg-[#0d1b2a]">
                  <tr>
                    {["Assessment", "Candidate", "Status", "Sent At", "Expires At"].map((head) => (
                      <th
                        key={head}
                        className="px-4 py-3 text-left text-gray-300 text-sm font-medium"
                      >
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {invites.map((invite) => (
                    <tr key={invite.id} className="hover:bg-[#0D243A] transition">
                      <td className="px-4 py-3">
                        {assessments.find((a) => a.id === invite.assessment_id)?.title || "N/A"}
                      </td>
                      <td className="px-4 py-3">
                        {invite.interviewee?.name || invite.interviewee_email || "Unknown"}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            invite.status === "accepted"
                              ? "bg-green-500/20 text-green-400"
                              : invite.status === "declined"
                              ? "bg-red-500/20 text-red-400"
                              : "bg-yellow-500/20 text-yellow-400"
                          }`}
                        >
                          {invite.status
                            ? invite.status.charAt(0).toUpperCase() +
                              invite.status.slice(1)
                            : "Pending"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-400">{formatDate(invite.sent_at)}</td>
                      <td className="px-4 py-3 text-gray-400">{formatDate(invite.expires_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
