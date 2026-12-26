import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getStudent } from '../services/studentService';
import Spinner from '../components/Spinner';
import Alert from '../components/Alert';

export default function StudentDetail() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getStudent(id)
      .then(setStudent)
      .catch((e) => setError(e.response?.data?.message || 'Failed to load'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <div className="min-h-screen bg-slate-50 p-6"><Alert type="error" message={error} /></div>;
  if (!student) return null;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-2xl mx-auto p-6">
        <Link
          to="/students"
          className="text-sm text-slate-600 hover:text-slate-900 inline-flex items-center gap-1 mb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          ← Back to list
        </Link>
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 mb-6">
            {student.name}
          </h1>
          <dl className="grid grid-cols-2 gap-6">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Student ID
              </dt>
              <dd className="text-sm text-slate-900 mt-1 font-mono">
                {student.studentId}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Email
              </dt>
              <dd className="text-sm text-slate-900 mt-1">{student.email}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Age
              </dt>
              <dd className="text-sm text-slate-900 mt-1">{student.age}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Class
              </dt>
              <dd className="text-sm text-slate-900 mt-1">{student.className}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Guardian contact
              </dt>
              <dd className="text-sm text-slate-900 mt-1">
                {student.guardianContact}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Course
              </dt>
              <dd className="text-sm text-slate-900 mt-1">
                {student.course ? `${student.course.code} — ${student.course.title}` : '—'}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
