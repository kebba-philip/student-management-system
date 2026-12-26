import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getCourse,
  createCourse,
  updateCourse,
} from "../services/courseService";
import Spinner from "../components/Spinner";
import Alert from "../components/Alert";

export default function CourseForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const [form, setForm] = useState({
    code: "",
    title: "",
    credits: 3,
    teacherName: "",
    description: "",
  });
  const [loading, setLoading] = useState(isEdit);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    getCourse(id)
      .then((c) =>
        setForm({
          code: c.code,
          title: c.title,
          credits: c.credits,
          teacherName: c.teacherName,
          description: c.description || "",
        }),
      )
      .catch((e) => setError(e.response?.data?.message || "Failed"))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = { ...form, credits: Number(form.credits) };
      if (isEdit) await updateCourse(id, payload);
      else await createCourse(payload);
      navigate("/courses");
    } catch (err) {
      setError(err.response?.data?.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 mb-1">
            {isEdit ? "Edit" : "New"} Course
          </h1>
          <p className="text-sm text-slate-500 mb-6">
            Enter the course details below.
          </p>
          {error && (
            <div className="mb-4">
              <Alert type="error" message={error} onClose={() => setError("")} />
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="courseCode" className="block text-sm font-medium text-slate-700 mb-1.5">
                Code
              </label>
              <input
                id="courseCode"
                name="code"
                value={form.code}
                onChange={handleChange}
                required
                placeholder="CS101"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
            </div>
            <div>
              <label htmlFor="courseTitle" className="block text-sm font-medium text-slate-700 mb-1.5">
                Title
              </label>
              <input
                id="courseTitle"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
            </div>
            <div>
              <label htmlFor="courseCredits" className="block text-sm font-medium text-slate-700 mb-1.5">
                Credits
              </label>
              <input
                id="courseCredits"
                name="credits"
                type="number"
                min="1"
                max="6"
                value={form.credits}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
            </div>
            <div>
              <label htmlFor="courseTeacherName" className="block text-sm font-medium text-slate-700 mb-1.5">
                Teacher name
              </label>
              <input
                id="courseTeacherName"
                name="teacherName"
                value={form.teacherName}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
            </div>
            <div>
              <label htmlFor="courseDescription" className="block text-sm font-medium text-slate-700 mb-1.5">
                Description
              </label>
              <textarea
                id="courseDescription"
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="3"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <button
                disabled={saving}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg transition disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              >
                {saving ? "Saving..." : "Save"}
              </button>
              <button
                type="button"
                onClick={() => navigate("/courses")}
                className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium px-4 py-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
