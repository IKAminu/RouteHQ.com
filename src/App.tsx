import { useEffect, useRef, useState } from 'react';

const nav = [['Platform', '#platform'], ['How it works', '#how-it-works'], ['Websites', '#websites'], ['Pricing', '#pricing'], ['Contact', '#contact']];
const capabilities = [
  ['01', 'Leads and customers', 'Capture enquiries, keep customer records together and give your team the context to follow up properly.', 'Every relationship starts with a clear record.'],
  ['02', 'Packages and bookings', 'Organise travel packages and bookings, with customer and journey details connected from the start.', 'The booking becomes the centre of the work.'],
  ['03', 'Payments and balances', 'Track deposits, amounts still owed, payment history and the financial position of each booking.', 'Know what has been paid and what remains.'],
  ['04', 'Supplier payments', 'Keep track of what your agency owes hotels, airlines and other service providers, separately from customer balances.', 'See both sides of the money.'],
  ['05', 'Traveller operations', 'Keep traveller details, documents and operational information attached to the booking they belong to.', 'The details behind every departure.'],
  ['06', 'Documents and notes', 'Keep important files, agency notes and follow-up tasks close to the customer and booking records.', 'The context stays with the work.'],
  ['07', 'Agency settings', 'Maintain your agency profile and workspace preferences in one place.', 'A workspace configured for your agency.'],
  ['08', 'Connected workflows', 'Bring website enquiries into RouteHQ so your team can move from first contact to follow-up without copying details by hand.', 'From website enquiry to team action.'],
];
const plans = [
  { name: 'Starter', price: '50,000', setup: '100,000', description: 'The essentials to organise your agency and its day-to-day work.', features: ['Core agency workspace', 'Leads and customer records', 'Packages and bookings', 'Payments and balances', 'Traveller operations', 'Standard onboarding'] },
  { name: 'Growth', price: '100,000', setup: '250,000', description: 'A connected agency presence, with your website and operations working together.', features: ['Everything in Starter', 'Connected agency website or redesign', 'Website enquiry integration', '₦50,000 one-time Meta Ads credit', 'Growth-focused onboarding'] },
  { name: 'Pro', price: '200,000', setup: '400,000', description: 'A broader setup for agencies with more operational requirements.', features: ['Everything in Growth', 'Supplier payment tracking', 'Agency notes and follow-up tasks', 'Expanded workspace configuration', '₦100,000 one-time Meta Ads credit'] },
];
function Arrow({ diagonal = false }: { diagonal?: boolean }) { return <span aria-hidden="true">{diagonal ? '↗' : '↗'.replace('↗', '↗')}</span>; }
function Logo({ light = false }: { light?: boolean }) { return <a href="#" aria-label="RouteHQ home" className={`inline-flex items-center gap-2.5 text-[25px] font-extrabold tracking-[-1.2px] ${light ? 'text-white' : 'text-[#22231f]'}`}><span aria-hidden="true" className="flex size-8 items-center justify-center rounded-[7px] bg-[#f47721] text-[24px] font-extrabold italic leading-none text-[#24241f]">r<span className="-ml-0.5 mt-2 text-sm">↗</span></span>route<span className="-ml-2 text-[#e76b1a]">hq</span><span className="-ml-1 self-start pt-1 text-[10px] tracking-normal">®</span></a>; }
function Button({ children, href = '#contact', dark = false, className = '' }: { children: React.ReactNode; href?: string; dark?: boolean; className?: string }) { return <a href={href} className={`inline-flex min-h-12 items-center justify-between gap-7 rounded-md px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${dark ? 'bg-[#262822] text-white hover:bg-[#41443a]' : 'bg-[#f47721] text-[#241b13] hover:bg-[#ff8b3d]'} ${className}`}>{children}<Arrow /></a>; }
function Label({ children, light = false }: { children: React.ReactNode; light?: boolean }) { return <p className={`mb-5 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[.16em] ${light ? 'text-[#d5d8c9]' : 'text-[#55594b]'}`}><span className="size-1.5 rounded-full bg-[#ef7829]" />{children}</p>; }

