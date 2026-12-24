
import { NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function POST(request) {
    try {
        // Mengambil data dari frontend
        const body = await request.json();

        // Mengirim data login ke backend Express
        const response = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
            cache: "no-store",
        });

        const result = await response.json();

        // Jika login gagal, teruskan respons error backend
        if (!response.ok) {
            return NextResponse.json(result, {
                status: response.status,
            });
        }

        // Mengambil JWT Token dari respons backend
        const token = result.data?.token;

        if (!token) {
            return NextResponse.json(
                { message: "Token tidak ditemukan dalam respons backend" },
                { status: 500 }
            );
        }

        // Membuat respons login berhasil
        const nextResponse = NextResponse.json({
            message: result.message || "Login berhasil",
            data: {
                user: result.data.user,
            },
        });

        // Menyimpan JWT ke HttpOnly Cookie
        nextResponse.cookies.set("access_token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24,
        });

        return nextResponse;

    } catch (error) {
        console.error("Login API error:", error);

        return NextResponse.json(
            { message: "Terjadi kesalahan pada server" },
            { status: 500 }
        );
    }
}
