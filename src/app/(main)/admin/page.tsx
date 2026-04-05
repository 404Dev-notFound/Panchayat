import { Users, ServerCrash, Key } from "lucide-react";

export default function AdminPanel() {
    return (
        <div className="p-8 w-full max-w-6xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-[var(--foreground)]">Admin Panel</h1>
                <p className="text-gray-500 mt-1">Full control and system monitoring.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                            <Users className="w-6 h-6" />
                        </div>
                        <h2 className="text-lg font-bold">User Management</h2>
                    </div>
                    <p className="text-sm text-gray-500 mb-6">Manage all active and inactive users across the application.</p>
                    <button className="w-full py-2 bg-gray-50 hover:bg-gray-100 text-gray-800 rounded-lg text-sm font-medium border border-gray-200 transition-colors">
                        View All Users
                    </button>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 bg-red-50 text-red-600 rounded-lg">
                            <ServerCrash className="w-6 h-6" />
                        </div>
                        <h2 className="text-lg font-bold">Error Tracking</h2>
                    </div>
                    <p className="text-sm text-gray-500 mb-6">View system logs, performance metrics, and application errors.</p>
                    <button className="w-full py-2 bg-gray-50 hover:bg-gray-100 text-gray-800 rounded-lg text-sm font-medium border border-gray-200 transition-colors">
                        View Error Logs
                    </button>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
                            <Key className="w-6 h-6" />
                        </div>
                        <h2 className="text-lg font-bold">System Controls</h2>
                    </div>
                    <p className="text-sm text-gray-500 mb-6">Global application settings, feature flags, and access controls.</p>
                    <button className="w-full py-2 bg-gray-50 hover:bg-gray-100 text-gray-800 rounded-lg text-sm font-medium border border-gray-200 transition-colors">
                        Manage Settings
                    </button>
                </div>
            </div>
        </div>
    );
}
