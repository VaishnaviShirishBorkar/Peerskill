'use client';
import { useEffect, useState } from 'react';
import { FiCalendar, FiClock, FiLink } from 'react-icons/fi';

// Helper to get readable date/time from ISO (adjust as needed!)
function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString();
  } catch {
    return '';
  }
}
function formatTime(iso: string) {
  try {
    return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState<'teaching' | 'learning'>('teaching');
  const [loading, setLoading] = useState(true);

  type Booking = {
    _id: string;
    skillTitle: string;
    studentName: string;
    teacherName: string;
    date: string;
    time: string;
    meetLink?: string;
    tokens: number;
    duration: string;
    status: 'Upcoming' | 'Completed';
  };

  const [teachingBookings, setTeachingBookings] = useState<Booking[]>([]);
  const [learningBookings, setLearningBookings] = useState<Booking[]>([]);

  // Reusable fetcher
  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/bookings');
      const data = await res.json();
      if (data.success) {
        setTeachingBookings(data.teaching || []);
        setLearningBookings(data.learning || []);
      } else {
        console.error('Error:', data.message);
      }
    } catch (err) {
      console.error('Failed to fetch bookings:', err);
    }
    setLoading(false);
  };

  useEffect(() => { fetchBookings(); }, []);

  const bookingsToShow = activeTab === 'teaching' ? teachingBookings : learningBookings;

  // --- Handlers for PATCH actions ---
  async function handleAddMeetLink(bookingId: string) {
    const meetLink = prompt("Paste the Google Meet/Zoom/Teams link:");
    if (!meetLink) return;
    try {
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ meetLink }),
      });
      const data = await res.json();
      if (data.success) {
        alert('Meet link added!');
        fetchBookings(); // Refresh
      } else {
        alert('Failed to add meet link: ' + (data.message || "Unknown error"));
      }
    } catch (error) {
      alert("An error occurred while adding the meet link.");
    }
  }

  async function handleMarkAsCompleted(bookingId: string) {
    const confirmed = window.confirm('Mark this booking as completed?');
    if (!confirmed) return;
    try {
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'completed' }),
      });
      const data = await res.json();
      if (data.success) {
        alert('Marked as completed!');
        fetchBookings();
      } else {
        alert('Failed to mark as completed: ' + (data.message || "Unknown error"));
      }
    } catch (error) {
      alert("An error occurred while marking completed.");
    }
  }

  return (
    <div className="min-h-screen p-8 bg-black text-white">
      <h1 className="text-4xl font-bold flex items-center gap-2 mb-2">
        <span role="img" aria-label="calendar">📅</span> My Bookings
      </h1>
      <p className="text-gray-400 mb-6">Review and manage every session in one place.</p>

      {/* Tabs */}
      <div className="flex gap-4 mb-8">
        <button
          className={`px-4 py-2 rounded-md border ${activeTab === 'teaching' ? 'bg-white text-black' : 'bg-gray-800 text-white'}`}
          onClick={() => setActiveTab('teaching')}
        >
          👨‍🏫 Skills You're Teaching
        </button>
        <button
          className={`px-4 py-2 rounded-md border ${activeTab === 'learning' ? 'bg-white text-black' : 'bg-gray-800 text-white'}`}
          onClick={() => setActiveTab('learning')}
        >
          📚 Skills You're Learning
        </button>
      </div>

      {/* Booking Cards */}
      {loading ? (
        <p className="text-gray-400">Loading bookings...</p>
      ) : bookingsToShow.length === 0 ? (
        <p className="text-gray-500">No {activeTab === 'teaching' ? 'teaching' : 'learning'} bookings yet.</p>
      ) : (
        <div className="space-y-6">
          {bookingsToShow.map((booking, index) => (
            <div key={index} className="bg-[#111] p-6 rounded-lg border border-gray-700">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-semibold">{booking.skillTitle}</h2>
                  <p className="text-gray-400 text-sm mt-1">
                    {activeTab === 'teaching'
                      ? `Student: ${booking.studentName}`
                      : `Teacher: ${booking.teacherName}`}
                  </p>

                  <div className="flex items-center gap-4 mt-4 text-sm">
                    <span className="flex items-center gap-1 text-gray-300">
                      <FiCalendar /> {booking.date || formatDate(booking._id)}
                    </span>
                    <span className="flex items-center gap-1 text-gray-300">
                      <FiClock /> {booking.time || formatTime(booking._id)}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 mt-3 text-sm">
                    {booking.meetLink ? (
                      <a
                        href={booking.meetLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-blue-400 hover:underline"
                      >
                        <FiLink /> Join Link
                      </a>
                    ) : (
                      <span className="text-gray-500">Link not added</span>
                    )}
                    <span className="text-gray-400">+{booking.tokens} Tokens</span>
                  </div>
                  {/* For Teacher to mark completed & add Meet Link */}
                  {activeTab === 'teaching' && booking.status === 'Upcoming' && (
                    <div className="flex gap-3 mt-4">
                      <button
                        className="px-3 py-1 rounded-md text-sm bg-blue-700 hover:bg-blue-600"
                        onClick={() => handleMarkAsCompleted(booking._id)}
                      >
                        Mark as Completed
                      </button>
                      <button
                        className="px-3 py-1 rounded-md text-sm bg-gray-600 hover:bg-gray-500"
                        onClick={() => handleAddMeetLink(booking._id)}
                      >
                        Add Meet Link
                      </button>
                    </div>
                  )}
                </div>
                {/* Status Badge */}
                <span
                  className={`text-xs px-3 py-1 rounded-full ${
                    booking.status === 'Upcoming'
                      ? 'bg-blue-900 text-blue-300'
                      : 'bg-green-900 text-green-300'
                  }`}
                >
                  {booking.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
