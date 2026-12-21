/** A delivery is prepared by the server, not proof that a person read it. */
export async function prepareAuditedDelivery<T extends { id: string }>(
  prepare: () => Promise<T[]>,
  record: (ids: string[]) => Promise<boolean>,
): Promise<T[]> {
  const documents = await prepare();
  if (!documents.length) return [];
  if (!(await record(documents.map((document) => document.id)))) {
    throw new Error("Não foi possível registrar a consulta autorizada.");
  }
  return documents;
}