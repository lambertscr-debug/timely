"use client";

import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const res = await fetch("https://formspree.io/f/mblqggon", {
      method: "POST",
      body: data,
      headers: {
        Accept: "application/json",
      },
    });

    if (res.ok) {
      setStatus("✅ Message envoyé avec succès !");
      form.reset();
    } else {
      setStatus("❌ Erreur lors de l’envoi du message.");
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0B0F19] to-[#0E1629] text-white flex flex-col items-center justify-center px-6 py-20">
      <section className="w-full max-w-md bg-[#111827] p-8 rounded-2xl shadow-lg border border-[#1E293B]/50">
        <h1 className="text-4xl font-bold mb-4 text-center text-[#22D3EE]">
          Contact
        </h1>
        <p className="text-gray-400 text-center mb-8">
          Vous avez des questions ou besoin d’aide ? Envoyez-nous un message ci-dessous.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Votre nom"
            required
            className="w-full p-3 rounded-lg bg-[#0B0F19] border border-gray-700 text-white focus:outline-none focus:border-[#22D3EE]"
          />
          <input
            type="email"
            name="email"
            placeholder="votre@email.com"
            required
            className="w-full p-3 rounded-lg bg-[#0B0F19] border border-gray-700 text-white focus:outline-none focus:border-[#22D3EE]"
          />
          <textarea
            name="message"
            placeholder="Votre message..."
            rows={4}
            required
            className="w-full p-3 rounded-lg bg-[#0B0F19] border border-gray-700 text-white focus:outline-none focus:border-[#22D3EE]"
          ></textarea>
          <button
            type="submit"
            className="mt-4 py-3 px-6 bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-black font-semibold rounded-lg hover:opacity-90 transition"
          >
            Envoyer
          </button>
        </form>

        {status && <p className="text-center mt-4 text-gray-300">{status}</p>}
      </section>
    </main>
  );
}

