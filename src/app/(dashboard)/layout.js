import Sidebar from "@/components/layout/Sidebar";

export default function DashboardLayout({ children }) {
    return (
        <div className="min-h-screen bg-slate-50">
            <Sidebar />

            <main className="min-h-screen lg:ml-[260px] p-6">
                {children}
            </main>
        </div>
    );
}