import { http } from "./http";

export async function apiListPlans(params = {}) {
  const { data } = await http.get("/plans", { params });
  return data;
}

export async function apiGetPlan(id) {
  const { data } = await http.get(`/plans/${id}`);
  return data;
}

export async function apiCreatePlan(payload) {
  const { data } = await http.post("/plans", payload);
  return data;
}

export async function apiUpdatePlan(id, payload) {
  const { data } = await http.patch(`/plans/${id}`, payload);
  return data;
}

export async function apiDeletePlan(id) {
  const { data } = await http.delete(`/plans/${id}`);
  return data;
}

/** Workflow (reserva/inscripción) */
export async function apiCreateBooking(planId) {
  const { data } = await http.post(`/plans/${planId}/bookings`);
  return data;
}

export async function apiMyBookings() {
  const { data } = await http.get("/bookings/me");
  return data;
}

export async function apiCancelBooking(bookingId) {
  const { data } = await http.patch(`/bookings/${bookingId}/cancel`);
  return data;
}