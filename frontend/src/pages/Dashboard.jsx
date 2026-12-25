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
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Welcome, {user?.name}</h1>
          <p className="text-slate-500">{user?.email}</p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${
            user?.role === 'admin'
              ? 'bg-purple-100 text-purple-800'
              : 'bg-blue-100 text-blue-800'
          }`}
        >
          {user?.role}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link to="/students" className="block p-6 bg-white rounded shadow hover:shadow-md">
          <div className="text-4xl font-bold text-blue-600">{stats.students}</div>
          <div className="text-slate-600 mt-1">Students</div>
        </Link>
        <Link to="/courses" className="block p-6 bg-white rounded shadow hover:shadow-md">
          <div className="text-4xl font-bold text-green-600">{stats.courses}</div>
          <div className="text-slate-600 mt-1">Courses</div>
        </Link>
      </div>
    </div>
  );
}
