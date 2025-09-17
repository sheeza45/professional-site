"use client";

export default function HomePage() {
  const name = "Sheeza Fatima";

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      {/* Hero Section */}
      <section className="text-center max-w-2xl">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">
          {name}
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          I am a passionate frontend developer, building professional and responsive websites with Next.js.
        </p>

        <div className="mt-6 flex gap-4 justify-center">
          <a
            href="#projects"
            className="px-5 py-3 bg-indigo-600 text-white rounded-xl shadow hover:opacity-90"
          >
            See my Projects
          </a>
          <a
            href="#contact"
            className="px-5 py-3 border border-gray-300 rounded-xl text-gray-700 hover:shadow"
          >
            Contact Me
          </a>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="mt-20 max-w-4xl w-full">
        <h2 className="text-3xl font-bold mb-6">Featured Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-semibold">Portfolio Website</h3>
            <p className="mt-2 text-sm text-gray-600">
              Responsive portfolio with Next.js + TailwindCSS.
            </p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-semibold">SaaS Landing Page</h3>
            <p className="mt-2 text-sm text-gray-600">
              Professional SaaS marketing site with clean UI.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="mt-20 max-w-2xl w-full">
        <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
        <form className="grid gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 border rounded-md"
          />
          <input
            type="email"
            placeholder="your@email.com"
            className="p-3 border rounded-md"
          />
          <textarea
            placeholder="Message"
            className="p-3 border rounded-md h-28"
          />
          <button
            type="submit"
            className="px-5 py-3 bg-indigo-600 text-white rounded-xl font-medium"
          >
            Send Message
          </button>
        </form>
      </section>

      <footer className="mt-20 text-gray-500 text-sm">
        © {new Date().getFullYear()} {name} — Built with Next.js
      </footer>
    </main>
  );
}
