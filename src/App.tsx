import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const nav = [['Soluções', '#solutions'], ['Como trabalhamos', '#process'], ['Sobre', '#about'], ['Contato', '#contact']]
const contactLabel = 'Fale conosco'
const email = 'guilhermecavalcantidev@gmail.com'
const paths = {
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  diagonal: 'M6 18 18 6M8 6h10v10',
  down: 'M12 4v15m-6-6 6 6 6-6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'm6 6 12 12M18 6 6 18',
  manual: 'M8 3h10v14H8zM5 7H3v14h11v-1M11 7h4m-4 4h4',
  data: 'M3 6c0-2 4-3 9-3s9 1 9 3-4 3-9 3-9-1-9-3Zm0 0v6c0 2 4 3 9 3s9-1 9-3V6M3 12v6c0 2 4 3 9 3s9-1 9-3v-6',
  disconnected: 'M9 7 7 5a3 3 0 0 0-4 4l3 3a3 3 0 0 0 4 0m4 0a3 3 0 0 1 4 0l3 3a3 3 0 0 1-4 4l-2-2M13 3v3m6 0-2 2M8 17l-2 2m5-1v3',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-16-4 20',
  bolt: 'M13 2 4 14h7l-1 8 10-12h-7z',
  chart: 'M3 3v18h18M8 16v-4m5 4V7m5 9v-6',
  network: 'M9 3h6v5H9zM3 16h6v5H3zm12 0h6v5h-6zM12 8v4m-6 4v-4h12v4',
  spark: 'M12 3c0 5 4 9 9 9-5 0-9 4-9 9 0-5-4-9-9-9 5 0 9-4 9-9ZM19 2v4m-2-2h4',
  compass: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm4-14-2 6-6 2 2-6z',
  target: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-5a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-5h.01',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  partner: 'M3 8h4l3-3h4l3 3h4v8h-4l-4 4-6-4H3zm4 0v8m10-8v8m-7-5 2 2 2-2 3 3',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  linkedin: 'M5 9v10M5 5h.01M10 19V9m0 4a4 4 0 0 1 8 0v6',
  pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Zm-7 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
}
type IconName = keyof typeof paths
type CardData = [IconName, string, string]
const problems: CardData[] = [
  ['manual', 'Processos manuais', 'Tarefas repetitivas tomam tempo e aumentam o risco de erros.'],
  ['data', 'Dados dispersos', 'Informações importantes ficam espalhadas em planilhas e ferramentas que não se comunicam.'],
  ['disconnected', 'Sistemas desconectados', 'Quando os sistemas não se integram, sua equipe precisa preencher as lacunas manualmente.'],
]
const solutions: CardData[] = [
  ['code', 'Sistemas sob medida', 'O software se adapta aos seus processos, não o contrário.'],
  ['bolt', 'Automação', 'Automatize tarefas repetitivas e dê à sua equipe mais tempo para tomar decisões.'],
  ['chart', 'Painéis de indicadores', 'Reúna os indicadores que importam para acompanhar a operação e decidir como agir.'],
  ['network', 'APIs e integrações', 'Conecte as ferramentas que você já usa e mantenha os dados em sincronia.'],
  ['spark', 'IA aplicada', 'Use inteligência artificial onde ela faz diferença na sua operação.'],
  ['compass', 'Consultoria em tecnologia', 'Defina um caminho técnico antes de investir tempo e orçamento.'],
]
const steps = [
  ['Diagnóstico', 'Mapeamos seus processos e identificamos a causa do problema.'],
  ['Planejamento', 'Definimos juntos as prioridades, o escopo e como avaliar os resultados.'],
  ['Desenvolvimento', 'Construímos a solução por etapas e compartilhamos o progresso.'],
  ['Entrega', 'Colocamos a solução no ar, documentamos e ajudamos sua equipe a usá-la.'],
]
const differentiators: CardData[] = [
  ['target', 'Foco em resultados', 'O ponto de partida é o resultado que seu negócio precisa alcançar, não a tecnologia.'],
  ['code', 'Código limpo', 'Desenvolvemos software fácil de manter e evoluir.'],
  ['eye', 'Transparência', 'Você sabe o que estamos construindo, por quê e em que etapa estamos.'],
  ['partner', 'Parceria de longo prazo', 'Planejamos a entrega e o que vem depois dela.'],
]
const wrap = 'mx-auto w-full max-w-[1280px] px-6 sm:px-9 lg:px-14'
const primary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-linear-to-r from-[#35ddef] to-[#6095ff] px-5 py-3 text-sm font-bold text-[#070b14] transition hover:brightness-110'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-white/15 bg-[#0b1220]/75 px-5 py-3 text-sm font-semibold text-ink transition hover:border-cyan/60 hover:bg-surface'
const panel = 'rounded-xl border border-white/[.08] bg-surface/80 transition duration-300 hover:border-cyan/40 hover:shadow-[0_0_24px_#22d3ee12]'
const grid = 'bg-[linear-gradient(to_right,#91bcff12_1px,transparent_1px),linear-gradient(to_bottom,#91bcff12_1px,transparent_1px)] bg-size-[52px_52px]'

function Icon({ name, size = 21 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={paths[name]} /></svg>
}

function Brand() {
  return <a href="#top" aria-label="Axyon Tech — início" className="inline-flex min-h-11 shrink-0 items-center gap-2.5">
    <svg aria-hidden="true" width="34" height="34" viewBox="0 0 36 36" fill="none">
      <path d="m5 28 13-22 13 22M10 20h16M18 6v14" stroke="#45d8ed" strokeWidth="1.4" />
      {[[5,28],[18,6],[31,28],[10,20],[26,20],[18,20]].map(([x,y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" fill="#070b14" stroke="#69e5f3" strokeWidth="1.3" />)}
    </svg>
    <span className="font-display text-xl leading-none font-bold tracking-[.2em]">AXYON</span><span className="mt-0.5 font-mono text-xs font-semibold tracking-[.1em] text-cyan">TECH</span>
  </a>
}

const nodes = [[94,132],[153,76],[217,72],[331,58],[403,95],[483,80],[524,138],[495,218],[540,272],[492,351],[416,374],[330,410],[251,376],[167,398],[112,345],[66,276],[129,222],[204,155],[400,166],[429,249],[377,329],[212,302],[267,110],[469,303],[83,181],[319,357]]
const links = [[0,1],[0,16],[0,24],[1,2],[1,17],[2,17],[2,22],[3,22],[3,4],[4,5],[4,18],[5,6],[6,7],[7,8],[7,18],[7,19],[8,9],[8,23],[9,10],[9,23],[10,11],[10,20],[11,12],[11,25],[12,13],[12,21],[12,25],[13,14],[14,15],[14,21],[15,16],[15,24],[16,17],[16,21],[17,22],[18,19],[19,20],[19,23],[20,23],[20,25],[21,25]]
function NetworkArt() {
  return <svg viewBox="0 0 590 480" aria-hidden="true" className="block h-auto w-full overflow-visible">
    <defs>
      <radialGradient id="halo"><stop stopColor="#177bc4" stopOpacity=".29" /><stop offset="1" stopColor="#0a3a78" stopOpacity="0" /></radialGradient>
      <linearGradient id="top-face" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#1f73a8" stopOpacity=".55" /><stop offset="1" stopColor="#10203e" stopOpacity=".88" /></linearGradient>
      <linearGradient id="left-face" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#143e62" /><stop offset="1" stopColor="#0b172e" /></linearGradient>
      <linearGradient id="right-face" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#163965" /><stop offset="1" stopColor="#0a1328" /></linearGradient>
      <linearGradient id="rim" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#a1f6ff" /><stop offset=".53" stopColor="#40d9f4" /><stop offset="1" stopColor="#4e78e9" /></linearGradient>
      <filter id="bloom" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="7" /></filter>
      <pattern id="dots" width="17" height="17" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#89baff" opacity=".24" /></pattern>
      <radialGradient id="dots-fade"><stop stopColor="white" /><stop offset="1" stopColor="black" /></radialGradient>
      <mask id="dot-mask"><ellipse cx="304" cy="235" rx="288" ry="227" fill="url(#dots-fade)" /></mask>
    </defs>
    <ellipse cx="303" cy="247" rx="280" ry="228" fill="url(#halo)" />
    <path d="M0 0h590v480H0z" fill="url(#dots)" mask="url(#dot-mask)" />
    <g fill="none" stroke="#4987ba" strokeWidth="1">
      {links.map(([a,b],i) => <path key={i} opacity={i%4===0 ? '.48' : '.24'} d={`M${nodes[a].join(' ')} ${nodes[b].join(' ')}`} />)}
      <path d="M66 276 303 396 540 272 304 141Z M111 304l192-103 195 101M165 331l139-75 141 75M218 358l86-47 86 47M304 396V141" opacity=".23" />
    </g>
    <g fill="none" stroke="#53d8ee" strokeWidth="1.15">
      <path d="m94 132 63 34h43l52 27m151-98-44 27v51m136 45-65 36h-43m29 120-40-23v-29m-264 23 55-29h58m105 94v-43" opacity=".49" />
      <path d="M94 132h-44v-24H24m471 110h52v-22h24M112 345H63v24H31" opacity=".38" strokeDasharray="3 4" />
    </g>
    {nodes.map(([x,y],i) => <g key={i}>{i%3===0 && <circle cx={x} cy={y} r="8" fill="#27dcfc" opacity=".48" filter="url(#bloom)" />}<circle cx={x} cy={y} r={i%3===0?3.2:1.75} fill={i%3===0?'#9cefff':'#5599c7'} opacity={i%3===0?'.9':'.55'} /></g>)}
    <path d="m303 258 113 59-113 61-112-61z" fill="#1a91d7" opacity=".26" filter="url(#bloom)" />
    {[322, 291, 260].map((y,i) => <g key={y} transform={`translate(303 ${y})`} strokeLinejoin="round">
      <path d="m-107-18 107 55 107-55v13L0 51l-107-56z" fill="url(#left-face)" stroke="#407daf" strokeOpacity=".6" />
      <path d="M0 37 107-18v13L0 51z" fill="url(#right-face)" stroke="#407daf" strokeOpacity=".6" />
      <path d="M0-74 107-18 0 37-107-18z" fill="url(#top-face)" stroke="url(#rim)" strokeOpacity={i===2 ? '.9' : '.46'} />
      <path d="M-98-17 0 33l98-50" stroke="url(#rim)" strokeOpacity={i===2 ? '.78' : '.4'} fill="none" />
      <path d="m17 36 27-14m6-3 8-4m-143-28 22 11" stroke="#6ee9fd" strokeWidth="1.4" opacity=".65" />
    </g>)}
    <path d="M303 106 403 159 303 214 203 159Z M203 159v82l100 54 100-54v-82M303 214v81" fill="none" stroke="#30cdeb" strokeWidth="5" opacity=".36" filter="url(#bloom)" />
    <path d="m203 159 100 55v81l-100-54z" fill="url(#left-face)" stroke="url(#rim)" strokeOpacity=".72" />
    <path d="m403 159-100 55v81l100-54z" fill="url(#right-face)" stroke="url(#rim)" strokeOpacity=".77" />
    <path d="M303 106 403 159 303 214 203 159Z" fill="url(#top-face)" stroke="url(#rim)" strokeWidth="1.4" />
    <path d="m303 117 80 42-80 43-80-43z M303 124l67 35-67 36-67-36z" stroke="#65c9f0" strokeOpacity=".24" fill="none" />
    <path d="m260 169 42-34 43 34m-70-11h55m-28-23v23" fill="none" stroke="#83eeff" strokeWidth="2" />
    {[[260,169],[302,135],[345,169],[275,158],[330,158],[302,158],[203,159],[403,159],[303,214],[303,295]].map(([x,y],i) => <circle key={i} cx={x} cy={y} r={i<6?2.7:2.2} fill="#b3f6ff" />)}
    <g fill="none" stroke="#6dc8ec" opacity=".36"><path d="m224 191 55 29v42l-55-29zm104 32 55-29v41l-55 29zM232 208l29 15m-29-8 35 18m-35-10 19 10m87-2 30-16m-30 24 22-12" /></g>
    <g fill="#91abc8" fontFamily="JetBrains Mono,monospace" fontSize="11" letterSpacing="1.4">
      <text x="22" y="97">NÓ / 01</text><text x="445" y="184">CONEXÃO</text><text x="28" y="387">FLUXO DE DADOS</text>
    </g>
    <g stroke="#72a1cc" opacity=".36"><path d="M33 52h12m-6-6v12m498-5h12m-6-6v12M46 423h12m-6-6v12m469-20h12m-6-6v12" /></g>
  </svg>
}

function Label({ children }: { children: ReactNode }) {
  return <p className="font-mono text-sm font-medium tracking-[.13em] text-cyan">{children}</p>
}

function SectionHeading({ label, title, description }: { label: string; title: string; description?: string }) {
  return <div className="mb-9 max-w-2xl" data-reveal>
    <Label>{label}</Label>
    <h2 className="mt-3 font-display text-[clamp(2.15rem,4.4vw,3.35rem)] leading-[1.08] font-bold tracking-[-.045em]">{title}</h2>
    {description && <p className="mt-4 max-w-xl text-base leading-7 text-muted">{description}</p>}
  </div>
}

function Card({ entry }: { entry: CardData }) {
  const [icon, title, description] = entry
  return <article data-reveal className={`${panel} p-6 lg:p-7`}>
    <div className="mb-5 grid size-11 place-items-center rounded-lg border border-cyan/20 bg-cyan/[.065] text-cyan"><Icon name={icon} /></div>
    <h3 className="font-display text-xl font-semibold tracking-[-.02em]">{title}</h3>
    <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
  </article>
}

function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  return <header className="sticky top-0 z-30 border-b border-white/[.08] bg-base/90 backdrop-blur-xl" onKeyDown={event => {
    if (open && event.key === 'Escape') { setOpen(false); toggle.current?.focus() }
  }}>
    <div className={`${wrap} flex h-[73px] items-center justify-between gap-5`}>
      <Brand />
      <nav aria-label="Navegação principal" className="hidden items-center gap-7 md:flex lg:gap-9">
        {nav.map(([label, href]) => <a key={href} href={href} className="inline-flex min-h-11 items-center text-sm font-medium text-muted transition hover:text-ink">{label}</a>)}
      </nav>
      <a href="#contact" className={`${secondary.replace('inline-flex ', '')} hidden min-h-11 px-4 py-2 md:inline-flex`}>{contactLabel} <span className="text-cyan"><Icon name="diagonal" size={16} /></span></a>
      <button ref={toggle} type="button" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} className="grid size-11 cursor-pointer place-items-center rounded-lg border border-white/15 text-ink md:hidden"><Icon name={open ? 'close' : 'menu'} /></button>
    </div>
    <nav id="mobile-menu" aria-label="Navegação para celulares" hidden={!open} className="border-t border-white/10 bg-base md:hidden">
      <div className={`${wrap} flex flex-col gap-1 py-3`}>
        {[...nav, [contactLabel, '#contact']].map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)} className="flex min-h-11 items-center gap-2 rounded-md px-2 text-sm font-medium text-ink hover:bg-surface">{label}{label === contactLabel && <Icon name="diagonal" size={16} />}</a>)}
      </div>
    </nav>
  </header>
}

function ContactForm() {
  const [attempted, setAttempted] = useState(false)
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = `Nome: ${data.get('name')}\nE-mail: ${data.get('email')}\nEmpresa: ${data.get('company') || 'Não informada'}\n\n${data.get('message')}`
    setAttempted(true)
    window.location.href = `mailto:${email}?subject=${encodeURIComponent('Contato sobre projeto — Axyon Tech')}&body=${encodeURIComponent(body)}`
  }
  const field = 'mt-2 min-h-12 w-full rounded-lg border border-white/15 bg-base px-3.5 py-3 text-sm text-ink placeholder:text-muted focus:border-cyan'
  return <form onSubmit={submit} className={`${panel} grid gap-5 p-5 sm:grid-cols-2 sm:p-7`}>
    <label className="text-sm font-medium">Nome<input className={field} name="name" autoComplete="name" placeholder="Seu nome" required /></label>
    <label className="text-sm font-medium">E-mail<input className={field} name="email" type="email" autoComplete="email" placeholder="voce@empresa.com.br" required /></label>
    <label className="text-sm font-medium sm:col-span-2">Empresa <span className="font-normal text-muted">(opcional)</span><input className={field} name="company" autoComplete="organization" placeholder="Nome da sua empresa" /></label>
    <label className="text-sm font-medium sm:col-span-2">Mensagem<textarea className={`${field} min-h-28 resize-y`} name="message" placeholder="Qual problema você quer resolver?" required /></label>
    <div className="sm:col-span-2">
      <button type="submit" className={`${primary} w-full cursor-pointer sm:w-auto`}>Abrir rascunho de e-mail <Icon name="arrow" size={17} /></button>
      <p className="mt-3 text-sm leading-6 text-muted" role="status">{attempted ? <>Se o rascunho não abriu, escreva para <a className="break-all underline" href={`mailto:${email}`}>{email}</a>. O site não enviou nenhuma mensagem.</> : 'O formulário abre um rascunho no seu aplicativo de e-mail. Você envia a mensagem por lá.'}</p>
    </div>
  </form>
}

