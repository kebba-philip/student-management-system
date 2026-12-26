import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getStudent, createStudent, updateStudent } from '../services/studentService';
import { listCourses } from '../services/courseService';
import Spinner from '../components/Spinner';
import Alert from '../components/Alert';

const emptyForm = {
  studentId: '',
  name: '',
  email: '',
  age: 10,
  className: '',
  guardianContact: '',
  course: '',
};

export default function StudentForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const [form, setForm] = useState(emptyForm);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    listCourses({ limit: 100 })
      .then((res) => setCourses(res.items))
      .catch(() => setCourses([]));

    if (isEdit) {
      getStudent(id)
        .then((s) => setForm({
          studentId: s.studentId,
          name: s.name,
          email: s.email,
          age: s.age,
          className: s.className,
          guardianContact: s.guardianContact,
          course: s.course?._id || s.course || '',
        }))
        .catch((e) => setError(e.response?.data?.message || 'Failed to load'))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [id, isEdit]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = { ...form, age: Number(form.age) };
      if (isEdit) await updateStudent(id, payload);
      else await createStudent(payload);
      navigate('/students');
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed');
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
            {isEdit ? 'Edit' : 'New'} Student
          </h1>
          <p className="text-sm text-slate-500 mb-6">
            Enter the student details below.
          </p>
          {error && (
            <div className="mb-4">
              <Alert
                type="error"
                message={error}
                onClose={() => setError('')}
              />
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="studentId" className="block text-sm font-medium text-slate-700 mb-1.5">
                Student ID
              </label>
              <input
                id="studentId"
                name="studentId"
                value={form.studentId}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
            </div>
            <div>
              <label htmlFor="studentName" className="block text-sm font-medium text-slate-700 mb-1.5">
                Name
              </label>
              <input
                id="studentName"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
            </div>
            <div>
              <label htmlFor="studentEmail" className="block text-sm font-medium text-slate-700 mb-1.5">
                Email
              </label>
              <input
                id="studentEmail"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="studentAge" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Age
                </label>
                <input
                  id="studentAge"
                  name="age"
                  type="number"
                  min="5"
                  max="100"
                  value={form.age}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                />
              </div>
              <div>
                <label htmlFor="studentClass" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Class name
                </label>
                <input
                  id="studentClass"
                  name="className"
                  value={form.className}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                />
              </div>
            </div>
            <div>
              <label htmlFor="guardianContact" className="block text-sm font-medium text-slate-700 mb-1.5">
                Guardian contact
              </label>
              <input
                id="guardianContact"
                name="guardianContact"
                value={form.guardianContact}
                onChange={handleChange}
                required
                placeholder="+1234567890"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
            </div>
            <div>
              <label htmlFor="studentCourse" className="block text-sm font-medium text-slate-700 mb-1.5">
                Course
              </label>
              <select
                id="studentCourse"
                name="course"
                value={form.course}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              >
                <option value="">-- select course --</option>
                {courses.map((c) => (
                  <option key={c._id} value={c._id}>{c.code} — {c.title}</option>
                ))}
              </select>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                disabled={saving}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg transition disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/students')}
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
