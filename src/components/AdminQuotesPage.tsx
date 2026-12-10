import { useEffect, useMemo, useState } from 'react';
import { Activity, AlertTriangle, ArrowDownUp, ArrowLeft, CalendarDays, Check, ChevronDown, Clock3, Inbox, LayoutDashboard, LogOut, Mail, Menu, Phone, RefreshCw, Search, Settings, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import type { Session } from '@supabase/supabase-js';
import { supabase, type QuoteRequest } from '../lib/supabase';

const statuses = ['new', 'in_progress', 'completed', 'archived'] as const;
type StatusFilter = 'all' | QuoteRequest['status'];
const statusLabels: Record<QuoteRequest['status'], string> = { new: 'New', in_progress: 'In progress', completed: 'Completed', archived: 'Archived' };

export function AdminQuotesPage({ page, onNavigate }: { page: 'overview' | 'requests' | 'settings'; onNavigate: (path: string) => void }) {
  const client = supabase;
  const [session, setSession] = useState<Session | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [search, setSearch] = useState('');
  const [sortNewest, setSortNewest] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [mailSettings, setMailSettings] = useState({ smtp_user: '', smtp_password: '', admin_email: '', smtp_host: 'smtp.gmail.com', smtp_port: '465' });
  const [settingsSaved, setSettingsSaved] = useState(false);

  useEffect(() => {
    if (!client) return;
    client.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = client.auth.onAuthStateChange((_event, nextSession) => setSession(nextSession));
    return () => data.subscription.unsubscribe();
  }, [client]);

  const loadQuotes = async () => {
    if (!client) return;
    setLoading(true); setMessage('');
    const { data, error } = await client.from('quote_requests').select('*').order('created_at', { ascending: false });
    if (error) setMessage(error.message); else setQuotes(data as QuoteRequest[]);
    setLoading(false);
  };

  useEffect(() => { if (session && page !== 'settings') void loadQuotes(); }, [session, page]);

  useEffect(() => {
    if (!session || page !== 'settings' || !client) return;
    client.functions.invoke('admin-email-settings', { body: { action: 'get' } }).then(({ data, error }) => {
      if (error) setMessage('Could not load email settings. Deploy the admin-email-settings function first.');
      else setMailSettings(s => ({ ...s, ...data.settings, smtp_password: '' }));
    });
  }, [session, page, client]);

  const signIn = async (event: React.FormEvent) => {
    event.preventDefault(); setMessage('');
    if (!client) return;
    const { error } = await client.auth.signInWithPassword({ email, password });
    if (error) setMessage(error.message);
  };

  const updateStatus = async (id: string, status: QuoteRequest['status']) => {
    if (!client) return;
    const { error } = await client.from('quote_requests').update({ status }).eq('id', id);
    if (error) setMessage(error.message); else { setMessage('Request status updated.'); void loadQuotes(); }
  };

  const saveMailSettings = async (event: React.FormEvent) => {
    event.preventDefault(); setMessage(''); setSettingsSaved(false);
    if (!client) return;
    const { error } = await client.functions.invoke('admin-email-settings', { body: { action: 'save', settings: mailSettings } });
    if (error) setMessage('Could not save settings. Check admin access and deploy the settings function.');
    else { setSettingsSaved(true); setMailSettings(s => ({ ...s, smtp_password: '' })); }
  };

  const loadMailSettings = async () => {
    if (!client) return;
    setMessage('');
    const { data, error } = await client.functions.invoke('admin-email-settings', { body: { action: 'get' } });
    if (error) { setMessage('Could not load email settings. Check the deployed settings function.'); return; }
    setMailSettings(s => ({ ...s, ...data.settings, smtp_password: '' }));
  };

  const filteredQuotes = useMemo(() => quotes
    .filter((q) => filter === 'all' || q.status === filter)
    .filter((q) => `${q.reference} ${q.name} ${q.organization ?? ''} ${q.email} ${q.phone} ${q.service}`.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => (new Date(a.created_at).getTime() - new Date(b.created_at).getTime()) * (sortNewest ? -1 : 1)),
  [quotes, filter, search, sortNewest]);

  const counts = useMemo(() => ({
    all: quotes.length,
    new: quotes.filter(q => q.status === 'new').length,
    in_progress: quotes.filter(q => q.status === 'in_progress').length,
    emergency: quotes.filter(q => q.urgency === 'emergency' && q.status !== 'completed' && q.status !== 'archived').length,
  }), [quotes]);

  if (!client) return <AdminShell><SetupMessage /></AdminShell>;

  if (!session) return <div className="admin-login min-h-screen"><div className="admin-login-aside"><div className="admin-brand"><img className="admin-logo-image" src="/assets/aistudio/Logo1_a19d334e.jpeg" alt="EverBreeze Comfort logo"/><span>EverBreeze Comfort</span></div><div className="admin-login-copy"><span className="admin-eyebrow">OPERATIONS PORTAL</span><h1>Good service starts with a clear picture.</h1><p>Keep every building request visible, organized, and moving forward.</p></div><span className="admin-login-foot">SECURE TEAM ACCESS · EBC</span></div><main className="admin-login-main"><div className="admin-login-card"><div className="admin-login-icon"><ShieldCheck size={24}/></div><span className="admin-eyebrow">TEAM SIGN IN</span><h2>Welcome back</h2><p className="admin-muted">Sign in to manage client quote requests.</p><form onSubmit={signIn} className="admin-form"><label>Email address<input required type="email" autoComplete="username" placeholder="you@company.com" value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Password<input required type="password" autoComplete="current-password" placeholder="Enter your password" value={password} onChange={e=>setPassword(e.target.value)}/></label><button className="admin-primary-button">Sign in to dashboard <span>→</span></button></form>{message&&<p role="alert" className="admin-alert">{message}</p>}<a href="/" className="admin-back-link"><ArrowLeft size={15}/> Back to website</a><p className="admin-login-security"><ShieldCheck size={14}/> Access is restricted to authorized administrators.</p></div></main></div>;

  return <div className="admin-app"><aside className={`admin-sidebar ${mobileNavOpen?'is-open':''}`}><a href="/" onClick={e=>{e.preventDefault();onNavigate('/')}} className="admin-brand"><img className="admin-logo-image" src="/assets/aistudio/Logo1_a19d334e.jpeg" alt="EverBreeze Comfort logo"/><span>EverBreeze Comfort</span></a><button className="admin-mobile-close" onClick={()=>setMobileNavOpen(false)} aria-label="Close navigation"><X/></button><div className="admin-workspace"><span className="admin-workspace-avatar">E</span><span><b>EverBreeze Comfort</b><small>Operations workspace</small></span><ChevronDown size={15}/></div><span className="admin-nav-label">WORKSPACE</span><nav className="admin-nav"><a href="/admin" onClick={e=>{e.preventDefault();onNavigate('/admin');setMobileNavOpen(false)}} className={page==='overview'?'active':''}><LayoutDashboard size={18}/> Overview</a><a href="/admin/quotes" onClick={e=>{e.preventDefault();onNavigate('/admin/quotes');setMobileNavOpen(false)}} className={page==='requests'?'active':''}><Inbox size={18}/> Quote requests <span>{counts.new}</span></a><a href="/admin/settings" onClick={e=>{e.preventDefault();onNavigate('/admin/settings');setMobileNavOpen(false)}} className={page==='settings'?'active':''}><Settings size={18}/> Email settings</a></nav><div className="admin-sidebar-bottom"><div className="admin-status-online"><span/> All systems operational</div><div className="admin-user"><span className="admin-user-avatar">{(session.user.email?.[0] ?? 'A').toUpperCase()}</span><span><b>{session.user.email}</b><small>Administrator</small></span><button title="Sign out" onClick={()=>void client.auth.signOut()}><LogOut size={17}/></button></div></div></aside>

    {mobileNavOpen&&<button className="admin-mobile-overlay" aria-label="Close navigation" onClick={()=>setMobileNavOpen(false)}/>}
    <main className="admin-main" id="overview"><header className="admin-topbar"><button className="admin-mobile-menu" aria-label="Open navigation" onClick={()=>setMobileNavOpen(true)}><Menu/></button><div className="admin-breadcrumb">Workspace <span>/</span> <b>{page==='overview'?'Overview':page==='settings'?'Email settings':'Quote requests'}</b></div><div className="admin-top-actions"><span className="admin-top-date"><CalendarDays size={15}/>{new Date().toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric',year:'numeric'})}</span><button title="Refresh requests" onClick={()=> page==='settings' ? void loadMailSettings() : void loadQuotes()} className={`admin-icon-button ${loading?'is-loading':''}`}><RefreshCw size={17}/></button><button onClick={()=>void client.auth.signOut()} className="admin-signout-top"><LogOut size={16}/> Sign out</button></div></header>
      <div className="admin-content"><div className="admin-page-heading"><div><div className="admin-eyebrow">SERVICE DESK</div><h1>{page==='overview'?'Operations overview':page==='settings'?'Email settings':'Quote requests'}</h1><p>{page==='overview'?'A live snapshot of incoming work and follow-up.':page==='settings'?'Configure where quote notifications are sent.':'Review incoming work and keep every client request on track.'}</p></div><button onClick={()=> page==='settings' ? void loadMailSettings() : void loadQuotes()} className="admin-refresh-button"><RefreshCw size={16} className={loading?'animate-spin':''}/> Refresh data</button></div>
        {page==='settings'&&<section className="admin-request-panel admin-email-settings"><div className="admin-panel-heading"><div><h2>Email notifications</h2><p>Configure the sender account used for client and admin notifications.</p></div></div><form onSubmit={saveMailSettings} className="admin-settings-form"><p className="admin-settings-demo-note"><ShieldCheck size={16}/> Demo configuration. The App Password is stored server-side and never shown again after saving. Use a dedicated account and rotate the password when finished.</p><label>SMTP server<input required value={mailSettings.smtp_host} onChange={e=>setMailSettings(s=>({...s,smtp_host:e.target.value}))}/></label><label>SMTP port<input required inputMode="numeric" value={mailSettings.smtp_port} onChange={e=>setMailSettings(s=>({...s,smtp_port:e.target.value}))}/></label><label>Sender email<input required type="email" value={mailSettings.smtp_user} onChange={e=>setMailSettings(s=>({...s,smtp_user:e.target.value}))} placeholder="youraddress@gmail.com"/></label><label>Google App Password<input required type="password" autoComplete="new-password" value={mailSettings.smtp_password} onChange={e=>setMailSettings(s=>({...s,smtp_password:e.target.value}))} placeholder="Enter app password"/></label><label>Admin notification email<input required type="email" value={mailSettings.admin_email} onChange={e=>setMailSettings(s=>({...s,admin_email:e.target.value}))} placeholder="Where quote alerts should go"/></label><button className="admin-primary-button">Save email settings</button>{settingsSaved&&<p role="status" className="admin-settings-success"><Check size={16}/> Email settings saved.</p>}{message&&<p role="alert" className="admin-alert">{message}</p>}</form></section>}
        {page==='overview'&&<section className="admin-metrics" aria-label="Request overview"><Metric icon={<Inbox/>} label="Total requests" value={counts.all} note="All submissions" tone="navy"/><Metric icon={<Activity/>} label="Needs attention" value={counts.new} note="New requests" tone="teal"/><Metric icon={<Clock3/>} label="In progress" value={counts.in_progress} note="Being handled" tone="blue"/><Metric icon={<AlertTriangle/>} label="Urgent requests" value={counts.emergency} note="Priority dispatch" tone="amber"/></section>}
        {page==='overview'&&<section className="admin-request-panel admin-latest-panel"><div className="admin-panel-heading"><div><div className="admin-panel-title"><h2>Latest request</h2>{quotes[0]&&<span className="admin-total-pill">{quotes.length} total</span>}</div><p>The most recent client submission</p></div><button className="admin-sort-button" onClick={()=>onNavigate('/admin/quotes')}>View all requests <span>→</span></button></div>{loading&&quotes.length===0?<div className="admin-empty"><RefreshCw className="animate-spin"/><b>Loading latest request</b></div>:quotes[0]?<RequestCard quote={quotes[0]} onStatusChange={updateStatus}/>:<div className="admin-empty"><Inbox size={30}/><b>No requests yet</b><span>New client submissions will appear here.</span></div>}<footer className="admin-list-footer"><span>Showing the newest submission</span></footer></section>}
        {page==='requests'&&<section className="admin-request-panel" id="requests"><div className="admin-panel-heading"><div><div className="admin-panel-title"><h2>All requests</h2><span className="admin-total-pill">{filteredQuotes.length}</span></div><p>Client submissions and current follow-up status</p></div><button className="admin-sort-button" onClick={()=>setSortNewest(v=>!v)}><ArrowDownUp size={15}/>{sortNewest?'Newest first':'Oldest first'}</button></div>
          <div className="admin-toolbar"><div className="admin-search"><Search size={17}/><input aria-label="Search requests" placeholder="Search name, company, email or service…" value={search} onChange={e=>setSearch(e.target.value)}/>{search&&<button onClick={()=>setSearch('')} aria-label="Clear search"><X size={15}/></button>}</div><div className="admin-filter-wrap"><SlidersHorizontal size={16}/><label htmlFor="request-status-filter">Filter:</label><select id="request-status-filter" value={filter} onChange={e=>setFilter(e.target.value as StatusFilter)}><option value="all">All requests</option>{statuses.map(s=><option key={s} value={s}>{statusLabels[s]}</option>)}</select></div></div>
          {message&&<div role="status" className={`admin-notice ${message.includes('updated')?'success':''}`}>{message.includes('updated')&&<Check size={16}/>} {message}</div>}
          <div className="admin-request-list">{loading&&quotes.length===0?<div className="admin-empty"><RefreshCw className="animate-spin"/><b>Loading requests</b><span>Getting the latest submissions…</span></div>:filteredQuotes.map(q=><RequestCard key={q.id} quote={q} onStatusChange={updateStatus}/>)}{!loading&&filteredQuotes.length===0&&<div className="admin-empty"><Inbox size={30}/><b>{quotes.length?'No matching requests':'No requests yet'}</b><span>{quotes.length?'Try changing your search or filters.':'New client submissions will appear here.'}</span>{(search||filter!=='all')&&<button onClick={()=>{setSearch('');setFilter('all')}}>Clear filters</button>}</div>}</div>
          <footer className="admin-list-footer"><span>Showing <b>{filteredQuotes.length}</b> of <b>{quotes.length}</b> requests</span></footer>
        </section>}<footer className="admin-footer">EverBreeze Comfort <span>·</span> Operations portal</footer>
      </div>
    </main>
  </div>;
}

function Metric({icon,label,value,note,tone}:{icon:React.ReactNode;label:string;value:number;note:string;tone:string}){return <article className="admin-metric"><span className={`admin-metric-icon ${tone}`}>{icon}</span><span className="admin-metric-label">{label}</span><strong>{value}</strong><span className="admin-metric-note">{note}</span></article>}

function RequestCard({quote,onStatusChange}:{quote:QuoteRequest;onStatusChange:(id:string,status:QuoteRequest['status'])=>void}){
  const date=new Date(quote.created_at);
  return <article className={`admin-request-card ${quote.urgency==='emergency'&&quote.status!=='completed'&&quote.status!=='archived'?'urgent':''}`}><div className="admin-request-card-top"><div className="admin-request-identity"><span className="admin-request-avatar">{quote.name.trim().split(/\s+/).slice(0,2).map(v=>v[0]?.toUpperCase()).join('')}</span><div><div className="admin-ref-line"><b>{quote.reference}</b>{quote.urgency==='emergency'&&<span className="admin-priority-badge"><AlertTriangle size={12}/> Urgent</span>}</div><h3>{quote.name}</h3><p>{quote.organization||'Individual client'}</p></div></div><div className="admin-request-control"><span className={`admin-status-badge ${quote.status}`}><i/>{statusLabels[quote.status]}</span><label className="admin-status-select-label" htmlFor={`status-${quote.id}`}>Update status</label><select id={`status-${quote.id}`} value={quote.status} onChange={e=>onStatusChange(quote.id,e.target.value as QuoteRequest['status'])}>{statuses.map(s=><option key={s} value={s}>{statusLabels[s]}</option>)}</select></div></div><div className="admin-request-meta"><span><Activity size={15}/><b>{quote.service}</b></span><a href={`mailto:${quote.email}`}><Mail size={15}/>{quote.email}</a><a href={`tel:${quote.phone}`}><Phone size={15}/>{quote.phone}</a><span className="admin-request-time"><CalendarDays size={15}/>{date.toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'})}<i/> {date.toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'})}</span></div>{quote.details&&<div className="admin-request-details"><span>CLIENT NOTES</span><p>{quote.details}</p></div>}</article>;
}

function SetupMessage(){return <div className="admin-setup-card"><span className="admin-login-icon"><ShieldCheck/></span><h1>Connect your Supabase project</h1><p>Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to your environment, then restart the app.</p></div>}
function AdminShell({children}:{children:React.ReactNode}){return <main className="admin-setup-shell">{children}</main>}


