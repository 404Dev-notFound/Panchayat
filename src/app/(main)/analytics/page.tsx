import { BarChart, Activity, PieChart } from "lucide-react";

export default function AnalyticsPage() {
    return (
        <div className="p-8 w-full max-w-6xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-[var(--foreground)]">Analytics</h1>
                <p className="text-gray-500 mt-1">Insights for decision making.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-80 flex flex-col">
                    <div className="flex items-center gap-2 mb-4 text-gray-700">
                        <Activity className="w-5 h-5" />
                        <h2 className="font-bold">Complaints Over Time</h2>
                    </div>
                    <div className="flex-1 bg-gray-50 border border-dashed border-gray-200 rounded-xl flex items-center justify-center">
                        <span className="text-gray-400 text-sm">Line Graph Placeholder</span>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-80 flex flex-col">
                    <div className="flex items-center gap-2 mb-4 text-gray-700">
                        <PieChart className="w-5 h-5" />
                        <h2 className="font-bold">Types of Complaints</h2>
                    </div>
                    <div className="flex-1 bg-gray-50 border border-dashed border-gray-200 rounded-xl flex items-center justify-center">
                        <span className="text-gray-400 text-sm">Pie Chart Placeholder</span>
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-96 flex flex-col">
                <div className="flex items-center gap-2 mb-4 text-gray-700">
                    <BarChart className="w-5 h-5" />
                    <h2 className="font-bold">Area-based Visualization / Top Problem Areas</h2>
                </div>
                <div className="flex-1 bg-gray-50 border border-dashed border-gray-200 rounded-xl flex items-center justify-center">
                    <span className="text-gray-400 text-sm">Heatmap or Bar Chart Placeholder</span>
                </div>
            </div>
        </div>
    );
}
