import { Link } from "react-router-dom";

const videos = [
  {
    id: 1,
    title: "ChatGPT Complete Guide in Telugu",
    views: "25K Views",
    date: "2 Days Ago",
    thumbnail: "https://picsum.photos/600/350?random=1",
  },
  {
    id: 2,
    title: "Top 10 AI Tools You Must Use",
    views: "18K Views",
    date: "5 Days Ago",
    thumbnail: "https://picsum.photos/600/350?random=2",
  },
  {
    id: 3,
    title: "Create AI Videos Like a Pro",
    views: "32K Views",
    date: "1 Week Ago",
    thumbnail: "https://picsum.photos/600/350?random=3",
  },
];

function LatestVideos() {
  return (
    <section className="py-24">
      <div className="container">

        <div className="mb-12 flex items-center justify-between">
          <h2 className="text-4xl font-bold">
            🎥 Latest Videos
          </h2>

          <Link
            to="/videos"
            className="text-emerald-400 hover:text-emerald-300"
          >
            View All →
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {videos.map((video) => (

            <div
              key={video.id}
              className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900 transition duration-300 hover:-translate-y-2 hover:border-emerald-400"
            >

              <img
                src={video.thumbnail}
                alt={video.title}
                className="h-56 w-full object-cover"
              />

              <div className="p-6">

                <h3 className="text-xl font-bold">
                  {video.title}
                </h3>

                <div className="mt-3 flex justify-between text-sm text-gray-400">
                  <span>{video.views}</span>
                  <span>{video.date}</span>
                </div>

                <button className="mt-6 w-full rounded-xl bg-emerald-500 py-3 font-bold text-black transition hover:bg-emerald-400">
                  ▶ Watch Now
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default LatestVideos;