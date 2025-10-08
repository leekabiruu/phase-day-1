import React, { useState, useEffect } from "react";
import ResultForm from "../components/ResultsForm";
import { toast } from "react-hot-toast";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function RecruiterSubmissionsPage() {
  const [submissions, setSubmissions] = useState([]);
  const [grades, setGrades] = useState({});
  const [formVisibility, setFormVisibility] = useState({});

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    const token = localStorage.getItem("access_token");
    if (!token) return toast.error("Please log in");

    try {
      const res = await fetch(`${BASE_URL}/submissions`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setSubmissions(data);
    } catch {
      toast.error("Failed to load submissions");
    }
  };

  const updateGrade = (id, value) => {
    setGrades((prev) => ({ ...prev, [id]: parseFloat(value) }));
  };

  const saveGrade = async (submissionId) => {
    const token = localStorage.getItem("access_token");
    const grade = grades[submissionId];
    if (grade == null) return toast.error("Please enter a grade");

    try {
      const res = await fetch(`${BASE_URL}/submissions/${submissionId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ grade }),
      });
      if (!res.ok) throw new Error();
      toast.success("✅ Grade updated successfully");
    } catch {
      toast.error("Failed to update grade");
    }
  };

  const toggleForm = (submissionId) => {
    setFormVisibility((prev) => ({
      ...prev,
      [submissionId]: !prev[submissionId],
    }));
  };

  const resetAllSubmissions = async () => {
    const token = localStorage.getItem("access_token");
    if (!window.confirm("Are you sure you want to delete all submissions?")) return;

    try {
      const res = await fetch(`${BASE_URL}/submissions`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error();
      setSubmissions([]);
      setGrades({});
      setFormVisibility({});
      toast.success("All submissions have been deleted");
    } catch {
      toast.error("Failed to delete submissions");
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-cyan-400">Submissions Review</h2>
        <button
          onClick={resetAllSubmissions}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded font-semibold shadow"
        >
          Reset All
        </button>
      </div>

      {/* Submission list */}
      {submissions.length === 0 ? (
        <p className="text-gray-400">No submissions found.</p>
      ) : (
        submissions.map((submission) => (
          <div
            key={submission.id}
            className="bg-[#0D1B2A] border border-cyan-400 rounded-lg p-6 shadow space-y-4"
          >
            {/* Interviewee info */}
            <div className="space-y-1">
              <p>
                <strong>Candidate:</strong>{" "}
                <span className="text-cyan-300">{submission.user?.name || "Unknown"}</span>
              </p>
              <p>
                <strong>Submitted at:</strong>{" "}
                <span className="text-gray-300">
                  {new Date(submission.submitted_at).toLocaleString()}
                </span>
              </p>
            </div>

            {/* Answers */}
            <ul className="list-disc pl-5 space-y-1">
              {Object.entries(submission.answers || {}).map(([qid, ans]) => (
                <li key={qid}>
                  <strong>Q{qid}:</strong>{" "}
                  {ans.response ? (
                    <span>{ans.response}</span>
                  ) : (
                    <pre className="bg-[#12283f] p-2 rounded text-white">{ans.code}</pre>
                  )}
                </li>
              ))}
            </ul>

            {/* Grading and actions */}
            <div className="flex flex-wrap items-center gap-3 mt-2">
              <input
                type="number"
                placeholder="Grade"
                value={grades[submission.id] ?? submission.grade ?? ""}
                onChange={(e) => updateGrade(submission.id, e.target.value)}
                className="w-28 p-2 bg-[#12283f] border border-cyan-400 rounded text-white placeholder-gray-400"
              />
              <button
                onClick={() => saveGrade(submission.id)}
                className="bg-green-500 hover:bg-green-600 text-[#0D1B2A] px-4 py-2 rounded font-semibold"
              >
                Save
              </button>
              <button
                onClick={() => toggleForm(submission.id)}
                className="bg-blue-500 hover:bg-blue-600 text-[#0D1B2A] px-4 py-2 rounded font-semibold"
              >
                {formVisibility[submission.id] ? "Hide Result Form" : "Enter Result"}
              </button>
            </div>

            {/* Optional Result Form */}
            {formVisibility[submission.id] && (
              <div className="mt-4 animate-fade-in">
                <ResultForm key={submission.id} submissionId={submission.id} />
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}
