function AITools() {
  const tools = [
    {
      name: 'ChatGPT',
      icon: '🤖',
      desc: 'AI Chat Assistant',
    },
    {
      name: 'Gemini',
      icon: '✨',
      desc: 'Google AI',
    },
    {
      name: 'Claude',
      icon: '🧠',
      desc: 'Anthropic AI',
    },
    {
      name: 'Midjourney',
      icon: '🎨',
      desc: 'AI Images',
    },
    {
      name: 'Runway',
      icon: '🎬',
      desc: 'AI Video',
    },
    {
      name: 'ElevenLabs',
      icon: '🎙️',
      desc: 'AI Voice',
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-5xl font-bold text-white mb-12">🚀 AI Tools</h2>

      <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
        {tools.map((tool, index) => (
          <div
            key={index}
            className="bg-slate-900 border border-white/10 rounded-2xl p-6 text-center hover:border-emerald-400 hover:-translate-y-2 transition"
          >
            <div className="text-5xl mb-4">{tool.icon}</div>

            <h3 className="text-white font-bold text-xl">{tool.name}</h3>

            <p className="text-gray-400 text-sm mt-2">{tool.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AITools;
