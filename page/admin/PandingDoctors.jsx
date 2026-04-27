import React, { useEffect, useState } from "react";
import axios from "axios";
import { Check, X } from "lucide-react";

function PandingDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  const fetchPendingDoctors = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "http://localhost:8000/api/v1/admin/doctors/pending",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setDoctors(res.data.data.doctors);
    } catch (err) {
      console.log(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const approveDoctor = async (id) => {
    try {
      await axios.patch(
        `http://localhost:8000/api/v1/admin/doctors/${id}/approve`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setDoctors((prev) => prev.filter((doctor) => doctor._id !== id));
    } catch (err) {
      console.log(err.response?.data?.message || err.message);
    }
  };

  const rejectDoctor = async (id) => {
    try {
      await axios.patch(
        `http://localhost:8000/api/v1/admin/doctors/${id}/reject`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setDoctors((prev) => prev.filter((doctor) => doctor._id !== id));
    } catch (err) {
      console.log(err.response?.data?.message || err.message);
    }
  };

  useEffect(() => {
    fetchPendingDoctors();
  }, []);

  if (loading) {
    return <p className="text-gray-500">Loading pending doctors...</p>;
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Pending Doctors</h1>
        <p className="text-slate-500">
          Review doctors and approve or reject their accounts.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100 text-left">
            <tr>
              <th className="p-4">Doctor</th>
              <th className="p-4">Specialization</th>
              <th className="p-4">Experience</th>
              <th className="p-4">Clinic</th>
              <th className="p-4">Certificate</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {doctors.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-6 text-center text-slate-500">
                  No pending doctors found.
                </td>
              </tr>
            ) : (
              doctors.map((doctor) => (
                <tr key={doctor._id} className="border-t">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={doctor.photo || "https://via.placeholder.com/40"}
                        alt="doctor"
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-semibold">
                          {doctor.firstName} {doctor.lastName}
                        </p>
                        <p className="text-sm text-slate-500">{doctor.email}</p>
                      </div>
                    </div>
                  </td>

                  <td className="p-4">{doctor.specialization}</td>
                  <td className="p-4">{doctor.experience} years</td>
                  <td className="p-4">{doctor.clinicName}</td>

                  <td className="p-4">
                    {doctor.certificateImage ? (
                      <a
                        href={doctor.certificateImage}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 underline"
                      >
                        View
                      </a>
                    ) : (
                      "No file"
                    )}
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => approveDoctor(doctor._id)}
                        className="flex items-center gap-1 bg-green-500 text-white px-3 py-2 rounded-lg hover:bg-green-600"
                      >
                        <Check size={16} />
                        Approve
                      </button>

                      <button
                        onClick={() => rejectDoctor(doctor._id)}
                        className="flex items-center gap-1 bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600"
                      >
                        <X size={16} />
                        Reject
                      </button>
                    </div>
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

export default PandingDoctors;
