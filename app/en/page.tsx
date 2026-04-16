export default function Page() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <div className="text-2xl font-black tracking-tight">easywaylabs.app</div>
            <div className="text-sm text-slate-600">Inclusive desktop software — built for real users</div>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <a href="/" className="hover:text-black">IT</a>
            <a href="/en" className="hover:text-black font-semibold">EN</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
              Desktop software that actually works for everyone.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-slate-700 leading-8">
              easyway designs and builds highly accessible desktop applications. Not as a checkbox, not as an afterthought — but as a core part of how software should work.
            </p>
            <p className="mt-4 text-lg text-slate-700 leading-8">
              With 20+ years of hands-on experience, we help companies create software that works with screen readers, keyboard navigation, and real-world usage scenarios.
            </p>
            <div className="mt-8">
              <a href="/" className="rounded-2xl bg-slate-900 text-white px-6 py-3 font-semibold">
                Contact
              </a>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-200">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-3xl border border-slate-200 p-6">
              <h3 className="text-xl font-bold">Real accessibility</h3>
              <p className="mt-3 text-slate-700">
                Screen readers, keyboard navigation, focus management and real usability — not just guidelines.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 p-6">
              <h3 className="text-xl font-bold">Better UX</h3>
              <p className="mt-3 text-slate-700">
                Clear structure, predictable flows and interfaces that reduce friction.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 p-6">
              <h3 className="text-xl font-bold">Consulting</h3>
              <p className="mt-3 text-slate-700">
                We help teams fix accessibility issues and build it right from the start.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
