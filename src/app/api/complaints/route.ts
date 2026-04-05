import { NextResponse } from 'next/server';
import connectToMongoDB from '@/db/mongodb';
// import { executeQuery } from '@/db/sqlserver'; // useful for syncing analytics to sql

export async function GET() {
    try {
        await connectToMongoDB();
        // Fetch complaints from db here
        return NextResponse.json({ success: true, message: "Fetched complaints successfully", data: [] });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: 'Failed to fetch complaints' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        await connectToMongoDB();
        const body = await req.json();

        // Validation logic
        // Save logic to MongoDB
        // Sync minimal log/audit to SQL Server

        return NextResponse.json({ success: true, message: 'Complaint created' }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: 'Invalid data' }, { status: 400 });
    }
}
