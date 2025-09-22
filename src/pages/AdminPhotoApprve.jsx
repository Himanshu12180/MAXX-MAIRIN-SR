import { useState, useEffect } from "react";
import axios from "axios";

export default function AdminPhotoApproval() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/photos");
        setPhotos(res.data);
      } catch (err) { console.error(err); }
    };
    fetchPhotos();
  }, []);

  const handleAction = async (id, action) => {
    try {
      await axios.put(`http://localhost:5000/api/photos/${id}`, { status: action });
      setPhotos(prev => prev.map(p => (p.id === id ? { ...p, status: action } : p)));
    } catch (err) { console.error(err); }
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4">📷 Photo Approval</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {photos.map(photo => (
          <div key={photo.id} className="border rounded-xl p-2 shadow-sm">
            <img src={photo.url} alt="Uploaded" className="w-full h-32 object-cover rounded-lg" />
            <p className="mt-2 text-sm font-medium">User: {photo.user}</p>
            <p className="mt-1 text-sm">
              Status: 
              <span className={
                photo.status === "Approved" ? "text-green-600 font-semibold" :
                photo.status === "Rejected" ? "text-red-600 font-semibold" :
                "text-yellow-600 font-semibold"
              }>
                {photo.status}
              </span>
            </p>
            <div className="flex gap-2 mt-2">
              <button 
                onClick={() => handleAction(photo.id, "Approved")}
                className="flex-1 bg-green-600 text-white py-1 rounded-lg hover:bg-green-700"
              >
                ✅ Approve
              </button>
              <button 
                onClick={() => handleAction(photo.id, "Rejected")}
                className="flex-1 bg-red-600 text-white py-1 rounded-lg hover:bg-red-700"
              >
                ❌ Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
