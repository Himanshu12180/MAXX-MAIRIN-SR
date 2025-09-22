import { useState, useEffect } from "react";
import MasterForm from "../../components/MasterForm";
import MasterTable from "../../components/MasterTable";
import axios from "axios";

export default function ExporterMaster() {
  const [data, setData] = useState([]);
  const fields = [
    { name: "exporterName", label: "Exporter Name" },
    { name: "gstNo", label: "GST Number" },
    { name: "address", label: "Address" },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/masters/exporter");
        setData(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const addRow = async (row) => {
    try {
      const res = await axios.post("http://localhost:5000/api/masters/exporter", row);
      setData([...data, res.data]);
    } catch (err) { console.error(err); }
  };

  const updateRow = async (id) => {
    alert("Update row logic for ID: " + id);
  };

  const deleteRow = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/masters/exporter/${id}`);
      setData(data.filter((d) => d._id !== id));
    } catch (err) { console.error(err); }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Exporter Master</h2>
      <MasterForm fields={fields} onSubmit={addRow} />
      <MasterTable data={data} fields={fields} onEdit={updateRow} onDelete={deleteRow} />
    </div>
  );
}
