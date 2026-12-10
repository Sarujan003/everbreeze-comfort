import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

type QuotePayload = {
  name?: string; organization?: string | null; email?: string; phone?: string;
  service?: string; urgency?: 'standard' | 'emergency'; details?: string | null;
};

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char] ?? char));

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (request.method !== 'POST') return Response.json({ error: 'Method not allowed' }, { status: 405, headers: corsHeaders });

  try {
    const payload = await request.json() as QuotePayload;
    const name = payload.name?.trim() ?? '';
    const organization = payload.organization?.trim() || '';
    const email = payload.email?.trim() ?? '';
    const phone = payload.phone?.trim() ?? '';
    const service = payload.service?.trim() ?? '';
    const urgency = payload.urgency;
    const details = payload.details?.trim() || '';

    if (!name || name.length > 120 || !email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      || !phone || phone.length > 40 || !service || service.length > 160
      || !['standard', 'emergency'].includes(urgency ?? '') || details.length > 5000) {
      return Response.json({ error: 'Please check the submitted quote details.' }, { status: 400, headers: corsHeaders });
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!supabaseUrl || !serviceRoleKey) {
      return Response.json({ error: 'Quote email service is not configured.' }, { status: 500, headers: corsHeaders });
    }

    const admin = createClient(supabaseUrl, serviceRoleKey, { auth: { persistSession: false } });
    const { data: mailSettings, error: settingsError } = await admin.from('quote_email_settings').select('*').eq('id', true).single();
    if (settingsError || !mailSettings) return Response.json({ error: 'Quote email service is not configured.' }, { status: 500, headers: corsHeaders });
    const { admin_email: adminEmail, smtp_host: smtpHost, smtp_port: smtpPort, smtp_user: smtpUser, smtp_password: smtpPassword } = mailSettings;
    const senderEmail = smtpUser;
    const senderName = 'EverBreeze Comfort';
    const { data: reference, error: insertError } = await admin.rpc('submit_quote_request', {
      p_name: name, p_organization: organization || null, p_email: email, p_phone: phone,
      p_service: service, p_urgency: urgency, p_details: details || null,
    });
    if (insertError || !reference) throw new Error('Unable to save the quote request.');

    const safe = {
      name: escapeHtml(name), organization: escapeHtml(organization || 'Not provided'), email: escapeHtml(email),
      phone: escapeHtml(phone), service: escapeHtml(service), urgency: urgency === 'emergency' ? 'Emergency dispatch' : 'Standard estimate',
      details: escapeHtml(details || 'No additional details provided.'), reference: escapeHtml(reference),
    };
    const requestHtml = `<h2>New quote request ${safe.reference}</h2><table cellpadding="7" cellspacing="0"><tr><td><b>Client</b></td><td>${safe.name}</td></tr><tr><td><b>Organization</b></td><td>${safe.organization}</td></tr><tr><td><b>Email</b></td><td>${safe.email}</td></tr><tr><td><b>Phone</b></td><td>${safe.phone}</td></tr><tr><td><b>Service</b></td><td>${safe.service}</td></tr><tr><td><b>Priority</b></td><td>${safe.urgency}</td></tr><tr><td><b>Details</b></td><td>${safe.details}</td></tr></table>`;
    const confirmationHtml = `<h2>We received your service request</h2><p>Hello ${safe.name},</p><p>Thank you for contacting EverBreeze Comfort. Your request has been received and our team will follow up with you.</p><p><b>Reference:</b> ${safe.reference}<br/><b>Service:</b> ${safe.service}<br/><b>Priority:</b> ${safe.urgency}</p><p>We have recorded your contact details and request. For an urgent emergency, please also call our dispatch line.</p><p>EverBreeze Comfort</p>`;

    const { SMTPClient } = await import('https://deno.land/x/denomailer@1.6.0/mod.ts');
    const mailer = new SMTPClient({ connection: { hostname: smtpHost, port: smtpPort, tls: smtpPort === 465, auth: { username: smtpUser, password: smtpPassword } } });
    try {
      await mailer.send({ from: `${senderName} <${senderEmail}>`, to: adminEmail, replyTo: email, subject: `New ${urgency === 'emergency' ? 'urgent ' : ''}quote request ${reference}`, content: `New quote request ${reference}. Client: ${name}; Email: ${email}; Phone: ${phone}; Service: ${service}; Priority: ${urgency}. Details: ${details || 'None provided.'}`, html: requestHtml });
      await mailer.send({ from: `${senderName} <${senderEmail}>`, to: email, replyTo: adminEmail, subject: `We received your request (${reference})`, content: `Hello ${name}, we received your ${service} request. Your reference is ${reference}. Our team will follow up with you.`, html: confirmationHtml });
    } finally {
      await mailer.close();
    }

    return Response.json({ reference }, { headers: corsHeaders });
  } catch (error) {
    console.error('Quote request processing failed:', error);
    return Response.json({ error: 'We could not complete your request. Please contact us directly.' }, { status: 500, headers: corsHeaders });
  }
});
