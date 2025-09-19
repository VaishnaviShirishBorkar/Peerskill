import { getServerSession } from "next-auth";
import { authOptions } from '@/app/lib/authOptions';
import { NextResponse } from "next/server";
import Booking from '@/app/models/Booking';
import Skill from '@/app/models/Skill';
import { connectDB } from '@/app/lib/dbConnect';
import User from '@/app/models/User';


// booking a skill
export async function POST(req) {
    try {
        const session = await getServerSession(authOptions);
        const studentId = session?.user?._id;
        if (!studentId)
            return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

        const { skillId } = await req.json();
        await connectDB();

        // --- NEW: Prevent already booked ---
        const existing = await Booking.findOne({
            studentId,
            skillId,
            status: { $in: ['upcoming', 'confirmed', undefined] }, // not allowing duplicate unless completed/cancelled
        });
        if (existing) {
            return NextResponse.json({ success: false, message: "You have already booked this skill." }, { status: 400 });
        }

        const skill = await Skill.findById(skillId).populate('createdBy');
        if (!skill) {
            return NextResponse.json({ success: false, message: 'Skill not found' }, { status: 404 });
        }

        const student = await User.findById(studentId);
        if (student.tokens < skill.tokenValue) {
            return NextResponse.json({ success: false, message: 'Insufficient tokens' }, { status: 403 });
        }

        // deduct tokens
        student.tokens -= skill.tokenValue;
        await student.save();

        // new Booking
        const newBooking = await Booking.create({
            studentId,
            teacherId: skill.createdBy._id,
            skillId,
            status: 'upcoming',
        });

        return NextResponse.json({ success: true, booking: newBooking }, { status: 201 });

    } catch (error) {
        console.error('Booking Error:', error);
        return NextResponse.json({ success: false, message: 'Booking failed' }, { status: 500 });
    }
}

// api/bookings/route.ts
export async function GET(req) {
  try {
    const session = await getServerSession(authOptions);
    const userId = session?.user?._id;
    if (!userId) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const [teaching, learning] = await Promise.all([
      Booking.find({ teacherId: userId })
        .populate('skillId', 'title')
        .populate('studentId', 'name')
        .populate('teacherId', 'name'),

      Booking.find({ studentId: userId })
        .populate('skillId', 'title')
        .populate('studentId', 'name')
        .populate('teacherId', 'name'),
    ]);

    // format both lists to return consistent structure
    const formatBooking = (booking) => ({
      _id: booking._id,
      skillTitle: booking.skillId?.title || 'Unknown Skill',
      studentName: booking.studentId?.name || 'Unknown',
      teacherName: booking.teacherId?.name || 'Unknown',
      duration: booking.duration || '',
      meetLink: booking.meetLink || '',
      tokens: booking.tokens || 0,
      status: booking.status === 'completed' ? 'Completed' : 'Upcoming',
    });

    return NextResponse.json({
      success: true,
      teaching: teaching.map(formatBooking),
      learning: learning.map(formatBooking),
    }, { status: 200 });

  } catch (err) {
    console.error("GET bookings error:", err);
    return NextResponse.json({ success: false, message: 'Failed to fetch bookings' }, { status: 500 });
  }
}

