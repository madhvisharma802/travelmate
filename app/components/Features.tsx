export function Features() {
  const features = [
    ["🤖", "AI Trip Planner", "Get personalised day-wise travel itineraries based on your interests."],
    ["💰", "Smart Budgeting", "Plan your expenses and keep your trip within budget."],
    ["🧭", "Discover Places", "Find destinations, attractions and experiences worth exploring."],
  ];

  return (
    <section id="features" className="bg-[#f0eee7] px-6 py-16 md:px-16">
      <div className="mx-auto max-w-6xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[2px] text-[#bd7940]">TRAVEL SMARTER</p>
        <h2 className="text-3xl font-bold md:text-4xl">Everything you need, in one place.</h2>
        <div className="mt-10 grid gap-6 text-left md:grid-cols-3">
          {features.map(([icon, title, description]) => (
            <article key={title} className="rounded-2xl bg-white p-7">
              <span className="text-4xl">{icon}</span>
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-gray-500">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
