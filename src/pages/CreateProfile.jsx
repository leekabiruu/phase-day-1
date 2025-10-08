import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function CreateProfile() {
  const navigate = useNavigate();

  const initialValues = {
    name: "",
    company: "",
    role: "",
    location: "",
    skills: "",
    education: "",
    experience: "",
  };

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
    const token = localStorage.getItem("access_token");
    try {
      const res = await fetch(`${API_BASE_URL}/profile`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(values),
      });
      const result = await res.json();

      if (!res.ok) throw new Error(result.error || "Failed to create profile");

      toast.success("✅ Profile created successfully!");
      navigate("/intervieweedashboard");
    } catch (error) {
      toast.error(`🚫 ${error.message}`);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0b1d34] to-[#091526] px-4 py-10">
      <div className="w-full max-w-3xl bg-[#112240] rounded-2xl shadow-2xl p-10 border border-cyan-600/30">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-cyan-400 mb-6">
          Create Your Profile
        </h2>
        <p className="text-gray-400 text-center mb-10">
          Fill in your professional details to get personalized interview challenges and assessments.
        </p>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={onSubmit}
        >
          <Form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Text Fields */}
            {["name", "company", "role", "location"].map((field) => (
              <div key={field}>
                <label
                  htmlFor={field}
                  className="block text-gray-200 font-semibold mb-2 capitalize"
                >
                  {field}
                </label>
                <Field
                  type="text"
                  id={field}
                  name={field}
                  placeholder={`Enter your ${field}`}
                  className="w-full px-4 py-3 bg-[#0f1a2b] text-white border border-cyan-500/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition"
                />
                <ErrorMessage
                  name={field}
                  component="div"
                  className="text-sm text-red-400 mt-1"
                />
              </div>
            ))}

            {/* Text Areas */}
            {["skills", "education", "experience"].map((field) => (
              <div key={field} className="md:col-span-2">
                <label
                  htmlFor={field}
                  className="block text-gray-200 font-semibold mb-2 capitalize"
                >
                  {field}
                </label>
                <Field
                  as="textarea"
                  id={field}
                  name={field}
                  rows="4"
                  placeholder={`Describe your ${field}`}
                  className="w-full px-4 py-3 bg-[#0f1a2b] text-white border border-cyan-500/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition resize-none"
                />
                <ErrorMessage
                  name={field}
                  component="div"
                  className="text-sm text-red-400 mt-1"
                />
              </div>
            ))}

            {/* Already have profile */}
            <p className="text-center text-sm text-gray-400 md:col-span-2 mt-2">
              Already have a profile?{" "}
              <Link
                to="/update/profile"
                className="text-cyan-400 font-medium hover:underline"
              >
                Update here
              </Link>
            </p>

            {/* Submit Button */}
            <div className="md:col-span-2 flex justify-center mt-6">
              <button
                type="submit"
                className="bg-cyan-400 hover:bg-cyan-500 text-[#0f1a2b] font-semibold px-8 py-3 rounded-xl shadow-md hover:shadow-cyan-500/30 transition"
              >
                Submit Profile
              </button>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
}