export default function App() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.animate([{ opacity: .35, transform: 'translateY(9px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 420, easing: 'ease-out' })
        observer.unobserve(entry.target)
      }
    }, { threshold: .12 })
    document.querySelectorAll('[data-reveal]').forEach(el => {
      if (el.getBoundingClientRect().top >= window.innerHeight) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return <div id="top">
    <a href="#main" className="fixed top-2 left-2 z-50 -translate-y-24 rounded-lg bg-cyan px-4 py-3 text-sm font-bold text-[#070b14] focus:translate-y-0">Ir para o conteúdo</a>
    <Header />
    <main id="main">
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden border-b border-white/[.08]">
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 ${grid} mask-[linear-gradient(to_bottom,#000_0%,#000_50%,transparent_100%)]`} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_77%_42%,#0d2d50aa,transparent_59%)]" />
        <div className={`${wrap} relative grid items-center pt-18 pb-9 sm:pt-22 lg:min-h-[612px] lg:grid-cols-[1.05fr_1fr] lg:pt-10 lg:pb-20`}>
          <div className="relative z-10 lg:w-[calc(100%+38px)]">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-cyan/20 bg-[#102332] px-3 py-1.5"><span aria-hidden="true" className="size-1.5 rounded-full bg-cyan shadow-[0_0_10px_#22d3ee70]" /><span className="font-mono text-xs font-medium tracking-[.12em] text-cyan">// SOLUÇÕES EM TECNOLOGIA</span></div>
            <h1 id="hero-title" className="max-w-[650px] font-display text-[clamp(2.8rem,5.15vw,4.75rem)] leading-[1.01] font-bold tracking-[-.062em]">Tecnologia que resolve o que <span className="bg-linear-to-r from-[#52e2f0] to-[#76a4ff] bg-clip-text text-transparent">trava</span> seu negócio.</h1>
            <p className="mt-6 max-w-[475px] text-base leading-7 text-muted sm:text-lg sm:leading-8">Identificamos gargalos, criamos soluções sob medida e resolvemos os problemas pela raiz.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className={primary}>Fale com um especialista <Icon name="arrow" size={18} /></a>
              <a href="#process" className={secondary}>Veja como trabalhamos <Icon name="down" size={16} /></a>
            </div>
          </div>
          <div className="relative mx-auto mt-5 w-full max-w-[535px] lg:mt-0 lg:w-[calc(100%+42px)] lg:max-w-none">
            <NetworkArt />
          </div>
          <a href="#problems" className="group inline-flex min-h-11 w-fit items-center gap-2.5 font-mono text-xs tracking-[.14em] text-muted hover:text-cyan lg:absolute lg:bottom-6 lg:left-14">
            <span className="grid size-7 place-items-center rounded-full border border-white/15 text-cyan group-hover:border-cyan/55"><Icon name="down" size={14} /></span> CONHEÇA A AXYON
          </a>
        </div>
      </section>

      <section id="problems" className={`${wrap} py-17 sm:py-22`}>
        <SectionHeading label="// 01 — O PROBLEMA" title="O que atrasa sua operação?" description="Os mesmos problemas aparecem em negócios diferentes. Começamos identificando quais mais afetam o seu." />
        <div className="grid gap-4 md:grid-cols-3">{problems.map(entry => <Card key={entry[1]} entry={entry} />)}</div>
      </section>

      <section id="solutions" className="border-y border-white/[.08] bg-[#090f1b]">
        <div className={`${wrap} py-17 sm:py-22`}>
          <SectionHeading label="// 02 — SOLUÇÕES" title="Soluções para o seu jeito de trabalhar." description="Escolhemos as ferramentas certas para o problema, seja criando algo do zero ou melhorando o que já funciona." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{solutions.map(entry => <Card key={entry[1]} entry={entry} />)}</div>
        </div>
      </section>

      <section id="process" className={`${wrap} py-17 sm:py-22`}>
        <SectionHeading label="// 03 — COMO TRABALHAMOS" title="Do diagnóstico à entrega." description="Quatro etapas, com decisões claras e atualizações regulares do início ao fim." />
        <ol className="grid gap-0 md:grid-cols-4">
          {steps.map(([title, description], i) => <li key={title} data-reveal className="relative flex gap-5 pb-7 last:pb-0 md:block md:pr-6 md:pb-0">
            {i < steps.length-1 && <span aria-hidden="true" className="absolute top-11 bottom-0 left-[21px] w-px bg-linear-to-b from-cyan/45 to-blue-500/25 md:top-[21px] md:right-0 md:bottom-auto md:left-11 md:h-px md:w-auto md:bg-linear-to-r" />}
            <span className="relative grid size-11 shrink-0 place-items-center rounded-full border border-cyan/40 bg-[#0c2030] font-mono text-sm text-cyan">{`0${i+1}`}</span>
            <div className="pt-1 md:pt-5"><h3 className="font-display text-xl font-semibold">{title}</h3><p className="mt-2 max-w-[32ch] text-sm leading-6 text-muted">{description}</p></div>
          </li>)}
        </ol>
      </section>

      <section className="border-y border-white/[.08] bg-[#090f1b]">
        <div className={`${wrap} py-17 sm:py-22`}>
          <SectionHeading label="// 04 — POR QUE A AXYON" title="O que você pode esperar da gente." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{differentiators.map(entry => <Card key={entry[1]} entry={entry} />)}</div>
        </div>
      </section>

      <section id="about" className={`${wrap} py-17 sm:py-22`}>
        <SectionHeading label="// 05 — SOBRE A AXYON" title="Tecnologia prática. Feita no Brasil." description="Somos uma startup de tecnologia de Recife. Nossa missão é resolver problemas reais de negócios com software pensado para quem o usa e para a operação que ele atende." />
        <div className="grid gap-4 sm:grid-cols-3">
          {[['Guilherme', 'Founder'], ['Alex', 'Co-founder'], ['Danilo', 'Co-founder']].map(([name, role], i) => <article key={name} data-reveal className={`${panel} overflow-hidden`}>
            <div role="img" aria-label={`Retrato ilustrativo de ${name}, ${role}`} className={`relative grid aspect-[16/9] place-items-end justify-items-center overflow-hidden border-b border-white/10 ${grid} bg-[#0b1828]`}>
              <svg aria-hidden="true" viewBox="0 0 240 150" className="absolute bottom-0 h-full w-auto" fill="none">
                <circle cx="120" cy="83" r="60" stroke="#516d8a" strokeOpacity=".34" strokeDasharray="3 5" />
                <path d="M43 153c5-29 32-43 59-48h36c27 5 54 19 59 48z" fill={['#1b3450','#20344b','#152f49'][i]} stroke="#526e8b" />
                <path d="M93 66c0-19 11-31 27-31s27 12 27 31v15c0 18-12 32-27 32S93 99 93 81z" fill="#263d56" stroke="#526e8b" />
              </svg>
            </div>
            <div className="p-5"><h3 className="font-display text-lg font-semibold">{name}</h3><Label>{role}</Label></div>
          </article>)}
        </div>
      </section>

      <section aria-labelledby="cta-title" className={wrap}>
        <div data-reveal className="relative isolate flex flex-col items-start justify-between gap-6 overflow-hidden rounded-xl border border-cyan/25 bg-[#0d1b2d] p-7 sm:p-11 lg:flex-row lg:items-center">
          <div aria-hidden="true" className={`absolute inset-0 -z-10 ${grid} mask-[linear-gradient(to_left,#000,transparent_80%)]`} />
          <div><Label>// VAMOS CONVERSAR</Label><h2 id="cta-title" className="mt-3 max-w-2xl font-display text-[clamp(1.9rem,4vw,3rem)] leading-[1.1] font-bold tracking-[-.045em]">Tem um problema para resolver? Vamos conversar.</h2></div>
          <a href="#contact" className={`${primary} shrink-0`}>Entre em contato <Icon name="arrow" size={18} /></a>
        </div>
      </section>

      <section id="contact" className={`${wrap} grid gap-8 py-17 sm:py-22 lg:grid-cols-[.85fr_1.15fr] lg:gap-14`}>
        <div>
          <SectionHeading label="// 06 — CONTATO" title="Conte o que está dificultando sua operação." description="Fale um pouco sobre seu negócio e o problema que você quer resolver." />
          <address className="flex flex-col items-start gap-2 not-italic">
            <a href={`mailto:${email}`} className="inline-flex min-h-11 max-w-full items-center gap-3 text-sm text-muted hover:text-ink"><span className="text-cyan"><Icon name="mail" /></span><span className="min-w-0 break-all">{email}</span></a>
            <a href="https://www.linkedin.com/company/axyon_tech/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 text-sm text-muted hover:text-ink"><span className="text-cyan"><Icon name="linkedin" /></span> LinkedIn <Icon name="diagonal" size={14} /></a>
            <span className="inline-flex min-h-11 items-center gap-3 text-sm text-muted"><span className="text-cyan"><Icon name="pin" /></span> Recife, PE · Brasil</span>
          </address>
        </div>
        <ContactForm />
      </section>
    </main>
    <footer className="border-t border-white/[.08] bg-[#090f1b]">
      <div className={`${wrap} flex flex-col items-start justify-between gap-4 py-6 md:flex-row md:items-center`}>
        <Brand />
        <nav aria-label="Navegação do rodapé" className="flex flex-wrap gap-x-5">{nav.map(([label, href]) => <a key={href} href={href} className="inline-flex min-h-11 items-center text-sm text-muted hover:text-ink">{label}</a>)}</nav>
        <p className="text-sm text-muted">© 2026 Axyon Tech</p>
      </div>
    </footer>
  </div>
}
