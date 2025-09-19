"use client"
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white px-3 py-5">

      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto mb-20">
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
          Learn or Teach Any Skill. <br /> Peer to Peer.
        </h2>
        <p className="text-gray-400 text-lg mb-6">
          Exchange knowledge, earn rewards, and discover smart recommendations.
        </p>
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl text-lg flex items-center gap-2 mx-auto">
          Get Started <ArrowRight className="w-5 h-5" />
        </button>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <div className="bg-gray-900 p-6 rounded-2xl shadow-md text-center">
          <div className="text-indigo-400 text-4xl mb-4">🎓</div>
          <h3 className="text-xl font-semibold mb-2">1-on-1 Mentorship</h3>
          <p className="text-gray-400 text-sm">
            Real-time peer learning tailored to your pace and style.
          </p>
        </div>
        <div className="bg-gray-900 p-6 rounded-2xl shadow-md text-center">
          <div className="text-yellow-400 text-4xl mb-4">🏅</div>
          <h3 className="text-xl font-semibold mb-2">Earn Tokens & Badges</h3>
          <p className="text-gray-400 text-sm">
            Showcase your skills and earn credibility as you grow.
          </p>
        </div>
        <div className="bg-gray-900 p-6 rounded-2xl shadow-md text-center">
          <div className="text-green-400 text-4xl mb-4">🤖</div>
          <h3 className="text-xl font-semibold mb-2">AI-Powered Suggestions</h3>
          <p className="text-gray-400 text-sm">
            Discover relevant skills and people through smart recommendations.
          </p>
        </div>
      </section>
    </div>
  );
}
