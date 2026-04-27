import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  Clock,
  CheckCircle,
  ClipboardCheck,
  User,
  Stethoscope,
} from "lucide-react";
import { getDoctorAppointments } from "../../src/services/appointmentApi";

function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 flex items-center justify-between">
      <div>
        <p className="text-slate-500 text-sm">{title}</p>
        <h2 className="text-3xl font-bold mt-2 text-slate-900">{value}</h2>
      </div>

      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}
      >
        <Icon size={24} />
      </div>
    </div>
  );
}

function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const res = await getDoctorAppointments();
      setAppointments(res.data.data.appointments);
    } catch (err) {
      console.log(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const pendingCount = appointments.filter(
    (item) => item.status === "pending",
  ).length;

  const confirmedCount = appointments.filter(
    (item) => item.status === "confirmed",
  ).length;

  const completedCount = appointments.filter(
    (item) => item.status === "completed",
  ).length;

  const recentAppointments = appointments.slice(0, 5);

  const statusClass = (status) => {
    if (status === "confirmed") return "bg-green-100 text-green-700";
    if (status === "pending") return "bg-yellow-100 text-yellow-700";
    if (status === "cancelled") return "bg-red-100 text-red-700";
    if (status === "completed") return "bg-blue-100 text-blue-700";
    return "bg-slate-100 text-slate-700";
  };

  if (loading) {
    return <p className="text-slate-500">Loading doctor dashboard...</p>;
  }

  return (
    <div>
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Doctor Dashboard
          </h1>
          <p className="text-slate-500">
            Welcome back, Dr. {user?.firstName} {user?.lastName}
          </p>
        </div>

        <Link
          to="/doctor/profile"
          className="bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-blue-700 flex items-center gap-2"
        >
          <User size={18} />
          View Profile
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
        <StatCard
          title="Total Appointments"
          value={appointments.length}
          icon={Calendar}
          color="bg-blue-100 text-blue-600"
        />

        <StatCard
          title="Pending"
          value={pendingCount}
          icon={Clock}
          color="bg-yellow-100 text-yellow-600"
        />

        <StatCard
          title="Confirmed"
          value={confirmedCount}
          icon={CheckCircle}
          color="bg-green-100 text-green-600"
        />

        <StatCard
          title="Completed"
          value={completedCount}
          icon={ClipboardCheck}
          color="bg-purple-100 text-purple-600"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-2xl shadow overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-lg font-bold text-slate-900">
              Recent Appointments
            </h2>
            <p className="text-sm text-slate-500">
              Latest appointment requests from patients.
            </p>
          </div>

          <table className="w-full">
            <thead className="bg-slate-100 text-left">
              <tr>
                <th className="p-4">Patient</th>
                <th className="p-4">Date</th>
                <th className="p-4">Time</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {recentAppointments.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-6 text-center text-slate-500">
                    No appointments yet.
                  </td>
                </tr>
              ) : (
                recentAppointments.map((appointment) => (
                  <tr key={appointment._id} className="border-t">
                    <td className="p-4 font-medium text-slate-900">
                      {appointment.patient?.firstName}{" "}
                      {appointment.patient?.lastName}
                    </td>

                    <td className="p-4 text-slate-600">
                      {appointment.appointmentDate
                        ? new Date(
                            appointment.appointmentDate,
                          ).toLocaleDateString()
                        : "No date"}
                    </td>

                    <td className="p-4 text-slate-600">
                      {appointment.appointmentTime}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${statusClass(
                          appointment.status,
                        )}`}
                      >
                        {appointment.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            Quick Actions
          </h2>

          <div className="space-y-3">
            <Link
              to="/doctor/appointments"
              className="block border rounded-xl p-4 hover:bg-slate-50"
            >
              <div className="flex items-center gap-3">
                <Calendar className="text-blue-600" size={20} />
                <div>
                  <p className="font-semibold">Manage Appointments</p>
                  <p className="text-sm text-slate-500">
                    Confirm or complete patient requests
                  </p>
                </div>
              </div>
            </Link>

            <Link
              to="/doctor/profile"
              className="block border rounded-xl p-4 hover:bg-slate-50"
            >
              <div className="flex items-center gap-3">
                <Stethoscope className="text-green-600" size={20} />
                <div>
                  <p className="font-semibold">View Profile</p>
                  <p className="text-sm text-slate-500">
                    Check your doctor information
                  </p>
                </div>
              </div>
            </Link>
          </div>

          <div className="mt-6 bg-blue-50 rounded-2xl p-5">
            <h3 className="font-bold text-blue-700 mb-2">Profile Status</h3>
            <p className="text-sm text-blue-700 capitalize">
              Your account status: {user?.approvalStatus || "approved"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DoctorDashboard;
