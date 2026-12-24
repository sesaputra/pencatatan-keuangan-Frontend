
"use client";

import { useEffect, useState } from "react";

// Mengambil tanggal hari ini dalam format YYYY-MM-DD
const getToday = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

export default function TransactionModal({
    isOpen,
    onClose,
    onSuccess,
}) {
    const [type, setType] = useState("INCOME");
    const [categories, setCategories] = useState(null);
    const [categoryId, setCategoryId] = useState("");
    const [amount, setAmount] = useState("");
    const [transactionDate, setTransactionDate] = useState(getToday);
    const [description, setDescription] = useState("");

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    // Mengambil kategori ketika modal dibuka
    useEffect(() => {
        if (!isOpen) return;

        let cancelled = false;

        const fetchCategories = async () => {
            try {
                const response = await fetch("/api/categories", {
                    method: "GET",
                    cache: "no-store",
                });

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result.message || "Gagal mengambil kategori"
                    );
                }

                if (!cancelled) {
                    setCategories(result.data || []);
                }
            } catch (err) {
                if (!cancelled) {
                    setCategories([]);
                    setError(err.message);
                }
            }
        };

        fetchCategories();

        return () => {
            cancelled = true;
        };
    }, [isOpen]);

    // Mengatur ulang form ketika modal ditutup
    const handleClose = () => {
        if (submitting) return;

        setType("INCOME");
        setCategories(null);
        setCategoryId("");
        setAmount("");
        setTransactionDate(getToday());
        setDescription("");
        setError("");

        onClose();
    };

    // Menampilkan kategori sesuai jenis transaksi
    const filteredCategories = (categories || []).filter(
        (category) => category.type === type
    );

    // Mengubah jenis transaksi
    const handleTypeChange = (selectedType) => {
        setType(selectedType);
        setCategoryId("");
    };

    // Menyimpan transaksi
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSubmitting(true);
            setError("");

            if (!categoryId || !amount || !transactionDate) {
                throw new Error(
                    "Mohon lengkapi seluruh field wajib."
                );
            }

            if (Number(amount) <= 0) {
                throw new Error(
                    "Nominal transaksi harus lebih dari 0."
                );
            }

            const response = await fetch("/api/transactions", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify({
        categoryId: Number(categoryId),
        amount: Number(amount),
        transactionDate,
        description: description.trim() || null,
    }),
});

const responseText = await response.text();

let result = {};

try {
    result = responseText ? JSON.parse(responseText) : {};
} catch {
    throw new Error("Server mengirim respons yang bukan JSON valid.");
}

if (!response.ok) {
    throw new Error(
        result.message || "Gagal menambahkan transaksi."
    );
}

            // Reset form setelah berhasil
            setType("INCOME");
            setCategories(null);
            setCategoryId("");
            setAmount("");
            setTransactionDate(getToday());
            setDescription("");
            setError("");

            onClose();

            if (onSuccess) {
                await onSuccess();
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    // Modal tidak ditampilkan jika belum dibuka
    if (!isOpen) {
        return null;
    }

    const loadingCategories = categories === null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={handleClose}
        >
            <div
                className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            Tambah Transaksi
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Masukkan informasi transaksi baru.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleClose}
                        disabled={submitting}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
                    >
                        ✕
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Jenis Transaksi */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Jenis Transaksi
                        </label>

                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => handleTypeChange("INCOME")}
                                className={`rounded-lg border px-4 py-3 text-sm font-semibold transition ${
                                    type === "INCOME"
                                        ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                                        : "border-slate-200 text-slate-500 hover:bg-slate-50"
                                }`}
                            >
                                Pemasukan
                            </button>

                            <button
                                type="button"
                                onClick={() => handleTypeChange("EXPENSE")}
                                className={`rounded-lg border px-4 py-3 text-sm font-semibold transition ${
                                    type === "EXPENSE"
                                        ? "border-red-500 bg-red-50 text-red-700"
                                        : "border-slate-200 text-slate-500 hover:bg-slate-50"
                                }`}
                            >
                                Pengeluaran
                            </button>
                        </div>
                    </div>

                    {/* Kategori */}
                    <div>
                        <label
                            htmlFor="categoryId"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            Kategori
                        </label>

                        <select
                            id="categoryId"
                            value={categoryId}
                            onChange={(e) => setCategoryId(e.target.value)}
                            disabled={loadingCategories}
                            required
                            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
                        >
                            <option value="">
                                {loadingCategories
                                    ? "Memuat kategori..."
                                    : "Pilih kategori"}
                            </option>

                            {filteredCategories.map((category) => (
                                <option
                                    key={category.id}
                                    value={category.id}
                                >
                                    {category.name}
                                </option>
                            ))}
                        </select>

                        {!loadingCategories &&
                            filteredCategories.length === 0 &&
                            !error && (
                                <p className="mt-2 text-xs text-amber-600">
                                    Belum ada kategori untuk jenis transaksi ini.
                                </p>
                            )}
                    </div>

                    {/* Nominal */}
                    <div>
                        <label
                            htmlFor="amount"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            Nominal (Rp)
                        </label>

                        <input
                            id="amount"
                            type="number"
                            min="0.01"
                            step="any"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="Contoh: 5000000"
                            required
                            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    {/* Tanggal */}
                    <div>
                        <label
                            htmlFor="transactionDate"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            Tanggal Transaksi
                        </label>

                        <input
                            id="transactionDate"
                            type="date"
                            value={transactionDate}
                            onChange={(e) =>
                                setTransactionDate(e.target.value)
                            }
                            required
                            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    {/* Deskripsi */}
                    <div>
                        <label
                            htmlFor="description"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            Deskripsi
                            <span className="ml-1 font-normal text-slate-400">
                                (Opsional)
                            </span>
                        </label>

                        <textarea
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Masukkan deskripsi transaksi..."
                            rows={3}
                            className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    {/* Tombol */}
                    <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                        <button
                            type="button"
                            onClick={handleClose}
                            disabled={submitting}
                            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                        >
                            Batal
                        </button>

                        <button
                            type="submit"
                            disabled={submitting || loadingCategories}
                            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {submitting
                                ? "Menyimpan..."
                                : "Simpan Transaksi"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
