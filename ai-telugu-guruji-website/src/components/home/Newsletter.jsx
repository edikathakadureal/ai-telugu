function Newsletter() {
  return (
    <section className="py-24">
      <div className="container">

        <div className="rounded-3xl bg-gradient-to-r from-emerald-600 to-cyan-600 p-12 text-center">

          <h2 className="text-4xl font-bold">
            🚀 Join AI Telugu Guruji
          </h2>

          <p className="mt-5 text-lg">
            Get the latest AI tutorials, prompts and tools directly to your inbox.
          </p>

          <div className="mx-auto mt-10 flex max-w-xl flex-col gap-4 md:flex-row">

            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-xl px-5 py-4 text-black outline-none"
            />

            <button className="rounded-xl bg-black px-8 py-4 font-bold text-white hover:bg-slate-900">
              Subscribe
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Newsletter;