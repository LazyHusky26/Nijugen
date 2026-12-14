import { api } from "./api.js";

export const listThemes = () => api("/themes");
export const createTheme = (data) => api("/themes", { method: "POST", body: data });
export const updateTheme = (id, data) => api(`/themes/${id}`, { method: "PUT", body: data });
export const deleteTheme = (id) => api(`/themes/${id}`, { method: "DELETE" });
export const exportTheme = (id) => api(`/themes/${id}/export`);
export const importTheme = (data) => api("/themes/import", { method: "POST", body: data });
