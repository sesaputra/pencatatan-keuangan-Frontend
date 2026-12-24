
import { NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function proxy(request) {
    const token = request.cookies.get("access_token")?.value;

    // Jika cookie tidak ditemukan
    if (!token) {
        return NextResponse.redirect(
            new URL("/login", request.url)
        );
    }

    try {
        // Meminta backend memvalidasi JWT
        const response = await fetch(`${API_URL}/test-auth`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
        });

        // Jika token tidak valid atau kedaluwarsa
        if (response.status === 401) {
            const redirectResponse = NextResponse.redirect(
                new URL("/login", request.url)
            );

            redirectResponse.cookies.set("access_token", "", {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                path: "/",
                maxAge: 0,
            });

            return redirectResponse;
        }

        // Jika backend mengalami kesalahan
        if (!response.ok) {
            return NextResponse.json(
                { message: "Gagal memvalidasi autentikasi" },
                { status: 503 }
            );
        }

        // Jika token valid, izinkan akses
        return NextResponse.next();

    } catch (error) {
        console.error("Authentication validation error:", error);

        return NextResponse.json(
            { message: "Server autentikasi tidak dapat dihubungi" },
            { status: 503 }
        );
    }
}

export const config = {
    matcher: ["/dashboard/:path*"],
};
