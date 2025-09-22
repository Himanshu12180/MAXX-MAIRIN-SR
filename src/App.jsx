import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

// Public Pages
import Login from "./pages/Login";
import Registration from "./pages/Registration";

// Admin Pages
import AdminPanel from "./pages/AdminPanel";
import Dashboard from "./pages/Dashboard";
import PartyMaster from "./pages/masters/PartyMaster";
import ExporterMaster from "./pages/masters/ExporterMaster";
import ContainerTypeMaster from "./pages/masters/ContainerTypeMaster";
import ShippingLineMaster from "./pages/masters/ShippingLineMaster";
import SurveyLocationMaster from "./pages/masters/SurveyLocationMaster";
import Reports from "./pages/Reports";
import AdminChecklist from "./pages/AdminChecklist";
import AdminPhotoApproval from "./pages/AdminPhotoApprve";

export default function App() {
  return (
    <Router>
      <Routes>

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registration />} />

        {/* Admin Protected Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminPanel />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />

          {/* Masters */}
          <Route path="masters/party" element={<PartyMaster />} />
          <Route path="masters/exporter" element={<ExporterMaster />} />
          <Route path="masters/container-type" element={<ContainerTypeMaster />} />
          <Route path="masters/shipping-line" element={<ShippingLineMaster />} />
          <Route path="masters/survey-location" element={<SurveyLocationMaster />} />

          {/* Admin Features */}
          <Route path="reports" element={<Reports />} />
          <Route path="checklist" element={<AdminChecklist />} />
          <Route path="photos" element={<AdminPhotoApproval />} />
        </Route>

        {/* Redirect unknown paths to Login */}
        <Route path="*" element={<Login />} />
      </Routes>
    </Router>
  );
}
