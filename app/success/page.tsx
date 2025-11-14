import Navbar from "../components/Navbar";

export default function Success() {
  return (
    <main className="min-h-screen bg-[#0B0F19] text-white">
      <Navbar />
      <section className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="text-4xl font-bold mb-4 text-[#22D3EE]">Merci 🎉</h1>
        <p className="text-gray-300 mb-8">
          Votre paiement a bien été pris en compte. Bienvenue sur Timely Premium !
        </p>
        <a
          href="/"
          className="inline-block bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-black font-semibold py-3 px-6 rounded-lg hover:opacity-95 transition"
        >
          Retour à l’accueil
        </a>
      </section>
    </main>
  );
}
