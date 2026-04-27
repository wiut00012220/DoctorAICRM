import React, { useEffect, useState } from "react";
import {
  Calendar,
  Clock,
  Mail,
  Phone,
  Check,
  X,
  CheckCircle,
} from "lucide-react";
import {
  getDoctorAppointments,
  updateAppointmentStatus,
} from "../../src/services/appointmentApi";

function DoctorAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchAppointments = async () => {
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
    fetchAppointments();
  }, []);

  const handleStatusUpdate = async (id, status) => {
    try {
      setUpdatingId(id);

      const res = await updateAppointmentStatus(id, { status });

      setAppointments((prev) =>
        prev.map((item) =>
          item._id === id ? res.data.data.appointment : item,
        ),
      );
    } catch (err) {
      console.log(err.response?.data?.message || err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const statusClass = (status) => {
    if (status === "confirmed") return "bg-green-100 text-green-700";
    if (status === "pending") return "bg-yellow-100 text-yellow-700";
    if (status === "cancelled") return "bg-red-100 text-red-700";
    if (status === "completed") return "bg-blue-100 text-blue-700";
    return "bg-slate-100 text-slate-700";
  };

  if (loading) {
    return <p className="text-slate-500">Loading appointments...</p>;
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">My Appointments</h1>
        <p className="text-slate-500">Manage patient appointment requests.</p>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100 text-left">
            <tr>
              <th className="p-4">Patient</th>
              <th className="p-4">Date & Time</th>
              <th className="p-4">Reason</th>
              <th className="p-4">Type</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {appointments.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-6 text-center text-slate-500">
                  No appointments found.
                </td>
              </tr>
            ) : (
              appointments.map((appointment) => {
                const patient = appointment.patient;

                return (
                  <tr key={appointment._id} className="border-t align-top">
                    <td className="p-4">
                      <div>
                        <p className="font-semibold text-slate-900">
                          {patient?.firstName} {patient?.lastName}
                        </p>

                        <p className="text-sm text-slate-500 flex items-center gap-2 mt-1">
                          <Mail size={14} />
                          {patient?.email}
                        </p>

                        <p className="text-sm text-slate-500 flex items-center gap-2 mt-1">
                          <Phone size={14} />
                          {patient?.phone}
                        </p>
                      </div>
                    </td>

                    <td className="p-4">
                      <p className="flex items-center gap-2 text-slate-700">
                        <Calendar size={16} />
                        {new Date(
                          appointment.appointmentDate,
                        ).toLocaleDateString()}
                      </p>

                      <p className="flex items-center gap-2 text-slate-500 mt-1">
                        <Clock size={16} />
                        {appointment.appointmentTime}
                      </p>
                    </td>

                    <td className="p-4 max-w-xs">
                      <p className="text-slate-700">{appointment.reason}</p>
                      {appointment.patientNote && (
                        <p className="text-sm text-slate-500 mt-2">
                          Note: {appointment.patientNote}
                        </p>
                      )}
                    </td>

                    <td className="p-4 capitalize">
                      {appointment.consultationType}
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

                    <td className="p-4">
                      {appointment.status === "pending" && (
                        <div className="flex flex-col gap-2">
                          <button
                            disabled={updatingId === appointment._id}
                            onClick={() =>
                              handleStatusUpdate(appointment._id, "confirmed")
                            }
                            className="flex items-center justify-center gap-2 bg-green-500 text-white px-3 py-2 rounded-lg hover:bg-green-600 disabled:opacity-60"
                          >
                            <Check size={16} />
                            Confirm
                          </button>

                          <button
                            disabled={updatingId === appointment._id}
                            onClick={() =>
                              handleStatusUpdate(appointment._id, "cancelled")
                            }
                            className="flex items-center justify-center gap-2 bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 disabled:opacity-60"
                          >
                            <X size={16} />
                            Cancel
                          </button>
                        </div>
                      )}

                      {appointment.status === "confirmed" && (
                        <button
                          disabled={updatingId === appointment._id}
                          onClick={() =>
                            handleStatusUpdate(appointment._id, "completed")
                          }
                          className="flex items-center justify-center gap-2 bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 disabled:opacity-60"
                        >
                          <CheckCircle size={16} />
                          Complete
                        </button>
                      )}

                      {(appointment.status === "cancelled" ||
                        appointment.status === "completed") && (
                        <span className="text-sm text-slate-500">
                          No action
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DoctorAppointments;
