import request from "../config/index";

export const getAllCategories = () => request.get("/categories");

export const createCategory = (data) => request.post("/categories", data);
