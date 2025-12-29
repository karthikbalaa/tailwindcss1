export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 glass border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-extrabold gradient-text">TailwindUI</h1>

          <nav className="hidden md:flex gap-8 font-medium">
            <a className="hover:text-blue-600 transition" href="#">
              Features
            </a>
            <a className="hover:text-blue-600 transition" href="#">
              Pricing
            </a>
            <a className="hover:text-blue-600 transition" href="#">
              Contact
            </a>
          </nav>

          <button className="btn-primary btn-animate">Get Started</button>
        </div>
      </header>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-semibold mb-6">
            Build Faster with Tailwind
          </span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
            Modern UI for
            <span className="gradient-text"> modern teams</span>
          </h2>

          <p className="text-lg text-slate-600 mb-10 max-w-xl">
            Create beautiful, responsive interfaces with Tailwind CSS and React.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="btn-primary btn-animate">Start Free</button>
            <button className="btn-secondary btn-animate">Live Demo</button>
          </div>
        </div>

        <div className="hidden lg:flex items-center justify-center">
          <div className="w-full max-w-md h-96 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-3xl shadow-xl flex items-center justify-center">
            <span className="text-blue-600 font-bold text-xl">
              Dashboard Preview
            </span>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="section-title">Everything you need to build faster</h3>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mb-8">
            <Feature icon="⚡" title="Fast" />
            <Feature icon="📱" title="Responsive" />
            <Feature icon="🎨" title="Customizable" />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary btn-animate">Start Free</button>
            <button className="btn-secondary btn-animate">Live Demo</button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-10 text-center text-sm">
        © 2025 TailwindUI. Built with Tailwind CSS.
      </footer>
    </div>
  );
}

function Feature({ icon, title }) {
  return (
    <div className="card">
      <div className="text-4xl mb-4">{icon}</div>
      <h4 className="text-xl font-semibold">{title}</h4>
    </div>
  );
}
