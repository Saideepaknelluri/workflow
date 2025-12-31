import React, { useEffect, useState } from "react";
import UsersList from "./UsersList";
import RolesList from "./RolesList";

// AdminPanel.jsx
// Single-file React component to manage Role Master, User Master, Service Master,
// Role-Service Mapping and Role Hierarchy. Uses Tailwind CSS for styling.
// Default export is the AdminPanel component.

// USAGE
// 1) Add Tailwind to your project (recommended) or adapt classes to your CSS framework.
// 2) Place this file in your React app src (e.g. src/components/AdminPanel.jsx).
// 3) Import and route: import AdminPanel from "./components/AdminPanel";
//    <Route path="/admin" element={<AdminPanel />} />
//
// NOTES
// - In some test or browser environments `process` may be undefined. Accessing
//   `process.env` directly at module-evaluation time can throw `ReferenceError`.
// - We use a safe lookup for the API base URL that works in build-time (process.env)
//   and runtime (window.__REACT_APP_API_BASE__), falling back to localhost.

const API = (() => {
  // Safe access to process.env (works when process exists at build time)
  try {
    if (typeof process !== "undefined" && process && process.env && process.env.REACT_APP_API_BASE) {
      return process.env.REACT_APP_API_BASE;
    }
  } catch (e) {
    // ignore
  }

  // Runtime override (set window.__REACT_APP_API_BASE__ before loading app if needed)
  if (typeof window !== "undefined" && window.__REACT_APP_API_BASE__) {
    return window.__REACT_APP_API_BASE__;
  }

  // Default local development URL
  return "http://localhost:9090/api";
})();

function useFetch(url, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(r.statusText || "Fetch error");
        return r.json();
      })
      .then((json) => mounted && setData(json))
      .catch((err) => mounted && setError(err.message || String(err)))
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, loading, error, setData };
}

