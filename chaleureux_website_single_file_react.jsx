import React from "react";

// Single-file React component for Chaleureux landing page
// Tailwind CSS utility classes used for styling (no external CSS imports required here)
// Replace logo path if needed. Two logo variants included in the project folder:
// /mnt/data/af866ada-133f-4f0a-a8b1-84a1d4b42d43.png
// /mnt/data/58ce5cd9-79df-42a6-aae0-dd7825af1ebc.png

export default function ChaleureuxWebsite() {
  const logoPath = '/mnt/data/af866ada-133f-4f0a-a8b1-84a1d4b42d43.png';

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">
      <header className="max-w-5xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src={logoPath} alt="Chaleureux logo" className="h-12 w-auto select-none" />
          <div>
            <h1 className="text-xl font-serif tracking-tight">Chaleureux</h1>
            <p className="text-xs text-gray-500 -mt-1">Anki support • Warm guidance • Clear results</p>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#services" className="hover:underline">Services</a>
          <a href="#how" className="hover:underline">How it works</a>
          <a href="#pricing" className="hover:underline">Pricing</a>
          <a href="#contact" className="font-medium bg-black text-white px-4 py-2 rounded-lg">Book consult</a>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-6 pb-20">
        {/* Hero */}
        <section className="mt-6 grid gap-8 md:grid-cols-2 items-center">
          <div>
            <h2 className="text-4xl font-serif leading-tight">Make Anki feel simple — and truly yours.</h2>
            <p className="mt-4 text-gray-600">Chaleureux helps GCSE & A-Level students (and anyone new to Anki) turn cluttered decks into clear, effective study systems. We combine friendly coaching with evidence-backed spaced repetition strategies.</p>

            <div className="mt-6 flex gap-3">
              <a href="#contact" className="inline-block bg-black text-white px-5 py-3 rounded-lg font-medium">Book free 45‑min consult</a>
              <a href="#services" className="inline-block border border-gray-200 px-5 py-3 rounded-lg text-sm text-gray-700">View services</a>
            </div>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
              <li>Deck optimisation & navigation</li>
              <li>Active recall & spaced repetition coaching</li>
              <li>Fixing unhelpful study habits</li>
              <li>Personalised study plans and goal-setting</li>
            </ul>
          </div>

          <div className="order-first md:order-last">
            <div className="rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-medium">Free 45‑minute consultation</h3>
              <p className="mt-3 text-sm text-gray-600">1‑to‑1 on Zoom. We discuss your goals, review a sample of your deck, and map out a clear next step plan to make Anki easier and more effective.</p>

              <dl className="mt-4 grid grid-cols-2 gap-3 text-xs text-gray-600">
                <div>
                  <dt className="font-semibold">Audience</dt>
                  <dd>GCSE & A-Level, new Anki users</dd>
                </div>
                <div>
                  <dt className="font-semibold">Duration</dt>
                  <dd>45 minutes (free)</dd>
                </div>
                <div>
                  <dt className="font-semibold">Format</dt>
                  <dd>1‑to‑1, Zoom</dd>
                </div>
                <div>
                  <dt className="font-semibold">Focus</dt>
                  <dd>Deck clarity, study plan, habit advice</dd>
                </div>
              </dl>

              <a href="#contact" className="mt-6 inline-block w-full text-center bg-white border border-gray-200 px-4 py-2 rounded-lg">Start with a free consult</a>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="mt-12">
          <h3 className="text-2xl font-serif">Services</h3>
          <p className="text-gray-600 mt-2">Practical help that fits into real lives — precise, minimal, and results-focused.</p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="p-6 border rounded-2xl">
              <h4 className="font-medium">Deck Optimisation</h4>
              <p className="mt-2 text-sm text-gray-600">We tidy, tag, and re-structure your decks so revision becomes fast to start and easier to sustain. (We don’t create content — we make what you have work better.)</p>
            </div>

            <div className="p-6 border rounded-2xl">
              <h4 className="font-medium">Study Systems & Habit Repair</h4>
              <p className="mt-2 text-sm text-gray-600">Identifying and fixing unhelpful routines, and building a practical study schedule that uses active recall and spaced repetition effectively.</p>
            </div>

            <div className="p-6 border rounded-2xl">
              <h4 className="font-medium">Personalised Study Plans</h4>
              <p className="mt-2 text-sm text-gray-600">Custom plans aligned to exam goals, number of weekly sessions, and subject priorities (GCSE/A-Level focused).</p>
            </div>

            <div className="p-6 border rounded-2xl">
              <h4 className="font-medium">Deck Navigation & Accessibility</h4>
              <p className="mt-2 text-sm text-gray-600">Make Anki easier to use: consistent tags, filtered decks, step-by-step workflows and quick-start guides so students spend more time learning and less time organising.</p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="mt-12">
          <h3 className="text-2xl font-serif">How it works</h3>
          <ol className="mt-4 space-y-4 text-gray-700">
            <li>
              <strong className="inline-block w-6">1.</strong> Book your free 45‑minute consult — share your goals and a short deck sample.
            </li>
            <li>
              <strong className="inline-block w-6">2.</strong> We review and audit your deck, then demo quick changes and strategies live on Zoom.
            </li>
            <li>
              <strong className="inline-block w-6">3.</strong> Receive a concise follow-up plan: tags to add, filters to use, and a personalised study schedule.
            </li>
            <li>
              <strong className="inline-block w-6">4.</strong> Ongoing support options available for weekly check-ins or deeper deck work.
            </li>
          </ol>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mt-12">
          <h3 className="text-2xl font-serif">Pricing</h3>
          <p className="text-gray-600 mt-2">Start with a free 45‑minute consult. After that, choose the level of support that fits your goals.</p>

          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            <div className="p-6 border rounded-2xl text-center">
              <h4 className="font-medium">Starter</h4>
              <p className="text-sm text-gray-600 mt-2">One-off follow-up plan</p>
              <p className="mt-4 text-2xl">£25</p>
              <p className="text-xs text-gray-500 mt-1">A concise, actionable plan after the free consult</p>
            </div>

            <div className="p-6 border rounded-2xl text-center">
              <h4 className="font-medium">Focus</h4>
              <p className="text-sm text-gray-600 mt-2">Deck audit + 1 revision session</p>
              <p className="mt-4 text-2xl">£60</p>
              <p className="text-xs text-gray-500 mt-1">Deck restructuring guidance + study habit coaching</p>
            </div>

            <div className="p-6 border rounded-2xl text-center">
              <h4 className="font-medium">Coach (recommended)</h4>
              <p className="text-sm text-gray-600 mt-2">4 weekly check-ins + plan updates</p>
              <p className="mt-4 text-2xl">£180</p>
              <p className="text-xs text-gray-500 mt-1">Best for exam preparation and long-term habit change</p>
            </div>
          </div>

          <p className="text-xs text-gray-500 mt-4">(Prices are example placeholders — adjust to suit your market and offering.)</p>
        </section>

        {/* Testimonials (placeholder) */}
        <section className="mt-12">
          <h3 className="text-2xl font-serif">Testimonials</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <blockquote className="p-6 border rounded-2xl text-gray-700">“Chaleureux made Anki actually usable. My revision is calmer and far more productive.”<cite className="block mt-3 text-sm text-gray-500">— GCSE student</cite></blockquote>
            <blockquote className="p-6 border rounded-2xl text-gray-700">“Clear steps and friendly coaching — I improved my recall and cut my daily review time.”<cite className="block mt-3 text-sm text-gray-500">— A-Level student</cite></blockquote>
          </div>
        </section>

        {/* Contact / CTA */}
        <section id="contact" className="mt-12 bg-gray-50 p-8 rounded-2xl">
          <h3 className="text-2xl font-serif">Book a free consultation</h3>
          <p className="text-gray-600 mt-2">Ready to make Anki work for you? Schedule a 45‑minute Zoom session and we’ll map a clear plan together.</p>

          <form className="mt-6 grid gap-3 sm:grid-cols-2">
            <input aria-label="Full name" placeholder="Full name" className="p-3 border rounded-lg" />
            <input aria-label="Email" placeholder="Email" className="p-3 border rounded-lg" />
            <input aria-label="School / Year" placeholder="School / Year (e.g. Year 12)" className="p-3 border rounded-lg sm:col-span-2" />
            <textarea aria-label="Short goal summary" placeholder="Short goal summary or deck link" className="p-3 border rounded-lg sm:col-span-2 h-24" />

            <button type="button" className="sm:col-span-2 bg-black text-white py-3 rounded-lg">Request consult</button>
          </form>

          <p className="text-xs text-gray-500 mt-4">We respect student privacy. Zoom link and short pre-consult checklist are sent after booking.</p>
        </section>

        {/* Footer */}
        <footer className="mt-12 py-8 border-t text-sm text-gray-500">
          <div className="flex justify-between items-center">
            <div>
              <p>© {new Date().getFullYear()} Chaleureux</p>
              <p>Designed to make Anki warm, simple and effective.</p>
            </div>

            <div className="flex gap-6">
              <a href="#" className="hover:underline">Privacy</a>
              <a href="#" className="hover:underline">Terms</a>
              <a href="#" className="hover:underline">Contact</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
