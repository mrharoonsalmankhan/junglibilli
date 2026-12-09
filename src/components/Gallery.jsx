import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, ImagePlus } from 'lucide-react'
import cfg from '../config/birthdayConfig'
import { Section, Reveal } from './ui'
const N = 25, pad = n => String(n).padStart(2, '0'), src = i => `/images/photo-${pad(i+1)}.jpg`
const ratios = ['aspect-[3/4]','aspect-square','aspect-[4/5]','aspect-[4/3]','aspect-[2/3]']
function Img({ i, className = '', contain }) {
  const [st, setSt] = useState(0)
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {st === 2
        ? <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-3 bg-gradient-to-br from-blush via-white to-lav text-midnight/70"><ImagePlus className="mb-2"/><span className="text-xs">Photo {pad(i+1)}<br/>Add <b>public/images/photo-{pad(i+1)}.jpg</b></span></div>
        : <img draggable={false} src={src(i)} alt={cfg.captions[i] || `Memory ${i+1}`} loading="lazy" onLoad={() => setSt(1)} onError={() => setSt(2)} className={`w-full h-full ${contain ? 'object-contain' : 'object-cover'} select-none [-webkit-user-drag:none] transition duration-700 group-hover:scale-105 ${st ? 'opacity-100' : 'opacity-0'}`} />}
      {st === 0 && <div className="absolute inset-0 bg-gradient-to-br from-blush to-lav animate-pulse" />}
    </div>)
}
export default function Gallery() {
  const [sel, setSel] = useState(null), [dir, setDir] = useState(1)
  const go = d => { setDir(d); setSel(s => s === null ? s : (s + d + N) % N) }
  useEffect(() => { if (sel === null) return; document.body.style.overflow = 'hidden'; const k = e => e.key==='Escape' ? setSel(null) : e.key==='ArrowRight' ? go(1) : e.key==='ArrowLeft' && go(-1); addEventListener('keydown', k); return () => { removeEventListener('keydown', k); document.body.style.overflow = '' } }, [sel === null])
  return (
    <Section id="gallery" title="25 LITTLE MOMENTS, ENDLESS MEMORIES" sub="Some moments are too beautiful to stay inside a camera.">
      <div className="columns-2 md:columns-3 lg:columns-4 gap-3 md:gap-5">
        {Array.from({ length:N }, (_, i) => (
          <Reveal key={i} delay={(i%4)*.07} className="break-inside-avoid mb-4 md:mb-6">
            <button onClick={() => { setDir(1); setSel(i) }} className="group relative w-full bg-[#fffdf8] p-1.5 pb-2.5 md:p-2.5 md:pb-3.5 rounded shadow-[0_12px_30px_rgba(90,60,140,.25)] border border-gold/40 transition duration-500 hover:!rotate-0 hover:scale-[1.04] hover:shadow-[0_22px_50px_rgba(90,60,140,.4)]" style={{ transform:`rotate(${(i%5-2)*1.1}deg)` }}>
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-4 bg-gold/60 backdrop-blur-sm z-10" style={{ rotate:`${(i%3-1)*4}deg` }} />
              <Img i={i} className={`w-full ${ratios[(i*7)%5]} rounded-sm`} />
              <p className="font-script text-lg md:text-2xl mt-1 text-midnight leading-tight">{cfg.captions[i]}</p>
            </button>
          </Reveal>))}
      </div>
        {sel !== null && (
          <motion.div className="fixed inset-0 z-[80] bg-midnight/90 backdrop-blur-xl flex flex-col items-center justify-center p-4" initial={{opacity:0}} animate={{opacity:1}} >
            <div className="absolute top-0 left-0 h-1 bg-gradient-to-r from-blush via-gold to-lav transition-all" style={{ width:`${(sel+1)/N*100}%` }} />
            <button aria-label="Close" onClick={() => setSel(null)} className="absolute top-[max(1rem,env(safe-area-inset-top))] right-4 text-white p-2"><X size={30}/></button>
            <motion.div key={sel} drag="x" dragConstraints={{left:0,right:0}} dragElastic={.4} onDragEnd={(_, d) => d.offset.x < -60 ? go(1) : d.offset.x > 60 && go(-1)} initial={{opacity:0,x:dir*80,rotate:dir*3}} animate={{opacity:1,x:0,rotate:0}} transition={{ type:'spring', damping:22 }} className="group bg-[#fffdf8] p-3 pb-4 rounded shadow-2xl w-[86vw] max-w-md">
              <Img i={sel} contain className="w-full aspect-[4/5] rounded-sm bg-midnight/5" />
              <p className="font-script text-3xl text-center text-midnight mt-2">{cfg.captions[sel]}</p>
            </motion.div>
            <div className="flex items-center gap-8 mt-5 text-white">
              <button aria-label="Previous" onClick={() => go(-1)} className="glass !text-white !bg-white/10 rounded-full p-3"><ChevronLeft size={26}/></button>
              <span className="text-sm tracking-widest">{sel+1} / {N}</span>
              <button aria-label="Next" onClick={() => go(1)} className="glass !text-white !bg-white/10 rounded-full p-3"><ChevronRight size={26}/></button>
            </div>
          </motion.div>)}
    </Section>)
}
