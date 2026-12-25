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
  if (error) return <div className="p-6"><Alert type="error" message={error} /></div>;
  if (!student) return null;

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow mt-8">
      <Link to="/students" className="text-sm text-blue-600">← Back to list</Link>
      <h1 className="text-2xl font-bold mt-2 mb-6">{student.name}</h1>
      <dl className="grid grid-cols-2 gap-4">
        <div>
          <dt className="text-sm text-slate-500">Student ID</dt>
          <dd className="font-mono">{student.studentId}</dd>
        </div>
        <div>
          <dt className="text-sm text-slate-500">Email</dt>
          <dd>{student.email}</dd>
        </div>
        <div>
          <dt className="text-sm text-slate-500">Age</dt>
          <dd>{student.age}</dd>
        </div>
        <div>
          <dt className="text-sm text-slate-500">Class</dt>
          <dd>{student.className}</dd>
        </div>
        <div>
          <dt className="text-sm text-slate-500">Guardian contact</dt>
          <dd>{student.guardianContact}</dd>
        </div>
        <div>
          <dt className="text-sm text-slate-500">Course</dt>
          <dd>{student.course ? `${student.course.code} — ${student.course.title}` : '—'}</dd>
        </div>
      </dl>
    </div>
  );
}
