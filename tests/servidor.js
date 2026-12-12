import { spawn } from "node:child_process";
import { createServer } from "node:net";

const TEMPO_LIMITE_MS = 30_000;

// Pede ao sistema operacional uma porta livre (porta 0) e a libera em seguida
function obterPortaLivre() {
  return new Promise((resolver, rejeitar) => {
    const servidor = createServer();
    servidor.unref();
    servidor.once("error", rejeitar);
    servidor.listen(0, () => {
      const { port } = servidor.address();
      servidor.close(() => resolver(port));
    });
  });
}

async function aguardarServidor(URL_BASE) {
  const limite = Date.now() + TEMPO_LIMITE_MS;
  while (Date.now() < limite) {
    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }
  throw new Error(`Servidor não respondeu em ${URL_BASE} a tempo`);
}

export default async function setup({ provide }) {
  // `next start` roda em modo produção e não lê o .env.development sozinho
  process.loadEnvFile(".env.development");

  const PORTA = await obterPortaLivre();
  const URL_BASE = `http://localhost:${PORTA}`;

  const servidor = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-p", String(PORTA)],
    { stdio: "inherit" },
  );

  const encerrou = new Promise((resolver) => servidor.once("exit", resolver));

  try {
    await aguardarServidor(URL_BASE);
  } catch (erro) {
    servidor.kill();
    throw erro;
  }

  provide("urlBase", URL_BASE);

  // Teardown: desliga o servidor ao fim dos testes, mesmo se algum falhar
  return async () => {
    servidor.kill("SIGTERM");
    await encerrou;
  };
}
