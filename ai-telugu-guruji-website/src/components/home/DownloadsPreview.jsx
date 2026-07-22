function DownloadsPreview() {
  const downloads = [
    {
      title: '100+ ChatGPT Prompts',
      type: 'PDF',
      size: '2.5 MB',
      icon: '📘',
    },
    {
      title: 'AI Tools Cheat Sheet',
      type: 'PDF',
      size: '1.8 MB',
      icon: '📄',
    },
    {
      title: 'YouTube Automation Guide',
      type: 'ZIP',
      size: '8.2 MB',
      icon: '📦',
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="mb-12">
        <h2 className="text-5xl font-bold text-white">📥 Free Downloads</h2>

        <p className="mt-4 text-gray-400">
          Download free AI resources to boost your productivity.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {downloads.map((item, index) => (
          <div
            key={index}
            className="rounded-3xl border border-white/10 bg-slate-900 p-8 transition hover:-translate-y-2 hover:border-emerald-400"
          >
            <div className="text-5xl">{item.icon}</div>

            <h3 className="mt-5 text-2xl font-bold text-white">{item.title}</h3>

            <p className="mt-3 text-gray-400">
              {item.type} • {item.size}
            </p>

            <button className="mt-8 w-full rounded-full bg-emerald-500 py-3 font-semibold text-black transition hover:bg-emerald-400">
              Download
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default DownloadsPreview;
