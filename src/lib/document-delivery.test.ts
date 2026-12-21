import { describe, expect, it, vi } from "vitest";
import { prepareAuditedDelivery } from "./document-delivery";

describe("entrega auditada de documentos", () => {
  it("registra os documentos preparados antes de entregá-los", async () => {
    const record = vi.fn().mockResolvedValue(true);
    const documents = [{ id: "pcp", html: "conteúdo autorizado" }];
    expect(await prepareAuditedDelivery(async () => documents, record)).toEqual(documents);
    expect(record).toHaveBeenCalledExactlyOnceWith(["pcp"]);
  });
  it("não entrega conteúdo se a autorização foi revogada ou o registro falhou", async () => {
    await expect(prepareAuditedDelivery(async () => [{ id: "pcp" }], async () => false)).rejects.toThrow();
  });
  it("não registra documentos que não foram preparados", async () => {
    const record = vi.fn();
    expect(await prepareAuditedDelivery(async () => [], record)).toEqual([]);
    expect(record).not.toHaveBeenCalled();
  });
  it("não entrega conteúdo se houver erro ao gravar", async () => {
    await expect(prepareAuditedDelivery(async () => [{ id: "pcp" }], async () => { throw new Error("indisponível"); })).rejects.toThrow("indisponível");
  });
});