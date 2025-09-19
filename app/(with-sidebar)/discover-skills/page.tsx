'use client';
import { useEffect, useState } from "react";

export default function DiscoverSkills() {
  // ==== Skill Type ====
  type Skill = {
    _id: string; // Add this
    createdBy: string; // Add this
    title: string;
    description: string;
    tag: string;
    category: string;
    level: string;
    duration?: string;
    prerequisites?: string;
    tokenValue: number;
  };

  // ==== Filter data ====
  const categories = [
    "Technology", "Design", "Career Guidance", "Business", "Art",
    "Music", "Language Learning", "Science", "Fitness", "Other"
  ];
  const levels = ["Beginner", "Intermediate", "Advanced"];
  const tags = [
    "JavaScript", "TypeScript", "Python", "Java", "React", "UI/UX", "Machine Learning",
    "Leadership", "Career", "Public Speaking", "Digital Marketing", "Guitar", "Photography"
    // ...add more as needed
  ];

  const [skills, setSkills] = useState<Skill[]>([]);
  const [tokenCost, setTokenCost] = useState(50);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  // ==== Fetch Skills ====
  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const res = await fetch('/api/skills');
        const data = await res.json();
        if (data.success) setSkills(data.skills);
      } catch (error) {
        console.error("Failed to fetch skills", error);
      }
    };
    fetchSkills();
  }, []);

  // ==== FILTERING LOGIC ====
  const filteredSkills = skills.filter(skill =>
    skill.title.toLowerCase().includes(search.toLowerCase()) &&
    skill.tokenValue <= tokenCost &&
    (selectedCategory ? skill.category === selectedCategory : true) &&
    (selectedLevel ? skill.level === selectedLevel : true) &&
    (selectedTag ? skill.tag === selectedTag : true)
  );

  return (
    <div className="min-h-screen bg-black text-white px-6 py-8">
      <h1 className="text-3xl font-bold mb-6">Discover Skills</h1>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search skills e.g. React, Python"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-3 rounded-md bg-zinc-900 text-white placeholder-gray-400 border border-zinc-700"
        />
      </div>

      {/* FILTERS */}
      <div className="mb-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {/* Token Cost Slider */}
        <div className="flex flex-col">
          <label className="text-sm mb-1">Token Cost: {tokenCost}</label>
          <input
            type="range"
            min="0"
            max="100"
            value={tokenCost}
            onChange={(e) => setTokenCost(Number(e.target.value))}
            className="w-full"
          />
        </div>
        {/* Category Filter */}
        <div className="flex flex-col">
          <label className="text-sm mb-1">Category</label>
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 p-2 rounded text-white"
          >
            <option value="">All</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        {/* Tag Filter */}
        <div className="flex flex-col">
          <label className="text-sm mb-1">Tag</label>
          <select
            value={selectedTag}
            onChange={e => setSelectedTag(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 p-2 rounded text-white"
          >
            <option value="">All</option>
            {tags.map(tag => (
              <option key={tag} value={tag}>{tag}</option>
            ))}
          </select>
        </div>
        {/* Level Filter */}
        <div className="flex flex-col">
          <label className="text-sm mb-1">Level</label>
          <select
            value={selectedLevel}
            onChange={e => setSelectedLevel(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 p-2 rounded text-white"
          >
            <option value="">All</option>
            {levels.map(level => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Skills List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredSkills.length === 0 ? (
          <div className="col-span-full text-gray-400">No skills found</div>
        ) : (
          filteredSkills.map((skill, idx) => (
            <div
              key={idx}
              className="bg-zinc-900 border border-zinc-700 p-4 rounded-lg shadow-md"
            >
              <div className="mb-2">
                <div className="text-lg font-semibold">{skill.title}</div>
                <div className="text-sm text-gray-400">{skill.description}</div>
              </div>
              <div className="flex flex-wrap gap-2 mt-2 mb-3">
                <span className="text-xs bg-indigo-700 px-2 py-1 rounded-full">{skill.tag}</span>
                <span className="text-xs bg-zinc-800 px-2 py-1 rounded-full">{skill.category}</span>
                <span className="text-xs bg-zinc-800 px-2 py-1 rounded-full">{skill.level}</span>
              </div>
              {skill.duration && (
                <div className="text-sm text-gray-400 mb-1">
                  ⏳ Duration: {skill.duration}
                </div>
              )}
              {skill.prerequisites && (
                <div className="text-sm text-gray-400 mb-1">
                  📌 Prerequisites: {skill.prerequisites}
                </div>
              )}
              <div className="flex justify-between text-sm mt-2">
                <span className="text-green-400">⭐ {skill.level}</span>
                <span className="text-indigo-400">{skill.tokenValue} Tok</span>
              </div>

              <button
                className="mt-3 w-full bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md"
                onClick={async () => {
                  try {
                    const res = await fetch('/api/bookings', {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/json',
                      },
                      body: JSON.stringify({
                        skillId: skill._id,          // Ensure skill._id is available in fetched data
                        skillTitle: skill.title,
                        teacherId: skill.createdBy,  // You must expose this in your skills GET API
                        tokens: skill.tokenValue,
                        duration: skill.duration
                      }),
                    });

                    const result = await res.json();
                    if (result.success) {
                      alert("Booking request sent successfully!");
                    } else if (result.message && result.message.includes('already booked')) {
                      alert("You have already booked this skill!");
                    } else {
                      alert("Booking failed: " + result.message);
                    }
                  } catch (error) {
                    console.error("Booking error:", error);
                    alert("An error occurred while booking.");
                  }
                }}
              >
                Book Session
              </button>


            </div>
          ))
        )}
      </div>
    </div>
  );
}
