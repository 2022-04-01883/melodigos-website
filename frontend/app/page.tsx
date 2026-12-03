export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-bold text-primary">Welcome to Melodigos</h1>
      <p className="text-text-secondary">Less burden, more life.</p>
      <div className="flex gap-3">
        <button className="rounded-lg bg-secondary px-5 py-2 font-semibold text-white">
          Our services
        </button>
        <button className="rounded-lg bg-accent px-5 py-2 font-semibold text-primary">
          Request a service
        </button>
      </div>
    </main>
  );
}