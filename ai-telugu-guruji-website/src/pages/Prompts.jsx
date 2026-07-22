import { useState } from 'react';

const prompts = [
  {
    id: 1,
    title: 'YouTube Script Prompt',
    category: 'Content',
    prompt: 'Write a viral Telugu YouTube script about AI.',
  },
  {
    id: 2,
    title: 'Image Prompt',
    category: 'Images',
    prompt: 'Create a cinematic futuristic AI city at night.',
  },
  {
    id: 3,
    title: 'Video Prompt',
    category: 'Videos',
    prompt: 'Generate a realistic AI robot walking in Hyderabad.',
  },
];

function Prompts() {
  const [search, setSearch] = useState('');

  const filtered = prompts.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const copyPrompt = async (text) => {
    await navigator.clipboard.writeText(text);
    alert('Prompt copied!');
  };

  return (
    <div className="container py-16">
      <h1 className="mb-8 text-5xl font-bold">🤖 AI Prompts</h1>

      <input
        type="text"
        placeholder="Search prompts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-10 w-full rounded-xl border border-white/10 bg-slate-900 p-4 text-white"
      />

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="rounded-3xl border border-white/10 bg-slate-900 p-6"
          >
            <span className="rounded-full bg-emerald-500 px-3 py-1 text-sm text-black">
              {item.category}
            </span>

            <h2 className="mt-4 text-2xl font-bold">{item.title}</h2>

            <p className="mt-4 text-gray-400">{item.prompt}</p>

            <button
              onClick={() => copyPrompt(item.prompt)}
              className="mt-6 w-full rounded-xl bg-emerald-500 py-3 font-bold text-black hover:bg-emerald-400"
            >
              📋 Copy Prompt
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Prompts;
