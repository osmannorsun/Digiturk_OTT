const API_BASE_URL = "https://localhost:7130/api";

function getAuthToken() {
    return localStorage.getItem("chillax_token");
}

function requireAuth() {
    if (!getAuthToken()) {
        window.location.href = "login.html";
    }
}

async function apiFetch(endpoint, options = {}) {
    const token = getAuthToken();
    const headers = { ...(options.headers || {}) };

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers
    });

    if (response.status === 401) {
        localStorage.removeItem("chillax_token");
        window.location.href = "login.html";
        return null;
    }

    return response;
}

requireAuth();