import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  const url = Deno.env.get('SUPABASE_URL')!;
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const authHeader = req.headers.get('Authorization');
  if (!authHeader || !serviceKey) return Response.json({ error: 'Unauthorized' }, { status: 401, headers: cors });
  const admin = createClient(url, serviceKey, { auth: { persistSession: false } });
  const token = authHeader.replace(/^Bearer\s+/i, '');
  const { data: { user }, error: authError } = await admin.auth.getUser(token);
  if (authError || user?.app_metadata?.role !== 'admin') return Response.json({ error: 'Admin access required' }, { status: 403, headers: cors });

  try {
    const { action, settings } = await req.json();
    if (action === 'get') {
      const { data, error } = await admin.from('quote_email_settings').select('smtp_host,smtp_port,smtp_user,admin_email').eq('id', true).maybeSingle();
      if (error) throw error;
      return Response.json({ settings: data ?? {} }, { headers: cors });
    }
    if (action !== 'save') return Response.json({ error: 'Invalid action' }, { status: 400, headers: cors });
    const smtpHost = String(settings?.smtp_host ?? '').trim();
    const smtpPort = Number(settings?.smtp_port);
    const smtpUser = String(settings?.smtp_user ?? '').trim();
    const smtpPassword = String(settings?.smtp_password ?? '').replace(/\s/g, '');
    const adminEmail = String(settings?.admin_email ?? '').trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!smtpHost || smtpHost.length > 255 || !Number.isInteger(smtpPort) || smtpPort < 1 || smtpPort > 65535
      || !emailPattern.test(smtpUser) || !emailPattern.test(adminEmail) || !smtpPassword || smtpPassword.length > 256) {
      return Response.json({ error: 'Check the SMTP settings and email addresses.' }, { status: 400, headers: cors });
    }
    const { error } = await admin.from('quote_email_settings').upsert({ id: true, smtp_host: smtpHost, smtp_port: smtpPort, smtp_user: smtpUser, smtp_password: smtpPassword, admin_email: adminEmail, updated_at: new Date().toISOString() });
    if (error) throw error;
    return Response.json({ saved: true }, { headers: cors });
  } catch (error) {
    console.error('Admin email settings error:', error);
    return Response.json({ error: 'Could not process email settings.' }, { status: 500, headers: cors });
  }
});
