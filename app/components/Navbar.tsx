export function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-5 md:px-16">
      <a href="/" className="text-2xl font-bold tracking-tight">
        Travel<span className="text-[#d18b52]">Mate.</span>
      </a>
      <div className="hidden items-center gap-9 text-sm font-medium md:flex">
        <a href="/" className="text-[#d18b52]">Home</a>
        <a href="/#explore" className="hover:text-[#d18b52]">Explore</a>
        <a href="/about" className="hover:text-[#d18b52]">About</a>
        <a href="/#planner" className="hover:text-[#d18b52]">AI Planner</a><a href="/dashboard" className="hover:text-[#d18b52]">My Trips</a><a href="/login" className="hover:text-[#d18b52]">Login</a>
      </div>
      <a href="/#planner" className="rounded-full bg-[#294638] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1d3529] sm:px-6">
        Start Planning ↗
      </a>
    </nav>
  );
}
