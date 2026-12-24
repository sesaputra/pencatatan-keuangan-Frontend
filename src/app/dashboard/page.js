
"use client";

import { useRouter } from "next/navigation";

export default function DashboardPage() {
    const router = useRouter();

    const handleLogout = async () => {
    try {
        const response = await fetch("/api/auth/logout", {
            method: "POST",
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Logout gagal");
        }

        router.replace("/login");
        router.refresh();

    } catch (error) {
        console.error("Logout error:", error);
        alert("Terjadi kesalahan saat Logout");
    }
};

    return (
        <main className="min-h-screen bg-slate-100 p-6">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <header className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">
                            Dashboard
                        </h1>

                        <p className="mt-2 text-slate-500">
                            Welcome to your Personal Finance Management System.
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-700"
                    >
                        Logout
                    </button>
                </header>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <p className="text-sm text-slate-500">
                            Total Income
                        </p>

                        <h2 className="mt-3 text-2xl font-bold text-green-600">
                            Rp 0
                        </h2>
                    </div>

                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <p className="text-sm text-slate-500">
                            Total Expense
                        </p>

                        <h2 className="mt-3 text-2xl font-bold text-red-600">
                            Rp 0
                        </h2>
                    </div>

                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <p className="text-sm text-slate-500">
                            Balance
                        </p>

                        <h2 className="mt-3 text-2xl font-bold text-blue-600">
                            Rp 0
                        </h2>
                    </div>

                </div>

                {/* Content */}
                <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-semibold text-slate-900">
                        Recent Transactions
                    </h2>

                    <p className="mt-4 text-sm text-slate-500">
                        No transactions available yet.
                    </p>
                </div>

            </div>
        </main>
    );
}
