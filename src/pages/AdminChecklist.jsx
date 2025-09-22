import { useState, useEffect } from "react";
import axios from "axios";

export default function AdminChecklist() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const fetchChecklist = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/checklist");
        setReports(res.data);
      } catch (err) { console.error(err); }
    };
    fetchChecklist();
  }, []);

  return (
    <div className="p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4">📋 Checklist Validation</h2>
      <div className="space-y-4">
        {reports.map((report) => (
          <div key={report.id} className="border rounded-xl p-4 shadow">
            <h3 className="font-semibold text-lg">{report.party}</h3>
            {report.missingFields.length > 0 && (
              <p className="text-red-600">❌ Missing Fields: {report.missingFields.join(", ")}</p>
            )}
            {report.missingPhotos.length > 0 && (
              <p className="text-red-600">📷 Missing Photos: {report.missingPhotos.join(", ")}</p>
            )}
            {report.missingFields.length === 0 && report.missingPhotos.length === 0 ? (
              <button className="mt-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                ✅ Generate Report
              </button>
            ) : (
              <button disabled className="mt-2 px-4 py-2 bg-gray-400 text-white rounded-lg">
                🚫 Incomplete
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
