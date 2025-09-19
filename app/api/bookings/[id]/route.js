import { getServerSession } from "next-auth";
import { authOptions } from '@/app/lib/authOptions';
import { NextResponse } from "next/server";
import Booking from '@/app/models/Booking';
import { connectDB } from '@/app/lib/dbConnect';
import User from '@/app/models/User';

// api/bookings/[id]/route.ts
export async function PATCH(req, { params }) {
  try {
    const session = await getServerSession(authOptions);
    const userId = session?.user?._id;
    const { meetLink } = await req.json();

    await connectDB();
    const booking = await Booking.findById(params.id);

    if (!booking) {
      return NextResponse.json({ success: false, message: 'Booking not found' }, { status: 404 });
    }

    if (booking.teacherId.toString() !== userId) {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    booking.meetLink = meetLink;
    await booking.save();

    return NextResponse.json({ success: true, booking }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Failed to update booking' }, { status: 500 });
  }
}
