
"use client";

import { useEffect, useState } from "react";
import TransactionModal from "@/components/transactions/TransactionModal";

export default function TransactionsPage() {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [activeFilter, setActiveFilter] = useState("ALL");
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Mengambil data transaksi dari API
    const fetchTransactions = async () => {
    try {
        const response = await fetch(
            "/api/transactions?page=1&limit=10"
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || "Gagal mengambil data transaksi"
            );
        }

        setTransactions(result.data || []);
        setError("");
    } catch (err) {
        setError(err.message);
    } finally {
        setLoading(false);
    }
};

    // Mengambil data ketika halaman pertama kali dibuka
useEffect(() => {
    const loadTransactions = async () => {
        await fetchTransactions();
    };

    loadTransactions();
}, []);

    // Format mata uang Rupiah
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0,
        }).format(Number(amount));
    };

    // Format tanggal
    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric",
            timeZone: "UTC",
        });
    };

    // Menghitung ringkasan transaksi
    const totalIncome = transactions
        .filter((item) => item.category?.type === "INCOME")
        .reduce((total, item) => total + Number(item.amount), 0);

    const totalExpense = transactions
        .filter((item) => item.category?.type === "EXPENSE")
        .reduce((total, item) => total + Number(item.amount), 0);

    // Filter transaksi
    const filteredTransactions = transactions.filter((item) => {
        if (activeFilter === "ALL") return true;

        return item.category?.type === activeFilter;
    });

    return (
        <div className="min-h-screen bg-slate-50 p-6">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">
                            Transactions
                        </h1>

                        <p className="mt-2 text-slate-500">
                            Kelola dan pantau seluruh transaksi keuangan Anda.
                        </p>
                    </div>

                    {/* Tombol Tambah Transaksi */}
                    <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                    >
                        + Tambah Transaksi
                    </button>
                </div>

                {/* Summary Cards */}
                <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-3">

                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <p className="text-sm text-slate-500">
                            Total Pemasukan
                        </p>

                        <h2 className="mt-2 text-2xl font-bold text-emerald-600">
                            {formatCurrency(totalIncome)}
                        </h2>
                    </div>

                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <p className="text-sm text-slate-500">
                            Total Pengeluaran
                        </p>

                        <h2 className="mt-2 text-2xl font-bold text-red-600">
                            {formatCurrency(totalExpense)}
                        </h2>
                    </div>

                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <p className="text-sm text-slate-500">
                            Total Transaksi
                        </p>

                        <h2 className="mt-2 text-2xl font-bold text-slate-800">
                            {transactions.length}
                        </h2>
                    </div>

                </div>

                {/* Transaction History */}
                <div className="rounded-xl bg-white p-6 shadow-sm">

                    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="text-xl font-semibold text-slate-800">
                                Riwayat Transaksi
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Daftar transaksi keuangan Anda.
                            </p>
                        </div>

                        {/* Filter */}
                        <div className="flex flex-wrap gap-2">
                            {[
                                { label: "Semua", value: "ALL" },
                                { label: "Pemasukan", value: "INCOME" },
                                { label: "Pengeluaran", value: "EXPENSE" },
                            ].map((filter) => (
                                <button
                                    key={filter.value}
                                    type="button"
                                    onClick={() =>
                                        setActiveFilter(filter.value)
                                    }
                                    className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                                        activeFilter === filter.value
                                            ? "bg-blue-600 text-white"
                                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                    }`}
                                >
                                    {filter.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Loading */}
                    {loading && (
                        <div className="py-12 text-center text-slate-500">
                            Memuat data transaksi...
                        </div>
                    )}

                    {/* Error */}
                    {!loading && error && (
                        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
                            {error}

                            <button
                                type="button"
                                onClick={fetchTransactions}
                                className="ml-2 font-semibold underline"
                            >
                                Coba lagi
                            </button>
                        </div>
                    )}

                    {/* Table */}
                    {!loading && !error && (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">

                                <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
                                    <tr>
                                        <th className="px-4 py-4 font-medium">
                                            Kategori
                                        </th>

                                        <th className="px-4 py-4 font-medium">
                                            Deskripsi
                                        </th>

                                        <th className="px-4 py-4 font-medium">
                                            Tanggal
                                        </th>

                                        <th className="px-4 py-4 font-medium">
                                            Jenis
                                        </th>

                                        <th className="px-4 py-4 text-right font-medium">
                                            Nominal
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">

                                    {filteredTransactions.length > 0 ? (
                                        filteredTransactions.map((item) => (
                                            <tr
                                                key={item.id}
                                                className="hover:bg-slate-50"
                                            >
                                                <td className="px-4 py-4 font-medium text-slate-800">
                                                    {item.category?.name || "-"}
                                                </td>

                                                <td className="px-4 py-4 text-slate-600">
                                                    {item.description || "-"}
                                                </td>

                                                <td className="px-4 py-4 text-slate-600">
                                                    {formatDate(item.transactionDate)}
                                                </td>

                                                <td className="px-4 py-4">
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                                                            item.category?.type === "INCOME"
                                                                ? "bg-emerald-100 text-emerald-700"
                                                                : "bg-red-100 text-red-700"
                                                        }`}
                                                    >
                                                        {item.category?.type === "INCOME"
                                                            ? "Pemasukan"
                                                            : "Pengeluaran"}
                                                    </span>
                                                </td>

                                                <td
                                                    className={`px-4 py-4 text-right font-semibold ${
                                                        item.category?.type === "INCOME"
                                                            ? "text-emerald-600"
                                                            : "text-red-600"
                                                    }`}
                                                >
                                                    {formatCurrency(item.amount)}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan="5"
                                                className="px-4 py-12 text-center text-slate-500"
                                            >
                                                Belum ada transaksi.
                                            </td>
                                        </tr>
                                    )}

                                </tbody>
                            </table>
                        </div>
                    )}

                </div>

            </div>

            {/* Transaction Modal */}
            <TransactionModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={fetchTransactions}
            />

        </div>
    );
}
