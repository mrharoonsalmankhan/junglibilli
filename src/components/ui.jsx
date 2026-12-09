import { useEffect, useMemo, useRef } from 'react'
import { motion } from 'framer-motion'
export const Reveal = ({ children, className = '', delay = 0 }) => (
  <motion.div className={className} initial={{ opacity:0, y:36, filter:'blur(6px)' }} whileInView={{ opacity:1, y:0, filter:'blur(0px)' }} viewport={{ once:true, margin:'-60px' }} transition={{ duration:.9, delay, ease:[.22,1,.36,1] }}>{children}</motion.div>)
export const GoldTitle = ({ text }) => text.split(/(\p{Extended_Pictographic}\uFE0F?)/u).map((p, i) => /\p{Extended_Pictographic}/u.test(p) ? <span key={i}>{p}</span> : <span key={i} className="gold-text">{p}</span>)
export const Section = ({ id, title, sub, children, dark }) => (
  <section id={id} className={`relative overflow-hidden px-4 sm:px-6 py-20 md:py-32 grain ${dark ? 'bg-gradient-to-b from-[#2a1f5c] to-midnight text-white' : ''}`}>
    {!dark && <div className="absolute inset-0 aurora opacity-40 pointer-events-none" />}
    <div className="relative max-w-6xl mx-auto">
      <Reveal className="text-center mb-12 md:mb-16">
        <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight"><GoldTitle text={title} /></h2>
        <div className="flex items-center justify-center gap-3 mt-4 text-gold"><span className="h-px w-16 bg-gradient-to-r from-transparent to-gold"/>✦<span className="h-px w-16 bg-gradient-to-l from-transparent to-gold"/></div>
        {sub && <p className="mt-4 text-base md:text-lg opacity-80 italic font-display">{sub}</p>}
      </Reveal>
      {children}</div></section>)
export function Starfield({ fireworks = false }) {
  const ref = useRef()
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, dpr = Math.min(devicePixelRatio || 1, 2)
    let w, h, id, rk = [], fx = [], sh = []
    const size = () => { w = c.offsetWidth; h = c.offsetHeight; c.width = w*dpr; c.height = h*dpr; x.setTransform(dpr,0,0,dpr,0,0) }; size(); addEventListener('resize', size)
    const S = Array.from({ length:110 }, () => ({ x:Math.random(), y:Math.random(), r:Math.random()*1.5+.3, p:Math.random()*6, g:Math.random()<.25 }))
    const D = Array.from({ length:28 }, () => ({ x:Math.random(), y:Math.random(), r:1+Math.random()*2.5, v:.0004+Math.random()*.0008, p:Math.random()*6 }))
    const cols = ['#f3dfa8','#f9c6d9','#c9b6f2','#ffffff','#e6c98a']
    const draw = t => {
      x.clearRect(0,0,w,h); x.globalCompositeOperation = 'lighter'
      S.forEach(s => { const a = .35+.65*Math.abs(Math.sin(t/1200+s.p)); x.fillStyle = s.g ? `rgba(230,201,138,${a})` : `rgba(255,255,255,${a})`; x.beginPath(); x.arc(s.x*w,s.y*h,s.r,0,7); x.fill() })
      D.forEach(d => { d.y -= d.v; if (d.y < -.05) { d.y = 1.05; d.x = Math.random() }
        const px = d.x*w+Math.sin(t/1500+d.p)*12, py = d.y*h, g = x.createRadialGradient(px,py,0,px,py,d.r*5); g.addColorStop(0,'rgba(243,223,168,.9)'); g.addColorStop(1,'rgba(243,223,168,0)'); x.fillStyle = g; x.beginPath(); x.arc(px,py,d.r*5,0,7); x.fill() })
      if (Math.random() < .004) sh.push({ x:Math.random()*w*.8, y:Math.random()*h*.35, l:1 })
      sh = sh.filter(s => s.l > 0); sh.forEach(s => { s.x += 9; s.y += 4.5; s.l -= .02; x.strokeStyle = `rgba(255,255,255,${s.l})`; x.lineWidth = 1.5; x.beginPath(); x.moveTo(s.x,s.y); x.lineTo(s.x-60,s.y-30); x.stroke() })
      if (fireworks) {
        if (Math.random() < .025 && rk.length < 3) rk.push({ x:w*(.15+Math.random()*.7), y:h, ty:h*(.12+Math.random()*.35), vy:-(7+Math.random()*2), c:cols[Math.random()*5|0] })
        rk = rk.filter(r => { r.y += r.vy; x.strokeStyle = '#f3dfa8'; x.lineWidth = 2; x.beginPath(); x.moveTo(r.x,r.y); x.lineTo(r.x,r.y+14); x.stroke()
          if (r.y <= r.ty) { for (let i = 0; i < 46; i++) { const a = i/46*6.283, v = 1.2+Math.random()*3.2; fx.push({ x:r.x, y:r.y, px:r.x, py:r.y, vx:Math.cos(a)*v, vy:Math.sin(a)*v, l:1, c:r.c }) } return false } return true })
        fx = fx.filter(p => p.l > 0); fx.forEach(p => { p.px = p.x; p.py = p.y; p.vx *= .985; p.vy = p.vy*.985+.045; p.x += p.vx; p.y += p.vy; p.l -= .014; x.globalAlpha = Math.max(p.l,0); x.strokeStyle = p.c; x.lineWidth = 2; x.beginPath(); x.moveTo(p.px,p.py); x.lineTo(p.x,p.y); x.stroke(); x.globalAlpha = 1 })
      }
      x.globalCompositeOperation = 'source-over'
      if (!reduce) id = requestAnimationFrame(draw)
    }
    id = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(id); removeEventListener('resize', size) }
  }, [fireworks])
  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" />
}
export function Petals({ n = 14 }) {
  const P = useMemo(() => Array.from({ length:n }, (_, i) => ({ left:Math.random()*100, s:10+Math.random()*12, d:12+Math.random()*10, dl:-Math.random()*20, dx:(Math.random()-.5)*160, c:['#fbd5e3','#f9c6d9','#e4d8fb','#f3dfa8'][i%4] })), [n])
  return <div className="absolute inset-0 overflow-hidden pointer-events-none">{P.map((p, i) => <span key={i} className="petal" style={{ left:`${p.left}%`, width:p.s, height:p.s, background:`linear-gradient(135deg,#fff,${p.c})`, animationDuration:`${p.d}s`, animationDelay:`${p.dl}s`, '--dx':`${p.dx}px` }} />)}</div>
}
export const Balloons = ({ n = 6 }) => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    {Array.from({ length:n }, (_, i) => { const c = ['#f9c6d9','#c9b6f2','#e6c98a'][i%3]; return (
      <motion.div key={i} className="absolute bottom-[-120px] w-10 h-12 md:w-12 md:h-14 rounded-[50%] opacity-90" style={{ left:`${6+i*(86/n)}%`, background:`radial-gradient(circle at 30% 28%,#fffc,${c} 60%)`, boxShadow:`0 0 24px ${c}88` }}
        animate={{ y:[0,-1000], x:[0,i%2?24:-24,0] }} transition={{ duration:13+i*1.5, repeat:Infinity, delay:i*1.4, ease:'linear' }}>
        <div className="absolute top-full left-1/2 w-px h-14 bg-white/40" /></motion.div>) })}
  </div>)
