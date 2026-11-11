import Confete from "./confete";

const TABNEWS_URL = "https://www.tabnews.com.br";

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      `${TABNEWS_URL}/api/v1/contents?strategy=new&per_page=1`,
      { cache: "no-store" },
    );
    if (!resposta.ok) return null;

    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isInteger(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await buscarTotalDeConteudos();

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
        {total === null ? (
          "Não foi possível carregar o total de conteúdos publicados no TabNews."
        ) : (
          <>
            <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos
            publicados no TabNews
          </>
        )}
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
