import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { listStudents, deleteStudent } from '../services/studentService';
import Spinner from '../components/Spinner';
import Alert from '../components/Alert';
import Pagination from '../components/Pagination';

export default function StudentList() {
  const { user } = useAuth();
  const [data, setData] = useState({ items: [], total: 0, page: 1, pages: 0 });
  const [search, setSearch] = useState('');
  const [className, setClassName] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    setError('');
    listStudents({ search, className, page, limit: 5 })
      .then(setData)
      .catch((e) => setError(e.response?.data?.message || 'Failed to load'))
      .finally(() => setLoading(false));
  };

  useEffect(load, [page]);

  const handleDelete = async (id) => {
    if (!confirm('Delete this student?')) return;
    try {
      await deleteStudent(id);
      load();
    } catch (e) {
      setError(e.response?.data?.message || 'Delete failed');
    }
  };

  const isAdmin = user?.role === 'admin';

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Students</h1>
        {isAdmin && (
          <Link to="/students/new" className="bg-blue-600 text-white px-4 py-2 rounded">+ New Student</Link>
        )}
      </div>

      {error && <div className="mb-4"><Alert type="error" message={error} onClose={() => setError('')} /></div>}

      <form
        onSubmit={(e) => { e.preventDefault(); setPage(1); load(); }}
        className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-2"
      >
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, email, studentId..."
          className="border rounded px-3 py-2 md:col-span-2"
        />
        <input
          value={className}
          onChange={(e) => setClassName(e.target.value)}
          placeholder="Filter by className"
          className="border rounded px-3 py-2"
        />
        <button className="md:col-span-3 bg-slate-800 text-white px-4 py-2 rounded">Search</button>
      </form>

      {loading ? (
        <Spinner />
      ) : data.items.length === 0 ? (
        <p className="text-slate-500">No students found.</p>
      ) : (
        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-100 text-left">
              <tr>
                <th className="px-3 py-2">Student ID</th>
                <th className="px-3 py-2">Name</th>
                <th className="px-3 py-2">Email</th>
                <th className="px-3 py-2">Age</th>
                <th className="px-3 py-2">Class</th>
                <th className="px-3 py-2">Course</th>
                <th className="px-3 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((s) => (
                <tr key={s._id} className="border-t">
                  <td className="px-3 py-2 font-mono">{s.studentId}</td>
                  <td className="px-3 py-2">{s.name}</td>
                  <td className="px-3 py-2">{s.email}</td>
                  <td className="px-3 py-2">{s.age}</td>
                  <td className="px-3 py-2">{s.className}</td>
                  <td className="px-3 py-2">{s.course?.code || '—'}</td>
                  <td className="px-3 py-2 flex gap-2">
                    <Link to={`/students/${s._id}`} className="text-blue-600">View</Link>
                    {isAdmin && (
                      <>
                        <Link to={`/students/${s._id}/edit`} className="text-green-600">Edit</Link>
                        <button onClick={() => handleDelete(s._id)} className="text-red-600">Delete</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination page={data.page} pages={data.pages} onPageChange={setPage} />
    </div>
  );
}
