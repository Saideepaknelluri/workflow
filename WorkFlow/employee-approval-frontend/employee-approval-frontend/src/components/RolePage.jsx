import React, { useEffect, useState } from 'react';

// RolePage.jsx
// Single-file React component for an individual role's dashboard.
// Shows: assigned services, general settings (change password placeholder), and logout.
//
// This component is written to work both when mounted inside a react-router <Router>
// (with a route like /role/:roleId) and when used standalone (for quick testing or
// storybook) where react-router hooks (useParams/useNavigate) are not available.
//
// How it detects roleId:
// - If the parent passes a prop `roleId`, that is used.
// - Otherwise the component attempts to extract a numeric id from the URL path
//   using window.location (e.g. /role/3 -> roleId = 3).
//
// Navigation:
// - If you run inside a Router, prefer wiring navigation via react-router in the parent.
// - This component falls back to `window.location` for navigation so it never calls
//   react-router hooks (which throw if Router is missing).

// Safe API base (same strategy as AdminPanel)
const API = (() => {
  try {
    if (typeof process !== 'undefined' && process && process.env && process.env.REACT_APP_API_BASE) {
      return process.env.REACT_APP_API_BASE;
    }
  } catch (e) {}
  if (typeof window !== 'undefined' && window.__REACT_APP_API_BASE__) return window.__REACT_APP_API_BASE__;
  return 'http://localhost:9090/api';
})();

function parseRoleIdFromPath() {
  try {
    if (typeof window === 'undefined' || !window.location || !window.location.pathname) return null;
    const parts = window.location.pathname.split('/').filter(Boolean);
    // look for a segment named "role" followed by id
    const idx = parts.findIndex(p => p.toLowerCase() === 'role');
    if (idx >= 0 && parts.length > idx + 1) {
      const candidate = parts[idx + 1];
      const n = Number(candidate);
      if (!Number.isNaN(n)) return n;
      return candidate; // maybe non-numeric id
    }
    // fallback: last segment might be id
    const last = parts[parts.length - 1];
    const n = Number(last);
    if (!Number.isNaN(n)) return n;
    return last || null;
  } catch (e) {
    return null;
  }
}

function RolePage({ roleId: roleIdProp }) {
  // Determine roleId safely without using react-router hooks (so this works outside Router)
  const roleId = roleIdProp ?? parseRoleIdFromPath();

  const [roleName, setRoleName] = useState('Role');
  const [mappings, setMappings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!roleId) {
      setLoading(false);
      setMappings([]);
      setError('No roleId provided in props and none could be parsed from URL.');
      return;
    }

    setLoading(true);
    setError(null);

    fetch(`${API}/admin/role-service-mapping/role/${roleId}`)
      .then((r) => {
        if (!r.ok) throw new Error(`Status: ${r.status} ${r.statusText}`);
        return r.json();
      })
      .then((data) => {
        setMappings(Array.isArray(data) ? data : []);
        if (data && data.length && data[0].roleName) setRoleName(data[0].roleName);
      })
      .catch((err) => setError(String(err)))
      .finally(() => setLoading(false));
  }, [roleId]);

  function navigateTo(path) {
    // Use window.location as a safe fallback (works with/without Router)
    if (typeof window !== 'undefined') {
      // preserve origin if relative path
      if (path.startsWith('/')) {
        window.location.href = path;
      } else {
        window.location.href = `${window.location.origin}/${path}`;
      }
    }
  }

  function handleLogout() {
    // Simple client-side logout hook — clear tokens/localStorage and redirect to login
    try { localStorage.removeItem('authToken'); } catch (e) {}
    navigateTo('/login');
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold">{roleName} Dashboard</h1>
            <div className="text-sm text-gray-500">Services assigned to this role</div>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => navigateTo('/home')} className="px-3 py-2 border rounded">Home</button>
            <button type="button" onClick={handleLogout} className="px-3 py-2 bg-red-500 text-white rounded">Logout</button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <main className="col-span-2 bg-white rounded-lg shadow p-4">
            <h2 className="text-lg font-medium mb-3">Services</h2>

            {loading && <p>Loading services…</p>}
            {error && <p className="text-red-500">{error}</p>}

            {!loading && mappings.length === 0 && !error && (
              <div className="text-sm text-gray-500">No services assigned to this role.</div>
            )}

            <div className="space-y-3">
              {mappings.map((m) => (
                <ServiceCard key={String(m.mappingId ?? m.serviceId ?? JSON.stringify(m))} service={m} />
              ))}
            </div>
          </main>

          <aside className="col-span-1">
            <div className="bg-white rounded-lg shadow p-4 mb-4">
              <h3 className="font-medium mb-2">General</h3>
              <p className="text-sm text-gray-500 mb-3">Change password and profile settings</p>
              <ChangePasswordForm roleId={roleId} />
            </div>

            <div className="bg-white rounded-lg shadow p-4">
              <h3 className="font-medium mb-2">Quick actions</h3>
              <button type="button" onClick={handleLogout} className="w-full px-3 py-2 bg-red-500 text-white rounded">Logout</button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function ServiceCard({ service }) {
  // service: { mappingId, serviceId, serviceName, serviceUrl }
  return (
    <div className="p-3 border rounded hover:shadow-sm flex items-center justify-between">
      <div>
        <div className="font-medium">{service.serviceName}</div>
        <div className="text-xs text-gray-500">{service.serviceUrl}</div>
      </div>
      <div className="flex gap-2">
        <a href={service.serviceUrl} className="px-3 py-1 border rounded text-sm" target="_blank" rel="noreferrer">Open</a>
        <button type="button" onClick={() => navigator.clipboard.writeText(service.serviceUrl)} className="px-3 py-1 bg-gray-100 rounded text-sm">Copy URL</button>
      </div>
    </div>
  );
}

function ChangePasswordForm({ roleId }) {
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    // Placeholder: backend change password endpoint not implemented in tutorial.
    // If you have endpoint, replace below with actual fetch to change password.
    setLoading(true);
    try {
      // Example:
      // await fetch(`${API}/admin/users/change-password`, { method: 'POST', body: JSON.stringify({ roleId, oldPass, newPass }) })
      await new Promise((r) => setTimeout(r, 700));
      alert('Password change simulated (implement backend endpoint to persist)');
      setOldPass('');
      setNewPass('');
    } catch (err) {
      alert(String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input type="password" value={oldPass} onChange={(e) => setOldPass(e.target.value)} placeholder="Old password" className="w-full p-2 border rounded" />
      <input type="password" value={newPass} onChange={(e) => setNewPass(e.target.value)} placeholder="New password" className="w-full p-2 border rounded" />
      <button type="submit" disabled={loading} className="w-full px-3 py-2 bg-indigo-600 text-white rounded">{loading ? 'Saving...' : 'Change Password'}</button>
    </form>
  );
}

export default RolePage;
