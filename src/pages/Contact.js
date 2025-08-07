export default function Contact() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-20 font-['Times_New_Roman']">
      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-lg p-10 rounded-2xl shadow-2xl animate-fade-in">
        <h2 className="text-4xl font-bold text-center text-white mb-8 tracking-wide">
          Get in Touch
        </h2>

        <form className="space-y-6">
          <div>
            <label className="block text-white font-semibold mb-2" htmlFor="name">
              Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="Your full name"
              className="w-full px-4 py-3 border border-white/30 bg-transparent text-white placeholder-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300"
              required
            />
          </div>

          <div>
            <label className="block text-white font-semibold mb-2" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="you@example.com"
              className="w-full px-4 py-3 border border-white/30 bg-transparent text-white placeholder-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300"
              required
            />
          </div>

          <div>
            <label className="block text-white font-semibold mb-2" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              rows="5"
              placeholder="Tell me about your project or ask a question..."
              className="w-full px-4 py-3 border border-white/30 bg-transparent text-white placeholder-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition-all font-semibold tracking-wide"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
