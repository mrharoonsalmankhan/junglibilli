import { motion } from 'framer-motion'
import { Sparkles, ChevronDown } from 'lucide-react'
import cfg from '../config/birthdayConfig'
import { Balloons, Petals, Starfield } from './ui'
export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[100svh] flex items-center justify-center text-center px-5 pt-24 pb-20 text-white overflow-hidden grain bg-gradient-to-b from-midnight via-[#3b2a70] to-[#d9a8cf]">
      <div className="absolute inset-0 aurora" /><Starfield /><Petals /><Balloons />
      <div className="absolute w-[min(120vw,46rem)] aspect-square rounded-full border border-gold/25 spin-slow" />
      <div className="absolute w-[min(80vw,30rem)] aspect-square rounded-full" style={{ background:'radial-gradient(circle,rgba(255,236,190,.35),transparent 70%)' }} />
      <div className="relative">
        <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:.3, duration:1 }} className="inline-block glass !text-white !bg-white/10 rounded-full px-5 py-1.5 text-xs md:text-sm tracking-[.25em] mb-6">✦ {cfg.birthdayDate} ✦</motion.p>
        <motion.h1 initial={{ opacity:0, y:34, filter:'blur(10px)' }} animate={{ opacity:1, y:0, filter:'blur(0px)' }} transition={{ duration:1.2 }} className="font-display font-bold text-4xl sm:text-5xl md:text-7xl leading-[1.05]">HAPPY BIRTHDAY TO YOU! 🎂</motion.h1>
        <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:.7, duration:1 }} className="mt-4 text-lg md:text-2xl italic font-display opacity-90">{cfg.heroSubtitle}</motion.p>
        <motion.div initial={{ opacity:0, scale:.7 }} animate={{ opacity:1, scale:1 }} transition={{ delay:1, duration:1.2, ease:[.22,1,.36,1] }} className="font-script text-7xl sm:text-8xl md:text-[10rem] leading-[1.15] gold-text pt-[.22em] pb-[.12em] px-[.1em] my-2 drop-shadow-[0_0_30px_rgba(230,201,138,.7)]">{cfg.name}</motion.div>
        <a href="#gallery" className="btn">LET THE MAGIC BEGIN <Sparkles size={18}/></a>
      </div>
      <motion.div className="absolute bottom-6 text-white/70" animate={{ y:[0,10,0] }} transition={{ repeat:Infinity, duration:2 }}><ChevronDown /></motion.div>
    </section>)
}
