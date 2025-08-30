"use client";

import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const res = await fetch("https://formspree.io/f/SEU_ENDPOINT", {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });

    if (res.ok) {
      setStatus("Mensagem enviada com sucesso!");
      form.reset();
    } else {
      setStatus("Ocorreu um erro. Tente novamente.");
    }
  };

  return (
    <section className="max-w-lg mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Entre em Contato</h2>

      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl shadow">
        <div>
          <label className="block text-left mb-1">Nome</label>
          <input type="text" name="name" required className="w-full border rounded p-2" />
        </div>

        <div>
          <label className="block text-left mb-1">Email</label>
          <input type="email" name="email" required className="w-full border rounded p-2" />
        </div>

        <div>
          <label className="block text-left mb-1">Mensagem</label>
          <textarea name="message" rows={5} required className="w-full border rounded p-2"></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Enviar
        </button>
      </form>

      {status && <p className="text-center mt-4">{status}</p>}
    </section>
  );
}
