import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function UpdateProfile() {
  const [initialValues, setInitialValues] = useState({
    name: "",
    company: "",
    role: "",
    location: "",
    skills: "",
    education: "",
    experience: "",
  });

  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem("access_token");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/profile/self`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok && data) setInitialValues(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [token]);

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    company: Yup.string().required("Company is required"),
    role: Yup.string().required("Role is required"),
    location: Yup.string(),
    skills: Yup.string(),
    education: Yup.string(),
    experience: Yup.string(),
  });

  const onSubmit = async (values) => {
    try {
      const res = await fetch(`${API_BASE_URL}/profile/self`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(values),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Failed to update profile");
      toast.success("✅ Profile updated!");
      navigate("/intervieweedashboard");
    } catch (error) {
      toast.error(`🚫 ${error.message}`);
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen text-cyan-400">Loading your profile...</div>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b1d34] px-4">
      <div className="w-full max-w-3xl bg-[#112240] rounded-2xl shadow-xl p-10">
        <h2 className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2 text-center">
          Update Your Profile
        </h2>
        <p className="text-gray-300 text-center mb-8">
          Edit your profile details below
        </p>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          enableReinitialize
          onSubmit={onSubmit}
        >
          <Form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {["name", "company", "role", "location"].map((field) => (
              <div key={field}>
                <label className="block text-gray-200 font-medium mb-1">{field}</label>
                <Field
                  type="text"
                  name={field}
                  className="w-full px-4 py-2 bg-[#0f1a2b] text-white border border-cyan-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
                <ErrorMessage name={field} component="div" className="text-sm text-red-400 mt-1" />
              </div>
            ))}

            {["skills", "education", "experience"].map((field) => (
              <div key={field} className="md:col-span-2">
                <label className="block text-gray-200 font-medium mb-1">{field}</label>
                <Field
                  as="textarea"
                  name={field}
                  rows="4"
                  className="w-full px-4 py-2 bg-[#0f1a2b] text-white border border-cyan-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400 resize-none"
                />
                <ErrorMessage name={field} component="div" className="text-sm text-red-400 mt-1" />
              </div>
            ))}

            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                className="bg-cyan-400 hover:bg-cyan-500 text-[#0f1a2b] font-semibold px-6 py-2 rounded-xl transition"
              >
                Update Profile
              </button>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
}
