"use client"; // for app router
import { FaCalendarAlt, FaClock, FaGoogle, FaCoins } from "react-icons/fa";
import { MdLogout } from "react-icons/md";
import { FiBell } from "react-icons/fi";
import { BiBadge } from "react-icons/bi";
import Link from "next/link";
import Sidebar from "../components/Sidebar";

const sessions = [
  {
    title: "Advanced JavaScript",
    date: "14 Aug 2023",
    time: "5:00 PM – 6:00 PM",
    link: "#",
    tag: "Today",
  },
  {
    title: "Photography Basics",
    date: "15 Aug 2023",
    time: "11:30 AM - 12:30 PM",
    link: "#",
    tag: "Tomorrow",
  },
];

const notifications = [
  "Session with John at 5 PM today",
  "New badge earned: JS Guru",
  "Your booking with Emily was confirmed",
];

export default function Dashboard() {
  return (
    <div className="min-h-screen flex text-white bg-black">
      {/* Sidebar */}
      

      {/* Main Content */}
      <main className="flex-1 p-4 bg-[#0A0A0A]">
        <h2 className="text-3xl font-bold">
          Welcome, <span className="text-indigo-400">Vaishnavi!</span>
        </h2>

        {/* Upcoming Sessions */}
        <section className="mt-8">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <FaCalendarAlt /> Upcoming Sessions
          </h3>

          <div className="mt-4 space-y-4">
            {sessions.map((session, index) => (
              <div
                key={index}
                className="bg-[#1A1A1D] p-4 rounded-lg flex justify-between items-start"
              >
                <div>
                  <h4 className="text-lg font-semibold">{session.title}</h4>
                  <p className="flex items-center gap-2 mt-1 text-sm">
                    <FaCalendarAlt /> {session.date}
                  </p>
                  <p className="flex items-center gap-2 text-sm">
                    <FaClock /> {session.time}
                  </p>
                  <a
                    href={session.link}
                    className="text-sm text-indigo-400 mt-2 inline-block"
                  >
                    <FaGoogle className="inline mr-1" /> Join Google Meet
                  </a>
                </div>
                <span className="text-xs px-2 py-1 rounded bg-yellow-800 text-yellow-300">
                  {session.tag}
                </span>
              </div>
            ))}
          </div>
        </section>


        <footer className="mt-10 text-sm text-gray-500 text-center">
          © 2023 SkillSwap — All rights reserved.
        </footer>
      </main>
    </div>
  );
}
