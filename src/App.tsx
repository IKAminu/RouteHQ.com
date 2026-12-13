import { useEffect, useRef, useState } from 'react';
import ChangelogPage from './Changelog';

const nav = [['Platform', '#platform'], ['How it works', '#how-it-works'], ['Websites', '#websites'], ['Pricing', '#pricing'], ['Contact', '#contact'], ['Changelog', '#/changelog']];
const capabilities = [
  ['leads', 'Leads & Customers', 'Capture inquiries automatically through your website or enter them manually. Follow up with people while keeping their records together, and convert them into customers as soon as they make their first payment. Attach their bookings and payments seamlessly, so no information gets lost.', 'Every person and their relationships tracked.'],
  ['packages', 'Packages & Bookings', "Attach bookings to customers and assign packages to those bookings, keeping every detail of the customer's journey together. Create packages, track changes and ensure your team always has the latest information.", 'The booking becomes the centre of the work.'],
  ['payments', 'Payments & Balances', 'Track deposits, amounts still owed, payment history and the financial position of each booking. See your net profit and outstanding payments in one place, and track every naira.', 'Know what has been paid and what remains.'],
  ['suppliers', 'Supplier Payments', 'Keep track of what your agency owes hotels, airlines and other service providers, separately from customer balances. See which payments have been made and which are still outstanding.', 'See both sides of the money.'],
  ['travellers', 'Travellers & Operations', 'Organise travellers by their respective travel groups while keeping traveller details, documents and operational information attached to the bookings they belong to. Track each group and keep upcoming departures in view.', 'Each traveller tracked, each departure noted.'],
  ['notes', 'Notes & Documents', 'Every booking and traveller has its own documents attached to it, while every lead has its interaction notes recorded alongside their profile. You also get a dedicated notes and reminders system for managing agency-wide tasks and keeping important information organised.', 'Keep context, notes and documents where you need them.'],
  ['documents', 'Automated Documents & Application Processing', 'Automatically generate a one-page application summary for every travel application or lead, with a clear Pending indicator when information, documents or payments are outstanding, helping your team identify incomplete applications and prompt qualified leads to continue. For completed applications, generate a comprehensive branded travel document with the customer’s full itinerary, travel summary and relevant details, carrying the agency name and logo.', 'Automated Documents & Application Processing'],
  ['flights', 'Live Flight Lookups', 'Access real-time flight information through your agency’s selected flight data provider or another integrated source. Provider connections will depend on the integrations selected by your agency.', 'Live Flight Lookups'],
  ['products', 'Additional Products & Services', 'Create, manage and sell standalone products such as visas, transport, tours and specialised travel assistance, then attach them to existing customer bookings.', 'Additional Products & Services'],
  ['integrations', 'Connect All Your Tools and Sources.', 'From your website to Meta Pixel for your ads and external booking platforms, connect your entire agency infrastructure in one place.', 'Connect All Your Tools and Sources.'],
  ['settings', 'Agency Settings', 'Maintain your agency profile and workspace preferences in one place.', 'A workspace configured for your agency.'],
];
const plans = [
  { name: 'Starter', price: '50,000', setup: '100,000', description: 'The essentials to organise your agency and its day-to-day work.', features: ['Core agency workspace', 'Leads and customer records', 'Packages and bookings', 'Payments and balances', 'Traveller operations', 'Notes and reminders', '1 account user', 'Standard onboarding'] },
  { name: 'Growth', price: '100,000', setup: '250,000', description: 'For growing agencies.', features: ['Everything in Starter', '+ Free agency website or redesign', 'Website inquiry integration', 'Meta Pixel integration', '+ Up to 5 team accounts included', 'Automated application summaries and branded completed booking documents', '+ ₦50,000 free done-for-you Meta ads credit'] },
  { name: 'Pro', price: '200,000', setup: '400,000', description: 'A broader setup for agencies with more operational requirements.', features: ['Everything in Growth', 'Affiliate system and performance tracking', 'Live flight lookups (flight information only)', 'Additional products management', 'Advanced integrations with travel-industry tools and data providers', 'Email automations for lead follow-ups and booking confirmations', 'Expanded 24/7 support', 'Basic dashboard customisation', '+ ₦100,000 one-time Meta Ads credit'] },
];
function Arrow({ direction = 'up-right' }: { direction?: 'up-right' | 'down' | 'right' }) {
  const paths = {
    'up-right': <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>,
    down: <><path d="M12 4v16" /><path d="m5 13 7 7 7-7" /></>,
    right: <><path d="M4 12h16" /><path d="m13 5 7 7-7 7" /></>,
  };
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[direction]}</svg>;
}
function CapabilityMark({ index }: { index: number }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const marks = [
    <><circle cx="9" cy="8" r="3" /><path d="M3.5 19c.5-3.1 2.3-4.7 5.5-4.7s5 1.6 5.5 4.7" /><path d="M16 7.5a3 3 0 0 1 0 5.8M17 15c2.1.5 3.3 1.8 3.7 4" /></>,
    <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16M8 14h3M8 17h7" /></>,
    <><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5c-.7-.8-1.8-1.2-3.2-1.2-1.7 0-2.8.8-2.8 2s1.1 1.8 2.8 2.1 2.8.9 2.8 2.2-1.2 2.2-3 2.2c-1.4 0-2.7-.5-3.5-1.5M12 5.5v13" /></>,
    <><path d="M4 17 10 11l4 3 6-8" /><path d="M14 6h6v6" /></>,
    <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
    <><path d="M5 4h9l5 5v11H5z" /><path d="M14 4v5h5M8 13h8M8 16h6" /></>,
    <><circle cx="12" cy="12" r="3" /><path d="M19 13.5a7 7 0 0 0 0-3l2-1.5-2-3.5-2.3 1a7 7 0 0 0-2.5-1.5L14 2h-4l-.3 3a7 7 0 0 0-2.5 1.5l-2.3-1-2 3.5 2 1.5a7 7 0 0 0 0 3l-2 1.5 2 3.5 2.3-1a7 7 0 0 0 2.5 1.5l.3 3h4l.3-3a7 7 0 0 0 2.5-1.5l2.3 1 2-3.5z" /></>,
    <><path d="M4 7h16M4 12h10M4 17h7" /><circle cx="18" cy="16" r="3" /></>,
  ];
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="size-7" {...common}>{marks[index]}</svg>;
}
function Logo({ light = false }: { light?: boolean }) { return <a href="#" aria-label="RouteHQ by Web7 home" className={`inline-flex items-center gap-2.5 ${light ? 'text-white' : 'text-[#22231f]'}`}><img src={`${import.meta.env.BASE_URL}routehq-logo.svg`} alt="" aria-hidden="true" className="size-[42px] shrink-0 self-center object-contain" /><span className="flex flex-col leading-none"><span className="text-[25px] font-extrabold tracking-[-1.2px]">Route<span className="text-[#f47721]">HQ</span><span className="ml-0.5 self-start text-[10px] align-top">®</span></span><span className={`mt-1 text-[9px] font-semibold tracking-[.12em] ${light ? 'text-[#c0c8b6]' : 'text-[#73796c]'}`}>BY WEB7</span></span></a>; }
function Button({ children, href = '#contact', dark = false, className = '' }: { children: React.ReactNode; href?: string; dark?: boolean; className?: string }) { return <a href={href} className={`inline-flex min-h-12 items-center justify-between gap-7 rounded-md px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${dark ? 'bg-[#262822] text-white hover:bg-[#41443a]' : 'bg-[#f47721] text-[#241b13] hover:bg-[#ff8b3d]'} ${className}`}>{children}<Arrow /></a>; }
function Label({ children, light = false }: { children: React.ReactNode; light?: boolean }) { return <p className={`mb-5 text-xs font-semibold uppercase tracking-[.16em] ${light ? 'text-[#d5d8c9]' : 'text-[#55594b]'}`}>{children}</p>; }

