function Contact() {
  return (
    <div className="container py-16">
      <h1 className="text-5xl font-bold mb-8">
        Contact Us
      </h1>

      <div className="rounded-3xl border border-white/10 bg-slate-900 p-8">

        <div className="grid gap-6">

          <input
            type="text"
            placeholder="Your Name"
            className="rounded-xl bg-slate-800 p-4 text-white outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="rounded-xl bg-slate-800 p-4 text-white outline-none"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
            className="rounded-xl bg-slate-800 p-4 text-white outline-none"
          />

          <button className="rounded-xl bg-emerald-500 py-4 font-bold text-black hover:bg-emerald-400">
            Send Message
          </button>

        </div>

      </div>
    </div>
  );
}

export default Contact;