import { useState, useEffect } from "react";
import { Download, Filter } from "lucide-react";
import axios from "axios";

export default function Reports() {
  const [filters, setFilters] = useState({ party: "", startDate: "", endDate: "" });
  const [reports, setReports] = useState([]);

  useEffect(() => {
    // Fetch reports from backend
    const fetchReports = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/reports");
        setReports(res.data);
      } catch (err) { console.error(err); }
    };
    fetchReports();
  }, []);

  const handleFilter = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/reports", { params: filters });
      setReports(res.data);
    } catch (err) { console.error(err); }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">📑 Reports</h2>

      {/* Filters */}
      <div className="bg-white shadow rounded-xl p-4 mb-6 flex flex-wrap gap-4 items-end">
        <div>
          <label className="block text-sm font-medium">Party</label>
          <input
            type="text"
            placeholder="Enter Party Name"
            className="border rounded-lg px-3 py-2 w-60"
            value={filters.party}
            onChange={(e) => setFilters({ ...filters, party: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Start Date</label>
          <input
            type="date"
            className="border rounded-lg px-3 py-2"
            value={filters.startDate}
            onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium">End Date</label>
          <input
            type="date"
            className="border rounded-lg px-3 py-2"
            value={filters.endDate}
            onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
          />
        </div>
        <button
          onClick={handleFilter}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Filter size={16} /> Apply
        </button>
      </div>

      {/* Reports Table */}
      <div className="bg-white shadow rounded-xl p-4 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 border">#</th>
              <th className="p-3 border">Party</th>
              <th className="p-3 border">Date</th>
              <th className="p-3 border">Report Title</th>
              <th className="p-3 border text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r, i) => (
              <tr key={r.id} className="hover:bg-gray-50">
                <td className="p-3 border">{i + 1}</td>
                <td className="p-3 border">{r.party}</td>
                <td className="p-3 border">{r.date}</td>
                <td className="p-3 border">{r.title}</td>
                <td className="p-3 border text-center">
                  <div className="flex gap-2 justify-center flex-wrap">
                    <button className="bg-green-600 text-white px-3 py-1 rounded-lg flex items-center gap-1">
                      <Download size={14} /> With Letterhead
                    </button>
                    <button className="bg-gray-700 text-white px-3 py-1 rounded-lg flex items-center gap-1">
                      <Download size={14} /> Without
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
