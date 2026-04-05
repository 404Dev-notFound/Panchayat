import Link from "next/link";
import { LayoutDashboard, MessageSquare, Users, Map, BarChart2, Settings, ShieldAlert } from "lucide-react";

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen bg-[var(--background)]">
            {/* Sidebar */}
            <aside className="w-64 bg-[#145343] text-white flex flex-col shadow-lg">
                <div className="p-6 pb-2">
                    <h1 className="text-2xl font-bold text-white tracking-wide">Panchayati<span className="text-[var(--accent)]">.AI</span></h1>
                    <p className="text-xs text-green-100 mt-1">Society Management</p>
                </div>
                <nav className="flex-1 px-4 space-y-2 mt-6">
                    <Link href="/dashboard" className="flex items-center gap-3 px-3 py-3 rounded-lg bg-white/10 transition-colors border-l-4 border-[var(--accent)]">
                        <LayoutDashboard className="w-5 h-5 text-white" />
                        <span className="font-medium text-white">Dashboard</span>
                    </Link>
                    <Link href="/complaints" className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-white/5 transition-colors">
                        <MessageSquare className="w-5 h-5 text-green-100" />
                        <span className="text-green-50">Complaints</span>
                    </Link>
                    <Link href="/map" className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-white/5 transition-colors">
                        <Map className="w-5 h-5 text-green-100" />
                        <span className="text-green-50">Map Context</span>
                    </Link>
                    <Link href="/analytics" className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-white/5 transition-colors">
                        <BarChart2 className="w-5 h-5 text-green-100" />
                        <span className="text-green-50">Analytics</span>
                    </Link>
                </nav>
                <div className="p-4 border-t border-[#1a6652] space-y-2">
                    <Link href="/admin" className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-white/5 text-green-100 transition-colors">
                        <ShieldAlert className="w-5 h-5" />
                        <span>Admin</span>
                    </Link>
                    <Link href="/settings" className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-white/5 text-green-100 transition-colors">
                        <Settings className="w-5 h-5" />
                        <span>Settings</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto w-full">
                {children}
            </main>
        </div>
    );
}
