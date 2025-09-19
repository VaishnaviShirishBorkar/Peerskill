'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { FaGoogle, FaEnvelope, FaLock, FaUser } from 'react-icons/fa';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setname] = useState('');
  const router = useRouter();


  const handleLogin = async() => {
    console.log({name,email, password});
    
    const res = await fetch('/api/register',{
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({name,email, password}),
    });

    const data = await res.json();
    if(res.ok){
      console.log(data);
      router.push("/login");
    }
    else{
      console.log(data);
    }
  }


  return (
    <div className="min-h-screen flex justify-center bg-gradient-to-b from-black to-slate-900 px-4">
      <div className="bg-black/60 backdrop-blur-lg p-8 rounded-xl shadow-xl w-full max-w-md text-white">
        <h2 className="text-2xl font-semibold text-center mb-6">Welcome back</h2>

        {/* Google Sign-In */}
        {/* <button className="flex items-center justify-center gap-3 w-full py-2 mb-4 rounded-md bg-white text-black font-medium hover:bg-gray-100 transition">
          <FaGoogle />
          Sign in with Google
        </button> */}

        {/* <div className="flex items-center gap-2 mb-4">
          <hr className="flex-grow border-gray-600" />
          <span className="text-sm text-gray-400">OR</span>
          <hr className="flex-grow border-gray-600" />
        </div> */}

        {/* username field */}
         <label className="text-sm mb-1 block">Username</label>
        <div className="flex items-center bg-gray-800 rounded-md mb-4">
          <div className="px-3 text-gray-400">
            <FaUser />
          </div>
          <input
            type="text"
            placeholder="yourusername"
            className="bg-transparent w-full py-2 px-2 text-white focus:outline-none"
            value={name}
            onChange={(e) => setname(e.target.value)}
          />
        </div>

        {/* Email Field */}
        <label className="text-sm mb-1 block">Email</label>
        <div className="flex items-center bg-gray-800 rounded-md mb-4">
          <div className="px-3 text-gray-400">
            <FaEnvelope />
          </div>
          <input
            type="email"
            placeholder="you@example.com"
            className="bg-transparent w-full py-2 px-2 text-white focus:outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Password Field */}
        <label className="text-sm mb-1 block">Password</label>
        <div className="flex items-center bg-gray-800 rounded-md mb-6">
          <div className="px-3 text-gray-400">
            <FaLock />
          </div>
          <input
            type="password"
            placeholder="********"
            className="bg-transparent w-full py-2 px-2 text-white focus:outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* Continue Button */}
        <button onClick={handleLogin} className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 rounded-md font-semibold transition">
          Continue
        </button>

        {/* Sign Up Link */}
        <p className="mt-4 text-sm text-center text-gray-400">
          Need an account?{' '}
          <a href="/login" className="text-indigo-400 hover:underline">
            Sign In
          </a>
        </p>
      </div>
    </div>
  );
}
