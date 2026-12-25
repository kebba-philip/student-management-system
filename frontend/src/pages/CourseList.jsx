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
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Courses</h1>
        {user?.role === "admin" && (
          <Link
            to="/courses/new"
            className="bg-blue-600 text-white px-4 py-2 rounded"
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
        className="mb-4 flex gap-2"
      >
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search title, code, teacher..."
          className="border rounded px-3 py-2 flex-1"
        />
        <button className="bg-slate-800 text-white px-4 py-2 rounded">
          Search
        </button>
      </form>
      {loading ? (
        <Spinner />
      ) : (
        <div className="bg-white rounded shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-100 text-left">
              <tr>
                <th className="px-4 py-2">Code</th>
                <th className="px-4 py-2">Title</th>
                <th className="px-4 py-2">Credits</th>
                <th className="px-4 py-2">Teacher</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((c) => (
                <tr key={c._id} className="border-t">
                  <td className="px-4 py-2 font-mono">{c.code}</td>
                  <td className="px-4 py-2">{c.title}</td>
                  <td className="px-4 py-2">{c.credits}</td>
                  <td className="px-4 py-2">{c.teacherName}</td>
                  <td className="px-4 py-2 flex gap-2">
                    <Link to={`/courses/${c._id}`} className="text-blue-600">
                      View
                    </Link>
                    {user?.role === "admin" && (
                      <>
                        <Link
                          to={`/courses/${c._id}/edit`}
                          className="text-green-600"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(c._id)}
                          className="text-red-600"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {data.pages > 1 && (
        <div className="flex justify-center gap-2 mt-4">
          {Array.from({ length: data.pages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`px-3 py-1 rounded border ${p === data.page ? "bg-blue-600 text-white" : "bg-white"}`}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
