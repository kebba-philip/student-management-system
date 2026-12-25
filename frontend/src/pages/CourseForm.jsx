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
    <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow mt-8">
      <h1 className="text-2xl font-bold mb-4">
        {isEdit ? "Edit" : "New"} Course
      </h1>
      {error && (
        <div className="mb-4">
          <Alert type="error" message={error} onClose={() => setError("")} />
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Code</label>
          <input
            name="code"
            value={form.code}
            onChange={handleChange}
            required
            placeholder="CS101"
            className="w-full border rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Title</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Credits</label>
          <input
            name="credits"
            type="number"
            min="1"
            max="6"
            value={form.credits}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Teacher name</label>
          <input
            name="teacherName"
            value={form.teacherName}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="3"
            className="w-full border rounded px-3 py-2"
          />
        </div>
        <div className="flex gap-2">
          <button
            disabled={saving}
            className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/courses")}
            className="border px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
