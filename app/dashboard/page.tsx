import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";

export default function DashboardPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="text-3xl font-bold">My Dashboard</h1>
        <p className="mt-4">
          Sample trip: Jammu to Dehradun, 2 travellers, estimated budget ₹15,000.
        </p>
      </main>
      <Footer />
    </>
  );
}