function AdminPage() {
  const [tab, setTab] = useState("roles");
  const [notification, setNotification] = useState(null);
  const [showRolesList, setShowRolesList] = useState(false);
  const [showUsersList, setShowUsersList] = useState(false);

  const showNotification = (message, actionLabel, onActionClick) => {
    setNotification({ message, actionLabel, onActionClick });
    const timer = setTimeout(() => {
      setNotification(null);
    }, 3000);
    return () => clearTimeout(timer);
  };

  // Show RolesList page when requested
  if (showRolesList) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="p-6">
          <button
            onClick={() => setShowRolesList(false)}
            className="mb-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            ← Back to Admin Console
          </button>
          <RolesList />
        </div>
      </div>
    );
  }

  // Show UsersList page when requested
  if (showUsersList) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="p-6">
          <button
            onClick={() => setShowUsersList(false)}
            className="mb-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            ← Back to Admin Console
          </button>
          <UsersList />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <Header />
        <div className="mt-6 grid grid-cols-4 gap-6">
          <aside className="col-span-1 bg-white rounded-2xl p-4 shadow">
            <AdminNav tab={tab} setTab={setTab} />
          </aside>

          <main className="col-span-3 bg-white rounded-2xl p-6 shadow">
            {tab === "roles" && <RoleMaster showNotification={showNotification} onViewRoles={() => setShowRolesList(true)} />}
            {tab === "users" && <UserMaster showNotification={showNotification} onViewUsers={() => setShowUsersList(true)} />}
            {tab === "services" && <ServiceMaster />}
            {tab === "mapping" && <RoleServiceMapping />}
            {tab === "hierarchy" && <RoleHierarchy />}
            {tab === "settings" && <SettingsPanel />}
          </main>
        </div>
      </div>

      {/* Success Notification - Top Right */}
      {notification && (
        <div className="fixed top-6 right-6 bg-green-500 text-white rounded-lg shadow-lg p-4 flex items-center justify-between gap-4 animate-fade-in">
          <span>{notification.message}</span>
          <button
            onClick={notification.onActionClick}
            className="bg-white text-green-600 px-3 py-1 rounded font-semibold hover:bg-gray-100 transition text-sm"
          >
            {notification.actionLabel}
          </button>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}

function Header() {
  return (
    <div className="flex items-center justify-between">
      <h1 className="text-2xl font-semibold text-gray-800">Admin Console</h1>
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-600">Signed in as <b>admin</b></span>
      </div>
    </div>
  );
}

function AdminNav({ tab, setTab }) {
  const items = [
    { id: "roles", label: "Role Master" },
    { id: "users", label: "User Master" },
    { id: "services", label: "Service Master" },
    { id: "mapping", label: "Role-Service Mapping" },
    { id: "hierarchy", label: "Role Hierarchy" },
    { id: "settings", label: "General (Change Password)" },
  ];

  return (
    <nav className="space-y-2">
      {items.map((it) => (
        <button
          key={it.id}
          onClick={() => setTab(it.id)}
          className={`w-full text-left px-3 py-2 rounded-md ${tab === it.id ? 'bg-indigo-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
        >
          {it.label}
        </button>
      ))}
    </nav>
  );
}

/* ----------------------------- Role Master ----------------------------- */
function RoleMaster({ showNotification, onViewRoles }) {
  const { data: roles, loading, error } = useFetch(`${API}/admin/roles`, []);
  const [roleName, setRoleName] = useState("");
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);

  async function createRole(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`${API}/admin/roles`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roleName: roleName.trim(), password }),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || res.statusText);
      }
      const newRoleName = roleName;
      setRoleName("");
      setPassword("");
      
      // Show success notification with navigation button
      showNotification(
        `Role "${newRoleName}" created successfully!`,
        "View Roles",
        onViewRoles
      );
    } catch (err) {
      alert(String(err));
    } finally {
      setSaving(false);
    }
  }

  async function deleteRole(id) {
    if (!confirm("Delete role? This will soft-delete it.")) return;
    await fetch(`${API}/admin/roles/${id}`, { method: "DELETE" });
    window.location.reload();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold">Role Master</h2>
          <p className="text-sm text-gray-500">Create and manage roles (DG, HR, PM...)</p>
        </div>
        <button
          onClick={onViewRoles}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm font-medium"
        >
          View Roles
        </button>
      </div>

      <form onSubmit={createRole} className="mt-4 grid grid-cols-3 gap-3">
        <input value={roleName} onChange={e => setRoleName(e.target.value)} placeholder="Role name (e.g. DG)" className="col-span-1 p-2 border rounded" required />
        <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password (optional)" className="col-span-1 p-2 border rounded" />
        <button type="submit" disabled={saving} className="col-span-1 bg-indigo-600 text-white px-4 rounded">{saving ? 'Saving...' : 'Add Role'}</button>
      </form>

      <div className="mt-6">
        <h3 className="font-medium">Existing roles</h3>
        {loading && <p>Loading...</p>}
        {error && <p className="text-red-500">{error}</p>}
        <ul className="mt-2 space-y-2">
          {roles && roles.map(r => (
            <li key={r.id} className="flex items-center justify-between p-3 border rounded">
              <div>
                <div className="font-medium">{r.roleName}</div>
                <div className="text-xs text-gray-500">Created: {r.createdAt ? new Date(r.createdAt).toLocaleString() : '-'}</div>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => navigator.clipboard.writeText(String(r.id))} className="px-3 py-1 border rounded text-sm">Copy ID</button>
                <button type="button" onClick={() => deleteRole(r.id)} className="px-3 py-1 bg-red-500 text-white rounded text-sm">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ----------------------------- User Master ----------------------------- */
function UserMaster({ showNotification, onViewUsers }) {
  const { data: roles } = useFetch(`${API}/admin/roles`, []);

  const [roleId, setRoleId] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
 // const [email, setEmail] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (roles && roles.length) setRoleId(roles[0].id);
  }, [roles]);

  async function createUser(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`${API}/admin/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roleId: Number(roleId), username, password  }),
      });
      console.log(res);
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || res.statusText);
      }
      const newUsername = username;
      setUsername(""); 
      setPassword("");
      //setEmail
      
      // Show success notification with navigation button
      showNotification(
        `User "${newUsername}" created successfully!`,
        "View Users",
        onViewUsers
      );
    } catch (err) {
      alert(String(err));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold">User Master</h2>
          <p className="text-sm text-gray-500">Create users and assign roles</p>
        </div>
        <button
          onClick={onViewUsers}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm font-medium"
        >
          View Users
        </button>
      </div>

      <form onSubmit={createUser} className="mt-4 grid grid-cols-4 gap-3">
        <select value={roleId} onChange={e => setRoleId(e.target.value)} className="p-2 border rounded">
          {roles && roles.map(r => <option key={r.id} value={r.id}>{r.roleName}</option>)}
        </select>
        <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" className="p-2 border rounded" required />
        <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="p-2 border rounded" required />
       {/* <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="p-2 border rounded" required /> */}
        <div className="col-span-4">
          <button type="submit" disabled={saving} className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition disabled:opacity-50">
            {saving ? 'Creating...' : 'Create User'}
          </button>
        </div>
      </form>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-700">
          <span className="font-semibold">ℹ️ Note:</span> Click the <span className="font-semibold">"View Users"</span> button to see all existing users...
        </p>
      </div>
    </div>
  );
}

