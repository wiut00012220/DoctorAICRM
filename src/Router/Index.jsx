import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Applayout from "../../page/Applayout";
import Login from "../../page/LoginPage";
import PendingPage from "../../page/PandingPage";

import ProtectedRoute from "../components/ProtectedRoute";

// Admin pages
import AdminDashboard from "../../page/admin/AdminDashboard";

import AllDoctors from "../../page/admin/AllDoctors";
import Patients from "../../page/admin/Patients";
import Categories from "../../page/admin/Categories";

// Doctor pages
import DoctorDashboard from "../../page/doctor/DoctorDashboard";
import DoctorProfile from "../../page/doctor/DoctorProfile";
import DoctorAppointments from "../../page/doctor/DoctorAppointments";
import PandingDoctors from "../../page/admin/PandingDoctors";
function Index() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route element={<Applayout />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/pendingdoctors" element={<PandingDoctors />} />
            <Route path="/admin/doctors" element={<AllDoctors />} />
            <Route path="/admin/patients" element={<Patients />} />
            <Route path="/admin/categories" element={<Categories />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={["doctor"]} />}>
          <Route element={<Applayout />}>
            <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
            <Route path="/doctor/profile" element={<DoctorProfile />} />
            <Route
              path="/doctor/appointments"
              element={<DoctorAppointments />}
            />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default Index;
