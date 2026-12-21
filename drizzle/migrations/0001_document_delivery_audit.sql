CREATE TABLE public.document_access_logs (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 access_request_id uuid REFERENCES public.access_requests(id) ON DELETE SET NULL,
 user_id uuid NOT NULL,
 authorized_name text NOT NULL,
 document_id text NOT NULL,
 delivered_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.document_access_logs TO authenticated;
GRANT ALL ON public.document_access_logs TO service_role;
REVOKE ALL ON public.document_access_logs FROM anon;
ALTER TABLE public.document_access_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read document deliveries" ON public.document_access_logs FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));
CREATE INDEX document_access_logs_request_date_idx ON public.document_access_logs(access_request_id, delivered_at DESC);
CREATE INDEX document_access_logs_user_date_idx ON public.document_access_logs(user_id, delivered_at DESC);
CREATE INDEX document_access_logs_date_idx ON public.document_access_logs(delivered_at DESC, id DESC);
COMMENT ON TABLE public.document_access_logs IS 'Server-prepared deliveries, not proof of reading, printing or human identity. No retrospective records.';
CREATE FUNCTION public.record_document_delivery(_token uuid, _user_id uuid, _documents text[])
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE request_row public.access_requests%ROWTYPE;
BEGIN
 SELECT r.* INTO request_row FROM public.access_requests r
 JOIN auth.users u ON u.id = _user_id AND u.email_confirmed_at IS NOT NULL AND lower(u.email) = lower(r.email)
 WHERE r.token = _token AND r.status = 'approved' FOR SHARE OF r;
 IF NOT FOUND OR coalesce(cardinality(_documents), 0) = 0 OR NOT (_documents <@ request_row.sectors_granted) THEN RETURN false; END IF;
 INSERT INTO public.document_access_logs(access_request_id, user_id, authorized_name, document_id)
 SELECT request_row.id, _user_id, request_row.name, doc FROM (SELECT DISTINCT unnest(_documents) AS doc) d WHERE doc IS NOT NULL;
 RETURN true;
END;
$$;
REVOKE ALL ON FUNCTION public.record_document_delivery(uuid, uuid, text[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_document_delivery(uuid, uuid, text[]) TO service_role;