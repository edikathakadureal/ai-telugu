import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';

function Hero() {
  return (
    <section className="relative overflow-hidden py-24">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl"></div>
        <div className="absolute right-20 bottom-10 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl"></div>
      </div>

      <div className="container mx-auto grid items-center gap-16 px-6 lg:grid-cols-2">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="rounded-full bg-emerald-500/20 px-4 py-2 text-emerald-400">
            🚀 Learn Artificial Intelligence in Telugu
          </span>

          <h1 className="mt-8 text-5xl font-extrabold leading-tight text-white md:text-7xl">
            Learn
            <span className="block bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              AI in Telugu
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-300">
            Learn ChatGPT, Gemini, Kling AI, AI Video Editing, Prompt
            Engineering and AI Automation completely in Telugu.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <button className="flex items-center gap-2 rounded-full bg-emerald-500 px-8 py-4 font-bold text-black transition hover:scale-105">
              Explore Videos
              <ArrowRight size={20} />
            </button>

            <button className="flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-white transition hover:bg-white/10">
              <PlayCircle size={20} />
              Watch Channel
            </button>
          </div>

          {/* Stats */}

          <div className="mt-14 grid grid-cols-3 gap-8">
            <div>
              <h2 className="text-4xl font-bold text-emerald-400">100+</h2>

              <p className="text-gray-400">Tutorials</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-emerald-400">50+</h2>

              <p className="text-gray-400">AI Tools</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-emerald-400">1000+</h2>

              <p className="text-gray-400">Learners</p>
            </div>
          </div>
        </motion.div>

        {/* Right */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="flex h-96 w-96 items-center justify-center rounded-full border border-emerald-400/20 bg-gradient-to-br from-slate-900 to-slate-800 text-9xl shadow-2xl shadow-emerald-500/20">
            🤖
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
