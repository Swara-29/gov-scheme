import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-64 bg-purple-700 text-white p-6 space-y-6">
      <h2 className="text-2xl font-bold">AI Scheme Finder</h2>

      <nav className="flex flex-col space-y-4">
       <Link to="/" className="hover:text-gray-200">🏠 Home</Link>
{/* <Link to="/aadhar" className="hover:text-gray-200">🪪 Aadhaar Verification</Link> */}
{/* <Link to="/aadhaar-upload" className="hover:text-gray-200">⬆️ Aadhaar Upload</Link> */}
<Link to="/aadhaar" className="hover:text-gray-200">🪪 Aadhaar</Link>

<Link to="/voice" className="hover:text-gray-200">🎤 Voice Search</Link>
<Link to="/admin" className="hover:text-gray-200">📊 Admin Dashboard</Link>
<Link to="/analytics" className="hover:text-gray-200">📈 Analytics</Link>

      </nav>
    </div>
  );
};

export default Sidebar;
