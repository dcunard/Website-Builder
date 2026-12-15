import { useRef, useState } from 'react'
import { ArrowRight, Bot, Check, ChevronDown, Church, CircleEllipsis, Code2, HardHat, Menu, Quote, ShieldCheck, Sparkles, Utensils, X, Zap } from 'lucide-react'

const industries = [
  {
    name: 'Trades & field teams',
    icon: HardHat,
    heading: 'Help local customers find you and request a quote.',
    blurb: 'Show what jobs you take on, where you work, and photos of past projects. Make it easy for customers to call or ask for an estimate.',
  },
  {
    name: 'Restaurants',
    icon: Utensils,
    heading: 'Help more people discover your restaurant.',
    blurb: 'Build your presence around town and reach new diners online. A simple, mobile-friendly website makes it easy for locals and visitors to get a feel for your restaurant, find your hours, and plan a visit.',
  },
  {
    name: 'Professional services',
    icon: ShieldCheck,
    heading: 'Give potential clients a clear first step.',
    blurb: 'Explain who you help and what you offer, then make it easy for people to get in touch or ask for a consultation.',
  },
  {
    name: 'Local business',
    icon: Sparkles,
    heading: 'Make it easy for nearby customers to find you.',
    blurb: 'Put your products or services, hours, location, and contact details in one place so customers can find what they need and plan a visit.',
  },
  {
    name: 'Churches',
    icon: Church,
    heading: 'Help first-time visitors feel welcome before they arrive.',
    blurb: 'Make service times, directions, and what to expect on a first visit easy to find.',
  },
  { name: 'Other', icon: CircleEllipsis, blurb: 'Have something different in mind? We start with the problem, learn how you work, and build the right-sized solution.' },
]

const testimonials = [
  { quote: 'The website that Dylan made gives the gym a new presence with the community and visitors as technology pulls everyone online to find what they need. Communication is made easier through messaging, and most questions are answered within the website pictures and content. This was a game changer for a small business owner.', name: 'Ruth', role: 'Work It Out Fitness' },
  { quote: 'The Simple Software team is incredibly quick and responsive whenever we need a bug fixed or a website update. That fast turnaround has been huge for our business—it helps us keep clients informed and our website current.', name: 'Anonymous owner', role: 'Small business client' },
]

const services = [
  ['Websites that work', 'Fast, responsive sites designed to make a strong first impression and turn visitors into customers.', Code2, '01'],
  ['Apps built around you', 'Straightforward web apps, client portals, and internal tools shaped around how your team actually works.', Bot, '02'],
  ['Additional software services', 'Automation, estimators, dashboards, scheduling, integrations, and other practical upgrades when you need them.', Zap, '03'],
]

