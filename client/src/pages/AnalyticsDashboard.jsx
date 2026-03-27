import React, { useState, useEffect } from "react";
import axios from "axios";

const AnalyticsDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    schemeSearches: 0,
    popularScheme: ""
  });

  const fetchStats = async () => {
    try {
      const usersRes = await axios.get("http://localhost:5000/api/users/count");
      const searchesRes = await axios.get("http://localhost:5000/api/schemes/searches");
      const popularRes = await axios.get("http://localhost:5000/api/schemes/popular");

      setStats({
        totalUsers: usersRes.data.count,
        schemeSearches: searchesRes.data.count,
        popularScheme: popularRes.data.name
      });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 5000); // refresh every 5s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-green-700 mb-6">📊 Portal Analytics</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded shadow text-center">
          <h2 className="text-xl font-semibold text-orange-600">Total Users</h2>
          <p className="text-3xl font-bold mt-2">{stats.totalUsers}</p>
        </div>
        <div className="bg-white p-6 rounded shadow text-center">
          <h2 className="text-xl font-semibold text-green-600">Scheme Searches</h2>
          <p className="text-3xl font-bold mt-2">{stats.schemeSearches}</p>
        </div>
        <div className="bg-white p-6 rounded shadow text-center">
          <h2 className="text-xl font-semibold text-blue-600">Most Popular Scheme</h2>
          <p className="text-lg font-semibold mt-2">{stats.popularScheme}</p>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
