"use client";

export default function Home() {
  return (
    <main className="bg-[#0B0F19] text-white min-h-screen">
      <section className="flex flex-col items-center justify-center text-center py-32 px-4">
        <h1 className="text-5xl font-bold text-[#22D3EE] mb-6">
          L’IA qui n’oublie jamais vos clients.
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mb-8">
          Timely relance automatiquement vos clients avec des messages
          personnalisés grâce à l’intelligence artificielle.
        </p>
        <a
          href="/tarifs"
          className="bg-[#22D3EE] text-black px-8 py-4 rounded-xl text-lg font-semibold hover:bg-[#38E1FF] transition-colors"
        >
          Commencer maintenant
        </a>
      </section>
    </main>
  );
}
