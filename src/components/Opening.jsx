import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { Petals, Starfield } from './ui'
const Words = ({ text, className, delay = 0 }) => (
  <span className={className}>{text.split(' ').map((w, i) => <motion.span key={i} className="inline-block mr-[.25em]" initial={{ opacity:0, y:26, filter:'blur(10px)' }} animate={{ opacity:1, y:0, filter:'blur(0px)' }} transition={{ duration:1.1, delay:delay+i*.13 }}>{w}</motion.span>)}</span>)
export default function Opening({ onEnter }) {
  const [step, setStep] = useState(0)
  useEffect(() => { const t = [setTimeout(()=>setStep(1),1500), setTimeout(()=>setStep(2),4300), setTimeout(()=>setStep(3),7400)]; return () => t.forEach(clearTimeout) }, [])
  const c = 'circle(150% at 50% 75%)'
  return (
    <motion.div className="fixed inset-0 z-[90] min-h-[100svh] overflow-hidden flex flex-col items-center justify-center text-center px-6 text-white bg-gradient-to-b from-[#0b0a2a] via-[#251a55] to-[#5a3270]"
      initial={{ clipPath:c }} animate={{ clipPath:c }} exit={{ clipPath:'circle(0% at 50% 75%)' }} transition={{ duration:1.3, ease:[.76,0,.24,1] }}>
      <div className="absolute inset-0 aurora opacity-60" /><Starfield /><Petals n={8} />
      <div className="absolute w-[min(92vw,34rem)] aspect-square rounded-full border border-gold/30 spin-slow" style={{ boxShadow:'0 0 80px rgba(230,201,138,.15) inset' }}><span className="absolute -top-1 left-1/2 w-2 h-2 rounded-full bg-gold shadow-[0_0_14px_#e6c98a]" /></div>
      <div className="absolute w-[min(70vw,26rem)] aspect-square rounded-full border border-dashed border-lav/30 spin-slow" style={{ animationDirection:'reverse' }} />
      {step === 0 && <motion.div animate={{ scale:[1,1.4,1], opacity:[.5,1,.5] }} transition={{ repeat:Infinity, duration:1.8 }} className="text-gold text-4xl">✦</motion.div>}
      <div className="relative max-w-2xl space-y-6">
        {step >= 1 && <Words text="Today is not an ordinary day..." className="block font-display italic text-3xl md:text-5xl" />}
        {step >= 2 && <Words text="Because someone truly amazing was born today!" delay={.1} className="block font-script text-5xl md:text-7xl gold-text leading-tight" />}
        {step >= 3 && <motion.button initial={{ opacity:0, scale:.8 }} animate={{ opacity:1, scale:1 }} transition={{ duration:.9 }} whileTap={{ scale:.95 }} onClick={onEnter} className="btn mt-8">ENTER THE CELEBRATION <Sparkles size={18}/></motion.button>}
      </div>
    </motion.div>)
}
