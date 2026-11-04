"use client";

import { useState } from "react";

export default function Home() {
  const [mensagem, setMensagem] = useState("");

  return (
    <>
      <h1>Clique no botão</h1>
      <button onClick={() => setMensagem("Eu amo vocês de montão s2")}>Botão</button>
      <p>{mensagem}</p>
    </>
  );
}
