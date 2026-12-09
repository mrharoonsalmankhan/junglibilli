import { useState } from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import cfg from '../config/birthdayConfig'
import { Section } from './ui'
import { confetti } from '../lib/confetti'
export default function Note() {
  const [st, setSt] = useState(0)
  const go = () => { setSt(1); setTimeout(() => { setSt(2); confetti(90) }, 2000) }
  return (
    <Section id="note" title="A LITTLE NOTE FOR YOU 💌">
      <div className="flex flex-col items-center">
        {st < 2 && <>
          <motion.div animate={{ y: st ? 0 : [0,-8,0] }} transition={{ repeat: st ? 0 : Infinity, duration:3 }} className="relative mt-24 w-[18rem] h-48 sm:w-[22rem] sm:h-56 [perspective:900px]">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-lav to-[#a78bdc] shadow-2xl" />
            <motion.div className="absolute left-4 right-4 top-3 h-40 sm:h-44 rounded-md bg-[#fffaf0] border border-gold/60 shadow z-10 p-4" animate={{ y: st ? -110 : 0 }} transition={{ delay:.9, duration:1 }}><div className="space-y-2 mt-1">{[80,95,60].map(w => <div key={w} className="h-1.5 rounded bg-gold/40" style={{ width:`${w}%` }} />)}</div></motion.div>
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blush to-[#f4a9c8] z-[15] shadow-inner" style={{ clipPath:'polygon(0 0,50% 58%,100% 0,100% 100%,0 100%)' }} />
            <motion.div className="absolute inset-x-0 top-0 h-28 sm:h-32 origin-top" style={{ zIndex: st ? 5 : 20 }} animate={{ rotateX: st ? 180 : 0 }} transition={{ duration:.9 }}>
              <div className="w-full h-full bg-gradient-to-b from-[#f7c0d6] to-[#eeaecb]" style={{ clipPath:'polygon(0 0,100% 0,50% 100%)' }} /></motion.div>
            <motion.div animate={{ opacity: st ? 0 : 1, scale: st ? 1.6 : 1 }} className="absolute left-1/2 top-[6.4rem] sm:top-[7.4rem] -translate-x-1/2 w-11 h-11 rounded-full z-[25] flex items-center justify-center bg-gradient-to-br from-[#f3dfa8] to-[#b8923f] shadow-[0_0_18px_rgba(230,201,138,.9)]"><Star size={18} className="text-white" fill="white"/></motion.div>
          </motion.div>
          {!st && <button className="btn mt-10" onClick={go}>OPEN YOUR BIRTHDAY NOTE</button>}
        </>}
        {st === 2 && (
          <motion.div initial={{ scale:.5, y:60, opacity:0 }} animate={{ scale:1, y:0, opacity:1 }} transition={{ type:'spring', damping:18 }} className="relative rounded-2xl p-6 sm:p-10 max-w-2xl w-full border-2 border-gold/60 shadow-[0_20px_60px_rgba(120,90,180,.3)] text-midnight" style={{ background:'linear-gradient(160deg,#fffdf8,#fff3e0)' }}>
            <div className="absolute inset-2 rounded-xl border border-gold/40 pointer-events-none" />
            {cfg.noteParagraphs.map((p, i) => <motion.p key={i} initial={{ opacity:0, y:12, filter:'blur(6px)' }} animate={{ opacity:1, y:0, filter:'blur(0px)' }} transition={{ delay:.7+i*.9, duration:.9 }} className="font-script text-[1.65rem] sm:text-3xl leading-snug mb-4">{p}</motion.p>)}
            <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:.7+cfg.noteParagraphs.length*.9 }} className="font-display italic text-xl text-right mt-6">— {cfg.senderName}</motion.p>
          </motion.div>)}
      </div>
    </Section>)
}
