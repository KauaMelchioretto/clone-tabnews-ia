import { Suspense } from "react";
import Confete from "./confete";

const TABNEWS_URL = "https://www.tabnews.com.br";

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      `${TABNEWS_URL}/api/v1/contents?strategy=new&per_page=1`,
      {
        // Revalida no máximo a cada 60s em vez de consultar a API a cada acesso
        next: { revalidate: 60 },
        // Evita que uma API lenta segure a renderização indefinidamente
        signal: AbortSignal.timeout(3000),
      },
    );
    if (!resposta.ok) return null;

    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isInteger(total) ? total : null;
  } catch {
    return null;
  }
}

async function TotalDeConteudos() {
  const total = await buscarTotalDeConteudos();

  if (total === null) {
    return "Não foi possível carregar o total de conteúdos publicados no TabNews.";
  }

  return (
    <>
      <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados no
      TabNews
    </>
  );
}

export default function Home() {
  return (
    <main>
      <Confete />
      <h1>Em Construção</h1>
      <p className="frase">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <p className="total">
        <Suspense fallback="Carregando o total de conteúdos publicados...">
          <TotalDeConteudos />
        </Suspense>
      </p>
      <a
        className="botao"
        href={TABNEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Visitar o TabNews
      </a>
    </main>
  );
}
