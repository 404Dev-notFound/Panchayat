import { NextResponse } from 'next/server';
import connectToMongoDB from '@/db/mongodb';
import { User } from '@/models/User';
import bcrypt from 'bcrypt';

export async function POST(req: Request) {
    try {
        await connectToMongoDB();
        const { name, email, password, role, area } = await req.json();

        // Basic validation
        if (!name || !email || !password) {
            return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
        }

        // Hash password securely logic: "Password hashing using bcrypt"
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const newUser = new User({
            name,
            email,
            passwordHash,
            role,
            area
        });

        await newUser.save();

        return NextResponse.json({ success: true, message: 'User registered' }, { status: 201 });
    } catch (error: any) {
        // "Do not expose sensitive errors to frontend"
        console.error("Signup error", error);
        return NextResponse.json({ success: false, error: 'Registration failed' }, { status: 500 });
    }
}
