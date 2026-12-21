import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { SECTORS } from "@/lib/sectors";
import { prepareAuditedDelivery } from "@/lib/document-delivery";
import { setResponseHeader } from "@tanstack/react-start/server";

export const getApprovedDocuments = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => z.object({ token: z.string().uuid() }).parse(data))
  .handler(async ({ data, context }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    const { data: rows, error } = await context.supabase.rpc("get_access_by_token", { _token: data.token });
    if (error || !rows?.length) return null;
    const row = rows[0];
    const allowed = SECTORS.filter((sector) => row.sectors_granted.includes(sector.id));
    const { RestrictedContent } = await import("@/lib/restricted-content.server");
    const { renderToStaticMarkup } = await import("react-dom/server");
    const documents = await prepareAuditedDelivery(
      async () => allowed.map((sector) => ({
        id: sector.id,
        title: sector.title,
        html: renderToStaticMarkup(RestrictedContent({ id: sector.id })),
      })),
      async (ids) => {
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data: recorded, error: recordError } = await supabaseAdmin.rpc("record_document_delivery", {
          _token: data.token,
          _user_id: context.userId,
          _documents: ids,
        });
        if (recordError) throw new Error("Não foi possível registrar a consulta autorizada.");
        return recorded === true;
      },
    );
    return {
      name: row.name,
      documents,
    };
  });