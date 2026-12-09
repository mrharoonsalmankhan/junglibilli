import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import cfg from '../config/birthdayConfig'
import { Section } from './ui'
export default function Amazing() {
  const [shown, setShown] = useState({})
  return (
    <Section id="amazing" title="25 THINGS THAT MAKE YOU AMAZING ✨" sub="Tap each card to reveal.">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
        {cfg.compliments.slice(0, 25).map((c, i) => (
          <motion.button key={i} onClick={() => setShown(s => ({ ...s, [i]: !s[i] }))} initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:(i%5)*.08 }} whileHover={{ scale:1.05 }} whileTap={{ scale:.97 }}
            className="glass rounded-2xl p-4 min-h-[130px] flex flex-col items-center justify-center text-center">
            {shown[i] ? <p className="text-sm md:text-base">{c}</p> : <><Sparkles className="text-gold mb-1"/><span className="font-display text-3xl gold-text">{i+1}</span></>}
          </motion.button>))}
      </div>
    </Section>)
}