/* --------------------------- Service Master --------------------------- */
function ServiceMaster() {
  const { data: services } = useFetch(`${API}/admin/services`, []);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");

  async function createService(e) {
    e.preventDefault();
    try {
      const res = await fetch(`${API}/admin/services`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serviceName: name, serviceUrl: url, active: true })
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || res.statusText);
      }
      setName(""); setUrl("");
      window.location.reload();
    } catch (err) {
      alert(String(err));
    }
  }

  async function deleteService(id) {
    if (!confirm("Soft delete service?")) return;
    await fetch(`${API}/admin/services/${id}`, { method: "DELETE" });
    window.location.reload();
  }

  return (
    <div>
      <h2 className="text-xl font-semibold">Service Master</h2>
      <p className="text-sm text-gray-500">Register application services and their URLs</p>

      <form onSubmit={createService} className="mt-4 grid grid-cols-3 gap-3">
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Service name" className="p-2 border rounded" required />
        <input value={url} onChange={e => setUrl(e.target.value)} placeholder="Service URL" className="p-2 border rounded" required />
        <button className="bg-indigo-600 text-white px-4 rounded">Add Service</button>
      </form>

      <div className="mt-6 space-y-3">
        {services && services.map(s => (
          <div key={s.serviceId} className="flex items-center justify-between p-3 border rounded">
            <div>
              <div className="font-medium">{s.serviceName}</div>
              <div className="text-xs text-gray-500">{s.serviceUrl}</div>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => navigator.clipboard.writeText(String(s.serviceId))} className="px-3 py-1 border rounded text-sm">Copy ID</button>
              <button type="button" onClick={() => deleteService(s.serviceId)} className="px-3 py-1 bg-red-500 text-white rounded text-sm">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ----------------------- Role-Service Mapping ----------------------- */
function RoleServiceMapping() {
  const { data: roles } = useFetch(`${API}/admin/roles`, []);
  const { data: services } = useFetch(`${API}/admin/services/active`, []);
  const [selectedRole, setSelectedRole] = useState(null);
  const [checked, setChecked] = useState(new Set());
  const [mappings, setMappings] = useState([]);

  useEffect(() => {
    if (roles && roles.length) setSelectedRole(roles[0].id);
  }, [roles]);

  useEffect(() => {
    if (!selectedRole) return;
    // fetch existing mapping
    fetch(`${API}/admin/role-service-mapping/role/${selectedRole}`)
      .then(r => r.json())
      .then(list => {
        setMappings(list);
        setChecked(new Set(list.map(x => x.serviceId)));
      }).catch(() => {
        setMappings([]); setChecked(new Set());
      });
  }, [selectedRole]);

  function toggleService(sid) {
    const c = new Set(checked);
    if (c.has(sid)) c.delete(sid); else c.add(sid);
    setChecked(c);
  }

  async function save() {
    if (!selectedRole) return alert('Select a role');
    const serviceIds = Array.from(checked);
    try {
      const res = await fetch(`${API}/admin/role-service-mapping`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roleId: selectedRole, serviceIds })
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || res.statusText);
      }
      const data = await res.json();
      setMappings(data);
      alert('Saved');
    } catch (err) { alert(String(err)); }
  }

  return (
    <div>
      <h2 className="text-xl font-semibold">Role & Service Mapping</h2>
      <p className="text-sm text-gray-500">Pick a role and check services it can access</p>

      <div className="mt-4 flex gap-3 items-center">
        <select value={selectedRole || ''} onChange={e => setSelectedRole(Number(e.target.value))} className="p-2 border rounded">
          {roles && roles.map(r => <option key={r.id} value={r.id}>{r.roleName}</option>)}
        </select>
        <button onClick={save} className="bg-indigo-600 text-white px-3 py-2 rounded">Save Mapping</button>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {services && services.map(s => (
          <label key={s.serviceId} className="flex items-center gap-2 p-2 border rounded">
            <input type="checkbox" checked={checked.has(s.serviceId)} onChange={() => toggleService(s.serviceId)} />
            <div>
              <div className="font-medium">{s.serviceName}</div>
              <div className="text-xs text-gray-500">{s.serviceUrl}</div>
            </div>
          </label>
        ))}
      </div>

      <div className="mt-6">
        <h3 className="font-medium">Current mappings (preview)</h3>
        <ul className="mt-2 space-y-2">
          {mappings.map(m => (
            <li key={m.mappingId} className="p-2 border rounded flex justify-between items-center">
              <div>{m.serviceName} ({m.serviceUrl})</div>
              <div className="text-sm text-gray-500">mapping id: {m.mappingId}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ------------------------- Role Hierarchy ------------------------- */
function RoleHierarchy() {
  const { data: roles } = useFetch(`${API}/admin/roles`, []);
  const { data: services } = useFetch(`${API}/admin/services/active`, []);
  const [serviceId, setServiceId] = useState(null);
  const [levels, setLevels] = useState(3);
  const [selectedRoles, setSelectedRoles] = useState([]);

  useEffect(() => { if (services && services.length) setServiceId(services[0].serviceId); }, [services]);
  useEffect(() => { if (roles) setSelectedRoles(Array(levels).fill(roles?.[0]?.id || null)); }, [levels, roles]);

  async function loadHierarchy() {
    if (!serviceId) return;
    try {
      const res = await fetch(`${API}/admin/role-hierarchy/service/${serviceId}`);
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      // build selectedRoles array from response ordered by levelNo
      const arr = Array(data.length).fill(null);
      data.forEach(d => { arr[d.levelNo - 1] = d.roleId; });
      setLevels(arr.length === 0 ? 1 : arr.length);
      setSelectedRoles(arr);
    } catch (err) { alert(String(err)); }
  }

  function setRoleAt(index, rid) {
    const arr = [...selectedRoles];
    arr[index] = Number(rid);
    // ensure uniqueness by not preventing selection, but UI can warn on save
    setSelectedRoles(arr);
  }

  async function save() {
    // validate unique roles
    const distinct = new Set(selectedRoles);
    if (distinct.size !== selectedRoles.length) return alert('Duplicate roles selected. Each level must be unique.');
    try {
      const res = await fetch(`${API}/admin/role-hierarchy`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ serviceId, roleIds: selectedRoles.map(Number) })
      });
      if (!res.ok) throw new Error(await res.text());
      alert('Hierarchy saved');
    } catch (err) { alert(String(err)); }
  }

  return (
    <div>
      <h2 className="text-xl font-semibold">Role Hierarchy (Low → High)</h2>
      <p className="text-sm text-gray-500">Define approval levels for a selected service</p>

      <div className="mt-4 flex items-center gap-3">
        <select value={serviceId || ''} onChange={e => setServiceId(Number(e.target.value))} className="p-2 border rounded">
          {services && services.map(s => <option key={s.serviceId} value={s.serviceId}>{s.serviceName}</option>)}
        </select>

        <input type="number" min={1} value={levels} onChange={e => setLevels(Number(e.target.value))} className="p-2 border rounded w-28" />

        <button onClick={loadHierarchy} className="px-3 py-2 border rounded">Load</button>
        <button onClick={save} className="px-3 py-2 bg-indigo-600 text-white rounded">Save Hierarchy</button>
      </div>

      <div className="mt-4 space-y-3">
        {Array.from({ length: levels }).map((_, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <div className="w-40">Level {idx + 1} ({idx === 0 ? 'Lowest' : idx === levels - 1 ? 'Highest' : 'Middle'})</div>
            <select value={selectedRoles[idx] || ''} onChange={e => setRoleAt(idx, e.target.value)} className="p-2 border rounded flex-1">
              <option value="">-- Select role --</option>
              {roles && roles.map(r => (
                <option key={r.id} value={r.id}>{r.roleName}</option>
              ))}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}

/* --------------------------- Settings Panel --------------------------- */
function SettingsPanel() {
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");

  async function changePassword(e) {
    e.preventDefault();
    // Implement change-password endpoint in backend and call it here.
    alert('Change-password endpoint not implemented yet.');
  }

  return (
    <div>
      <h2 className="text-xl font-semibold">General</h2>
      <p className="text-sm text-gray-500">Change password and other settings</p>

      <form onSubmit={changePassword} className="mt-4 grid grid-cols-2 gap-3 max-w-md">
        <input value={oldPass} onChange={e => setOldPass(e.target.value)} placeholder="Old password" className="p-2 border rounded" type="password" />
        <input value={newPass} onChange={e => setNewPass(e.target.value)} placeholder="New password" className="p-2 border rounded" type="password" />
        <div className="col-span-2">
          <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">Change Password</button>
        </div>
      </form>
    </div>
  );
}

export default AdminPage;
