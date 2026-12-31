export function Hero() {
  return (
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

        <div className="relative flex min-h-[310px] items-center justify-center rounded-3xl bg-gradient-to-br from-[#b9cbb9] via-[#8fae9c] to-[#d6b18b] px-8 pt-8 pb-24">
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
  );
}
