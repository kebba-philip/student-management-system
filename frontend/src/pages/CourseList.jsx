import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { listCourses, deleteCourse } from "../services/courseService";
import Spinner from "../components/Spinner";
import Alert from "../components/Alert";

export default function CourseList() {
  const { user } = useAuth();
  const [data, setData] = useState({ items: [], total: 0, page: 1, pages: 0 });
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  const load = () => {
    setLoading(true);
    setError("");
    listCourses({ search, page, limit: 10 })
      .then(setData)
      .catch((e) => setError(e.response?.data?.message || "Failed to load"))
      .finally(() => setLoading(false));
  };

  useEffect(load, [page]);

  const handleDelete = async (id) => {
    if (!confirm("Delete this course?")) return;
    try {
      await deleteCourse(id);
      load();
    } catch (e) {
      setError(e.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Courses
          </h1>
          {user?.role === "admin" && (
            <Link
              to="/courses/new"
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              + New Course
            </Link>
          )}
        </div>
        {error && (
          <div className="mb-4">
            <Alert type="error" message={error} onClose={() => setError("")} />
          </div>
        )}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPage(1);
            load();
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-3"
        >
          <label className="block space-y-1 text-sm font-medium text-slate-700 md:col-span-2">
            Search courses
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title, code, teacher..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
          </label>
          <button className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-medium px-4 py-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2">
            Search
          </button>
        </form>
        {loading ? (
          <Spinner />
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Code</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Title</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Credits</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Teacher</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((c) => (
                  <tr key={c._id} className="border-t border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 text-slate-700 font-mono">{c.code}</td>
                    <td className="px-4 py-3 text-slate-700">{c.title}</td>
                    <td className="px-4 py-3 text-right tabular-nums text-slate-700">{c.credits}</td>
                    <td className="px-4 py-3 text-slate-700">{c.teacherName}</td>
                    <td className="px-4 py-3 text-slate-700">
                      <div className="flex gap-3 text-sm whitespace-nowrap">
                        <Link
                          to={`/courses/${c._id}`}
                          className="text-indigo-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                        >
                          View
                        </Link>
                        {user?.role === "admin" && (
                          <>
                            <Link
                              to={`/courses/${c._id}/edit`}
                              className="text-slate-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                            >
                              Edit
                            </Link>
                            <button
                              onClick={() => handleDelete(c._id)}
                              className="text-red-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {data.pages > 1 && (
          <div className="flex justify-center items-center gap-1 mt-6 flex-wrap">
            {Array.from({ length: data.pages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`px-3 py-1.5 text-sm rounded-lg border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${p === data.page ? "bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-700" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"}`}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
