import React, { useEffect, useState } from "react";
import {
  getAllDoctors,
  approveDoctor,
  rejectDoctor,
} from "../../src/services/adminApi";

function AllDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const res = await getAllDoctors();
      setDoctors(res.data.data.doctors);
    } catch (err) {
      console.log(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleApprove = async (id) => {
    try {
      await approveDoctor(id);

      setDoctors((prev) =>
        prev.map((doc) =>
          doc._id === id ? { ...doc, approvalStatus: "approved" } : doc,
        ),
      );
    } catch (err) {
      console.log(err.response?.data?.message);
    }
  };

  const handleReject = async (id) => {
    try {
      await rejectDoctor(id);

      setDoctors((prev) =>
        prev.map((doc) =>
          doc._id === id ? { ...doc, approvalStatus: "rejected" } : doc,
        ),
      );
    } catch (err) {
      console.log(err.response?.data?.message);
    }
  };

  const statusStyle = (status) => {
    if (status === "approved") return "bg-green-100 text-green-700";
    if (status === "pending") return "bg-yellow-100 text-yellow-700";
    if (status === "rejected") return "bg-red-100 text-red-700";
  };

  if (loading) {
    return <p className="text-gray-500">Loading doctors...</p>;
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">All Doctors</h1>
        <p className="text-gray-500">Manage all registered doctors</p>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100 text-left">
            <tr>
              <th className="p-4">Doctor</th>
              <th className="p-4">Specialization</th>
              <th className="p-4">Experience</th>
              <th className="p-4">Location</th>
              <th className="p-4">Fee</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {doctors.length === 0 ? (
              <tr>
                <td colSpan="7" className="p-6 text-center text-gray-500">
                  No doctors found
                </td>
              </tr>
            ) : (
              doctors.map((doctor) => (
                <tr key={doctor._id} className="border-t">
                  {/* Doctor info */}
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={doctor.photo || "https://via.placeholder.com/40"}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-semibold">
                          {doctor.firstName} {doctor.lastName}
                        </p>
                        <p className="text-sm text-gray-500">{doctor.email}</p>
                      </div>
                    </div>
                  </td>

                  <td className="p-4">{doctor.specialization}</td>
                  <td className="p-4">{doctor.experience} yrs</td>
                  <td className="p-4">{doctor.location}</td>
                  <td className="p-4">{doctor.consultationFee} UZS</td>

                  {/* Status */}
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${statusStyle(
                        doctor.approvalStatus,
                      )}`}
                    >
                      {doctor.approvalStatus}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="p-4">
                    {doctor.approvalStatus === "pending" && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApprove(doctor._id)}
                          className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() => handleReject(doctor._id)}
                          className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                        >
                          Reject
                        </button>
                      </div>
                    )}

                    {doctor.approvalStatus === "approved" && (
                      <span className="text-green-600 text-sm">Approved</span>
                    )}

                    {doctor.approvalStatus === "rejected" && (
                      <span className="text-red-600 text-sm">Rejected</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AllDoctors;
