"use client";

export default function Tarifs() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0B0F19] to-[#0E1629] text-white">
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h1 className="text-5xl font-bold mb-4 text-[#22D3EE]">Tarifs</h1>
        <p className="text-gray-400 mb-12">
          Des formules simples pour relancer sans effort — choisissez celle qui vous correspond.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {/* 🔹 Starter */}
          <div className="bg-[#111827] rounded-2xl p-8 border border-[#1E293B]/50 shadow-lg hover:scale-105 transition-transform flex flex-col items-center">
            <h2 className="text-2xl font-semibold mb-2 text-[#22D3EE]">Starter</h2>
            <p className="text-gray-400 mb-6">19€ / mois</p>
            <ul className="text-gray-400 text-sm text-left space-y-2 mb-6">
              <li>✅ Relances automatiques basiques</li>
              <li>✅ Suivi client simplifié</li>
              <li>❌ Personnalisation IA avancée</li>
              <li>❌ Statistiques détaillées</li>
            </ul>
            <a
              href="https://timelyfr.lemonsqueezy.com/buy/efc7db44-xxxx-xxxx-xxxx-xxxxxxx" // 🔧 remplace par ton vrai lien Starter
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-block py-3 px-6 bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-black font-semibold rounded-lg hover:opacity-90 transition"
            >
              Choisir Starter
            </a>
          </div>

          {/* 🔹 Premium */}
          <div className="bg-[#0f1626] rounded-2xl p-8 border border-[#2563EB]/60 shadow-lg hover:scale-105 transition-transform flex flex-col items-center">
            <h2 className="text-2xl font-semibold mb-2 text-[#22D3EE]">Premium</h2>
            <p className="text-gray-400 mb-6">39€ / mois</p>
            <ul className="text-gray-400 text-sm text-left space-y-2 mb-6">
              <li>✅ Relances automatiques intelligentes</li>
              <li>✅ IA de personnalisation des messages</li>
              <li>✅ Statistiques avancées</li>
              <li>✅ Support prioritaire</li>
            </ul>
            <a
              href="https://timelyfr.lemonsqueezy.com/buy/5c51ecd8-7d5c-47ba-819f-5ffacd90921a"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-block py-3 px-6 bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-black font-semibold rounded-lg hover:opacity-90 transition"
            >
              Commencer maintenant
            </a>
          </div>

          {/* 🔹 Pro */}
          <div className="bg-[#111827] rounded-2xl p-8 border border-[#1E293B]/50 shadow-lg hover:scale-105 transition-transform flex flex-col items-center">
            <h2 className="text-2xl font-semibold mb-2 text-[#22D3EE]">Pro</h2>
            <p className="text-gray-400 mb-6">99€ / mois</p>
            <ul className="text-gray-400 text-sm text-left space-y-2 mb-6">
              <li>✅ Tout du plan Premium</li>
              <li>✅ Accès API et intégrations externes</li>
              <li>✅ Tableau de bord en temps réel</li>
              <li>✅ Accompagnement personnalisé</li>
            </ul>
            <button className="mt-auto py-3 px-6 bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-black font-semibold rounded-lg hover:opacity-90 transition">
              Nous contacter
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
