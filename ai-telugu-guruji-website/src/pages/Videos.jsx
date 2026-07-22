import { useState } from 'react';

const videos = [
  {
    id: 1,
    title: 'ChatGPT Complete Guide in Telugu',
    category: 'ChatGPT',
    thumbnail: 'https://picsum.photos/600/350?random=11',
    views: '25K Views',
  },
  {
    id: 2,
    title: 'Best AI Tools 2026',
    category: 'AI Tools',
    thumbnail: 'https://picsum.photos/600/350?random=12',
    views: '18K Views',
  },
  {
    id: 3,
    title: 'Kling AI Tutorial Telugu',
    category: 'AI Video',
    thumbnail: 'https://picsum.photos/600/350?random=13',
    views: '12K Views',
  },
  {
    id: 4,
    title: 'Gemini AI Full Course',
    category: 'Gemini',
    thumbnail: 'https://picsum.photos/600/350?random=14',
    views: '30K Views',
  },
];

function Videos() {
  const [search, setSearch] = useState('');

  const filteredVideos = videos.filter((video) =>
    video.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container py-16">
      <h1 className="mb-8 text-5xl font-bold text-white">🎥 AI Videos</h1>

      <input
        type="text"
        placeholder="Search videos..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-10 w-full rounded-xl border border-white/10 bg-slate-900 p-4 text-white outline-none focus:border-emerald-400"
      />

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredVideos.map((video) => (
          <div
            key={video.id}
            className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900 transition hover:-translate-y-2 hover:border-emerald-400"
          >
            <img
              src={video.thumbnail}
              alt={video.title}
              className="h-52 w-full object-cover"
            />

            <div className="p-6">
              <span className="rounded-full bg-emerald-500 px-3 py-1 text-sm font-medium text-black">
                {video.category}
              </span>

              <h2 className="mt-4 text-xl font-bold text-white">
                {video.title}
              </h2>

              <p className="mt-2 text-gray-400">{video.views}</p>

              <button className="mt-6 w-full rounded-xl bg-emerald-500 py-3 font-bold text-black hover:bg-emerald-400">
                ▶ Watch Video
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Videos;
