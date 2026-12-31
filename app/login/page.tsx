import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";

export default function LoginPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="text-3xl font-bold">Welcome Back</h1>
        <p className="mt-4">
          Log in to view your saved trips. The login form will be added later.
        </p>
      </main>
      <Footer />
    </>
  );
}
