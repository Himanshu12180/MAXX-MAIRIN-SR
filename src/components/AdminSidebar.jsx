import { Link } from "react-router-dom";

export default function AdminSidebar() {
  const links = [
    { to: "/admin/masters/party", label: "Party Master" },
    { to: "/admin/masters/exporter", label: "Exporter Master" },
    { to: "/admin/masters/container-type", label: "Container Types" },
    { to: "/admin/masters/shipping-line", label: "Shipping Lines" },
    { to: "/admin/masters/survey-location", label: "Survey Locations" },
    { to: "/admin/reports", label: "Reports" },
    { to: "/admin/photos", label: "Photo Approvals" },
    { to: "/admin/checklist", label: "Checklist" },
  ];

  return (
    <div className="w-64 bg-gray-800 text-white min-h-screen p-4">
      <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
      <nav className="flex flex-col space-y-2">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="hover:bg-gray-700 p-2 rounded"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
