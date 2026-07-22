import { useState } from 'react';

const files = [
  {
    id: 1,
    title: '100+ ChatGPT Prompts',
    type: 'PDF',
    size: '2.5 MB',
    downloads: '12K',
  },
  {
    id: 2,
    title: 'AI Tools List 2026',
    type: 'PDF',
    size: '1.2 MB',
    downloads: '8K',
  },
  {
    id: 3,
    title: 'YouTube SEO Checklist',
    type: 'PDF',
    size: '900 KB',
    downloads: '15K',
  },
];

function Downloads() {
  const [search, setSearch] = useState('');

  const filtered = files.filter((file) =>
    file.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container py-16">
      <h1 className="text-5xl font-bold mb-8">📥 Free Downloads</h1>

      <input
        type="text"
        placeholder="Search downloads..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-10 w-full rounded-xl border border-white/10 bg-slate-900 p-4 text-white"
      />

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((file) => (
          <div
            key={file.id}
            className="rounded-3xl border border-white/10 bg-slate-900 p-6 hover:border-emerald-400 transition"
          >
            <div className="text-5xl">📄</div>

            <h2 className="mt-4 text-2xl font-bold">{file.title}</h2>

            <p className="mt-3 text-gray-400">
              {file.type} • {file.size}
            </p>

            <p className="mt-2 text-gray-500">⬇ {file.downloads} Downloads</p>

            <button className="mt-6 w-full rounded-xl bg-emerald-500 py-3 font-bold text-black hover:bg-emerald-400">
              Download
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Downloads;