function App() {
  const [menu, setMenu] = useState(false)
  const [industry, setIndustry] = useState(0)
  const industryPanel = useRef(null)

  function selectIndustry(index) {
    setIndustry(index)
    if (!window.matchMedia('(width < 64rem)').matches) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    industryPanel.current?.scrollIntoView({
      block: 'start',
      behavior: reducedMotion ? 'instant' : 'smooth',
    })
  }
  const [formOpen, setFormOpen] = useState(false)
  const [estimateStatus, setEstimateStatus] = useState('idle')

  async function sendEstimate(event) {
    event.preventDefault()
    if (estimateStatus === 'sending') return

    const form = event.currentTarget
    const data = new FormData(form)
    data.set('name', data.get('from_name'))
    data.set('time', new Date().toISOString())
    data.set('service_id', 'service_a9m975v')
    data.set('template_id', 'template_jyfeuth')
    data.set('user_id', 'wbyYuDR-9rrCbaV5J')

    setEstimateStatus('sending')
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send-form', {
        method: 'POST',
        body: data,
      })
      if (!response.ok) throw new Error('EmailJS rejected the request')

      form.reset()
      setEstimateStatus('sent')
    } catch {
      setEstimateStatus('error')
    }
  }

  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenu(false) }

  return <div className="min-h-screen bg-[#f5f2e9] text-[#132a24]">
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#183c32]/10 bg-[#f5f2e9]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <button onClick={() => scrollTo('top')} className="flex items-center gap-3" aria-label="Back to top">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#ff5b35] text-sm font-black text-white">S.</span>
          <span className="text-lg font-extrabold tracking-[-.03em]">Simple Software</span>
        </button>
        <nav className="hidden items-center gap-8 text-sm font-bold md:flex">
          <button onClick={() => scrollTo('services')}>Solutions</button>
          <button onClick={() => scrollTo('industries')}>Who we help</button>
          <button onClick={() => scrollTo('work')}>Our work</button>
          <button onClick={() => scrollTo('testimonials')}>Client stories</button>
        </nav>
        <button onClick={() => setFormOpen(true)} className="hidden rounded-full bg-[#153d33] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 md:block">Ask for an estimate</button>
        <button className="md:hidden" onClick={() => setMenu(!menu)} aria-label="Toggle navigation">{menu ? <X /> : <Menu />}</button>
      </div>
      {menu && <div className="border-t px-5 py-5 md:hidden"><div className="flex flex-col items-start gap-5 font-bold"><button onClick={() => scrollTo('services')}>Solutions</button><button onClick={() => scrollTo('industries')}>Who we help</button><button onClick={() => scrollTo('work')}>Our work</button><button onClick={() => scrollTo('testimonials')}>Client stories</button><button onClick={() => setFormOpen(true)} className="text-[#e84e2e]">Ask for an estimate →</button></div></div>}
    </header>

    <main id="top">
      <section className="relative overflow-hidden pt-32">
        <div className="orb orb-one"/><div className="orb orb-two"/>
        <div className="relative mx-auto grid min-h-[720px] max-w-7xl items-center gap-10 px-5 pb-20 lg:grid-cols-[1.08fr_.92fr] lg:px-8">
          <div>
            <p className="eyebrow"><span /> Websites and apps, made simple.</p>
            <h1 className="mt-7 max-w-4xl text-[clamp(3.7rem,7.4vw,7rem)] font-black leading-[.88] tracking-[-.075em]">What you do is <span className="text-[#ff5b35]">complex.</span><br/>Your software shouldn't be.</h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-[#49625b]">Simple Software builds thoughtful websites and easy-to-use apps that make life easier—not just for you, but for your customers too.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <button onClick={() => setFormOpen(true)} className="primary-btn">Start a project <ArrowRight size={18}/></button>
              <button onClick={() => scrollTo('work')} className="secondary-btn">See our work</button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="hero-card">
              <div className="mb-9 flex items-center justify-between"><span className="rounded-full bg-[#dff2a4] px-3 py-1 text-xs font-black uppercase tracking-widest">Project pulse</span><span className="text-xs font-bold text-white/55">LIVE</span></div>
              <p className="text-sm text-white/60">Customer growth</p><p className="mt-1 text-6xl font-black tracking-[-.06em] text-white">37<span className="text-2xl text-[#f8c65d]">% increase</span></p>
              <div className="mt-10 grid grid-cols-7 items-end gap-2">{[35,51,42,70,58,80,96].map((h,i)=><div key={i} className="bar" style={{height:h}} />)}</div>
              <div className="mt-5 flex justify-between text-[10px] font-bold uppercase tracking-widest text-white/40"><span>Mon</span><span>Today</span></div>
              <p className="mt-6 text-sm font-bold leading-6 text-white/75">Our customers have seen up to a 37% customer increase.*</p>
              <p className="mt-1 text-[11px] leading-5 text-white/35">*Selected client-reported outcomes. Results vary by business.</p>
            </div>
            <div className="float-card"><div className="grid h-9 w-9 place-items-center rounded-full bg-[#ff5b35] text-white"><Check size={18}/></div><div><p className="text-xs text-[#6b7773]">Built for your customers</p><p className="font-extrabold">Simple from the first click</p></div></div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-[#153d33] py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2"><p className="eyebrow light"><span/> What we build</p><h2 className="text-4xl font-black leading-tight tracking-[-.05em] md:text-6xl">Start with a better site or app. Add more when you need it.</h2></div>
          <div className="mt-16 grid border-t border-white/15 md:grid-cols-3">{services.map(([title,copy,Icon,num],i)=><article key={title} className={`group p-7 md:p-9 ${i<2?'md:border-r md:border-white/15':''}`}><div className="mb-16 flex items-start justify-between"><Icon className="text-[#f8c65d]" size={30}/><span className="text-sm font-bold text-white/35">{num}</span></div><h3 className="text-2xl font-black tracking-tight">{title}</h3><p className="mt-4 leading-7 text-white/60">{copy}</p><ArrowRight className="mt-8 transition group-hover:translate-x-2"/></article>)}</div>
        </div>
      </section>

      <section id="industries" className="py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="eyebrow"><span/> Built around your day</p><h2 className="mt-5 max-w-3xl text-5xl font-black tracking-[-.055em] md:text-7xl">What field are you in?</h2>
          <div className="mt-14 grid overflow-hidden rounded-[2rem] border border-[#183c32]/15 bg-white lg:grid-cols-[.85fr_1.15fr]">
            <div>{industries.map((item,i)=><button key={item.name} onClick={() => selectIndustry(i)} aria-pressed={industry === i} aria-controls="industry-panel" className={`industry-tab ${industry===i?'active':''}`}><item.icon size={21}/><span>{item.name}</span><ArrowRight className="ml-auto" size={18}/></button>)}</div>
            <div id="industry-panel" ref={industryPanel} className="relative scroll-mt-24 min-h-[390px] overflow-hidden bg-[#f8c65d] p-9 md:p-14"><div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#153d33] text-white">{(() => {const Icon=industries[industry].icon; return <Icon size={30}/>})()}</div><h3 className="mt-12 max-w-lg text-4xl font-black tracking-[-.04em] md:text-5xl">{industries[industry].heading ?? `Tools that fit ${industries[industry].name.toLowerCase()}.`}</h3><p className="mt-5 max-w-xl text-lg leading-8 text-[#314d45]">{industries[industry].blurb}</p><button onClick={()=>setFormOpen(true)} className="mt-8 flex items-center gap-2 font-black">Talk through your idea <ArrowRight size={18}/></button><div className="absolute -bottom-16 -right-16 h-60 w-60 rounded-full border-[34px] border-[#ff5b35]/80"/></div>
          </div>
        </div>
      </section>

      <section id="work" className="py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="eyebrow"><span/> Highlights</p><h2 className="mt-5 text-5xl font-black tracking-[-.055em] md:text-7xl">Small tools.<br/>Real impact.</h2></div><p className="max-w-md text-lg leading-8 text-[#526961]">See what we built for Work It Out Fitness and what we can build for your business.</p></div>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            <a className="case-card case-featured md:row-span-2" href="https://mvworkitoutfitness.com/" target="_blank" rel="noreferrer" aria-label="View the Work It Out Fitness website">
              <div className="case-featured-top">
                <span>Featured client · Website design & development</span>
                <img src="/work/work-it-out-logo.jpg" alt="Work It Out Fitness logo" />
              </div>
              <div className="relative z-10">
                <p className="mb-3 text-sm font-bold uppercase tracking-[.14em] text-[#f8c65d]">Missouri Valley, Iowa</p>
                <h3>Work It Out Fitness</h3>
                <p>A clear, mobile-friendly home for memberships, equipment information, 24/7 access, merchandise, and gym inquiries.</p>
                <span className="case-link">View live website <ArrowRight size={18}/></span>
              </div>
            </a>
            <article className="case-card bg-[#ff5b35] text-white">
              <span>Restaurants</span>
              <div>
                <h3>Help more diners find you.</h3>
                <p>Put your menu, hours, and location on a simple website that’s easy to browse on a phone.</p>
              </div>
            </article>
            <article className="case-card bg-[#dff2a4]">
              <span>Professional services</span>
              <div>
                <h3>Client onboarding minus the email chase.</h3>
                <p>Forms, files, reminders, and next steps in one view.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="testimonials" className="bg-[#153d33] py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-5xl">
            <p className="eyebrow light"><span/> Client stories</p>
            <h2 className="mt-5 text-4xl font-black leading-[1.02] tracking-[-.055em] md:text-7xl">Don't take our word for it.<br/><span className="text-[#f8c65d]">Listen to what our clients have to say!</span></h2>
          </div>
          <div className="mt-14 grid max-w-5xl gap-5 md:grid-cols-2">
            {testimonials.map((item, i) => <article key={i} className="testimonial-card">
              <Quote size={34} className="text-[#ff5b35]" fill="currentColor" />
              <p className="mt-8 text-lg font-semibold leading-8">“{item.quote}”</p>
              <div className="mt-10 border-t border-white/15 pt-6"><p className="font-black">{item.name}</p><p className="mt-1 text-sm text-white/50">{item.role}</p></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="px-5 pb-8 pt-8 lg:px-8"><div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#f8c65d] px-7 py-16 text-center md:px-16 md:py-24"><p className="mx-auto max-w-5xl text-5xl font-black tracking-[-.06em] md:text-7xl">Let us take care of the mundane things.</p><p className="mx-auto mt-6 max-w-2xl text-xl leading-8 text-[#314d45]">You can focus on the important ones. Tell us what slows you down, and we'll turn it into a clear plan for a website, app, or supporting software.</p><button onClick={()=>setFormOpen(true)} className="primary-btn mx-auto mt-9">Ask for an estimate <ArrowRight size={18}/></button></div></section>
    </main>
    <footer className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-10 text-sm text-[#60736d] md:flex-row md:items-center md:justify-between lg:px-8"><span className="font-black text-[#153d33]">Simple Software</span><span>Websites · apps · additional software services</span><span>© 2026</span></footer>

    {formOpen && <div className="fixed inset-0 z-[70] grid place-items-center bg-[#0a1e19]/70 p-4 backdrop-blur-sm" onMouseDown={()=>setFormOpen(false)}><div className="w-full max-w-xl rounded-[2rem] bg-[#f5f2e9] p-7 md:p-10" onMouseDown={e=>e.stopPropagation()}><div className="flex items-start justify-between"><div><p className="eyebrow"><span/> Free project estimate</p><h2 className="mt-3 text-4xl font-black tracking-[-.04em]">What can we solve?</h2></div><button onClick={()=>setFormOpen(false)} className="rounded-full border border-[#153d33]/20 p-2"><X/></button></div><form className="mt-8 grid gap-4" onSubmit={sendEstimate}>
          <input name="from_name" autoComplete="name" required maxLength={120} placeholder="Your name" aria-label="Your name" />
          <input name="from_email" autoComplete="email" required type="email" maxLength={254} placeholder="Email address" aria-label="Email address" />
          <div className="relative">
            <select name="from_your_field" defaultValue="" aria-label="Your field">
              <option value="" disabled>Your field</option>
              {industries.map(({ name }) => <option key={name}>{name}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-4" size={18} />
          </div>
          <textarea name="message" required rows="4" maxLength={3000} placeholder="What would you like to make easier?" aria-label="Project details" />
          <button className="primary-btn justify-center disabled:opacity-60" disabled={estimateStatus === 'sending'}>
            {estimateStatus === 'sending' ? 'Sending…' : 'Send my request'} <ArrowRight size={18} />
          </button>
          {estimateStatus === 'sent' && <p role="status">Thanks! Your estimate request was sent.</p>}
          {estimateStatus === 'error' && <p role="alert">We couldn’t send your request. Please try again or email dylan@buildwithsimple.com.</p>}
        </form></div></div>}
  </div>
}
export default App
