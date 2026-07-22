function About() {
  return (
    <div className="container py-16">
      <h1 className="text-5xl font-bold mb-8">
        About AI Telugu Guruji
      </h1>

      <div className="rounded-3xl border border-white/10 bg-slate-900 p-8">
        <p className="text-lg text-gray-300 leading-8">
          AI Telugu Guruji is a platform dedicated to teaching Artificial
          Intelligence in Telugu. Our mission is to help Telugu learners
          understand AI tools, prompt engineering, automation, and content
          creation through practical tutorials.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <div className="rounded-2xl bg-slate-800 p-6 text-center">
            <h3 className="text-3xl font-bold text-emerald-400">100+</h3>
            <p className="mt-2 text-gray-400">AI Tutorials</p>
          </div>

          <div className="rounded-2xl bg-slate-800 p-6 text-center">
            <h3 className="text-3xl font-bold text-emerald-400">50+</h3>
            <p className="mt-2 text-gray-400">Free Prompts</p>
          </div>

          <div className="rounded-2xl bg-slate-800 p-6 text-center">
            <h3 className="text-3xl font-bold text-emerald-400">1000+</h3>
            <p className="mt-2 text-gray-400">Community Members</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;