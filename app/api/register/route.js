"use server";

import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import User from '@/app/models/User';
import { connectDB } from '@/app/lib/dbConnect';

export async function POST(req) {
  try {
    const { name, email, password } = await req.json();
    await connectDB();

    const existing = await User.findOne({ email });
    if (existing) return NextResponse.json({ success: false, message: 'User already exists' }, { status: 409 });

    const hashed = await bcrypt.hash(password, 10);
    const newUser = await User.create({ name: name, email, password: hashed });

    return NextResponse.json({ success: true, user: newUser });
  } catch (err) {
    console.error('Register error:', err);
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}
