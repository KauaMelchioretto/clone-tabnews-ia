import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e os dados do banco", async () => {
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    expect(resposta.status).toBe(200);

    const corpo = await resposta.json();

    const atualizadoEm = new Date(corpo.updated_at).toISOString();
    expect(corpo.updated_at).toBe(atualizadoEm);
    expect(Math.abs(Date.now() - Date.parse(atualizadoEm))).toBeLessThan(
      60_000,
    );

    const banco = corpo.dependencies.database;
    expect(banco.version).toBe("19.0");
    expect(banco.max_connections).toBe(100);
    // A única conexão aberta é a da própria consulta
    expect(banco.opened_connections).toBe(1);
  });
});

describe("GET /api/v1/status sem expect", () => {
  test("só faz a requisição, sem conferir nada", async () => {
    await fetch(`${urlBase}/api/v1/status`);
  });
});
