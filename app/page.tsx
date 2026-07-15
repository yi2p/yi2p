export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-7xl font-bold text-teal-400">
          YI2P
        </h1>

        <p className="mt-6 text-xl text-gray-300">
          Train Smarter. Progress Better.
        </p>

        <button className="mt-10 rounded-2xl bg-teal-500 px-8 py-4 text-lg font-semibold transition-all hover:bg-teal-400 hover:scale-105">
          Get Started
        </button>
      </div>
    </main>
  );
}