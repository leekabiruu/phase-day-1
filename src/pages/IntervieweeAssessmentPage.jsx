import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function IntervieweeAssessmentsPage() {
  const [assessments, setAssessments] = useState([]);
  const [selected, setSelected] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) return toast.error("Please log in first.");

    fetch(`${BASE_URL}/assessments`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setAssessments)
      .catch(() => toast.error("Failed to load assessments."));
  }, []);

  async function handleSelect(id) {
    const token = localStorage.getItem("access_token");
    try {
      const res = await fetch(`${BASE_URL}/assessments/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setSelected(data);
      setSubmitted(false);
      setAnswers({});
      setTimeLeft(data.time_limit * 60);
      fetchQuestions(id, token);
    } catch {
      toast.error("Could not load assessment details.");
    }
  }

  async function fetchQuestions(id, token) {
    try {
      const res = await fetch(`${BASE_URL}/assessments/${id}/questions`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setQuestions(data);
    } catch {
      toast.error("Failed to load questions.");
    }
  }

  function updateAnswer(questionId, field, value) {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: {
        ...(prev[questionId] || {}),
        [field]: value,
      },
    }));
  }

  async function handleSubmit(auto = false) {
    const token = localStorage.getItem("access_token");
    if (!token) return toast.error("Login required");
    if (submitted) return;

    const payload = {
      assessment_id: selected.id,
      answers,
    };

    if (!auto) toast.loading("Submitting your assessment...");
    try {
      const res = await fetch(`${BASE_URL}/submissions`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error();
      if (!auto) toast.dismiss();
      toast.success("✅ Submission successful!");
      setSubmitted(true);
      setTimeLeft(0);
    } catch {
      if (!auto) toast.dismiss();
      toast.error("Submission failed. Please try again.");
    }
  }

  useEffect(() => {
    if (timeLeft === null || submitted) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          toast("⏱ Time’s up! Auto-submitting...");
          handleSubmit(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, submitted]);

  return (
    <div className="min-h-screen bg-[#12283f] text-white p-6">
      <h2 className="text-3xl font-bold text-cyan-400 mb-6 border-b border-cyan-600 pb-2">
        📘 My Assessments
      </h2>

      {/* Assessment List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {assessments.map((a) => (
          <div
            key={a.id}
            onClick={() => handleSelect(a.id)}
            className={`cursor-pointer bg-[#112D44] p-5 rounded-xl shadow-md hover:bg-cyan-700/40 hover:shadow-cyan-500/20 transition border border-cyan-500/20 ${
              selected?.id === a.id ? "border-cyan-400 bg-cyan-700/30" : ""
            }`}
          >
            <h3 className="text-lg font-semibold text-cyan-300">{a.title}</h3>
            <p className="text-sm text-gray-300 mt-1">
              Time Limit: {a.time_limit} min
            </p>
            <p
              className={`mt-1 text-sm ${
                a.published ? "text-green-400" : "text-red-400"
              }`}
            >
              {a.published ? "Published ✅" : "Unpublished ❌"}
            </p>
          </div>
        ))}
      </div>

      {/* Selected Assessment Details */}
      {selected && (
        <div className="mt-10 p-6 bg-[#0D1B2A] rounded-2xl shadow-lg border border-cyan-600/30 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h3 className="text-2xl font-semibold text-cyan-300">
                {selected.title}
              </h3>
              <p className="text-sm text-gray-400">
                Time Limit: {selected.time_limit} minutes
              </p>
            </div>

            {timeLeft !== null && !submitted && (
              <div className="text-orange-400 font-semibold bg-[#112D44] px-4 py-2 rounded-lg shadow-inner">
                ⏳ {Math.floor(timeLeft / 60)}:
                {String(timeLeft % 60).padStart(2, "0")}
              </div>
            )}
          </div>

          {/* Questions Section */}
          <div>
            <h4 className="text-lg font-bold text-cyan-400 mb-4">
              🧩 Questions
            </h4>
            <ul className="space-y-6">
              {questions.map((q) => (
                <li
                  key={q.id}
                  className="bg-[#112D44] p-5 rounded-xl shadow-md border border-cyan-600/20 space-y-3"
                >
                  <p className="text-lg font-medium">
                    <span className="text-cyan-300">Prompt:</span> {q.prompt}
                  </p>
                  <p className="text-sm text-gray-400">
                    Type: <span className="text-cyan-400">{q.type}</span>
                  </p>

                  {/* Multiple Choice */}
                  {q.type === "multiple_choice" && (
                    <select
                      className="w-full p-3 bg-[#0D1B2A] border border-cyan-500/50 rounded-xl text-white"
                      disabled={submitted}
                      onChange={(e) =>
                        updateAnswer(q.id, "response", e.target.value)
                      }
                    >
                      <option value="">Select an option</option>
                      {q.options.map((opt, i) => (
                        <option key={i} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  )}

                  {/* Code-based Questions */}
                  {(q.type === "codekata" || q.type === "codewars") && (
                    <>
                      <select
                        className="p-2 mt-2 bg-[#0D1B2A] border border-cyan-500/50 rounded text-white"
                        disabled={submitted}
                        onChange={(e) =>
                          updateAnswer(q.id, "language", e.target.value)
                        }
                      >
                        <option value="">Select language</option>
                        <option value="javascript">JavaScript</option>
                        <option value="python">Python</option>
                      </select>

                      {q.meta?.whiteboard && (
                        <div className="text-sm text-cyan-300 mt-3 space-y-2 whitespace-pre-wrap bg-[#0B1D34] p-3 rounded-xl">
                          {q.meta.whiteboard.bdd && (
                            <p>
                              <strong>📋 BDD:</strong> {q.meta.whiteboard.bdd}
                            </p>
                          )}
                          {q.meta.whiteboard.pseudocode && (
                            <p>
                              <strong>🧠 Pseudocode:</strong>{" "}
                              {q.meta.whiteboard.pseudocode}
                            </p>
                          )}
                          {q.meta.whiteboard.starter && (
                            <p>
                              <strong>💡 Starter Code:</strong>{" "}
                              {q.meta.whiteboard.starter}
                            </p>
                          )}
                        </div>
                      )}

                      <textarea
                        rows={8}
                        disabled={submitted}
                        className="w-full p-3 mt-3 bg-[#0D1B2A] border border-cyan-500/50 rounded-lg font-mono text-white"
                        placeholder="Write your solution here..."
                        onChange={(e) =>
                          updateAnswer(q.id, "code", e.target.value)
                        }
                      />
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              onClick={() => handleSubmit(false)}
              disabled={submitted}
              className={`px-6 py-3 rounded-xl font-semibold transition ${
                submitted
                  ? "bg-gray-500 text-gray-300 cursor-not-allowed"
                  : "bg-cyan-500 hover:bg-cyan-600 text-[#0D1B2A]"
              }`}
            >
              {submitted ? "✅ Submitted" : "Submit Assessment"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
