import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { listStudents } from '../services/studentService';
import { listCourses } from '../services/courseService';
import Spinner from '../components/Spinner';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ students: 0, courses: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([listStudents({ limit: 1 }), listCourses({ limit: 1 })])
      .then(([s, c]) => setStats({ students: s.total, courses: c.total }))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto p-6 space-y-8">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-slate-500">Welcome back</p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 mt-1">
              {user?.name}
            </h1>
            <p className="text-sm text-slate-500 mt-1">{user?.email}</p>
          </div>
          <span
            className={`rounded-full text-xs font-medium px-3 py-1 uppercase tracking-wide border ${
              user?.role === 'admin'
                ? 'bg-violet-100 text-violet-700 border-violet-200'
                : 'bg-slate-100 text-slate-700 border-slate-200'
            }`}
          >
            {user?.role}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            to="/students"
            className="relative rounded-xl border border-slate-200 bg-white p-6 hover:border-indigo-300 hover:shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Students
            </div>
            <div className="text-4xl font-semibold tracking-tight mt-2 text-indigo-600">
              {stats.students}
            </div>
          </Link>
          <Link
            to="/courses"
            className="relative rounded-xl border border-slate-200 bg-white p-6 hover:border-indigo-300 hover:shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Courses
            </div>
            <div className="text-4xl font-semibold tracking-tight mt-2 text-emerald-600">
              {stats.courses}
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
