import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Stethoscope, Users, Clock, CheckCircle } from "lucide-react";
import {
  getAllDoctors,
  getPendingDoctors,
  getAllPatients,
} from "../../src/services/adminApi";

function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 flex items-center justify-between">
      <div>
        <p className="text-slate-500 text-sm">{title}</p>
        <h2 className="text-3xl font-bold mt-2">{value}</h2>
      </div>

      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}
      >
        <Icon size={24} />
      </div>
    </div>
  );
}

function AdminDashboard() {
  const [stats, setStats] = useState({
    doctors: 0,
    pendingDoctors: 0,
    approvedDoctors: 0,
    patients: 0,
  });

  const [recentDoctors, setRecentDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      const [doctorsRes, pendingRes, patientsRes] = await Promise.all([
        getAllDoctors(),
        getPendingDoctors(),
        getAllPatients(),
      ]);

      const doctors = doctorsRes.data.data.doctors;
      const pendingDoctors = pendingRes.data.data.doctors;
      const patients = patientsRes.data.data.patients;

      setStats({
        doctors: doctors.length,
        pendingDoctors: pendingDoctors.length,
        approvedDoctors: doctors.filter(
          (doctor) => doctor.approvalStatus === "approved",
        ).length,
        patients: patients.length,
      });

      setRecentDoctors(doctors.slice(0, 5));
    } catch (err) {
      console.log(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return <p className="text-slate-500">Loading dashboard...</p>;
  }

  return (
    <div>
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-slate-500">Overview of DoctorAI CRM system.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
        <StatCard
          title="Total Doctors"
          value={stats.doctors}
          icon={Stethoscope}
          color="bg-blue-100 text-blue-600"
        />

        <StatCard
          title="Approved Doctors"
          value={stats.approvedDoctors}
          icon={CheckCircle}
          color="bg-green-100 text-green-600"
        />

        <StatCard
          title="Pending Doctors"
          value={stats.pendingDoctors}
          icon={Clock}
          color="bg-yellow-100 text-yellow-600"
        />

        <StatCard
          title="Total Patients"
          value={stats.patients}
          icon={Users}
          color="bg-purple-100 text-purple-600"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-2xl shadow overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-lg font-bold text-slate-900">Recent Doctors</h2>
            <p className="text-sm text-slate-500">Latest registered doctors.</p>
          </div>

          <table className="w-full">
            <thead className="bg-slate-100 text-left">
              <tr>
                <th className="p-4">Doctor</th>
                <th className="p-4">Specialization</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {recentDoctors.length === 0 ? (
                <tr>
                  <td colSpan="3" className="p-6 text-center text-slate-500">
                    No doctors found.
                  </td>
                </tr>
              ) : (
                recentDoctors.map((doctor) => (
                  <tr key={doctor._id} className="border-t">
                    <td className="p-4 font-medium">
                      {doctor.firstName} {doctor.lastName}
                    </td>
                    <td className="p-4">{doctor.specialization}</td>
                    <td className="p-4">
                      <span className="px-3 py-1 rounded-full text-sm bg-slate-100 capitalize">
                        {doctor.approvalStatus}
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
              to="/admin/pendingdoctors"
              className="block border rounded-xl p-4 hover:bg-slate-50"
            >
              Review doctor applications
            </Link>

            <Link
              to="/admin/categories"
              className="block border rounded-xl p-4 hover:bg-slate-50"
            >
              Add new category
            </Link>

            <Link
              to="/admin/patients"
              className="block border rounded-xl p-4 hover:bg-slate-50"
            >
              View patients
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
