import { Search, Filter, MoreVertical } from "lucide-react";

export default function ComplaintsPage() {
    return (
        <div className="p-8 w-full max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-[var(--foreground)]">Complaints</h1>
                    <p className="text-gray-500 mt-1">Manage and track all resident issues.</p>
                </div>
                <div className="flex bg-white rounded-lg p-1 border border-gray-200">
                    <button className="px-4 py-2 text-sm font-medium bg-gray-100 rounded-md text-gray-800">All</button>
                    <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-800">Pending</button>
                    <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-800">Resolved</button>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                    <div className="relative w-72">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input type="text" placeholder="Search complaints..." className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[var(--primary)]" />
                    </div>
                    <button className="flex items-center gap-2 text-sm text-gray-600 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                        <Filter className="w-4 h-4" /> Filter
                    </button>
                </div>
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-gray-100 text-sm text-gray-500">
                            <th className="px-6 py-4 font-medium">Issue</th>
                            <th className="px-6 py-4 font-medium">Area</th>
                            <th className="px-6 py-4 font-medium">Date</th>
                            <th className="px-6 py-4 font-medium">Status</th>
                            <th className="px-6 py-4 font-medium"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            { id: 1, title: "Water Leak in washroom", area: "A-2", date: "Oct 24, 2026", status: "Pending" },
                            { id: 2, title: "Lift Issue on 4th Floor", area: "B-1", date: "Oct 23, 2026", status: "Resolved" },
                            { id: 3, title: "Streetlight broken", area: "Main Road", date: "Oct 22, 2026", status: "Warning" },
                        ].map(row => (
                            <tr key={row.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 font-medium text-[var(--foreground)]">{row.title}</td>
                                <td className="px-6 py-4 text-gray-500">{row.area}</td>
                                <td className="px-6 py-4 text-gray-500">{row.date}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${row.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                            row.status === 'Resolved' ? 'bg-green-100 text-green-700' :
                                                'bg-red-100 text-red-700'
                                        }`}>
                                        {row.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-gray-400 hover:text-gray-600"><MoreVertical className="w-5 h-5" /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
