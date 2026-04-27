import React, { useEffect, useState } from "react";
import { Mail, Phone, User } from "lucide-react";
import { getAllPatients } from "../../src/services/adminApi";

function Patients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchPatients = async () => {
    try {
      setLoading(true);
      const res = await getAllPatients();
      setPatients(res.data.data.patients);
    } catch (err) {
      console.log(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const filteredPatients = patients.filter((patient) => {
    const fullName = `${patient.firstName} ${patient.lastName}`.toLowerCase();

    return (
      fullName.includes(search.toLowerCase()) ||
      patient.email?.toLowerCase().includes(search.toLowerCase()) ||
      patient.phone?.toLowerCase().includes(search.toLowerCase())
    );
  });

  if (loading) {
    return <p className="text-slate-500">Loading patients...</p>;
  }

  return (
    <div>
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Patients</h1>
          <p className="text-slate-500">View all registered patients.</p>
        </div>

        <input
          type="text"
          placeholder="Search patient..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-80 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        />
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100 text-left">
            <tr>
              <th className="p-4">Patient</th>
              <th className="p-4">Contact</th>
              <th className="p-4">Gender</th>
              <th className="p-4">Age</th>
              <th className="p-4">Joined</th>
            </tr>
          </thead>

          <tbody>
            {filteredPatients.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-6 text-center text-slate-500">
                  No patients found.
                </td>
              </tr>
            ) : (
              filteredPatients.map((patient) => (
                <tr key={patient._id} className="border-t hover:bg-slate-50">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      {patient.photo ? (
                        <img
                          src={patient.photo}
                          alt="patient"
                          className="w-11 h-11 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center">
                          <User className="text-blue-600" size={20} />
                        </div>
                      )}

                      <div>
                        <p className="font-semibold text-slate-900">
                          {patient.firstName} {patient.lastName}
                        </p>
                        <p className="text-sm text-slate-500">
                          ID: {patient._id.slice(-6)}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="p-4">
                    <div className="space-y-1 text-sm">
                      <p className="flex items-center gap-2 text-slate-700">
                        <Mail size={15} />
                        {patient.email}
                      </p>
                      <p className="flex items-center gap-2 text-slate-500">
                        <Phone size={15} />
                        {patient.phone}
                      </p>
                    </div>
                  </td>

                  <td className="p-4 capitalize">{patient.gender}</td>

                  <td className="p-4">{patient.age}</td>

                  <td className="p-4 text-slate-500">
                    {patient.createdAt
                      ? new Date(patient.createdAt).toLocaleDateString()
                      : "Unknown"}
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

export default Patients;
