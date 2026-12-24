"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

/* ========== Helper ========== */

// Format angka menjadi Rupiah
const formatCurrency = (amount) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(Number(amount) || 0);

// Format tanggal transaksi
const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "-";

    return new Intl.DateTimeFormat("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(parsedDate);
};

export default function DashboardPage() {
    const router = useRouter();

    /* ========== State ========== */

    // Laporan keuangan
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Transaksi terbaru
    const [transactions, setTransactions] = useState([]);
    const [transactionLoading, setTransactionLoading] = useState(true);
    const [transactionError, setTransactionError] = useState("");

    // Logout
    const [loggingOut, setLoggingOut] = useState(false);

    /* ========== Pengambilan Data ========== */

    // Mengambil laporan keuangan
    const fetchReport = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch("/api/reports", {
                method: "GET",
                cache: "no-store",
            });
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Gagal mengambil laporan keuangan");
            }

            setReport(result.data.summary);
        } catch (error) {
            console.error("Fetch report error:", error);
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    // Mengambil 5 transaksi terbaru
    const fetchTransactions = async () => {
        try {
            setTransactionLoading(true);
            setTransactionError("");

            const response = await fetch("/api/transactions?page=1&limit=5", {
                method: "GET",
                cache: "no-store",
            });
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Gagal mengambil transaksi");
            }

            // Mendukung data berupa array maupun object dengan property transactions
            const transactionData = Array.isArray(result.data)
                ? result.data
                : result.data?.transactions || [];

            setTransactions(transactionData);
        } catch (error) {
            console.error("Fetch transactions error:", error);
            setTransactionError(error.message);
        } finally {
            setTransactionLoading(false);
        }
    };

    // Mengambil data saat halaman pertama kali dibuka
    useEffect(() => {
        fetchReport();
        fetchTransactions();
    }, []);

    /* ========== Event Handler ========== */

    // Refresh seluruh data Dashboard
    const handleRefresh = () => {
        fetchReport();
        fetchTransactions();
    };

    // Logout pengguna
    const handleLogout = async () => {
        try {
            setLoggingOut(true);

            const response = await fetch("/api/auth/logout", { method: "POST" });
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Logout gagal");
            }

            router.replace("/login");
            router.refresh();
        } catch (error) {
            console.error("Logout error:", error);
            alert("Terjadi kesalahan saat Logout");
            setLoggingOut(false);
        }
    };

    /* ========== Data Tampilan ========== */

    const isRefreshing = loading || transactionLoading;

    const summaryCards = [
        {
            title: "Total Income",
            value: report?.totalIncome,
            description: "Total pemasukan bulan ini",
            symbol: "+",
        },
        {
            title: "Total Expense",
            value: report?.totalExpense,
            description: "Total pengeluaran bulan ini",
            symbol: "−",
        },
        {
            title: "Net Balance",
            value: report?.netBalance,
            description: "Selisih pemasukan dan pengeluaran",
            symbol: "=",
        },
    ];

    /* ========== Tampilan ========== */

    return (
        <main className="min-h-screen bg-[#f5f5f5] text-neutral-900">
            <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">

                {/* ===== Header ===== */}
                <header className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
                            Personal Finance Management
                        </p>
                        <h1 className="text-3xl font-bold tracking-tight text-neutral-950">
                            Dashboard
                        </h1>
                        <p className="mt-2 text-sm text-neutral-500">
                            Ringkasan kondisi keuangan kamu bulan ini.
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        disabled={loggingOut}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-700 transition hover:border-neutral-900 hover:bg-neutral-900 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loggingOut ? "Logging out..." : "Logout"}
                        <span aria-hidden="true">↗</span>
                    </button>
                </header>

                {/* ===== Welcome Banner ===== */}
                <section className="mb-8 overflow-hidden rounded-2xl bg-neutral-950 p-7 text-white shadow-sm sm:p-9">
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                        <div>
                            <p className="text-sm text-neutral-400">
                                Financial Overview
                            </p>
                            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                                Kelola keuangan dengan lebih baik.
                            </h2>
                            <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-400">
                                Pantau pemasukan, pengeluaran, dan kondisi
                                keuangan kamu dalam satu tempat.
                            </p>
                        </div>

                        <div className="hidden h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-white/5 sm:flex">
                            <span className="text-4xl font-light">Rp</span>
                        </div>
                    </div>
                </section>

                {/* ===== Financial Summary ===== */}
                <section>
                    <div className="mb-5 flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-neutral-950">
                                Financial Summary
                            </h2>
                            <p className="mt-1 text-sm text-neutral-500">
                                Ringkasan transaksi bulan berjalan.
                            </p>
                        </div>

                        <button
                            onClick={handleRefresh}
                            disabled={isRefreshing}
                            className="rounded-lg border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-600 transition hover:bg-neutral-100 disabled:opacity-50"
                        >
                            {isRefreshing ? "Memuat..." : "Refresh"}
                        </button>
                    </div>

                    {/* Pesan error laporan */}
                    {error && (
                        <div className="mb-5 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-sm text-red-700">{error}</p>
                            <button
                                onClick={fetchReport}
                                className="text-left text-sm font-semibold text-red-700 underline"
                            >
                                Coba lagi
                            </button>
                        </div>
                    )}

                    {/* Kartu ringkasan */}
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                        {summaryCards.map((card) => (
                            <div
                                key={card.title}
                                className="group rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
                            >
                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-neutral-500">
                                            {card.title}
                                        </p>
                                        <p className="mt-5 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                                            {loading ? "Memuat..." : error ? "—" : formatCurrency(card.value)}
                                        </p>
                                    </div>

                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-100 text-xl font-semibold text-neutral-800 transition group-hover:bg-neutral-950 group-hover:text-white">
                                        {card.symbol}
                                    </div>
                                </div>

                                <div className="mt-6 border-t border-neutral-100 pt-4">
                                    <p className="text-xs text-neutral-400">
                                        {card.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ===== Transaction Summary ===== */}
                <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
                    {/* Total Transactions */}
                    <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-neutral-500">
                            Total Transactions
                        </p>
                        <h3 className="mt-3 text-3xl font-bold text-neutral-950">
                            {loading ? "..." : error ? "—" : report?.totalTransactions ?? 0}
                        </h3>
                        <p className="mt-2 text-xs text-neutral-400">
                            Jumlah seluruh transaksi bulan ini.
                        </p>
                    </div>

                    {/* Current Balance */}
                    <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-neutral-500">
                            Current Balance
                        </p>
                        <h3 className="mt-3 text-3xl font-bold text-neutral-950">
                            {loading ? "Memuat..." : error ? "—" : formatCurrency(report?.netBalance)}
                        </h3>
                        <p className="mt-2 text-xs text-neutral-400">
                            Saldo bersih berdasarkan transaksi bulan ini.
                        </p>
                    </div>
                </section>

                {/* ===== Recent Transactions ===== */}
                <section className="mt-8 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="text-lg font-bold text-neutral-950">
                                Recent Transactions
                            </h2>
                            <p className="mt-1 text-sm text-neutral-500">
                                Aktivitas transaksi keuangan terbaru.
                            </p>
                        </div>

                        <span className="w-fit rounded-lg bg-neutral-100 px-3 py-2 text-xs font-semibold text-neutral-600">
                            {transactions.length} Transaksi
                        </span>
                    </div>

                    <div className="mt-7">
                        {transactionLoading ? (

                            /* Loading */
                            <div className="py-12 text-center">
                                <p className="text-sm text-neutral-500">
                                    Memuat transaksi...
                                </p>
                            </div>

                        ) : transactionError ? (

                            /* Error */
                            <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-center">
                                <p className="text-sm text-red-700">
                                    {transactionError}
                                </p>
                                <button
                                    onClick={fetchTransactions}
                                    className="mt-3 text-sm font-semibold text-red-700 underline"
                                >
                                    Coba lagi
                                </button>
                            </div>

                        ) : transactions.length === 0 ? (

                            /* Data kosong */
                            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-neutral-200 px-5 py-12 text-center">
                                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-neutral-100 text-2xl text-neutral-500">
                                    ↗
                                </div>
                                <h3 className="mt-4 text-sm font-semibold text-neutral-800">
                                    Belum ada transaksi
                                </h3>
                                <p className="mt-2 max-w-sm text-sm text-neutral-400">
                                    Transaksi yang kamu buat akan ditampilkan di sini.
                                </p>
                            </div>

                        ) : (

                            /* Daftar transaksi */
                            <div className="divide-y divide-neutral-100">
                                {transactions.map((transaction) => {
                                    const isIncome = transaction.category?.type === "INCOME";
                                    const sign = isIncome ? "+" : "−";
                                    const textColor = isIncome ? "text-green-600" : "text-red-600";
                                    const bgColor = isIncome ? "bg-green-50" : "bg-red-50";

                                    return (
                                        <div
                                            key={transaction.id}
                                            className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
                                        >
                                            {/* Informasi transaksi */}
                                            <div className="flex items-center gap-4">
                                                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg font-semibold ${bgColor} ${textColor}`}>
                                                    {sign}
                                                </div>

                                                <div>
                                                    <h3 className="text-sm font-semibold text-neutral-900">
                                                        {transaction.category?.name || "Tanpa kategori"}
                                                    </h3>
                                                    <p className="mt-1 text-xs text-neutral-400">
                                                        {formatDate(transaction.transactionDate)}
                                                    </p>
                                                    {transaction.description && (
                                                        <p className="mt-1 text-xs text-neutral-500">
                                                            {transaction.description}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Nominal transaksi */}
                                            <div className="sm:text-right">
                                                <p className={`text-sm font-bold ${textColor}`}>
                                                    {sign} {formatCurrency(transaction.amount)}
                                                </p>
                                                <p className="mt-1 text-xs text-neutral-400">
                                                    {isIncome ? "Pemasukan" : "Pengeluaran"}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                        )}
                    </div>
                </section>

                {/* ===== Footer ===== */}
                <footer className="mt-10 border-t border-neutral-200 py-6 text-center">
                    <p className="text-xs text-neutral-400">
                        Personal Finance Management System © 2026
                    </p>
                </footer>

            </div>
        </main>
    );
}