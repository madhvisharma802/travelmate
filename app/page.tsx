const destinations = [
  { name: "Manali", country: "Himachal Pradesh", price: "₹5,500", emoji: "🏔️", color: "from-sky-100 to-blue-200" },
  { name: "Jaipur", country: "Rajasthan", price: "₹4,000", emoji: "🏰", color: "from-orange-100 to-amber-200" },
  { name: "Goa", country: "India", price: "₹7,000", emoji: "🏝️", color: "from-cyan-100 to-teal-200" },
  { name: "Srinagar", country: "Kashmir", price: "₹8,500", emoji: "🏞️", color: "from-emerald-100 to-green-200" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#24352d]">
      <nav className="flex items-center justify-between px-6 py-5 md:px-16">
        <a href="#" className="text-2xl font-bold tracking-tight">
          Travel<span className="text-[#d18b52]">Mate.</span>
        </a>
        <div className="hidden items-center gap-9 text-sm font-medium md:flex">
          <a href="#" className="text-[#d18b52]">Home</a>
          <a href="#explore" className="hover:text-[#d18b52]">Explore</a>
          <a href="#features" className="hover:text-[#d18b52]">About</a>
          <a href="#planner" className="hover:text-[#d18b52]">AI Planner</a>
        </div>
        <a href="#planner" className="rounded-full bg-[#294638] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1d3529]">
          Start Planning ↗
        </a>
      </nav>

      <section className="mx-4 overflow-hidden rounded-[28px] bg-[#294638] px-7 py-16 text-white md:mx-10 md:px-16 md:py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[3px] text-[#e9bd91]">
              YOUR JOURNEY, REIMAGINED
            </p>
            <h1 className="max-w-xl text-5xl font-bold leading-tight md:text-7xl">
              Explore the world, <span className="text-[#e9bd91]">your way.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-8 text-white/75">
              Discover new places, plan unforgettable journeys and make every trip count with your personal AI travel companion.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#planner" className="rounded-full bg-[#e9bd91] px-7 py-4 font-semibold text-[#294638]">
                Plan your trip →
              </a>
              <a href="#explore" className="rounded-full border border-white/40 px-7 py-4 font-semibold">
                Explore destinations
              </a>
            </div>
          </div>

          <div className="relative flex min-h-[310px] items-center justify-center rounded-3xl bg-gradient-to-br from-[#b9cbb9] via-[#8fae9c] to-[#d6b18b] p-8">
            <div className="text-center">
              <div className="text-8xl md:text-9xl">🏔️</div>
              <p className="mt-5 text-lg font-semibold text-[#294638]">The world is waiting.</p>
              <p className="text-sm text-[#294638]/75">Find your next adventure</p>
            </div>
            <div className="absolute bottom-5 left-5 rounded-2xl bg-white/90 px-4 py-3 text-sm text-[#294638] shadow-lg">
              ✨ Your next adventure starts here
            </div>
          </div>
        </div>
      </section>

      <section id="planner" className="relative z-10 mx-auto -mt-1 max-w-6xl px-5 py-10">
        <div className="rounded-3xl border border-[#e9e5dc] bg-white p-6 shadow-lg md:p-9">
          <h2 className="mb-6 text-xl font-bold">Where would you like to go?</h2>
          <div className="grid gap-4 md:grid-cols-4">
            <label className="rounded-xl bg-[#f6f5f0] p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Destination</span>
              <input placeholder="Where to?" className="mt-2 w-full bg-transparent text-sm outline-none" />
            </label>
            <label className="rounded-xl bg-[#f6f5f0] p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Travel dates</span>
              <input placeholder="Select dates" className="mt-2 w-full bg-transparent text-sm outline-none" />
            </label>
            <label className="rounded-xl bg-[#f6f5f0] p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Budget</span>
              <input placeholder="Your budget" className="mt-2 w-full bg-transparent text-sm outline-none" />
            </label>
            <a href="#features" className="flex items-center justify-center rounded-xl bg-[#d18b52] px-5 py-4 text-center font-semibold text-white hover:bg-[#bd7940]">
              Find my trip →
            </a>
          </div>
        </div>
      </section>

      <section id="explore" className="px-6 py-16 md:px-16">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[2px] text-[#bd7940]">INSPIRATION FOR YOU</p>
            <h2 className="text-3xl font-bold md:text-4xl">Popular destinations</h2>
            <p className="mt-3 text-sm text-gray-500">Places worth adding to your travel list.</p>
          </div>
          <a href="#planner" className="font-semibold text-[#bd7940]">View all destinations →</a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((place) => (
            <article key={place.name} className="overflow-hidden rounded-2xl border border-[#eae6de] bg-white transition hover:-translate-y-1 hover:shadow-xl">
              <div className={`flex h-48 items-center justify-center bg-gradient-to-br ${place.color}`}>
                <span className="text-7xl">{place.emoji}</span>
              </div>
              <div className="p-5">
                <p className="text-xs text-gray-500">{place.country}</p>
                <h3 className="mt-1 text-xl font-bold">{place.name}</h3>
                <div className="mt-5 flex items-center justify-between">
                  <p className="text-sm text-gray-500">Est. budget <strong className="text-[#294638]">{place.price}</strong></p>
                  <span className="text-[#bd7940]">↗</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="features" className="bg-[#f0eee7] px-6 py-16 md:px-16">
        <div className="mx-auto max-w-6xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[2px] text-[#bd7940]">TRAVEL SMARTER</p>
          <h2 className="text-3xl font-bold md:text-4xl">Everything you need, in one place.</h2>
          <div className="mt-10 grid gap-6 text-left md:grid-cols-3">
            {[
              ["🤖", "AI Trip Planner", "Get personalised day-wise travel itineraries based on your interests."],
              ["💰", "Smart Budgeting", "Plan your expenses and keep your trip within budget."],
              ["🧭", "Discover Places", "Find destinations, attractions and experiences worth exploring."],
            ].map(([icon, title, description]) => (
              <article key={title} className="rounded-2xl bg-white p-7">
                <span className="text-4xl">{icon}</span>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-500">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#20372b] px-6 py-10 text-white md:px-16">
        <div className="flex flex-col justify-between gap-5 md:flex-row">
          <div>
            <h2 className="text-2xl font-bold">Travel<span className="text-[#e9bd91]">Mate.</span></h2>
            <p className="mt-2 text-sm text-white/60">Plan better. Travel farther. Live more.</p>
          </div>
          <p className="text-sm text-white/60">© 2026 TravelMate. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
