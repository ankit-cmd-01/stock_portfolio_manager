import axios from "axios";

const envBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();
const baseURL = (envBaseUrl || "/api/").replace(/\/?$/, "/");

const api = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

let redirectedToLogin = false;

const isAuthFailure = (error) => {
  const status = error?.response?.status;
  const detail = String(error?.response?.data?.detail || "").toLowerCase();

  if (status === 401) {
    return true;
  }

  return (
    status === 403 &&
    (detail.includes("authentication credentials") || detail.includes("not authenticated"))
  );
};

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const requestUrl = error?.config?.url || "";
    const isAuthRequest = requestUrl.includes("login/") || requestUrl.includes("logout/");

    if (isAuthFailure(error) && !isAuthRequest) {
      window.dispatchEvent(new Event("auth:unauthorized"));

      if (!redirectedToLogin && !window.location.pathname.startsWith("/login")) {
        redirectedToLogin = true;
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

window.addEventListener("popstate", () => {
  redirectedToLogin = false;
});

export default api;
