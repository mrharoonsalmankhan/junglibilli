import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import cfg from '../config/birthdayConfig'
import { Balloons, GoldTitle, Petals, Starfield } from './ui'
import { confetti } from '../lib/confetti'
export default function Finale() {
  const ref = useRef(), inView = useInView(ref, { once:true, amount:.4 }), [step, setStep] = useState(0)
  useEffect(() => {
    if (!inView) return
    const t = [1,2,3].map((s, i) => setTimeout(() => setStep(s), 800 + i*3200))
    t.push(setTimeout(() => { setStep(4); confetti(260) }, 800 + 3*3200))
    return () => t.forEach(clearTimeout)
  }, [inView])
  const line = { initial:{ opacity:0, y:20 }, animate:{ opacity:1, y:0 }, transition:{ duration:1.2 } }
  return (
    <section id="finale" ref={ref} className="relative min-h-screen flex items-center justify-center text-center px-6 bg-gradient-to-b from-midnight to-[#2a1f5c] text-white overflow-hidden">
      <Starfield fireworks /><Petals /><Balloons />
      <div className="relative max-w-3xl min-h-[300px]">
        {step >= 1 && step < 4 && <motion.p key={step} {...line} className="font-script text-3xl md:text-5xl">{cfg.finale[step-1]}</motion.p>}
        {step >= 4 && <motion.div {...line}><h2 className="font-display font-bold text-3xl md:text-6xl"><GoldTitle text={cfg.finaleTitle} /></h2><p className="mt-6 text-lg md:text-xl opacity-90">{cfg.finaleSub}</p>
          <button className="btn mt-8" onClick={() => confetti(200)}>MORE CONFETTI 🎉</button></motion.div>}
      </div>
    </section>)
}
