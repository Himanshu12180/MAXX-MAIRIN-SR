import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";
import Navbar from "../components/Navebar";

export default function AdminPanel() {
  return (
    <div className="flex">
      <AdminSidebar />
      <div className="flex-1">
        <Navbar />
        <div className="p-6">
          <Outlet /> {/* nested routes (masters, reports, photos) */}
        </div>
      </div>
    </div>
  );
}
