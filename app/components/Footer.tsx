export function Footer() {
  return (
    <footer className="bg-[#20372b] px-6 py-10 text-white md:px-16">
      <div className="flex flex-col justify-between gap-5 md:flex-row">
        <div>
          <h2 className="text-2xl font-bold">Travel<span className="text-[#e9bd91]">Mate.</span></h2>
          <p className="mt-2 text-sm text-white/60">Plan better. Travel farther. Live more.</p>
        </div>
        <p className="text-sm text-white/60">© 2026 TravelMate. All rights reserved.</p>
      </div>
    </footer>
  );
}
