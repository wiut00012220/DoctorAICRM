import request from "../config/index";

export const getAllDoctors = () => {
  return request.get("/admin/doctors");
};

export const getPendingDoctors = () => {
  return request.get("/admin/doctors/pending");
};

export const approveDoctor = (doctorId) => {
  return request.patch(`/admin/doctors/${doctorId}/approve`);
};

export const rejectDoctor = (doctorId) => {
  return request.patch(`/admin/doctors/${doctorId}/reject`);
};

export const getAllPatients = () => {
  return request.get("/admin/patients");
};

export const getAllUsers = () => {
  return request.get("/admin/users");
};
