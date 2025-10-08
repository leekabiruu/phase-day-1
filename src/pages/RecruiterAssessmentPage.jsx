import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import QuestionForm from "../components/QuestionForm";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function RecruiterAssessmentsPage() {
  const [assessments, setAssessments] = useState([]);
  const [selected, setSelected] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      toast.error("You need to log in first.");
      return;
    }

    fetch(`${BASE_URL}/assessments`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setAssessments)
      .catch(() => toast.error("Could not load assessments. Try again later."));
  }, []);

  async function handleSelect(id) {
    const token = localStorage.getItem("access_token");
    try {
      const res = await fetch(`${BASE_URL}/assessments/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setSelected(data);
      setSelectedQuestion(null);
      setShowForm(false);
      fetchQuestions(id, token);
    } catch {
      toast.error("Could not load this assessment.");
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

  function handleAddQuestion(newQuestion) {
    setQuestions((prev) => [...prev, newQuestion]);
    setSelectedQuestion(newQuestion);
    setShowForm(false);
    toast.success("Question added!");
  }

  async function handleDeleteAssessment(id) {
    if (!window.confirm("Are you sure? This cannot be undone.")) return;

    const token = localStorage.getItem("access_token");
    try {
      const res = await fetch(`${BASE_URL}/assessments/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error();
      toast.success("Assessment deleted successfully.");
      setAssessments((prev) => prev.filter((a) => a.id !== id));
      setSelected(null);
      setQuestions([]);
      setSelectedQuestion(null);
      setShowForm(false);
    } catch {
      toast.error("Could not delete the assessment.");
    }
  }

  return (
    <div className="min-h-screen bg-[#0D1B2A] text-white p-6 md:p-10">
      <h2 className="text-3xl font-bold text-cyan-400 mb-6 text-center">
        Recruiter Dashboard – Assessments
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Assessment List */}
        <div className="bg-[#112D44] rounded-xl p-4 h-[75vh] overflow-y-auto shadow">
          <h3 className="text-lg font-semibold text-cyan-300 mb-4">
            Your Assessments
          </h3>

          {assessments.length === 0 ? (
            <p className="text-gray-400 text-sm">
              No assessments yet. Create one to get started!
            </p>
          ) : (
            <ul className="space-y-2">
              {assessments.map((a) => (
                <li
                  key={a.id}
                  onClick={() => handleSelect(a.id)}
                  className={`cursor-pointer p-3 rounded border transition duration-200 ${
                    selected?.id === a.id
                      ? "bg-cyan-600/20 border-cyan-500"
                      : "bg-[#0D1B2A]/50 border-cyan-800 hover:bg-cyan-700/20"
                  }`}
                >
                  <div className="font-medium text-cyan-300">{a.title}</div>
                  <div className="text-gray-400 text-sm">
                    {a.published ? "Published" : "Draft"}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Assessment Details */}
        <div className="md:col-span-2 bg-[#112D44] rounded-xl p-6 shadow">
          {selected ? (
            <>
              <h3 className="text-2xl font-bold text-cyan-300 mb-2">
                {selected.title}
              </h3>
              <p className="text-gray-300 mb-4">
                Time limit: {selected.time_limit} minutes <br />
                Status: {selected.published ? "Published" : "Draft"}
              </p>

              <div className="flex gap-4 flex-wrap mb-4">
                <button
                  onClick={() => setShowForm((prev) => !prev)}
                  className="bg-cyan-500 hover:bg-cyan-600 text-[#0D1B2A] font-semibold px-4 py-2 rounded transition"
                >
                  {showForm ? "Cancel" : "Add Question"}
                </button>

                <button
                  onClick={() => handleDeleteAssessment(selected.id)}
                  className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded transition"
                >
                  Delete Assessment
                </button>
              </div>

              {showForm && (
                <div className="mb-4">
                  <QuestionForm
                    assessmentId={selected.id}
                    onAdd={handleAddQuestion}
                  />
                </div>
              )}

              <h4 className="text-lg font-semibold text-cyan-400 mb-2">
                Questions
              </h4>
              {questions.length === 0 ? (
                <p className="text-gray-400 text-sm">
                  No questions added yet. Click "Add Question" to create one.
                </p>
              ) : (
                <ul className="space-y-2">
                  {questions.map((q) => (
                    <li
                      key={q.id}
                      onClick={() => setSelectedQuestion(q)}
                      className={`p-3 rounded border cursor-pointer transition duration-200 ${
                        selectedQuestion?.id === q.id
                          ? "bg-cyan-600/20 border-cyan-500"
                          : "bg-[#0D1B2A]/50 border-cyan-800 hover:bg-cyan-700/20"
                      }`}
                    >
                      {q.prompt.length > 80
                        ? `${q.prompt.slice(0, 80)}...`
                        : q.prompt}
                    </li>
                  ))}
                </ul>
              )}

              {selectedQuestion && (
                <div className="mt-6 p-4 border border-cyan-500 rounded bg-[#0D1B2A]/80 space-y-2">
                  <p>
                    <strong>Prompt:</strong> {selectedQuestion.prompt}
                  </p>
                  <p>
                    <strong>Type:</strong> {selectedQuestion.type}
                  </p>
                  {selectedQuestion.options && (
                    <ul className="list-disc pl-6 text-cyan-300">
                      {selectedQuestion.options.map((opt, i) => (
                        <li key={i}>{opt}</li>
                      ))}
                    </ul>
                  )}
                  <p>
                    <strong>Answer:</strong> {selectedQuestion.answer_key}
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="text-gray-400 text-center py-20">
              Select an assessment to see its details and questions.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
