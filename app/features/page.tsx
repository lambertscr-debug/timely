"use client";

export default function Features() {
  return (
    <main className="min-h-screen bg-[#0B0F19] text-white">
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold mb-6 text-[#22D3EE]">
          Fonctionnalités clés
        </h1>
        <p className="text-gray-400 mb-16">
          Timely automatise votre gestion client grâce à une IA simple et efficace.
        </p>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* 🔹 Relances automatiques */}
          <div className="bg-[#111827] rounded-2xl p-8 border border-[#1E293B]/50 shadow-lg hover:scale-105 transition-transform flex flex-col items-center">
            <span className="text-4xl mb-4">🤖</span>
            <h2 className="text-xl font-semibold mb-2 text-[#22D3EE]">
              Relances automatiques
            </h2>
            <p className="text-gray-400 text-sm">
              L’IA envoie des messages personnalisés à vos clients pour vous faire gagner du temps.
            </p>
          </div>

          {/* 🔹 Suivi intelligent */}
          <div className="bg-[#111827] rounded-2xl p-8 border border-[#1E293B]/50 shadow-lg hover:scale-105 transition-transform flex flex-col items-center">
            <span className="text-4xl mb-4">📊</span>
            <h2 className="text-xl font-semibold mb-2 text-[#22D3EE]">
              Suivi intelligent
            </h2>
            <p className="text-gray-400 text-sm">
              Visualisez vos performances et les taux de réponse directement dans un tableau clair.
            </p>
          </div>

          {/* 🔹 Messages personnalisés */}
          <div className="bg-[#111827] rounded-2xl p-8 border border-[#1E293B]/50 shadow-lg hover:scale-105 transition-transform flex flex-col items-center">
            <span className="text-4xl mb-4">💬</span>
            <h2 className="text-xl font-semibold mb-2 text-[#22D3EE]">
              Messages personnalisés
            </h2>
            <p className="text-gray-400 text-sm">
              Chaque relance est adaptée au ton et au profil de votre client, automatiquement.
            </p>
          </div>

          {/* 🔹 Tableau de bord clair */}
          <div className="bg-[#111827] rounded-2xl p-8 border border-[#1E293B]/50 shadow-lg hover:scale-105 transition-transform flex flex-col items-center">
            <span className="text-4xl mb-4">📅</span>
            <h2 className="text-xl font-semibold mb-2 text-[#22D3EE]">
              Tableau de bord clair
            </h2>
            <p className="text-gray-400 text-sm">
              Gardez le contrôle total sur vos clients, vos relances et vos statistiques en un coup d’œil.
            </p>
          </div>
        </div>

        {/* CTA bas de page */}
        <div className="mt-20">
          <a
            href="/tarifs"
            className="inline-block py-3 px-8 bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-black font-semibold rounded-lg hover:opacity-90 transition"
          >
            Voir les offres
          </a>
        </div>
      </section>
    </main>
  );
}
