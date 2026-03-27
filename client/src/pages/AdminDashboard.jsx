import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [schemes, setSchemes] = useState([]);
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [schemeName, setSchemeName] = useState("");
  const [schemeDesc, setSchemeDesc] = useState("");

  // Fetch schemes and pending users
  useEffect(() => {
    fetchSchemes();
    fetchUsers();
  }, []);

  const fetchSchemes = async () => {
    const res = await axios.get("http://localhost:5000/api/admin/schemes");
    setSchemes(res.data);
  };

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:5000/api/admin/users/pending");
    setUsers(res.data);
  };

  const handleAddScheme = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/admin/schemes", {
      name: schemeName,
      description: schemeDesc,
    });
    setSchemeName("");
    setSchemeDesc("");
    setShowForm(false);
    fetchSchemes(); // refresh list
  };

  const handleApprove = async (id) => {
    await axios.put(`http://localhost:5000/api/admin/users/approve/${id}`);
    fetchUsers();
  };

  const handleReject = async (id) => {
    await axios.put(`http://localhost:5000/api/admin/users/reject/${id}`);
    fetchUsers();
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-orange-700 mb-6">👨‍💼 Admin Dashboard</h1>

      {/* Manage Schemes */}
      <div className="bg-white p-6 rounded shadow-lg mb-6">
        <h2 className="text-xl font-semibold mb-2">Manage Schemes</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          Add New Scheme
        </button>

        {showForm && (
          <form onSubmit={handleAddScheme} className="mt-4 space-y-2">
            <input
              type="text"
              placeholder="Scheme Name"
              value={schemeName}
              onChange={(e) => setSchemeName(e.target.value)}
              className="border p-2 rounded w-full"
              required
            />
            <textarea
              placeholder="Scheme Description"
              value={schemeDesc}
              onChange={(e) => setSchemeDesc(e.target.value)}
              className="border p-2 rounded w-full"
              required
            />
            <button
              type="submit"
              className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition"
            >
              Save Scheme
            </button>
          </form>
        )}

        {/* Display schemes */}
        <ul className="mt-4">
          {schemes.map((s) => (
            <li key={s._id} className="border-b py-2">
              <strong>{s.name}</strong>: {s.description}
            </li>
          ))}
        </ul>
      </div>

      {/* User Approvals */}
      <div className="bg-white p-6 rounded shadow-lg">
        <h2 className="text-xl font-semibold mb-2">User Approvals</h2>
        {users.length === 0 && <div>No pending requests.</div>}
        {users.map((u) => (
          <div key={u._id} className="flex justify-between items-center border-b py-2">
            <span>{u.name}</span>
            <div className="space-x-2">
              <button
                onClick={() => handleApprove(u._id)}
                className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
              >
                Approve
              </button>
              <button
                onClick={() => handleReject(u._id)}
                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
