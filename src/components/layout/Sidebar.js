
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
    Wallet,
    LayoutDashboard,
    ArrowLeftRight,
    Tags,
    LogOut,
    Menu,
    X,
} from "lucide-react";

const navigation = [
    {
        name: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        name: "Transactions",
        href: "/transactions",
        icon: ArrowLeftRight,
    },
    {
        name: "Categories",
        href: "/categories",
        icon: Tags,
    },
];

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const [mobileOpen, setMobileOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const isActive = (href) => {
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    const handleLogout = async () => {
        if (loggingOut) return;

        try {
            setLoggingOut(true);

            const response = await fetch("/api/auth/logout", {
                method: "POST",
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Gagal melakukan logout."
                );
            }

            router.replace("/login");
            router.refresh();
        } catch (error) {
            alert(error.message || "Terjadi kesalahan saat logout.");
            setLoggingOut(false);
        }
    };

    return (
        <>
            {/* Mobile Menu */}
            <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="fixed left-4 top-4 z-40 rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm lg:hidden"
                aria-label="Buka menu"
            >
                <Menu size={21} />
            </button>

            {/* Mobile Overlay */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 z-40 bg-slate-950/30 lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
                    fixed inset-y-0 left-0 z-50
                    flex h-screen w-[260px] flex-col
                    border-r border-slate-200
                    bg-white
                    transition-transform duration-300
                    ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
                    lg:translate-x-0
                `}
            >
                {/* Logo */}
                <div className="flex h-[86px] shrink-0 items-center border-b border-slate-100 px-5">
                    <Link
                        href="/dashboard"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 focus-visible:ring-offset-2"
                    >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-600 text-white">
                            <Wallet size={22} strokeWidth={2} />
                        </div>

                        <div>
                            <h1 className="text-sm font-bold tracking-tight text-slate-900">
                                Finance App
                            </h1>
                            <p className="mt-0.5 text-xs text-slate-500">
                                Personal Finance
                            </p>
                        </div>
                    </Link>

                    <button
                        type="button"
                        onClick={() => setMobileOpen(false)}
                        className="ml-auto rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
                        aria-label="Tutup menu"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <div className="flex-1 px-4 py-8">
                    <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                        Menu Utama
                    </p>

                    <nav className="space-y-2">
                        {navigation.map((item) => {
                            const Icon = item.icon;
                            const active = isActive(item.href);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    aria-current={active ? "page" : undefined}
                                    className={`
                                        relative flex items-center gap-3
                                        rounded-xl px-3.5 py-3
                                        text-[13px] font-semibold
                                        transition-colors duration-200
                                        ${
                                            active
                                                ? "bg-neutral-50 text-neutral-700"
                                                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                                        }
                                    `}
                                >
                                    {active && (
                                        <span className="absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-r-full bg-neutral-600" />
                                    )}

                                    <Icon
                                        size={19}
                                        strokeWidth={active ? 2.2 : 1.8}
                                        className={
                                            active
                                                ? "text-neutral-600"
                                                : "text-neutral-400"
                                        }
                                    />

                                    <span>{item.name}</span>
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* Footer */}
                <div className="shrink-0 border-t border-slate-100 px-4 py-5">
                    <button
                        type="button"
                        onClick={handleLogout}
                        disabled={loggingOut}
                        className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-[13px] font-semibold text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                    >
                        <LogOut size={19} />
                        <span>
                            {loggingOut ? "Logging out..." : "Logout"}
                        </span>
                    </button>

                    <p className="mt-5 px-3 text-[10px] text-slate-400">
                        Personal Finance Management
                    </p>
                    <p className="mt-1 px-3 text-[10px] text-slate-300">
                        Version 1.0.0
                    </p>
                </div>
            </aside>
        </>
    );
}
