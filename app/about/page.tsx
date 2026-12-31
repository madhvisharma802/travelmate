import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="text-3xl font-bold">About TravelMate</h1>
        <p className="mt-4">
          TravelMate helps you plan trips according to your budget and preferences.
        </p>
      </main>
      <Footer />
    </>
  );
}
