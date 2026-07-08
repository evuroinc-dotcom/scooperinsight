'use client';

/**
 * EVURO INC — Central API Client
 * Orchestrates communication between the frontend and the Next.js Route Handlers.
 * Defaults to relative paths for unified domain connectivity on scooperleash.com.
 */
const API_BASE = ""; // Relative paths for same-domain connectivity

function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("si_token");
}

function authHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request(path: string, options: RequestInit = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
      ...authHeaders()
    }
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed: ${res.status}`);
  }

  const contentType = res.headers.get("Content-Type") || "";
  if (contentType.includes("application/pdf")) {
    return res.arrayBuffer();
  }
  if (contentType.includes("application/json")) {
    return res.json();
  }
  return res.text();
}

export const api = {
  login: (email: string, password: string) =>
    request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    }),

  register: (email: string, password: string) =>
    request("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password })
    }),

  createPet: (data: { name: string; breed: string; ageYears?: number; accountId: string }) =>
    request("/api/pets", {
      method: "POST",
      body: JSON.stringify(data)
    }),

  claimDevice: (data: { deviceId: string; accountId: string; petId: string }) =>
    request("/api/devices/claim", {
      method: "POST",
      body: JSON.stringify(data)
    }),

  getDashboard: (petId: string, deviceId: string) =>
    request(`/api/insights/pets/${petId}/dashboard?deviceId=${encodeURIComponent(deviceId)}`),

  upgradeSubscription: (deviceId: string, plan: "INSIGHT_PLUS" | "INSIGHT_PRO") =>
    request(`/api/subscriptions/devices/${encodeURIComponent(deviceId)}/upgrade`, {
      method: "POST",
      body: JSON.stringify({ plan })
    }),

  downloadPdfReport: (petId: string, deviceId: string) =>
    request(`/api/reports/pets/${petId}/pdf?deviceId=${encodeURIComponent(deviceId)}`)
};
