
import API_URL from "@/lib/api";

// Fungsi untuk mengirim data registrasi
export const registerUser = async (userData) => {
    const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Registrasi gagal");
    }

    return result;
};

// Fungsi untuk mengirim data login
export const loginUser = async (userData) => {
    const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Login gagal");
    }

    return result;
};

