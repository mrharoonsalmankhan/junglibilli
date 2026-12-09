import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gift, Smile, Wand2 } from 'lucide-react'
import cfg from '../config/birthdayConfig'
import { Section, Reveal } from './ui'
import { confetti } from '../lib/confetti'
const pick = (arr, prev) => { let v; do v = arr[Math.random()*arr.length|0]; while (v === prev && arr.length > 1); return v }
const Out = ({ text }) => <AnimatePresence mode="wait"><motion.p key={text} initial={{ opacity:0, scale:.8, y:10 }} animate={{ opacity:1, scale:1, y:0 }} exit={{ opacity:0 }} className="font-display text-xl mt-4 min-h-[3.5rem]">{text}</motion.p></AnimatePresence>
export default function FunZone() {
  const [comp, setComp] = useState(''), [wish, setWish] = useState(''), [gift, setGift] = useState(false)
  return (
    <Section id="fun" title="OKAY, TIME FOR SOME FUN! 🎉">
      <div className="grid md:grid-cols-2 gap-6">
        <Reveal className="glass rounded-3xl p-6 text-center"><h3 className="font-script text-3xl mb-3">Compliments</h3>
          <button className="btn" onClick={() => setComp(pick(cfg.randomCompliments, comp))}><Smile size={18}/> Dabati Raho</button><Out text={comp} /></Reveal>
        <Reveal className="glass rounded-3xl p-6 text-center"><h3 className="font-script text-3xl mb-3">Say Aameen</h3>
          <button className="btn animate-pulse" onClick={() => { setWish(pick(cfg.wishes, wish)); confetti(50) }}><Wand2 size={18}/> PRESS AGAIN AND AGAIN</button><Out text={wish} /></Reveal>
        <Reveal className="md:col-span-2"><h3 className="font-script text-3xl text-center mb-4">Birthday Facts</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{cfg.facts.map((f, i) => <motion.div key={i} whileHover={{ scale:1.04 }} className="glass rounded-2xl p-5 text-sm">🎈 {f}</motion.div>)}</div></Reveal>
        <Reveal className="md:col-span-2 glass rounded-3xl p-8 text-center"><h3 className="font-script text-3xl mb-4">Magic Gift Box</h3>
          {!gift ? <motion.button aria-label="Open gift box" onClick={() => { setGift(true); confetti(220) }} animate={{ rotate:[-4,4,-4] }} transition={{ repeat:Infinity, duration:1 }} className="mx-auto block"><Gift size={110} className="text-pink-400 drop-shadow-lg"/><span className="btn mt-3">OPEN ME</span></motion.button>
            : <motion.p initial={{ scale:.3, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ type:'spring' }} className="font-display text-xl md:text-3xl font-bold">{cfg.giftMessage}</motion.p>}
        </Reveal>
      </div>
    </Section>)
}
