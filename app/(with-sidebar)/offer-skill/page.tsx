'use client';

import React, { useState } from 'react';

export default function OfferSkills() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [tag, setTag] = useState('');
  const [tokenValue, setTokenValue] = useState('');
  const [level, setLevel] = useState('');
  const [duration, setDuration] = useState('');
  const [prerequisites, setPrerequisites] = useState('');

  const categories = [
    "Technology", "Design", "Career Guidance", "Business", "Art", "Music", 
    "Language Learning", "Science", "Fitness", "Other"
  ];

  const tags = [
    // add as many as you wish
    "JavaScript", "TypeScript", "Python", "Java", "React", "UI/UX", "Machine Learning",
    "Leadership", "Career", "Public Speaking", "Digital Marketing", "Guitar", "Photography",
    // ... etc.
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch('/api/skills', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        description,
        category,
        tag,
        tokenValue,
        level,
        duration,
        prerequisites,
      }),
    });

    if (res.ok) {
      alert('Skill Offered Successfully!');
      setTitle('');
      setDescription('');
      setCategory('');
      setTag('');
      setTokenValue('');
      setLevel('');
      setDuration('');
      setPrerequisites('');
    } else {
      const err = await res.json();
      alert('Error: ' + (err.message ?? 'Unknown error'));
    }
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto bg-zinc-900 rounded-lg shadow-lg p-8 mt-10 text-white space-y-6"
    >
      <h2 className="text-3xl font-bold mb-4 text-center">📑 Offer a Skill</h2>
      
      {/* 1. Title */}
      <div>
        <label className="block mb-1 font-semibold" htmlFor="title">Skill Title<span className="text-red-400">*</span></label>
        <input
          id="title"
          type="text"
          placeholder="e.g. Introduction to React"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
          className="block w-full px-4 py-2 rounded border border-zinc-700 bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>
      
      {/* 2. Description */}
      <div>
        <label className="block mb-1 font-semibold" htmlFor="description">Description<span className="text-red-400">*</span></label>
        <textarea
          id="description"
          placeholder="Describe your skill in detail..."
          value={description}
          onChange={e => setDescription(e.target.value)}
          required
          rows={3}
          className="block w-full px-4 py-2 rounded border border-zinc-700 bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* 3. Category & Tag */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block mb-1 font-semibold" htmlFor="category">Category<span className="text-red-400">*</span></label>
          <select
            id="category"
            value={category}
            onChange={e => setCategory(e.target.value)}
            required
            className="block w-full px-4 py-2 rounded border border-zinc-700 bg-zinc-800"
          >
            <option value="">Select category</option>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        <div>
          <label className="block mb-1 font-semibold" htmlFor="tag">Tag<span className="text-red-400">*</span></label>
          <select
            id="tag"
            value={tag}
            onChange={e => setTag(e.target.value)}
            required
            className="block w-full px-4 py-2 rounded border border-zinc-700 bg-zinc-800"
          >
            <option value="">Select tag</option>
            {tags.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      {/* 4. Duration & Prerequisites */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block mb-1 font-semibold" htmlFor="duration">Duration</label>
          <input 
            id="duration"
            type="text"
            placeholder="e.g. 2 weeks, 1 hour"
            value={duration}
            onChange={e => setDuration(e.target.value)}
            className="block w-full px-4 py-2 rounded border border-zinc-700 bg-zinc-800"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold" htmlFor="prereq">Prerequisites <span className="text-xs text-zinc-400">(optional)</span></label>
          <input
            id="prereq"
            type="text"
            placeholder="e.g. Basic Python"
            value={prerequisites}
            onChange={e => setPrerequisites(e.target.value)}
            className="block w-full px-4 py-2 rounded border border-zinc-700 bg-zinc-800"
          />
        </div>
      </div>

      {/* 5. Token & Level */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block mb-1 font-semibold" htmlFor="tokens">Token Value<span className="text-red-400">*</span></label>
          <input
            id="tokens"
            type="number"
            placeholder="0"
            min="0"
            value={tokenValue}
            onChange={e => setTokenValue(e.target.value)}
            required
            className="block w-full px-4 py-2 rounded border border-zinc-700 bg-zinc-800"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold" htmlFor="level">Level<span className="text-red-400">*</span></label>
          <select
            id="level"
            value={level}
            onChange={e => setLevel(e.target.value)}
            required
            className="block w-full px-4 py-2 rounded border border-zinc-700 bg-zinc-800"
          >
            <option value="">Select Level</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </div>
      <button
        type="submit"
        className="block w-full bg-indigo-600 hover:bg-indigo-700 font-semibold rounded mt-6 py-3 transition"
      >
        Publish Skill
      </button>
    </form>
  );
}
