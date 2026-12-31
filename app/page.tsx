import { DestinationCard, type Destination } from "./components/DestinationCard";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { TripPlanner } from "./components/TripPlanner";

const destinations: Destination[] = [
  { name: "Manali", country: "Himachal Pradesh", price: "₹5,500", emoji: "🏔️", color: "from-sky-100 to-blue-200" },
  { name: "Jaipur", country: "Rajasthan", price: "₹4,000", emoji: "🏰", color: "from-orange-100 to-amber-200" },
  { name: "Goa", country: "India", price: "₹7,000", emoji: "🏝️", color: "from-cyan-100 to-teal-200" },
  { name: "Srinagar", country: "Kashmir", price: "₹8,500", emoji: "🏞️", color: "from-emerald-100 to-green-200" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#24352d]">
      <Navbar />
      <Hero />
      <TripPlanner />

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
            <DestinationCard key={place.name} place={place} />
          ))}
        </div>
      </section>

      <Features />
      <Footer />
    </main>
  );
}
