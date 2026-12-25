
"use client";

import { useEffect, useState } from "react";

export default function CategoriesPage() {
    // State data kategori
    const [categories, setCategories] = useState([]);
    const [activeTab, setActiveTab] = useState("INCOME");
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    // State modal dan form
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [categoryName, setCategoryName] = useState("");
    const [categoryType, setCategoryType] = useState("INCOME");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formError, setFormError] = useState("");

    // Mengambil data kategori dari API Next.js
    const fetchCategories = async () => {
        try {
            setIsLoading(true);
            setError("");

            const response = await fetch("/api/categories");
            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Gagal mengambil kategori"
                );
            }

            setCategories(result.data);
        } catch (error) {
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    // Mengambil data ketika halaman pertama kali dibuka
    useEffect(() => {
        fetchCategories();
    }, []);

    // Membuka modal tambah kategori
    const openCreateModal = () => {
        setCategoryName("");
        setCategoryType(activeTab);
        setFormError("");
        setIsModalOpen(true);
    };

    // Menutup modal
    const closeModal = () => {
        if (isSubmitting) return;

        setIsModalOpen(false);
        setFormError("");
    };

    // Menambahkan kategori
    const handleCreateCategory = async (event) => {
        event.preventDefault();

        if (!categoryName.trim()) {
            setFormError("Nama kategori wajib diisi");
            return;
        }

        try {
            setIsSubmitting(true);
            setFormError("");

            const response = await fetch("/api/categories", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: categoryName.trim(),
                    type: categoryType,
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Gagal menambahkan kategori"
                );
            }

            // Tutup modal dan kosongkan form
            setIsModalOpen(false);
            setCategoryName("");
            setCategoryType("INCOME");

            // Perbarui daftar kategori
            await fetchCategories();

        } catch (error) {
            setFormError(error.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    // Filter kategori berdasarkan tab
    const filteredCategories = categories.filter(
        (category) => category.type === activeTab
    );

    // Menghitung jumlah kategori
    const totalIncome = categories.filter(
        (category) => category.type === "INCOME"
    ).length;

    const totalExpense = categories.filter(
        (category) => category.type === "EXPENSE"
    ).length;

    return (
        <main className="min-h-screen bg-slate-100 p-6">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">
                        Manajemen Kategori
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Kelola kategori pemasukan dan pengeluaran keuanganmu.
                    </p>
                </header>

                {/* Summary Cards */}
                <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2">

                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <p className="text-sm text-slate-500">
                            Kategori Income
                        </p>

                        <h2 className="mt-3 text-2xl font-bold text-green-600">
                            {totalIncome}
                        </h2>
                    </div>

                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <p className="text-sm text-slate-500">
                            Kategori Expense
                        </p>

                        <h2 className="mt-3 text-2xl font-bold text-red-600">
                            {totalExpense}
                        </h2>
                    </div>

                </div>

                {/* Category Table */}
                <section className="rounded-xl bg-white p-6 shadow-sm">

                    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="text-xl font-semibold text-slate-900">
                                Daftar Kategori
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Total {filteredCategories.length} kategori
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={openCreateModal}
                            className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
                        >
                            + Tambah Kategori
                        </button>
                    </div>

                    {/* Tabs */}
                    <div className="mb-6 flex gap-3 border-b border-slate-200">
                        <button
                            onClick={() => setActiveTab("INCOME")}
                            className={`border-b-2 px-4 py-3 text-sm font-medium ${
                                activeTab === "INCOME"
                                    ? "border-green-600 text-green-600"
                                    : "border-transparent text-slate-500 hover:text-slate-700"
                            }`}
                        >
                            Income ({totalIncome})
                        </button>

                        <button
                            onClick={() => setActiveTab("EXPENSE")}
                            className={`border-b-2 px-4 py-3 text-sm font-medium ${
                                activeTab === "EXPENSE"
                                    ? "border-red-600 text-red-600"
                                    : "border-transparent text-slate-500 hover:text-slate-700"
                            }`}
                        >
                            Expense ({totalExpense})
                        </button>
                    </div>

                    {/* Loading */}
                    {isLoading && (
                        <p className="py-8 text-center text-slate-500">
                            Memuat data kategori...
                        </p>
                    )}

                    {/* Error */}
                    {!isLoading && error && (
                        <div className="py-8 text-center">
                            <p className="text-red-600">{error}</p>

                            <button
                                onClick={fetchCategories}
                                className="mt-3 text-sm font-medium text-slate-900 underline"
                            >
                                Coba Lagi
                            </button>
                        </div>
                    )}

                    {/* Table */}
                    {!isLoading && !error && (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-slate-200 text-sm text-slate-500">
                                        <th className="px-4 py-4 font-medium">
                                            No.
                                        </th>

                                        <th className="px-4 py-4 font-medium">
                                            Nama Kategori
                                        </th>

                                        <th className="px-4 py-4 font-medium">
                                            Jenis
                                        </th>

                                        <th className="px-4 py-4 text-right font-medium">
                                            Aksi
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredCategories.map((category, index) => (
                                        <tr
                                            key={category.id}
                                            className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                                        >
                                            <td className="px-4 py-4 text-sm text-slate-500">
                                                {index + 1}
                                            </td>

                                            <td className="px-4 py-4 text-sm font-medium text-slate-800">
                                                {category.name}
                                            </td>

                                            <td className="px-4 py-4">
                                                <span
                                                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                                                        category.type === "INCOME"
                                                            ? "bg-green-100 text-green-700"
                                                            : "bg-red-100 text-red-700"
                                                    }`}
                                                >
                                                    {category.type === "INCOME"
                                                        ? "Income"
                                                        : "Expense"}
                                                </span>
                                            </td>

                                            <td className="px-4 py-4 text-right text-sm text-slate-400">
                                                Segera tersedia
                                            </td>
                                        </tr>
                                    ))}

                                    {filteredCategories.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan="4"
                                                className="px-4 py-10 text-center text-sm text-slate-500"
                                            >
                                                Belum ada kategori.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}

                </section>
            </div>

            {/* Modal Tambah Kategori */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

                        {/* Modal Header */}
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-slate-900">
                                    Tambah Kategori
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    Masukkan informasi kategori baru.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={closeModal}
                                disabled={isSubmitting}
                                className="text-xl text-slate-400 hover:text-slate-700 disabled:opacity-50"
                            >
                                &times;
                            </button>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleCreateCategory}>

                            {/* Nama Kategori */}
                            <div className="mb-5">
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Nama Kategori
                                </label>

                                <input
                                    type="text"
                                    value={categoryName}
                                    onChange={(event) =>
                                        setCategoryName(event.target.value)
                                    }
                                    placeholder="Contoh: Freelance"
                                    required
                                    maxLength={50}
                                    disabled={isSubmitting}
                                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 disabled:bg-slate-100"
                                />
                            </div>

                            {/* Jenis Kategori */}
                            <div className="mb-5">
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Jenis Kategori
                                </label>

                                <select
                                    value={categoryType}
                                    onChange={(event) =>
                                        setCategoryType(event.target.value)
                                    }
                                    disabled={isSubmitting}
                                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-slate-900 disabled:bg-slate-100"
                                >
                                    <option value="INCOME">
                                        Income (Pemasukan)
                                    </option>

                                    <option value="EXPENSE">
                                        Expense (Pengeluaran)
                                    </option>
                                </select>
                            </div>

                            {/* Pesan Error */}
                            {formError && (
                                <div className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                    {formError}
                                </div>
                            )}

                            {/* Tombol */}
                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    disabled={isSubmitting}
                                    onClick={closeModal}
                                    className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                                >
                                    Batal
                                </button>

                                <button
                                    type="submit"
                                    disabled={
                                        isSubmitting ||
                                        !categoryName.trim()
                                    }
                                    className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {isSubmitting
                                        ? "Menyimpan..."
                                        : "Simpan Kategori"}
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            )}

        </main>
    );
}
