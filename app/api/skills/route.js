"use server";
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/lib/authOptions';
import Skill from '@/app/models/Skill';
import { connectDB } from '@/app/lib/dbConnect';

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user?._id) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    console.log("id ", session.user?._id);

    const {
      title,
      description,
      category,
      tag,
      tokenValue,
      level,
       duration,
        prerequisites,
    } = await req.json();

    console.log({ duration, prerequisites });


    if (!title || !description || !category || !tag || !tokenValue) {
      return NextResponse.json({ success: false, message: "Missing required fields" }, { status: 400 });
    }

    await connectDB();

    const skill = new Skill({
      title,
      description,
      category,
      tag,
      tokenValue,
      level,
      duration,
      prerequisites,
      createdBy: session.user._id  // ✅ Securely pulled from session,
    });

    await skill.save();

    return NextResponse.json({
      success: true,
      message: "Skill offered successfully",
      skill
    }, { status: 201 });

  } catch (err) {
    console.error('Offer Skill error:', err);
    return NextResponse.json({
      success: false,
      message: 'Server error offering skill.'
    }, { status: 500 });
  }
}


export async function GET() {
  try {
      const session = await getServerSession(authOptions);
    const userId = session?.user?._id;

     await connectDB();
    const skills = await Skill.find({ createdBy: { $ne: userId } })
                              .sort({ createdAt: -1 })
                              .populate("createdBy", "name");
    return NextResponse.json({ success: true, skills });
  } catch (error) {
    console.error("GET /api/skills error:", error);
    return NextResponse.json({ success: false, message: "Failed to fetch skills" }, { status: 500 });
  }
}
