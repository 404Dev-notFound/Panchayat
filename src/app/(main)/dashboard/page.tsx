import { Clock, CheckCircle2, AlertTriangle, Users } from "lucide-react";

export default function Dashboard() {
    return (
        <div className="p-8 w-full max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-[var(--foreground)]">Dashboard</h1>
                    <p className="text-gray-500 mt-1">Overview of society activity and complaints.</p>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Total Complaints</p>
                        <p className="text-3xl font-bold mt-1 text-[var(--foreground)]">124</p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                        <AlertTriangle className="w-6 h-6 text-blue-500" />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Pending</p>
                        <p className="text-3xl font-bold mt-1 text-[var(--foreground)]">14</p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-yellow-50 flex items-center justify-center">
                        <Clock className="w-6 h-6 text-[var(--warning)]" />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Resolved</p>
                        <p className="text-3xl font-bold mt-1 text-[var(--foreground)]">110</p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-[var(--success)]" />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Active Users</p>
                        <p className="text-3xl font-bold mt-1 text-[var(--foreground)]">342</p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center">
                        <Users className="w-6 h-6 text-purple-600" />
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Activity Feed */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-5 border-b border-gray-100">
                        <h2 className="text-lg font-bold text-[var(--foreground)]">Recent Complaints</h2>
                    </div>
                    <div className="p-0">
                        {[
                            { id: 1, title: "Water leakage in Flat 4B", area: "Block A", status: "Pending", time: "2 hours ago" },
                            { id: 2, title: "Parking issue near main gate", area: "Entrance", status: "Resolved", time: "5 hours ago" },
                            { id: 3, title: "Lift not working", area: "Block B", status: "Pending", time: "1 day ago" },
                            { id: 4, title: "Garbage not collected", area: "Block C", status: "Resolved", time: "2 days ago" },
                        ].map((complaint) => (
                            <div key={complaint.id} className="flex items-center justify-between px-6 py-4 border-b border-gray-50 hover:bg-gray-50 transition-colors">
                                <div>
                                    <h3 className="font-medium text-[var(--foreground)]">{complaint.title}</h3>
                                    <div className="flex gap-3 text-sm text-gray-500 mt-1">
                                        <span>{complaint.area}</span>
                                        <span>&bull;</span>
                                        <span>{complaint.time}</span>
                                    </div>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${complaint.status === 'Pending'
                                        ? 'bg-yellow-100 text-yellow-700'
                                        : 'bg-green-100 text-green-700'
                                    }`}>
                                    {complaint.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Analytics Mini View */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
                    <h2 className="text-lg font-bold text-[var(--foreground)] mb-4">Issues by Area</h2>
                    <div className="flex-1 flex items-center justify-center bg-gray-50 rounded-xl border border-gray-100 border-dashed">
                        <p className="text-gray-400 text-sm">Graph placeholder</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
