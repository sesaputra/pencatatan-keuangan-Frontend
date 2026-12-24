
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Mengambil daftar kategori
export async function GET() {
    try {
        // Mengambil token dari HttpOnly Cookie
        const cookieStore = await cookies();
        const token = cookieStore.get("access_token")?.value;

        if (!token) {
            return NextResponse.json(
                { message: "Silakan login terlebih dahulu" },
                { status: 401 }
            );
        }

        // Mengirim permintaan ke backend Express
        const response = await fetch(`${API_URL}/categories`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
        });

        const result = await response.json();

        return NextResponse.json(result, {
            status: response.status,
        });

    } catch (error) {
        console.error("Get categories error:", error);

        return NextResponse.json(
            { message: "Gagal mengambil data kategori" },
            { status: 500 }
        );
    }
}


export async function POST(request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("access_token")?.value;

        if (!token) {
            return NextResponse.json(
                { message: "Silakan login terlebih dahulu" },
                { status: 401 }
            );
        }

        const body = await request.json();

        const response = await fetch(`${API_URL}/categories`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(body),
            cache: "no-store",
        });

        const result = await response.json();

        return NextResponse.json(result, {
            status: response.status,
        });

    } catch (error) {
        console.error("Create category error:", error);

        return NextResponse.json(
            { message: "Gagal menambahkan kategori" },
            { status: 500 }
        );
    }
}

