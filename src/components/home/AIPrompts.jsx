function AIPrompts() {
  const prompts = [
    {
      title: "ChatGPT Master Prompt",
      category: "ChatGPT",
      icon: "🤖",
    },
    {
      title: "Image Generation Prompt",
      category: "Midjourney",
      icon: "🎨",
    },
    {
      title: "Video Creation Prompt",
      category: "Runway AI",
      icon: "🎬",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-5xl font-bold text-white mb-12">
        📚 AI Prompts
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {prompts.map((item, index) => (
          <div
            key={index}
            className="bg-slate-900 rounded-3xl p-8 border border-white/10 hover:border-emerald-400 transition hover:-translate-y-2"
          >
            <div className="text-5xl mb-6">{item.icon}</div>

            <h3 className="text-2xl font-bold text-white mb-3">
              {item.title}
            </h3>

            <p className="text-gray-400 mb-6">
              Category: {item.category}
            </p>

            <button className="w-full bg-emerald-500 text-black py-3 rounded-full font-semibold hover:bg-emerald-400 transition">
              View Prompt
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AIPrompts;