function Dashboard() {
  return <div className="overflow-hidden rounded-[8px] border border-[#d4d6ce] bg-[#f8f9f6] text-[#343a2e] shadow-2xl">
    <div className="flex h-8 items-center justify-between border-b border-[#e0e3db] bg-white px-4"><div className="flex gap-1.5">{['#e5a095', '#e4c27c', '#aabf92'].map(c => <span key={c} className="size-1.5 rounded-full" style={{ background: c }} />)}</div><span className="text-[10px] text-[#60685b]">RouteHQ · Workspace overview</span><span className="text-[10px]">↗</span></div>
    <div className="flex min-h-[365px]">
      <aside className="w-[145px] shrink-0 border-r border-[#e3e6dc] bg-[#f0f3eb] p-4"><div className="mb-7 text-lg font-extrabold tracking-tight">route<span className="text-[#dd6b20]">hq</span></div><div className="mb-5 border-b border-[#dbe0d2] pb-4 text-[10px] font-semibold">YOUR AGENCY WORKSPACE</div>{['Overview', 'Leads & customers', 'Packages', 'Bookings', 'Payments', 'Travellers', 'Documents'].map((item, i) => <div key={item} className={`mb-1 flex items-center gap-2 rounded px-2 py-2.5 text-[10px] ${i === 0 ? 'bg-[#dfe8d4] font-semibold' : ''}`}><span className="text-[#68745d]">{['◫', '♧', '◇', '▤', '▱', '♧', '▧'][i]}</span>{item}</div>)}<div className="mt-8 text-[9px] text-[#68745d]">One connected workspace.</div></aside>
      <div className="min-w-0 flex-1 p-5"><div className="mb-5 flex items-center justify-between"><div><p className="mb-1 text-[9px] text-[#69715e]">YOUR WORKSPACE, AT A GLANCE</p><h3 className="text-[19px] font-semibold tracking-tight">A clearer view of your agency.</h3></div><span className="rounded-full border border-[#dfe3d8] bg-white px-2 py-1 text-[9px]">Overview ↗</span></div>
        <div className="grid grid-cols-3 gap-2.5">{[['Enquiries', 'Capture & follow up', '↗'], ['Bookings', 'Plan & coordinate', '▤'], ['Payments', 'Track & reconcile', '₦']].map(([a,b,c]) => <div key={a} className="rounded border border-[#e0e4d9] bg-white p-3"><div className="mb-4 flex justify-between text-[10px]">{a}<span className="text-[#6b8057]">{c}</span></div><p className="text-[11px] font-semibold">{b}</p><div className="mt-3 h-1 rounded bg-[#e8edde]"><div className="h-1 w-2/3 rounded bg-[#8eaa73]" /></div></div>)}</div>
        <div className="mt-4 grid grid-cols-[1.55fr_1fr] gap-3"><div className="rounded border border-[#e0e4d9] bg-white p-3"><div className="mb-4 flex justify-between text-[11px] font-semibold"><span>Booking workflow</span><span>↗</span></div><div className="mb-1 grid grid-cols-[1.6fr_1fr_1fr] border-b border-[#ecefe5] pb-2 text-[8px] text-[#68725b]"><span>JOURNEY</span><span>DETAILS</span><span>STATUS</span></div>{[['Enquiry received', 'Customer record', 'New'], ['Booking confirmed', 'Travel details', 'In progress'], ['Ready for departure', 'Traveller details', 'Ready']].map(([a,b,c],i) => <div key={a} className="grid grid-cols-[1.6fr_1fr_1fr] items-center border-b border-[#eef0e9] py-3 text-[9px]"><span className="font-medium">{a}</span><span className="text-[#69725d]">{b}</span><span className={`w-fit rounded px-1.5 py-1 ${i === 1 ? 'bg-[#fff0d7] text-[#87581c]' : 'bg-[#e9efdf] text-[#4b6135]'}`}>{c}</span></div>)}</div><div className="rounded border border-[#e0e4d9] bg-white p-3"><p className="mb-4 text-[11px] font-semibold">The details, connected</p>{['Customer information', 'Travel documents', 'Payment history', 'Team notes'].map((x,i) => <div key={x} className="flex items-center gap-2 border-b border-[#eef0e9] py-2.5 text-[9px]"><span className="flex size-5 items-center justify-center rounded bg-[#eef2e6] text-[#5c7047]">{['♧','▧','₦','≡'][i]}</span>{x}<span className="ml-auto text-[#81916e]">✓</span></div>)}</div></div>
        <p className="mt-4 text-[9px] text-[#6b725f]">Illustrative interface · not a product screenshot</p>
      </div>
    </div>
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
    if (!root.current || !gsap || !ScrollTrigger || window.matchMedia('(max-width: 1023px), (prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const stage = root.current.querySelector('.story-stage');
    const context = gsap.context(() => {
      gsap.to(root.current, {
        '--progress': 1,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          pin: stage,
          start: 'top top+=84',
          end: '+=900',
          scrub: 1.15,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, root);
    return () => context.revert();
  }, []);
  return <section ref={root} className="product-story relative" aria-label="Introducing the RouteHQ workspace">
    <div className="story-stage relative mx-auto max-w-[1440px]">
      <div className="hero-copy relative z-10 px-6 pt-16 md:px-12 lg:absolute lg:left-0 lg:top-14 lg:w-[49%] lg:pt-0 xl:px-20">
        <Label>The operating system for travel agencies</Label>
        <h1 className="max-w-[600px] text-[52px] font-medium leading-[1.07] tracking-[-3px] md:text-[68px] xl:text-[76px]">Run your travel<br className="hidden xl:block" /> agency with<br className="hidden xl:block" /> <span className="relative inline-block text-[#68764e]">clarity.<svg viewBox="0 0 240 15" className="absolute -bottom-2 left-0 w-full" fill="none" aria-hidden="true"><path d="M3 11C65 1 160 1 235 7" stroke="#f47721" strokeWidth="3" strokeLinecap="round" /></svg></span></h1>
        <p className="mt-8 max-w-[370px] text-base leading-7 text-[#62665b]">One connected workspace for your customers, bookings, payments and operations.</p>
        <div className="mt-8 flex flex-wrap items-center gap-5"><Button>Book a demo</Button><a href="#platform" className="inline-flex min-h-12 items-center gap-3 text-sm font-semibold">Explore the platform <span aria-hidden="true">↓</span></a></div>
        <p className="mt-7 flex items-center gap-2 text-xs text-[#62665b]"><span className="text-base text-[#77865a]">✳</span>Built around the way travel agencies actually work.</p>
      </div>
      <div className="product-visual relative z-20 mx-5 my-12 lg:absolute lg:m-0"><div className="absolute -inset-x-6 -inset-y-12 -z-10 flex items-center justify-center overflow-hidden"><div className="aspect-square w-[83%] rounded-full bg-[#e9eddd]" /></div><ThreeAccent /><div className="monitor-screen relative"><Dashboard /><div className="monitor-chin flex h-8 items-center justify-center rounded-b-lg bg-[#343a31] text-[10px] font-bold tracking-wider text-[#cdd0c4]">routehq</div></div><div className="monitor-stand mx-auto h-16 w-24 bg-gradient-to-r from-[#a5a99f] via-[#e0e2d9] to-[#a9ada3]" /><div className="monitor-foot mx-auto h-2 w-44 rounded-[50%] bg-[#b8bcb0] shadow-lg" /></div>
      <div className="hero-bottom absolute bottom-7 left-0 hidden w-full items-center justify-between px-12 text-xs text-[#666b5e] lg:flex xl:px-20"><span className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-[#6f8053]" /> LESS FRICTION. MORE FORWARD.</span><span>Discover a clearer way to work <span className="ml-4">↓</span></span></div>
      <div className="showcase-copy relative z-10 px-6 pb-20 lg:absolute lg:right-[5%] lg:top-[170px] lg:w-[34%] lg:px-0 lg:pb-0">
        <Label>One workspace. The whole picture.</Label><h2 className="text-4xl font-medium leading-[1.12] tracking-[-1.8px] md:text-[48px]">Your whole operation.<br />In one clear view.</h2><p className="mt-6 text-base leading-7 text-[#62665b]">From the first enquiry to the final payment, keep your team, customers and bookings connected in one workspace built for travel agencies.</p><div className="mt-7 flex flex-wrap gap-2">{['Less switching', 'More visibility', 'Better handovers'].map(t => <span key={t} className="rounded border border-[#d8ddcc] px-3 py-2 text-xs text-[#505b42]">{t}</span>)}</div>
      </div>
    </div>
  </section>;
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState(0);
  const [plan, setPlan] = useState('A product walkthrough');
  const [prepared, setPrepared] = useState(false);
  useEffect(() => {
    if (!menu) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenu(false); };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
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
  return <div className="overflow-clip">
    <header className="sticky top-0 z-50 border-b border-[#dddcd1] bg-[#f8f7f1]/95 backdrop-blur-md"><div className="mx-auto flex h-[84px] max-w-[1440px] items-center justify-between gap-6 px-6 md:px-12 xl:px-20"><Logo /><nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">{nav.map(([text, href]) => <a key={href} href={href} className="py-3 text-sm text-[#515447] transition hover:text-[#bd4e08]">{text}</a>)}</nav><div className="hidden items-center gap-6 lg:flex"><a className="py-3 text-sm font-medium" href="mailto:hello@routehq.com?subject=RouteHQ%20login%20access" target="_blank" rel="noreferrer">Log in <Arrow /></a><Button dark>Book a demo</Button></div><button onClick={() => setMenu(!menu)} aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-nav" className="flex size-11 items-center justify-center rounded border border-[#d8d9ce] text-xl lg:hidden">{menu ? '×' : '☰'}</button></div>{menu && <nav id="mobile-nav" aria-label="Mobile navigation" className="border-t border-[#dddcd1] px-6 pb-6 lg:hidden">{[...nav, ['Log in', 'mailto:hello@routehq.com?subject=RouteHQ%20login%20access'], ['Book a demo', '#contact']].map(([text, href]) => <a key={text} onClick={() => setMenu(false)} href={href} className="block border-b border-[#e3e2d8] py-3 text-sm">{text} <span className="float-right">↗</span></a>)}</nav>}</header>
    <main>
      <ProductStory />
      <section id="platform" className="bg-[#252b24] px-6 py-24 text-[#f5f5ed] md:px-12 lg:py-28 xl:px-20"><div className="mx-auto max-w-[1280px]"><div className="reveal grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-24"><div><Label light>Built for the moving parts</Label><h2 className="max-w-[640px] text-4xl font-medium leading-[1.12] tracking-[-1.8px] md:text-[52px]">Everything in its place.<br /><span className="text-[#bdc9a9]">Nothing falling through.</span></h2></div><p className="self-end text-base leading-7 text-[#c4cbbd]">RouteHQ brings the moving parts of your travel business into one organised system. Your team gets the context it needs, and you get a clearer picture of what is happening.</p></div>
        <div className="reveal mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20"><div role="tablist" aria-label="Platform capabilities" className="border-t border-[#4b5145]">{capabilities.map(([n,title],i) => <button key={n} role="tab" id={`cap-${i}`} aria-selected={active === i} aria-controls="capability-panel" tabIndex={active === i ? 0 : -1} onClick={() => setActive(i)} onKeyDown={e => { if (['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(e.key)) { e.preventDefault(); const next = e.key === 'Home' ? 0 : e.key === 'End' ? capabilities.length - 1 : (active + (['ArrowUp','ArrowLeft'].includes(e.key) ? capabilities.length - 1 : 1)) % capabilities.length; setActive(next); document.getElementById(`cap-${next}`)?.focus(); } }} className={`flex min-h-[76px] w-full items-center gap-5 border-b border-[#4b5145] text-left transition ${active === i ? 'text-[#ffa25e]' : 'text-[#e0e4d8] hover:text-white'}`}><span className="text-xs text-[#b5bfaa]">{n}</span><span className="text-xl font-medium tracking-tight">{title}</span><span className="ml-auto text-xl">{active === i ? '↗' : '+'}</span></button>)}</div>
        <div id="capability-panel" role="tabpanel" aria-labelledby={`cap-${active}`} className="flex min-h-[420px] flex-col justify-between rounded-lg border border-[#525c48] bg-[#313a2c] p-7 md:p-10"><div className="flex justify-between text-xs uppercase tracking-widest text-[#c1ceb1]"><span>Connected by design</span><span>{capabilities[active][0]} / 08</span></div><div className="my-8 flex items-center justify-center gap-5" aria-hidden="true"><div className="grid size-20 place-items-center rounded-lg border border-[#657453] bg-[#3e4a35] text-3xl text-[#d5dfc8]">{['♧','◇','₦','↗','♧','▧','⚙','⌁'][active]}</div><span className="text-[#a1b38c]">·······</span><div className="grid size-20 place-items-center rounded-lg bg-[#f47721] text-4xl font-bold italic text-[#252b24]">r↗</div></div><div><h3 className="mb-4 text-2xl font-medium leading-tight tracking-tight">{capabilities[active][3]}</h3><p className="max-w-md text-sm leading-6 text-[#c7d0bd]">{capabilities[active][2]}</p></div></div></div>
      </div></section>
      <section id="how-it-works" className="px-6 py-24 md:px-12 lg:py-28 xl:px-20"><div className="reveal mx-auto max-w-[1280px]"><Label>A natural way forward</Label><div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"><h2 className="text-4xl font-medium tracking-[-2px] md:text-[52px]">From enquiry to departure.</h2><p className="max-w-[330px] text-base leading-7 text-[#62665b]">One connected process, with the information your team needs at every step.</p></div><div className="mt-16 grid gap-8 md:grid-cols-3">{[['Capture the enquiry', 'A visitor sends an enquiry through your agency website. The details enter RouteHQ as a lead your team can review and follow up.'], ['Build the booking', 'Convert the enquiry into a customer and booking, then connect the selected package, traveller details and required documents.'], ['Coordinate the journey', 'Track customer payments, outstanding balances, supplier obligations and the operational tasks leading up to departure.']].map(([title,desc],i) => <div key={title} className="relative border-t border-[#c9cebe] pt-8"><span className="absolute -top-[5px] left-0 size-2 rounded-full bg-[#ed7627]" /><p className="mb-8 font-mono text-sm text-[#6b745d]">0{i+1} <span className="float-right">→</span></p><h3 className="mb-3 text-xl font-semibold tracking-tight">{title}</h3><p className="max-w-[330px] text-sm leading-6 text-[#62665b]">{desc}</p></div>)}</div></div></section>
      <section id="websites" className="px-6 pb-24 md:px-12 xl:px-20"><div className="reveal mx-auto grid max-w-[1280px] items-center gap-12 rounded-lg bg-[#e9eddf] p-7 md:p-12 lg:grid-cols-2 lg:gap-20 lg:p-16"><div><Label>Connected from the first hello</Label><h2 className="text-4xl font-medium leading-[1.13] tracking-[-1.5px] md:text-[44px]">A website enquiry becomes work your team can act on.</h2><p className="mt-6 text-base leading-7 text-[#58624b]">A visitor submits an enquiry on your agency website. That enquiry is passed into your RouteHQ workspace, where your team can review the details, follow up, create a customer record and move the conversation towards a booking. The website starts the relationship. RouteHQ keeps the work moving.</p><a href="#contact" className="mt-7 inline-flex min-h-11 items-center gap-6 text-sm font-semibold">Let’s connect your agency <Arrow /></a><p className="mt-4 text-xs leading-5 text-[#59644c]">Website connections are scoped with your agency. Not all third-party platforms are automatically integrated.</p></div><div aria-label="Agency website to enquiry intake to RouteHQ workspace" className="relative py-4"><div className="ml-0 w-[80%] rounded-md border border-[#c7cebc] bg-[#fbfcf7] p-5 shadow-lg"><div className="mb-5 flex items-center justify-between border-b border-[#dfe4d6] pb-3 text-xs font-semibold"><span>YOUR AGENCY</span><span>Explore ↗</span></div><div className="mb-4 flex h-24 items-center justify-center overflow-hidden rounded bg-[#d7dfc9]"><svg viewBox="0 0 250 95" className="h-full w-full" aria-hidden="true"><circle cx="190" cy="25" r="14" fill="#edb26d" /><path d="M0 90 75 12 130 78 171 36 250 95" fill="#9aa983" /><path d="m75 12 20 25-20-7-14 10Z" fill="#f4f5ed" /><path d="m0 95 64-34 68 34" fill="#6c8059" /></svg></div><p className="text-lg font-medium tracking-tight">Their next journey starts here.</p><div className="mt-4 w-fit rounded bg-[#293625] px-3 py-2 text-[10px] text-white">Enquire about a trip ↗</div></div><div className="ml-[25%] h-12 border-l-2 border-dashed border-[#94a47d]" /><div className="ml-[12%] flex w-[72%] items-center gap-3 rounded border border-[#bbc7aa] bg-[#f8faf3] px-4 py-3 text-xs"><span className="size-2 rounded-full bg-[#ec7a2c]" />Enquiry captured in RouteHQ<span className="ml-auto text-[#667c4f]">✓</span></div><div className="ml-[64%] h-10 border-l-2 border-dashed border-[#94a47d]" /><div className="ml-[20%] flex items-center gap-4 rounded-md bg-[#2b3526] p-5 text-white"><span className="grid size-9 place-items-center rounded bg-[#f47721] text-xl font-bold italic text-[#20271b]">r↗</span><div><p className="text-sm font-semibold">RouteHQ workspace</p><p className="mt-1 text-xs text-[#c6d2ba]">Lead record ready for your team to review.</p></div><span className="ml-auto text-[#c5d5b3]">↗</span></div></div></div></section>
      <section id="product-views" className="px-6 pb-24 md:px-12 xl:px-20"><div className="reveal mx-auto max-w-[1280px]"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><Label>Inside the workspace</Label><h2 className="text-4xl font-medium tracking-[-1.8px] md:text-[46px]">A closer look at RouteHQ.</h2></div><p className="max-w-[360px] text-sm leading-6 text-[#62665b]">Product screens for the key parts of your agency workflow will appear here. These previews will use real RouteHQ screens, not invented interface mockups.</p></div><div className="mt-9 grid gap-4 md:grid-cols-3">{['Leads and customer records','Bookings and traveller operations','Payments and supplier obligations'].map((name,i) => <div key={name} className="product-preview relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-lg border border-[#d9ddcf] bg-[#eef0e7] p-5"><div className="preview-lines" aria-hidden="true"><span /><span /><span /><span /></div><div className="relative z-10 flex items-center justify-between"><span className="text-xs font-semibold uppercase tracking-wider text-[#647052]">Product view 0{i+1}</span><span className="text-[#e7782b]">↗</span></div><div className="relative z-10"><h3 className="text-lg font-semibold">{name}</h3><p className="mt-1 text-xs text-[#69715f]">Real product screenshot coming soon</p></div></div>)}</div></div></section>
      <section id="pricing" className="border-t border-[#dddfd2] px-6 py-24 md:px-12 xl:px-20"><div className="mx-auto max-w-[1280px]"><div className="reveal mx-auto max-w-[670px] text-center"><div className="flex justify-center"><Label>Simple plans. Strong foundations.</Label></div><h2 className="text-4xl font-medium leading-[1.12] tracking-[-2px] md:text-[52px]">A clear starting point<br />for better systems.</h2><p className="mt-6 text-base leading-7 text-[#62665b]">Choose a plan based on the level of support and capability your agency needs.</p></div><div className="reveal mt-14 grid gap-5 lg:grid-cols-3">{plans.map((p,i) => <article key={p.name} className={`relative flex flex-col rounded-lg border p-7 pt-9 ${i === 1 ? 'border-[#66774e] bg-[#edf0e5] shadow-[0_8px_30px_#343c2510]' : 'border-[#d7dacd] bg-[#fbfbf6]'}`}>{i === 1 && <span className="absolute -top-3 left-6 rounded bg-[#3c4a2e] px-3 py-1 text-xs font-semibold tracking-wide text-white">₦50K META ADS CREDIT</span>}<h3 className="text-xl font-semibold">{p.name}</h3><p className="mt-3 min-h-12 text-sm leading-6 text-[#62665b]">{p.description}</p><p className="mt-7 flex items-baseline gap-1"><span className="text-[38px] font-semibold tracking-[-1.5px]">₦{p.price}</span><span className="text-sm text-[#62665b]">/ month</span></p><p className="mt-2 text-sm text-[#5a624f]">+ ₦{p.setup} one-time setup</p><a href="#contact" onClick={() => { setPlan(`${p.name} plan`); setPrepared(false); }} className={`mt-7 flex min-h-12 items-center justify-between rounded px-4 text-sm font-semibold transition hover:-translate-y-0.5 ${i === 1 ? 'bg-[#f47721] text-[#241b13]' : 'border border-[#cdd2c1] hover:bg-[#e6eadc]'}`}>Enquire about {p.name}<Arrow /></a><div className="mt-8 border-t border-[#d3d9c7] pt-6"><p className="mb-5 text-xs font-semibold uppercase tracking-wider">What’s included</p><ul className="space-y-4">{p.features.map(f => <li key={f} className="flex gap-3 text-sm leading-5"><span className="text-[#667b4c]">✓</span>{f}</li>)}</ul></div></article>)}</div><p className="mx-auto mt-7 max-w-[850px] text-center text-xs leading-5 text-[#646b5b]">Pricing and plan scope should be confirmed with RouteHQ before purchase. Hosting, domain renewals, maintenance and usage-based services may be scoped separately.</p><div className="mt-10 flex flex-col items-center justify-center gap-3 text-sm sm:flex-row"><span className="text-[#62665b]">A larger team or a different way of working?</span><a href="#contact" onClick={() => setPlan('A custom plan')} className="inline-flex min-h-11 items-center gap-3 font-semibold underline decoration-[#aab49a] underline-offset-4">Let’s talk about a custom plan <Arrow /></a></div></div></section>
      <section id="contact" className="bg-[#e9eddf] px-6 py-24 md:px-12 xl:px-20"><div className="reveal mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-28"><div><Label>A clearer way forward</Label><h2 className="max-w-[560px] text-5xl font-medium leading-[1.08] tracking-[-2.5px] md:text-[64px]">Make room for<br />better work<span className="text-[#ef7829]">.</span></h2><p className="mt-6 text-base text-[#59634e]">Request a walkthrough of the RouteHQ workspace.</p><a href="mailto:hello@routehq.com" className="mt-10 inline-flex min-h-11 items-center gap-5 text-lg font-medium underline decoration-[#a1ad91] underline-offset-8">hello@routehq.com <Arrow /></a></div><form className="self-center" onSubmit={e => { e.preventDefault(); const data = new FormData(e.currentTarget); const subject = `RouteHQ demo request — ${plan}`; const body = `Hello RouteHQ,\n\nI'd like to discuss ${plan.toLowerCase()}.\n\nName: ${data.get('name')}\nAgency: ${data.get('agency')}\nEmail: ${data.get('email')}\n\nPlease get in touch to arrange a walkthrough.`; window.location.href = `mailto:hello@routehq.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; setPrepared(true); }}><div className="grid gap-5 sm:grid-cols-2">{[['name','Your name','text','Alex Morgan'],['agency','Agency name','text','Your travel agency'],['email','Work email','email','you@agency.com']].map(([id,label,type,placeholder]) => <label key={id} className={`block text-sm font-medium ${id === 'email' ? 'sm:col-span-2' : ''}`}>{label}<input name={id} type={type} placeholder={placeholder} required autoComplete={id === 'name' ? 'name' : id === 'agency' ? 'organization' : 'email'} className="mt-2 min-h-12 w-full rounded border border-[#bbc5ad] bg-[#f6f8f1] px-3 text-sm placeholder:text-[#6d7564]" /></label>)}</div><label className="mt-5 block text-sm font-medium">I’m interested in<select value={plan} onChange={e => { setPlan(e.target.value); setPrepared(false); }} className="mt-2 min-h-12 w-full rounded border border-[#bbc5ad] bg-[#f6f8f1] px-3 text-sm">{['A product walkthrough','Starter plan','Growth plan','Pro plan','A custom plan'].map(p => <option key={p}>{p}</option>)}</select></label><button type="submit" className="mt-6 flex min-h-12 w-full items-center justify-between rounded bg-[#f47721] px-5 text-sm font-semibold transition hover:bg-[#ff8b3d]">Book a demo <Arrow /></button><p className="mt-3 text-xs leading-5 text-[#59644d]">This opens a pre-filled email in your mail app. Nothing is submitted or stored on this website.</p>{prepared && <p role="status" className="mt-3 text-sm leading-6">Your email draft is ready. Send it from your mail app, or email <a className="underline" href="mailto:hello@routehq.com">hello@routehq.com</a> directly if your app didn’t open.</p>}</form></div></section>
    </main>
    <section id="privacy" className="bg-[#f8f7f1] px-6 py-16 md:px-12 xl:px-20"><div className="mx-auto max-w-[900px]"><Label>Website information</Label><h2 className="text-3xl font-medium tracking-tight">Privacy notice</h2><p className="mt-5 text-sm leading-7 text-[#62665b]">When you contact RouteHQ or request information about the service, we may use the details you provide to respond to your enquiry, discuss your agency’s requirements and manage our business relationship. We do not currently process payments or collect payment evidence through this website. Please do not send confidential customer, traveller or payment-card information through the enquiry form. We use reasonable measures to protect information and retain it only as needed for the purposes described. You may contact hello@routehq.com to ask about information you have provided or request a correction.</p><p className="mt-3 text-xs text-[#73796c]">This concise website notice is a working draft and should be reviewed for the final operating and data-processing arrangements before public launch.</p></div></section>
    <section id="terms" className="border-t border-[#e0e1d7] bg-[#f8f7f1] px-6 py-16 md:px-12 xl:px-20"><div className="mx-auto max-w-[900px]"><h2 className="text-3xl font-medium tracking-tight">Website terms</h2><p className="mt-5 text-sm leading-7 text-[#62665b]">Information on this website describes RouteHQ at a general level and is not a binding offer to provide a particular feature, integration or service. Plan scope, onboarding, website work, advertising credits, third-party costs and delivery timelines are confirmed directly with each agency before an agreement is made. Submitting an enquiry does not create an account, activate a subscription or grant access to the RouteHQ application. Access is subject to review and separate approval. Product features and pricing may be updated as the service develops.</p><p className="mt-3 text-xs text-[#73796c]">These working terms require legal review and a final service agreement before public launch.</p></div></section>
    <footer className="bg-[#252b24] px-6 pb-7 pt-16 text-[#e1e5d8] md:px-12 xl:px-20"><div className="mx-auto max-w-[1280px]"><div className="flex flex-col justify-between gap-10 lg:flex-row"><div><Logo light /><p className="mt-5 text-sm text-[#c0c8b6]">A clearer way to run your travel agency.</p></div><nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-12 gap-y-1 sm:grid-cols-3">{[...nav, ['Product views','#product-views'], ['Privacy','#privacy'], ['Terms','#terms'], ['Log in','mailto:hello@routehq.com?subject=RouteHQ%20login%20access'], ['Book a demo','#contact'], ['hello@routehq.com','mailto:hello@routehq.com']].map(([title,href]) => <a key={title} href={href} className="inline-flex min-h-11 items-center text-sm hover:text-[#ffa25e]">{title}</a>)}</nav></div><div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-[#4a5143] pt-6 text-xs text-[#bdc6b2]"><p>© {new Date().getFullYear()} RouteHQ. All rights reserved.</p><p>Built by Web4.</p></div></div></footer>
  </div>;
}
