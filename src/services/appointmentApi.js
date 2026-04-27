import request from "../config/index";

export const getDoctorAppointments = () =>
  request.get("/appointments/doctor-appointments");

export const updateAppointmentStatus = (id, data) =>
  request.patch(`/appointments/${id}/status`, data);
