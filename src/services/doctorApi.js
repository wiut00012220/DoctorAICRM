import request from "../config/index";

export const getMyDoctorProfile = () => request.get("/users/me");
