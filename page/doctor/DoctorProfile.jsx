import React, { useEffect, useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Stethoscope,
  Building2,
  BadgeCheck,
  Languages,
  CalendarDays,
  Clock,
  Wallet,
} from "lucide-react";
import { getMyDoctorProfile } from "../../src/services/doctorApi";

function DoctorProfile() {
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await getMyDoctorProfile();
      setDoctor(res.data.data.user);
    } catch (err) {
      console.log(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading) {
    return <p className="text-slate-500">Loading profile...</p>;
  }

  if (!doctor) {
    return <p className="text-red-500">Profile not found.</p>;
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
        <p className="text-slate-500">View your professional doctor profile.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow p-6">
          <div className="flex flex-col items-center text-center">
            {doctor.photo ? (
              <img
                src={doctor.photo}
                alt="doctor"
                className="w-28 h-28 rounded-full object-cover border-4 border-blue-100"
              />
            ) : (
              <div className="w-28 h-28 rounded-full bg-blue-100 flex items-center justify-center">
                <User className="text-blue-600" size={42} />
              </div>
            )}

            <h2 className="text-xl font-bold mt-4">
              Dr. {doctor.firstName} {doctor.lastName}
            </h2>

            <p className="text-blue-600 font-medium mt-1">
              {doctor.specialization}
            </p>

            <span className="mt-4 px-4 py-1 rounded-full bg-green-100 text-green-700 text-sm capitalize">
              {doctor.approvalStatus}
            </span>
          </div>
        </div>

        <div className="xl:col-span-2 bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-bold mb-5">Professional Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoItem icon={Mail} label="Email" value={doctor.email} />
            <InfoItem icon={Phone} label="Phone" value={doctor.phone} />
            <InfoItem
              icon={Stethoscope}
              label="Specialization"
              value={doctor.specialization}
            />
            <InfoItem
              icon={Building2}
              label="Clinic"
              value={doctor.clinicName}
            />
            <InfoItem icon={MapPin} label="Location" value={doctor.location} />
            <InfoItem
              icon={BadgeCheck}
              label="Experience"
              value={`${doctor.experience} years`}
            />
            <InfoItem
              icon={Wallet}
              label="Consultation Fee"
              value={`${doctor.consultationFee} UZS`}
            />
            <InfoItem
              icon={Clock}
              label="Consultation Type"
              value={doctor.consultationType}
            />
            <InfoItem
              icon={Languages}
              label="Languages"
              value={
                doctor.languages?.length
                  ? doctor.languages.join(", ")
                  : "Not added"
              }
            />
            <InfoItem
              icon={CalendarDays}
              label="Available Days"
              value={
                doctor.availableDays?.length
                  ? doctor.availableDays.join(", ")
                  : "Not added"
              }
            />
            <InfoItem
              icon={Clock}
              label="Available Time"
              value={doctor.availableTime || "Not added"}
            />
          </div>

          <div className="mt-6">
            <h3 className="font-semibold text-slate-900 mb-2">Bio</h3>
            <p className="text-slate-600 leading-relaxed">
              {doctor.bio || "No bio added."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="border border-slate-200 rounded-xl p-4 flex gap-3">
      <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
        <Icon size={19} className="text-slate-600" />
      </div>

      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="font-semibold text-slate-900 capitalize">{value}</p>
      </div>
    </div>
  );
}

export default DoctorProfile;
