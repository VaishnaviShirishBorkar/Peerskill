"use client"
import Link from 'next/link';
import { Home, Users, BookOpen, LayoutDashboard } from 'lucide-react';
import { FiBell } from "react-icons/fi";
import { BiBadge } from "react-icons/bi";
import { MdLogout } from "react-icons/md";
import {FaCoins } from "react-icons/fa";

const Sidebar = () => {
  return (
         <aside className="w-64 bg-[#111112] p-4 flex flex-col justify-between">
               <div>
                 <h1 className="text-xl font-bold mb-8">🟣 SkillSwap</h1>
                 <ul className="space-y-4">
                   <li className="bg-[#26273A] px-4 py-2 rounded">
                     <Link href="/dashboard">Dashboard</Link>
                   </li>
                   <li className="hover:text-indigo-400">
                     <Link href="/discover-skills">Discover Skills</Link>
                   </li>
                   <li className="hover:text-indigo-400">
                     <Link href="/offer-skill">Offer a Skill</Link>
                   </li>
                   <li className="hover:text-indigo-400">
                     <Link href="/bookings">My Bookings</Link>
                   </li>
                   <li className="hover:text-indigo-400">
                     <Link href="/badges">Badges</Link>
                   </li>
                   <li className="hover:text-indigo-400">
                     <Link href="/profile">My Profile</Link>
                   </li>
                 </ul>
       
               </div>
               <button className="text-red-400 flex items-center gap-2 mt-8">
                 <MdLogout /> Logout
               </button>
             </aside>
  );
};

export default Sidebar;
