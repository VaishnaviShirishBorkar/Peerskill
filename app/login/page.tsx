'use client';

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaEnvelope, FaLock } from 'react-icons/fa';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    const res = await signIn('credentials', {
      redirect: false,
      email,
      password,
    });

    if (res?.error) {
      setError('Invalid email or password');
    } else {
      router.push('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex justify-center bg-gradient-to-b from-black to-slate-900 px-4">
      <div className="bg-black/60 backdrop-blur-lg p-8 rounded-xl shadow-xl w-full max-w-md text-white">
        <h2 className="text-2xl font-semibold text-center mb-6">Welcome back</h2>

        {error && <p className="text-red-400 text-center mb-4">{error}</p>}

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

        <button onClick={handleLogin} className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 rounded-md font-semibold transition">
          Continue
        </button>

        <p className="mt-4 text-sm text-center text-gray-400">
          Need an account?{' '}
          <a href="/register" className="text-indigo-400 hover:underline">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
