export function TripPlanner() {
  return (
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
          <a href="#features" className="flex min-h-16 items-center justify-center rounded-xl bg-[#d18b52] px-5 py-4 text-center font-semibold text-white hover:bg-[#bd7940]">
            Find my trip →
          </a>
        </div>
      </div>
    </section>
  );
}
