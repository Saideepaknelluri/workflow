import React, { useEffect, useState } from "react";

const API = (() => {
  try {
    if (typeof process !== "undefined" && process && process.env && process.env.REACT_APP_API_BASE) {
      return process.env.REACT_APP_API_BASE;
    }
  } catch (e) {
    // ignore
  }
  if (typeof window !== "undefined" && window.__REACT_APP_API_BASE__) {
    return window.__REACT_APP_API_BASE__;
  }
  return "http://localhost:9090/api";
})();

function RolesList() {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const itemsPerPage = 10;

  useEffect(() => {
    fetchRoles();
  }, []);

  async function fetchRoles() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API}/admin/roles`);
      if (!res.ok) {
        throw new Error(res.statusText || "Failed to fetch roles");
      }
      const data = await res.json();
      setRoles(data);
    } catch (err) {
      setError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  // Filter roles based on search term
  const filteredRoles = roles.filter((role) =>
    role.roleName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const totalPages = Math.ceil(filteredRoles.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedRoles = filteredRoles.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleString();
  };

  async function deleteRole(id) {
    if (!confirm("Are you sure you want to delete this role?")) return;
    try {
      const res = await fetch(`${API}/admin/roles/${id}`, { method: "DELETE" });
      if (!res.ok) {
        throw new Error(await res.text());
      }
      setRoles(roles.filter(r => r.id !== id));
    } catch (err) {
      alert("Error deleting role: " + String(err));
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-gray-800">Roles Management</h1>
            <p className="text-sm text-gray-500 mt-1">View and manage all system roles</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-lg p-4 shadow mb-6">
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Search by role name..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1); // Reset to page 1 when searching
              }}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              onClick={fetchRoles}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              Refresh
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="bg-white rounded-lg p-8 shadow text-center">
            <p className="text-gray-600">Loading roles...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 shadow mb-6">
            <p className="text-red-700 font-medium">Error</p>
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        {/* Roles Table */}
        {!loading && !error && (
          <>
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-100 border-b">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Role ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Role Name</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Created At</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Updated At</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedRoles.length > 0 ? (
                    paginatedRoles.map((role) => (
                      <tr key={role.id} className="border-b hover:bg-gray-50 transition">
                        <td className="px-6 py-4 text-sm text-gray-800 font-medium">{role.id}</td>
                        <td className="px-6 py-4 text-sm text-gray-800">{role.roleName}</td>
                        <td className="px-6 py-4 text-sm">
                          {!role.deleted ? (
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                              Active
                            </span>
                          ) : (
                            <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
                              Deleted
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">{formatDate(role.createdAt)}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{formatDate(role.updatedAt)}</td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => navigator.clipboard.writeText(String(role.id))}
                              title="Copy ID"
                              aria-label={`Copy ID ${role.id}`}
                              className="inline-flex items-center gap-2 px-3 py-1 border border-gray-200 bg-white text-gray-700 rounded hover:bg-gray-50 transition text-sm shadow-sm"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 2h6a2 2 0 0 1 2 2v1h-2V4H9v1H7V4a2 2 0 0 1 2-2z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h10v13a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V7z" />
                              </svg>
                              <span className="hidden sm:inline">Copy</span>
                            </button>

                            {!role.deleted && (
                              <button
                                onClick={() => deleteRole(role.id)}
                                title="Delete role"
                                aria-label={`Delete role ${role.roleName}`}
                                className="inline-flex items-center gap-2 px-3 py-1 bg-red-50 text-red-700 border border-red-100 rounded hover:bg-red-100 transition text-sm shadow-sm"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18" />
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 6v12a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V6M10 6V4h4v2" />
                                </svg>
                                <span className="hidden sm:inline">Delete</span>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                        No roles found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Showing <span className="font-semibold">{startIndex + 1}</span> to{" "}
                  <span className="font-semibold">{Math.min(startIndex + itemsPerPage, filteredRoles.length)}</span> of{" "}
                  <span className="font-semibold">{filteredRoles.length}</span> roles
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    Previous
                  </button>

                  {/* Page Numbers */}
                  <div className="flex gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                          currentPage === page
                            ? "bg-indigo-600 text-white"
                            : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}

            {/* Summary */}
            <div className="mt-6 text-sm text-gray-600 text-center">
              Total Roles: <span className="font-semibold">{roles.length}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default RolesList;
