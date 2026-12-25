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
    <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow mt-8">
      <h1 className="text-2xl font-bold mb-4">{isEdit ? 'Edit' : 'New'} Student</h1>
      {error && <div className="mb-4"><Alert type="error" message={error} onClose={() => setError('')} /></div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Student ID</label>
          <input name="studentId" value={form.studentId} onChange={handleChange} required
            className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input name="name" value={form.name} onChange={handleChange} required
            className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm mb-1">Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} required
            className="w-full border rounded px-3 py-2" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-sm mb-1">Age</label>
            <input name="age" type="number" min="5" max="100" value={form.age} onChange={handleChange} required
              className="w-full border rounded px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm mb-1">Class name</label>
            <input name="className" value={form.className} onChange={handleChange} required
              className="w-full border rounded px-3 py-2" />
          </div>
        </div>
        <div>
          <label className="block text-sm mb-1">Guardian contact</label>
          <input name="guardianContact" value={form.guardianContact} onChange={handleChange} required
            placeholder="+1234567890" className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm mb-1">Course</label>
          <select name="course" value={form.course} onChange={handleChange} required
            className="w-full border rounded px-3 py-2">
            <option value="">-- select course --</option>
            {courses.map((c) => (
              <option key={c._id} value={c._id}>{c.code} — {c.title}</option>
            ))}
          </select>
        </div>
        <div className="flex gap-2">
          <button disabled={saving} className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50">
            {saving ? 'Saving...' : 'Save'}
          </button>
          <button type="button" onClick={() => navigate('/students')} className="border px-4 py-2 rounded">Cancel</button>
        </div>
      </form>
    </div>
  );
}
