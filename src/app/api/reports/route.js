
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function GET(request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("access_token")?.value;

        if (!token) {
            return NextResponse.json(
                { message: "Silakan login terlebih dahulu" },
                { status: 401 }
            );
        }

        // Mengambil parameter query dari request
        const { searchParams } = new URL(request.url);

        const queryString = searchParams.toString();

        const response = await fetch(
            `${API_URL}/reports${queryString ? `?${queryString}` : ""}`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                cache: "no-store",
            }
        );

        const result = await response.json();

        return NextResponse.json(result, {
            status: response.status,
        });

    } catch (error) {
        console.error("Get reports error:", error);

        return NextResponse.json(
            { message: "Gagal mengambil laporan keuangan" },
            { status: 500 }
        );
    }
}
