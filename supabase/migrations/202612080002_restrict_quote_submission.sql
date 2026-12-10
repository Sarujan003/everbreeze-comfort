-- Quote submissions now go through the Edge Function, which persists the request
-- and sends both notification and confirmation emails using server-side secrets.
revoke execute on function public.submit_quote_request(text,text,text,text,text,text,text) from public, anon, authenticated;
grant execute on function public.submit_quote_request(text,text,text,text,text,text,text) to service_role;
