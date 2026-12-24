
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/services/auth.service";

export default function LoginPage() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();

        setMessage("");
        setIsLoading(true);

        try {
            const result = await loginUser({
                email,
                password,
            });

            setMessage(result.message || "Login berhasil!");

            setTimeout(() => {
                router.replace("/dashboard");
            }, 1000);

        } catch (error) {
            setMessage(error.message);
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-white lg:grid lg:grid-cols-2">

            {/* LEFT PANEL */}
            <section className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-[#111111] p-12 text-white lg:flex xl:p-16">

                {/* Brand */}
                <div className="relative z-10 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center border border-white/50 text-sm font-semibold tracking-wider">
                        PF
                    </div>

                    <span className="text-sm font-semibold tracking-[0.2em]">
                        PERSONAL FINANCE
                    </span>
                </div>

                {/* Geometric Illustration */}
                {/* <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                        viewBox="0 0 600 600"
                        className="w-[90%] max-w-[650px] opacity-80"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <g stroke="white" strokeWidth="1">
                            <path d="M300 65 L470 165 L470 365 L300 465 L130 365 L130 165 Z" />
                            <path d="M300 65 L300 265 L470 365" />
                            <path d="M300 265 L130 365" />
                            <path d="M130 165 L300 265 L470 165" />
                            <path d="M300 65 L130 365" />
                            <path d="M300 65 L470 365" />
                            <path d="M130 165 L470 365" />
                            <path d="M470 165 L130 365" />
                            <path d="M300 265 L300 465" />
                            <path d="M130 165 L300 465" />
                            <path d="M470 165 L300 465" />
                            <path d="M215 115 L385 415" />
                            <path d="M385 115 L215 415" />
                            <path d="M130 265 L470 265" />
                            <path d="M215 115 L385 115" />
                            <path d="M215 415 L385 415" />
                        </g>

                        <g fill="white">
                            <circle cx="300" cy="65" r="4" />
                            <circle cx="470" cy="165" r="4" />
                            <circle cx="470" cy="365" r="4" />
                            <circle cx="300" cy="465" r="4" />
                            <circle cx="130" cy="365" r="4" />
                            <circle cx="130" cy="165" r="4" />
                            <circle cx="300" cy="265" r="5" />
                        </g>
                    </svg>
                </div> */}

                {/* Bottom Content */}
                <div className="relative z-10 max-w-lg">
                    <div className="mb-6 h-px w-12 bg-white/60" />

                    <h1 className="text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
                        Your money.
                        <br />
                        Your decisions.
                        <br />
                        <span className="text-neutral-500">
                            Your future.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-md text-sm leading-7 text-neutral-400">
                        A simpler way to manage your personal finances.
                        Keep track of your income, monitor expenses,
                        and make better financial decisions.
                    </p>

                    <p className="mt-12 text-xs tracking-wide text-neutral-500">
                        © 2026 Personal Finance Management System
                    </p>
                </div>

            </section>

            {/* RIGHT PANEL */}
            <section className="flex min-h-screen items-center justify-center px-6 py-12 sm:px-12 lg:px-16 xl:px-24">

                <div className="w-full max-w-md">

                    {/* Mobile Brand */}
                    <div className="mb-16 flex items-center gap-3 lg:hidden">
                        <div className="flex h-10 w-10 items-center justify-center bg-black text-sm font-semibold text-white">
                            PF
                        </div>

                        <span className="text-sm font-semibold tracking-[0.2em] text-black">
                            PERSONAL FINANCE
                        </span>
                    </div>

                    {/* Heading */}
                    <div className="mb-10">
                        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">
                            Welcome Back
                        </p>

                        <h2 className="text-4xl font-semibold tracking-tight text-[#111111]">
                            Sign in
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-neutral-500">
                            Enter your credentials to access your account.
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-7">

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-3 block text-sm font-medium text-neutral-800"
                            >
                                Email Address
                            </label>

                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                placeholder="name@example.com"
                                required
                                autoComplete="email"
                                className="w-full border-b border-neutral-300 bg-transparent py-3 text-sm text-black outline-none transition placeholder:text-neutral-400 focus:border-black"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="mb-3 block text-sm font-medium text-neutral-800"
                            >
                                Password
                            </label>

                            <div className="flex items-center border-b border-neutral-300 transition focus-within:border-black">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    placeholder="Enter your password"
                                    required
                                    autoComplete="current-password"
                                    className="w-full bg-transparent py-3 text-sm text-black outline-none placeholder:text-neutral-400"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="ml-3 text-[10px] font-semibold tracking-widest text-neutral-500 transition hover:text-black"
                                >
                                    {showPassword ? "HIDE" : "SHOW"}
                                </button>
                            </div>
                        </div>

                        {/* Message */}
                        {message && (
                            <div className="border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-700">
                                {message}
                            </div>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-[#111111] px-6 py-4 text-xs font-semibold tracking-[0.15em] text-white transition duration-300 hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isLoading ? "SIGNING IN..." : "SIGN IN"}
                        </button>

                    </form>

                    {/* Register */}
                    <div className="mt-10 border-t border-neutral-200 pt-7">
                        <p className="text-center text-sm text-neutral-500">
                            Dont have an account?{" "}
                            <a
                                href="/register"
                                className="font-semibold text-black underline underline-offset-4 transition hover:text-neutral-500"
                            >
                                Create Account
                            </a>
                        </p>
                    </div>

                    {/* Footer */}
                    <p className="mt-16 text-center text-[11px] tracking-wide text-neutral-400">
                        SECURE FINANCIAL MANAGEMENT
                    </p>

                </div>
            </section>

        </main>
    );
}
