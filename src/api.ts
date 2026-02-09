'use client';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000";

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
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    }),

  register: (email: string, password: string) =>
    request("/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password })
    }),

  createPet: (data: { name: string; breed: string; ageYears?: number; accountId: string }) =>
    request("/pets", {
      method: "POST",
      body: JSON.stringify(data)
    }),

  claimDevice: (data: { deviceId: string; accountId: string; petId: string }) =>
    request("/devices/claim", {
      method: "POST",
      body: JSON.stringify(data)
    }),

  getDashboard: (petId: string, deviceId: string) =>
    request(`/insights/pets/${petId}/dashboard?deviceId=${encodeURIComponent(deviceId)}`),

  upgradeSubscription: (deviceId: string, plan: "INSIGHT_PLUS" | "INSIGHT_PRO") =>
    request(`/subscriptions/devices/${encodeURIComponent(deviceId)}/upgrade`, {
      method: "POST",
      body: JSON.stringify({ plan })
    }),

  downloadPdfReport: (petId: string, deviceId: string) =>
    request(`/reports/pets/${petId}/pdf?deviceId=${encodeURIComponent(deviceId)}`)
};
