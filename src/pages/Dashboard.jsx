import { Link } from "react-router-dom";

export default function Dashboard() {
  // Dummy stats (replace with backend fetch later)
  const stats = [
    { title: "Total Parties", value: 12 },
    { title: "Total Exporters", value: 8 },
    { title: "Reports Generated", value: 35 },
    { title: "Pending Photo Approvals", value: 5 },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((item, idx) => (
          <div key={idx} className="bg-white shadow-md rounded-2xl p-6 text-center">
            <p className="text-gray-600">{item.title}</p>
            <h2 className="text-3xl font-bold text-blue-600">{item.value}</h2>
          </div>
        ))}
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
        <div className="flex flex-wrap gap-4">
          <Link
            to="/admin/reports/create"
            className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700"
          >
            ➕ Create Report
          </Link>
          <Link
            to="/admin/reports"
            className="px-4 py-2 bg-green-600 text-white rounded-xl shadow hover:bg-green-700"
          >
            📑 View Reports
          </Link>
          <Link
            to="/admin/checklist"
            className="px-4 py-2 bg-sky-500 text-white rounded-xl shadow hover:bg-sky-700"
          >
            📋 Checklist
          </Link>
        </div>
      </div>
    </div>
  );
}