function Dashboard() {
  return <div className="overflow-hidden rounded-[8px] border border-[#d4d6ce] bg-[#f8f9f6] shadow-2xl">
    <img
      src={`${import.meta.env.BASE_URL}routehq-dashboard-demo.png`}
      alt="RouteHQ agency workspace dashboard showing the live product interface"
      className="block h-auto w-full"
      loading="eager"
      fetchPriority="high"
    />
  </div>;
}

function ThreeAccent() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const THREE = (window as typeof window & { THREE?: any }).THREE;
    if (!host.current || !THREE || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const node = host.current;
    let renderer: any;
    let frame = 0;
    let observer: ResizeObserver | undefined;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 8;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setClearColor(0x000000, 0);
      node.appendChild(renderer.domElement);
    } catch { return; }
    const group = new THREE.Group();
    scene.add(group);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.008, 8, 180),
      new THREE.MeshBasicMaterial({ color: 0x9aa982, transparent: true, opacity: 0.48 })
    );
    ring.rotation.x = 0.82;
    ring.rotation.y = -0.28;
    group.add(ring);
    const count = 95;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.1 + Math.random() * 1.15;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius * 0.72;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 1.5;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(geometry, new THREE.PointsMaterial({ color: 0xd18a54, size: 0.025, transparent: true, opacity: 0.7 }));
    group.add(particles);
    const resize = () => {
      const width = Math.max(1, node.clientWidth);
      const height = Math.max(1, node.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    observer = new ResizeObserver(resize);
    observer.observe(node);
    resize();
    const gsap = (window as typeof window & { gsap?: any }).gsap;
    const motion = gsap?.to(group.rotation, { z: Math.PI * 2, duration: 42, repeat: -1, ease: 'none' });
    const render = () => { renderer.render(scene, camera); frame = requestAnimationFrame(render); };
    render();
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      motion?.kill();
      geometry.dispose();
      particles.material.dispose();
      ring.geometry.dispose();
      ring.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  return <div ref={host} className="three-scene absolute -inset-[8%] -z-10 pointer-events-none" aria-hidden="true" />;
}

function ProductStory() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const w = window as typeof window & { gsap?: any; ScrollTrigger?: any };
    const gsap = w.gsap;
    const ScrollTrigger = w.ScrollTrigger;
    const section = root.current;
    if (!section || !gsap || !ScrollTrigger || window.matchMedia('(max-width: 1023px), (prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.to(section, {
        '--progress': 1,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: section.querySelector('.story-stage'),
          start: 'top top+=76',
          end: 'bottom bottom',
          pinSpacing: false,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, root);
    return () => context.revert();
  }, []);
  return <section ref={root} id="product-showcase" className="product-story relative" aria-label="RouteHQ introduction and workspace">
    <div className="story-stage mx-auto max-w-[1440px]">
      <div className="hero-copy absolute left-6 top-[13%] z-20 max-w-[620px] md:left-12 xl:left-20">
        <h1 className="max-w-[700px] text-[52px] font-medium leading-[1.07] tracking-[-3px] md:text-[68px] xl:text-[76px]">Run your travel<br className="hidden xl:block" /> agency with<br className="hidden xl:block" /> <span className="relative inline-block text-[#68764e]">clarity.<svg viewBox="0 0 240 15" className="absolute -bottom-2 left-0 w-full" fill="none" aria-hidden="true"><path d="M3 11C65 1 160 1 235 7" stroke="#f47721" strokeWidth="3" strokeLinecap="round" /></svg></span></h1>
        <p className="mt-8 max-w-[390px] text-base leading-7 text-[#62665b]">One connected workspace for tracking packages, bookings, customers and operations.</p>
        <div className="mt-8 flex flex-wrap items-center gap-5"><Button>Book a demo</Button><a href="#platform" className="inline-flex min-h-12 items-center gap-3 text-sm font-semibold">Explore the platform <Arrow direction="down" /></a></div>
      </div>
      <div className="product-visual absolute z-10">
        <div className="absolute -inset-x-6 -inset-y-12 -z-10 flex items-center justify-center overflow-hidden"><div className="aspect-square w-[83%] rounded-full bg-[#e9eddd]" /></div>
        <ThreeAccent />
        <div className="monitor-screen relative"><Dashboard /><div className="monitor-chin flex h-8 items-center justify-center rounded-b-lg bg-[#343a31] text-[10px] font-bold tracking-wider text-[#cdd0c4]">routehq</div></div>
        <div className="monitor-stand mx-auto h-16 w-24 bg-gradient-to-r from-[#a5a99f] via-[#e0e2d9] to-[#a9ada3]" />
        <div className="monitor-foot mx-auto h-2 w-44 rounded-[50%] bg-[#b8bcb0] shadow-lg" />
      </div>
      <div className="showcase-copy absolute right-6 top-[25%] z-20 max-w-[470px] md:right-12 xl:right-20">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[.16em] text-[#68764e]">THE ROUTEHQ WORKSPACE</p>
        <h2 className="text-4xl font-medium leading-[1.12] tracking-[-1.8px] md:text-[48px]">Your whole operation.<br />In one clear view.</h2>
        <p className="mt-6 text-base leading-7 text-[#62665b]">From the first enquiry to the final payment, keep your team, customers and bookings connected in one workspace built for travel agencies.</p>
        <div className="mt-7 flex flex-wrap gap-2">{['Operations', 'Bookings', 'Customers'].map(t => <span key={t} className="rounded border border-[#d8ddcc] px-3 py-2 text-xs text-[#505b42]">{t}</span>)}</div>
      </div>
    </div>
  </section>;
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [isChangelog, setIsChangelog] = useState(window.location.hash === '#/changelog');
  const [active, setActive] = useState<number | null>(0);
  const [plan, setPlan] = useState('Product Walkthrough');
  const [prepared, setPrepared] = useState(false);
  const checkoutSlug = new URLSearchParams(window.location.search).get('checkout');
  const checkoutPlan = plans.find(p => p.name.toLowerCase() === checkoutSlug) ?? null;
  const [paymentBusy, setPaymentBusy] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [paymentStatus, setPaymentStatus] = useState<null | 'checking' | 'scheduled' | 'attention' | 'error'>(null);
  const [paymentMessage, setPaymentMessage] = useState('');
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => { const updateRoute = () => setIsChangelog(window.location.hash === '#/changelog'); window.addEventListener('hashchange', updateRoute); return () => window.removeEventListener('hashchange', updateRoute); }, []);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('payment') !== 'return') return;
    const reference = params.get('reference');
    if (!reference) {
      setPaymentStatus('error');
      setPaymentMessage('We could not find your payment reference. Contact RouteHQ with your Paystack receipt.');
      return;
    }
    let active = true;
    setPaymentStatus('checking');
    fetch('https://viohesitrhrtkulcdnqk.supabase.co/functions/v1/routehq-payments?action=verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reference }),
    }).then(async response => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'We could not verify your payment yet.');
      if (!active) return;
      if (data.status === 'scheduled') {
        setPaymentStatus('scheduled');
        setPaymentMessage('Your setup payment is confirmed and your monthly subscription is scheduled. Your first monthly charge is due one month after your setup payment.');
        window.history.replaceState({}, document.title, window.location.pathname);
      } else if (data.status === 'paid_needs_billing_setup') {
        setPaymentStatus('attention');
        setPaymentMessage('Your setup payment succeeded, but recurring billing needs a manual check. Your payment has been recorded. RouteHQ will help complete the billing setup.');
        window.history.replaceState({}, document.title, window.location.pathname);
      } else {
        setPaymentStatus('checking');
        setPaymentMessage('Your payment is still being processed. Keep this page open and check again shortly. Do not start another payment.');
      }
    }).catch(error => {
      if (!active) return;
      setPaymentStatus('error');
      setPaymentMessage(error instanceof Error ? error.message : 'Payment verification failed. Keep your Paystack receipt.');
    });
    return () => { active = false; };
  }, []);
  useEffect(() => {
    if (!menu) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenu(false); };
    const closeOnOutside = (event: PointerEvent) => { if (!headerRef.current?.contains(event.target as Node)) setMenu(false); };
    const closeOnScroll = () => setMenu(false);
    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOnOutside);
    window.addEventListener('scroll', closeOnScroll, { passive: true });
    return () => { document.removeEventListener('keydown', closeOnEscape); document.removeEventListener('pointerdown', closeOnOutside); window.removeEventListener('scroll', closeOnScroll); };
  }, [menu]);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); observer.unobserve(e.target); } }), { threshold: .08 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const w = window as typeof window & { Lenis?: any; gsap?: any; ScrollTrigger?: any };
    if (!w.Lenis || !w.gsap || !w.ScrollTrigger || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new w.Lenis({ lerp: 0.085, smoothWheel: true, syncTouch: false });
    lenis.on('scroll', w.ScrollTrigger.update);
    const ticker = (time: number) => lenis.raf(time * 1000);
    w.gsap.ticker.add(ticker);
    w.gsap.ticker.lagSmoothing(0);
    return () => { w.gsap.ticker.remove(ticker); lenis.destroy(); };
  }, []);
  const startCheckout = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!checkoutPlan) return;
    setPaymentBusy(true);
    setPaymentError('');
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch('https://viohesitrhrtkulcdnqk.supabase.co/functions/v1/routehq-payments?action=initialize', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plan: checkoutPlan.name.toLowerCase(),
          name: String(form.get('customer_name') || ''),
          email: String(form.get('customer_email') || ''),
          agency: String(form.get('agency_name') || ''),
          phone: String(form.get('phone') || ''),
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.authorization_url) throw new Error(data.error || 'We could not start your payment.');
      window.location.assign(data.authorization_url);
    } catch (error) {
      setPaymentError(error instanceof Error ? error.message : 'We could not start your payment.');
      setPaymentBusy(false);
    }
  };
  if (isChangelog) return <ChangelogPage />;
  if (paymentStatus) return <main className="grid min-h-screen place-items-center bg-[#f8f7f1] px-6 py-16 text-[#252b24]">
    <section className="w-full max-w-[620px] rounded-xl border border-[#d7dacd] bg-white p-8 shadow-sm md:p-12">
      <Logo />
      <p className="mt-12 text-xs font-semibold uppercase tracking-[.16em] text-[#68764e]">ROUTEHQ PAYMENT</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">{paymentStatus === 'checking' ? 'Confirming your payment' : paymentStatus === 'scheduled' ? 'Payment confirmed' : paymentStatus === 'attention' ? 'Setup payment received' : 'Payment status needs attention'}</h1>
      <p className="mt-5 text-sm leading-7 text-[#62665b]">{paymentMessage}</p>
      {paymentStatus === 'checking' && <button onClick={() => window.location.reload()} className="mt-8 rounded bg-[#262822] px-5 py-3 text-sm font-semibold text-white">Refresh payment status</button>}
      {(paymentStatus === 'scheduled' || paymentStatus === 'attention') && <div className="mt-8 rounded-lg bg-[#eef0e7] p-5">
        <p className="text-sm font-semibold">Next step: submit your RouteHQ application</p>
        <p className="mt-2 text-sm leading-6 text-[#62665b]">Create your account in the RouteHQ app and submit your agency application. Our team will review the payment and application before granting workspace access.</p>
        <a href="https://app.routehq.cc.cd" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-12 items-center justify-between gap-6 rounded bg-[#f47721] px-5 text-sm font-semibold text-[#241b13]">Continue to RouteHQ <Arrow /></a>
      </div>}
      {paymentStatus === 'error' && <p className="mt-8 text-sm leading-6">Do not pay again until you have checked your Paystack transaction history. Keep your payment reference or receipt and contact <a className="underline" href="mailto:hello@routehq.com">RouteHQ support</a>.</p>}
      <a href="/" className="mt-8 inline-flex text-sm font-medium text-[#68764e]">Return to RouteHQ website</a>
    </section>
  </main>;
  if (checkoutPlan) return <main className="min-h-screen bg-[#f8f7f1] px-5 py-8 text-[#252b24] sm:px-8 sm:py-12">
    <div className="mx-auto flex w-full max-w-[1120px] items-center justify-between">
      <Logo />
      <a href="/#pricing" className="inline-flex items-center gap-2 text-sm font-medium text-[#62665b] transition hover:text-[#252b24]"><span aria-hidden="true">←</span> Back to plans</a>
    </div>
    <div className="mx-auto grid max-w-[1000px] gap-12 pb-16 pt-12 md:grid-cols-[1fr_430px] md:items-start md:gap-16 md:pt-20">
      <section className="pt-2">
        <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#68764e]">ROUTEHQ · GET STARTED</p>
        <h1 className="mt-5 max-w-[520px] text-4xl font-medium leading-[1.08] tracking-[-2px] sm:text-5xl">Your agency, <span className="text-[#68764e]">better organised.</span></h1>
        <p className="mt-6 max-w-[470px] text-base leading-7 text-[#62665b]">Start with the {checkoutPlan.name} workspace. Enter your details to continue to secure card checkout.</p>
        <div className="mt-10 border-t border-[#d9ddcf] pt-6">
          <p className="text-xs font-semibold uppercase tracking-[.14em] text-[#68764e]">What happens next</p>
          <ol className="mt-5 space-y-5">
            <li className="flex gap-4"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#e8ecdf] text-xs font-semibold text-[#536345]">1</span><span className="pt-1 text-sm leading-6 text-[#555b4e]">Pay the one-time setup fee by card.</span></li>
            <li className="flex gap-4"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#e8ecdf] text-xs font-semibold text-[#536345]">2</span><span className="pt-1 text-sm leading-6 text-[#555b4e]">Your monthly subscription begins one month after setup payment.</span></li>
            <li className="flex gap-4"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#e8ecdf] text-xs font-semibold text-[#536345]">3</span><span className="pt-1 text-sm leading-6 text-[#555b4e]">Create your account and submit your agency application for review.</span></li>
          </ol>
        </div>
        <p className="mt-9 max-w-[460px] text-xs leading-5 text-[#777b70]">Workspace access is granted after RouteHQ reviews your application. Payment does not automatically activate an account.</p>
      </section>
      <section className="rounded-xl border border-[#dce0d4] bg-white p-6 shadow-[0_12px_45px_#28301b0c] sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#68764e]">YOUR PLAN</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">{checkoutPlan.name}</h2>
        <p className="mt-1 text-sm text-[#73796c]">{checkoutPlan.description}</p>
        <div className="mt-6 rounded-lg bg-[#f0f2e9] p-5">
          <div className="flex items-baseline justify-between gap-3"><span className="text-sm text-[#62665b]">Due today</span><strong className="text-2xl tracking-tight">₦{checkoutPlan.setup}</strong></div>
          <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-[#d6dccb] pt-4"><span className="text-sm text-[#62665b]">Monthly, from next month</span><strong className="text-lg">₦{checkoutPlan.price}</strong></div>
        </div>
        <p className="mt-4 text-xs leading-5 text-[#777b70]">One-time setup fee today, then monthly billing from one month after successful setup payment. Card payment is required for recurring billing.</p>
        <form className="mt-7 space-y-4" onSubmit={startCheckout}>
          <label className="block text-sm font-medium">Full name<input name="customer_name" required autoComplete="name" maxLength={160} className="mt-2 min-h-12 w-full rounded-md border border-[#d5dacd] bg-[#fcfcf9] px-3 outline-none transition focus:border-[#7c8c66] focus:ring-2 focus:ring-[#7c8c66]/15" placeholder="Your full name" /></label>
          <label className="block text-sm font-medium">Work email<input name="customer_email" required type="email" autoComplete="email" maxLength={254} className="mt-2 min-h-12 w-full rounded-md border border-[#d5dacd] bg-[#fcfcf9] px-3 outline-none transition focus:border-[#7c8c66] focus:ring-2 focus:ring-[#7c8c66]/15" placeholder="you@agency.com" /></label>
          <label className="block text-sm font-medium">Agency name<input name="agency_name" maxLength={160} autoComplete="organization" className="mt-2 min-h-12 w-full rounded-md border border-[#d5dacd] bg-[#fcfcf9] px-3 outline-none transition focus:border-[#7c8c66] focus:ring-2 focus:ring-[#7c8c66]/15" placeholder="Your travel agency" /></label>
          <label className="block text-sm font-medium">Phone number <span className="font-normal text-[#777b70]">(optional)</span><input name="phone" type="tel" maxLength={40} autoComplete="tel" className="mt-2 min-h-12 w-full rounded-md border border-[#d5dacd] bg-[#fcfcf9] px-3 outline-none transition focus:border-[#7c8c66] focus:ring-2 focus:ring-[#7c8c66]/15" placeholder="+234..." /></label>
          {paymentError && <p role="alert" className="rounded-md bg-[#f9e7df] p-3 text-sm text-[#8b321c]">{paymentError}</p>}
          <button type="submit" disabled={paymentBusy} className="flex min-h-12 w-full items-center justify-between rounded-md bg-[#f47721] px-5 text-sm font-semibold text-[#241b13] transition hover:bg-[#ff8b3d] disabled:cursor-wait disabled:opacity-60">{paymentBusy ? 'Connecting to Paystack…' : 'Continue to secure payment'}<Arrow /></button>
        </form>
        <div className="mt-5 flex items-center justify-center gap-2 border-t border-[#eceee7] pt-5 text-xs text-[#777b70]"><span aria-hidden="true" className="text-[#68764e]">◈</span> Secure card checkout powered by Paystack</div>
        <p className="mt-2 text-center text-[11px] leading-5 text-[#92968d]">Your card details are entered on Paystack. RouteHQ does not receive or store your full card number.</p>
      </section>
    </div>
    <div className="mx-auto max-w-[1000px] border-t border-[#e1e3da] pt-5 text-center text-xs text-[#858a7d]">RouteHQ by Web7 · <a href="mailto:hello@routehq.com" className="underline underline-offset-2">Need help?</a></div>
  </main>;
  return <div className="min-w-0">
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-[#dddcd1] bg-[#f8f7f1]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-6 px-6 md:px-12 xl:px-20">
        <Logo />
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">{nav.map(([text, href]) => <a key={href} href={href} className="py-3 text-sm text-[#515447] transition hover:text-[#bd4e08]">{text}</a>)}</nav>
        <div className="hidden items-center gap-6 lg:flex"><a className="inline-flex items-center gap-2 py-3 text-sm font-medium" href="https://app.routehq.cc.cd" target="_blank" rel="noopener noreferrer">Login <Arrow /></a><Button dark>Book a demo</Button></div>
        <button onClick={() => setMenu(!menu)} aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-nav" className="flex size-11 items-center justify-center rounded border border-[#d8d9ce] text-xl lg:hidden">{menu ? '×' : '☰'}</button>
      </div>
      {menu && <nav id="mobile-nav" aria-label="Mobile navigation" className="border-t border-[#dddcd1] bg-[#f8f7f1] px-6 pb-6 lg:hidden">
        {nav.map(([text, href]) => <a key={href} onClick={() => setMenu(false)} href={href} className="block border-b border-[#e3e2d8] py-3 text-sm">{text}</a>)}
        <a href="https://app.routehq.cc.cd" target="_blank" rel="noopener noreferrer" onClick={() => setMenu(false)} className="flex min-h-12 items-center justify-between border-b border-[#e3e2d8] py-3 text-sm font-semibold">Login <Arrow /></a>
        <a href="#contact" onClick={() => setMenu(false)} className="mt-5 flex min-h-12 items-center justify-between rounded-md bg-[#262822] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#41443a]">Book a demo <Arrow /></a>
      </nav>}
    </header>
    <main>
      <ProductStory />
      <section id="platform" className="bg-[#252b24] px-6 py-24 text-[#f5f5ed] md:px-12 lg:py-28 xl:px-20"><div className="mx-auto max-w-[1280px]"><div className="reveal grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-24"><div><Label light>Built for your agency.</Label><h2 className="max-w-[640px] text-4xl font-medium leading-[1.12] tracking-[-1.8px] md:text-[52px]">Everything in its place.<br /><span className="text-[#bdc9a9]">Nothing falling through.</span></h2></div><p className="self-end text-base leading-7 text-[#c4cbbd]">RouteHQ brings the moving parts of your travel business into one organised system. Your team gets the context it needs, and you get a clearer picture of what is happening.</p></div>
        <div className="reveal mt-16 grid gap-3">
          {capabilities.map(([id,title,description,headline],i) => (
            <article key={id} className="overflow-hidden rounded-lg border border-[#4b5145] bg-[#2b322a]">
              <button type="button" id={`cap-${id}`} aria-expanded={active === i} aria-controls={`capability-panel-${id}`} onClick={() => setActive(active === i ? null : i)} className={`flex min-h-[88px] w-full items-center gap-5 px-5 py-5 text-left transition md:px-8 ${active === i ? 'text-[#ffa25e]' : 'text-[#e0e4d8] hover:text-white'}`}>
                <span className="min-w-0 flex-1 text-xl font-medium tracking-tight">{title}</span>
                <span className="hidden w-[20%] shrink-0 items-center justify-end text-[#bdc9a9] md:flex"><CapabilityMark index={i % 8} /></span>
                <span className="flex size-8 shrink-0 items-center justify-center">{active === i ? <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 12h14" /></svg> : <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>}</span>
              </button>
              {active === i && <div id={`capability-panel-${id}`} role="region" aria-labelledby={`cap-${id}`} className="border-t border-[#4b5145] px-5 pb-7 pt-6 md:px-8 md:pb-9"><h3 className="mb-3 max-w-3xl text-2xl font-medium leading-tight tracking-tight text-[#f5f5ed]">{headline}</h3><p className="max-w-3xl text-sm leading-7 text-[#c7d0bd]">{description}</p></div>}
            </article>
          ))}
        </div>
      </div></section>
      <section id="how-it-works" className="px-6 py-24 md:px-12 lg:py-28 xl:px-20"><div className="reveal mx-auto max-w-[1280px]"><div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"><h2 className="text-4xl font-medium tracking-[-2px] md:text-[52px]">From enquiry to departure.</h2><p className="max-w-[330px] text-base leading-7 text-[#62665b]">One connected process, with the information your team needs at every step.</p></div><div className="mt-16 grid gap-8 md:grid-cols-3">{[['Capture the enquiry', 'A visitor sends an enquiry through your agency website. The details enter RouteHQ as a lead your team can review and follow up.'], ['Build the booking', 'Convert the enquiry into a customer and booking, then connect the selected package, traveller details and required documents.'], ['Coordinate the journey', 'Track customer payments, outstanding balances, supplier obligations and the operational tasks leading up to departure.']].map(([title,desc],i) => <div key={title} className="relative border-t border-[#c9cebe] pt-8"><span className="absolute -top-[5px] left-0 size-2 rounded-full bg-[#ed7627]" /><p className="mb-8 font-mono text-sm text-[#6b745d]">0{i+1} <span className="float-right"><Arrow direction="right" /></span></p><h3 className="mb-3 text-xl font-semibold tracking-tight">{title}</h3><p className="max-w-[330px] text-sm leading-6 text-[#62665b]">{desc}</p></div>)}</div></div></section>
      <section id="websites" className="px-6 pb-24 md:px-12 xl:px-20"><div className="reveal mx-auto grid max-w-[1280px] items-center gap-12 rounded-lg bg-[#e9eddf] p-7 md:p-12 lg:grid-cols-2 lg:gap-20 lg:p-16"><div><Label>Connected from the first hello</Label><h2 className="text-4xl font-medium leading-[1.13] tracking-[-1.5px] md:text-[44px]">A website enquiry becomes work your team can act on.</h2><p className="mt-6 text-base leading-7 text-[#58624b]">A visitor submits an enquiry on your agency website. That enquiry is passed into your RouteHQ workspace, where your team can review the details, follow up, create a customer record and move the conversation towards a booking. The website starts the relationship. RouteHQ keeps the work moving.</p><a href="#contact" className="mt-7 inline-flex min-h-11 items-center gap-6 text-sm font-semibold">Let’s connect your agency <Arrow /></a><p className="mt-4 text-xs leading-5 text-[#59644c]">Website connections are handled by our team (Web7), where necessary in collaboration with your own developers or IT team.</p></div><div aria-label="Agency website to enquiry intake to RouteHQ workspace" className="relative py-4"><div className="ml-0 w-[80%] rounded-md border border-[#c7cebc] bg-[#fbfcf7] p-5 shadow-lg"><div className="mb-5 flex items-center justify-between border-b border-[#dfe4d6] pb-3 text-xs font-semibold"><span>YOUR AGENCY</span><span className="inline-flex items-center gap-1">Explore <Arrow /></span></div><div className="mb-4 flex h-24 items-center justify-center overflow-hidden rounded bg-[#d7dfc9]"><svg viewBox="0 0 250 95" className="h-full w-full" aria-hidden="true"><circle cx="190" cy="25" r="14" fill="#edb26d" /><path d="M0 90 75 12 130 78 171 36 250 95" fill="#9aa983" /><path d="m75 12 20 25-20-7-14 10Z" fill="#f4f5ed" /><path d="m0 95 64-34 68 34" fill="#6c8059" /></svg></div><p className="text-lg font-medium tracking-tight">Their next journey starts here.</p><div className="mt-4 w-fit rounded bg-[#293625] px-3 py-2 text-[10px] text-white">Enquire about a trip <Arrow /></div></div><div className="ml-[25%] h-12 border-l-2 border-dashed border-[#94a47d]" /><div className="ml-[12%] flex w-[72%] items-center gap-3 rounded border border-[#bbc7aa] bg-[#f8faf3] px-4 py-3 text-xs"><span className="size-2 rounded-full bg-[#ec7a2c]" />Enquiry captured in RouteHQ<span className="ml-auto text-[#667c4f]">✓</span></div><div className="ml-[64%] h-10 border-l-2 border-dashed border-[#94a47d]" /><div className="ml-[20%] flex items-center gap-4 rounded-md bg-[#2b3526] p-5 text-white"><span className="grid size-9 place-items-center rounded bg-[#293625]"><img src={`${import.meta.env.BASE_URL}routehq-logo.svg`} alt="RouteHQ" className="size-7 object-contain" /></span><div><p className="text-sm font-semibold">RouteHQ workspace</p><p className="mt-1 text-xs text-[#c6d2ba]">Lead record ready for your team to review.</p></div><span className="ml-auto text-[#c5d5b3]"><Arrow /></span></div></div></div></section>
      <section id="product-views" className="px-6 pb-24 md:px-12 xl:px-20"><div className="reveal mx-auto max-w-[1280px]"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><Label>Inside the workspace</Label><h2 className="text-4xl font-medium tracking-[-1.8px] md:text-[46px]">A closer look at RouteHQ.</h2></div></div><div className="mt-9 grid gap-4 md:grid-cols-3">{['Leads and customer records','Bookings and traveller operations','Payments and supplier obligations'].map((name,i) => <div key={name} className="product-preview relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-lg border border-[#d9ddcf] bg-[#eef0e7] p-5"><div className="preview-lines" aria-hidden="true"><span /><span /><span /><span /></div><div className="relative z-10 flex items-center justify-between"><span className="text-xs font-semibold uppercase tracking-wider text-[#647052]">Product view 0{i+1}</span><span className="text-[#e7782b]"><Arrow /></span></div><div className="relative z-10"><h3 className="text-lg font-semibold">{name}</h3><p className="mt-1 text-xs text-[#69715f]">Real product screenshot coming soon</p></div></div>)}</div></div></section>
      <section id="pricing" className="border-t border-[#dddfd2] px-6 py-24 md:px-12 xl:px-20"><div className="mx-auto max-w-[1280px]"><div className="reveal mx-auto max-w-[670px] text-center"><h2 className="text-4xl font-medium leading-[1.12] tracking-[-2px] md:text-[52px]">Pricing</h2></div><div className="reveal mt-14 grid gap-5 lg:grid-cols-3">{plans.map((p,i) => <article key={p.name} className={`relative isolate flex flex-col overflow-hidden rounded-lg p-7 pt-9 ${i === 1 ? 'bg-[#edf0e5] shadow-[0_8px_30px_#343c2510]' : 'bg-[#fbfbf6]'}`}><span aria-hidden="true" className={`pointer-events-none absolute inset-0 z-10 rounded-lg border ${i === 1 ? 'border-[#66774e]' : 'border-[#d7dacd]'}`} />{i === 1 && <><span className="absolute left-6 top-3 z-20 rounded bg-[#3c4a2e] px-3 py-1 text-xs font-semibold tracking-wide text-white">₦50K META ADS CREDIT</span><span className="popular-ribbon absolute -right-10 top-5 z-40 flex h-7 w-44 rotate-45 items-center justify-center bg-[#b64f24] text-[10px] font-bold leading-none tracking-[.12em] text-white"><span className="popular-ribbon-label">MOST POPULAR</span></span></>}<h3 className="text-xl font-semibold">{p.name}</h3><p className="mt-3 min-h-12 text-sm leading-6 text-[#62665b]">{p.description}</p><p className="mt-7 flex items-baseline gap-1"><span className="text-[38px] font-semibold tracking-[-1.5px]">₦{p.price}</span><span className="text-sm text-[#62665b]">/ month</span></p><p className="mt-2 text-sm text-[#5a624f]">₦{p.setup} one-time setup, paid today</p><p className="mt-1 text-xs leading-5 text-[#62665b]">First monthly payment of ₦{p.price} begins one month after setup. Card payment required.</p><a href={`/?checkout=${p.name.toLowerCase()}`} className={`mt-7 flex min-h-12 w-full items-center justify-between rounded px-4 text-sm font-semibold transition hover:-translate-y-0.5 ${i === 1 ? 'bg-[#f47721] text-[#241b13]' : 'border border-[#cdd2c1] hover:bg-[#e6eadc]'}`}>Get started now<Arrow /></a><div className="mt-8 border-t border-[#d3d9c7] pt-6"><p className="mb-5 text-xs font-semibold uppercase tracking-wider">What’s included</p><ul className="space-y-3">{p.features.map(f => <li key={f} className={`flex gap-3 rounded px-2 py-2 text-sm leading-5 ${f === '+ Free agency website or redesign' ? 'bg-[#3c4a2e] text-white' : 'text-[#292d24]'}`}><span className={f === '+ Free agency website or redesign' ? 'text-[#d7e2c8]' : 'text-[#667b4c]'}>✓</span><span>{f}</span></li>)}</ul></div></article>)}</div><a href="#contact" onClick={() => setPlan('Others')} className="reveal mx-auto mt-7 flex min-h-[76px] max-w-[1280px] items-center justify-between gap-5 rounded-lg border border-[#d7dacd] bg-[#eef0e7] px-6 py-5 transition hover:-translate-y-0.5 hover:border-[#9da98b] hover:bg-[#e7ebdf] md:px-9"><span><span className="block text-lg font-semibold tracking-tight">Need more than Pro?</span><span className="mt-1 block text-sm text-[#62665b]">For larger teams, complex operations and requirements beyond our standard plans.</span></span><span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold">Discuss an advanced plan <Arrow /></span></a></div></section>
      <section id="contact" className="bg-[#e9eddf] px-6 py-24 md:px-12 xl:px-20">
        <div className="reveal mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-28">
          <div><Label>Get in touch.</Label><h2 className="max-w-[560px] text-5xl font-medium leading-[1.08] tracking-[-2.5px] md:text-[64px]">Get in Touch<span className="text-[#ef7829]">.</span></h2><p className="mt-6 text-base text-[#59634e]">Request a walkthrough or tell us how we can help.</p></div>
          <form className="self-center" onSubmit={e => {
            e.preventDefault(); const data = new FormData(e.currentTarget);
            if (String(data.get('website') || '').trim()) return;
            const message = String(data.get('message') || '').trim();
            if (plan === 'Others' && !message) return;
            const subject = `RouteHQ enquiry — ${plan}`;
            const body = `Hello RouteHQ,\n\nI'd like to discuss ${plan.toLowerCase()}.\n\nName: ${data.get('name')}\nAgency: ${data.get('agency')}\nEmail: ${data.get('email')}${message ? `\n\nMessage:\n${message}` : ''}\n\nPlease get in touch.`;
            window.location.href = `mailto:hello@routehq.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; setPrepared(true);
          }}>
            <div className="grid gap-5 sm:grid-cols-2">
              { [['name','Your name','text','Alex Morgan'],['agency','Agency name','text','Your travel agency'],['email','Work email','email','you@agency.com']].map(([id,label,type,placeholder]) => <label key={id} className={`block text-sm font-medium ${id === 'email' ? 'sm:col-span-2' : ''}`}>{label}<input name={id} type={type} placeholder={placeholder} required autoComplete={id === 'name' ? 'name' : id === 'agency' ? 'organization' : 'email'} className="mt-2 min-h-12 w-full rounded border border-[#bbc5ad] bg-[#f6f8f1] px-3 text-sm placeholder:text-[#6d7564]" /></label>)}
            </div>
            <label className="mt-5 block text-sm font-medium">Interested in
              <select value={plan} onChange={e => { setPlan(e.target.value); setPrepared(false); }} className="mt-2 min-h-12 w-full rounded border border-[#bbc5ad] bg-[#f6f8f1] px-3 text-sm">{['Product Walkthrough','Starter Plan','Growth Plan','Pro Plan','Others'].map(p => <option key={p}>{p}</option>)}</select>
            </label>
            {plan === 'Others' && <label className="mt-5 block text-sm font-medium">Your message<textarea name="message" required rows={5} placeholder="Tell us what you need help with..." className="mt-2 w-full rounded border border-[#bbc5ad] bg-[#f6f8f1] px-3 py-3 text-sm placeholder:text-[#6d7564]" /></label>}
            <div aria-hidden="true" className="pointer-events-none absolute -left-[10000px] top-auto h-px w-px overflow-hidden"><label>Leave this field empty<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label></div>
            <button type="submit" className="mt-6 flex min-h-12 w-full items-center justify-between rounded bg-[#f47721] px-5 text-sm font-semibold transition hover:bg-[#ff8b3d]">{plan === 'Others' ? 'Send message' : 'Book a demo'} <Arrow /></button>
            <p className="mt-3 text-xs leading-5 text-[#59644d]">This opens a pre-filled email in your mail app. Nothing is submitted or stored on this website.</p>
            {prepared && <p role="status" className="mt-3 text-sm leading-6">Your email draft is ready. Send it from your mail app.</p>}
          </form>
        </div>
      </section>
    </main>
    <footer className="bg-[#252b24] px-6 pb-7 pt-16 text-[#e1e5d8] md:px-12 xl:px-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div><Logo light /><p className="mt-5 text-sm text-[#c0c8b6]">A clearer way to run your travel agency.</p></div>
          <nav aria-label="Services" className="flex flex-col gap-2"><h3 className="mb-2 text-xs font-semibold uppercase tracking-[.14em] text-[#bdc9a9]">Services</h3>{[['Platform','#platform'],['How It Works','#how-it-works'],['Website','#websites'],['Pricing','#pricing'],['Reviews','#reviews'],['FAQ','#faq']].map(([label,href]) => <a key={label} href={href} className="py-1 text-sm text-[#e1e5d8] hover:text-[#ffa25e]">{label}</a>)}</nav>
          <nav aria-label="Legal" className="flex flex-col gap-2"><h3 className="mb-2 text-xs font-semibold uppercase tracking-[.14em] text-[#bdc9a9]">Legal</h3><a href="https://www.web7digital.cc.cd/#/privacy-policy" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-1 text-sm hover:text-[#ffa25e]">Privacy Policy <Arrow /></a><a href="https://www.web7digital.cc.cd/#/terms-of-use" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-1 text-sm hover:text-[#ffa25e]">Terms of Use <Arrow /></a><a href="#contact" onClick={() => setPlan('Others')} className="py-1 text-sm hover:text-[#ffa25e]">Complaint</a><a href="#/changelog" className="py-1 text-sm hover:text-[#ffa25e]">Changelog</a></nav>
          <nav aria-label="Contact" className="flex flex-col gap-2"><h3 className="mb-2 text-xs font-semibold uppercase tracking-[.14em] text-[#bdc9a9]">Contact</h3><a href="https://web7digital.cc.cd" target="_blank" rel="noopener noreferrer" className="py-1 text-sm hover:text-[#ffa25e]">See Web7</a><a href="#contact" className="py-1 text-sm hover:text-[#ffa25e]">Book a Demo</a><a href="#contact" onClick={() => setPlan('Others')} className="py-1 text-sm hover:text-[#ffa25e]">Send a Message</a><a href="https://app.routehq.cc.cd" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-1 text-sm hover:text-[#ffa25e]">Login <Arrow /></a></nav>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-[#4a5143] pt-6 text-xs text-[#bdc6b2]"><p>© {new Date().getFullYear()} RouteHQ. All rights reserved.</p><p>Built by Web7.</p></div>
      </div>
    </footer>
  </div>;
}
