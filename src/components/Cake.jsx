import { useState } from 'react'
import { motion } from 'framer-motion'
import { confetti } from '../lib/confetti'
import { Section, Balloons, Petals } from './ui'
const spr = [[50,190,'#fff'],[80,205,'#f3dfa8'],[110,196,'#c9b6f2'],[140,208,'#fff'],[170,192,'#f3dfa8'],[200,206,'#c9b6f2'],[75,140,'#fff'],[105,150,'#f3dfa8'],[150,138,'#fbd5e3'],[180,148,'#fff'],[100,100,'#f3dfa8'],[130,106,'#fff'],[158,98,'#c9b6f2']]
const Grad = ({ id, a, b }) => <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a}/><stop offset="1" stopColor={b}/></linearGradient>
export default function Cake() {
  const [lit, setLit] = useState(true)
  return (
    <Section id="cake" dark title="MAKE A WISH! 🎂">
      {!lit && <><Balloons n={8} /><Petals n={10} /></>}
      <div className="flex flex-col items-center">
        <div className="relative">
          <div className="absolute inset-0 -m-10 rounded-full pointer-events-none" style={{ background: lit ? 'radial-gradient(circle at 50% 22%,rgba(255,200,100,.35),transparent 55%)' : 'none', transition:'background 1s' }} />
          <svg viewBox="0 0 260 270" className="relative w-72 sm:w-80 md:w-[26rem] overflow-visible" role="img" aria-label="Birthday cake">
            <defs><Grad id="g1" a="#fbd5e3" b="#ee8fb4"/><Grad id="g2" a="#e4d8fb" b="#a78bdc"/><Grad id="g3" a="#f8e7b9" b="#c9a24f"/>
              <radialGradient id="halo"><stop offset="0" stopColor="#ffd36b" stopOpacity=".9"/><stop offset="1" stopColor="#ffd36b" stopOpacity="0"/></radialGradient></defs>
            <ellipse cx="130" cy="246" rx="120" ry="14" fill="url(#g3)"/><ellipse cx="130" cy="240" rx="108" ry="10" fill="#fff3d0"/>
            <rect x="30" y="170" width="200" height="68" rx="16" fill="url(#g1)"/>
            <rect x="55" y="118" width="150" height="56" rx="14" fill="url(#g2)"/>
            <rect x="80" y="78" width="100" height="44" rx="12" fill="url(#g1)"/>
            {[[30,170,200],[55,118,150],[80,78,100]].map(([x0,y,w],k) => <g key={k} fill="#fff"><rect x={x0} y={y} width={w} height="14" rx="7"/>{Array.from({length:Math.floor(w/22)},(_,i)=><circle key={i} cx={x0+12+i*22} cy={y+14} r="7"/>)}</g>)}
            {spr.map(([x,y,c],i) => <rect key={i} x={x} y={y} width="6" height="2.4" rx="1.2" fill={c} transform={`rotate(${i*37} ${x} ${y})`}/>)}
            {[96,113,130,147,164].map((cx,i) => <g key={i}>
              <rect x={cx-3.5} y="52" width="7" height="28" rx="2" fill={i%2?'#fff':'#f3dfa8'} stroke="#e6c98a" strokeWidth=".6"/>
              {lit ? <><circle cx={cx} cy="42" r="20" fill="url(#halo)"/><ellipse className="flame" cx={cx} cy="43" rx="5.5" ry="10" fill="#ffd36b" style={{ animationDelay:`${i*.12}s` }}/><ellipse cx={cx} cy="46" rx="2.4" ry="5" fill="#fff6d6"/></>
                : <motion.ellipse cx={cx} cy="44" rx="3" ry="6" fill="#fff" initial={{ opacity:.7, cy:44, rx:3 }} animate={{ opacity:0, cy:0, rx:9 }} transition={{ duration:2.4, delay:i*.15 }}/>}
            </g>)}
          </svg>
        </div>
        {lit ? <button className="btn mt-8" onClick={() => { setLit(false); confetti(220) }}>BLOW OUT THE CANDLES</button>
          : <motion.p initial={{ opacity:0, y:24, filter:'blur(8px)' }} animate={{ opacity:1, y:0, filter:'blur(0px)' }} transition={{ duration:1.2 }} className="relative font-display font-bold text-3xl md:text-5xl gold-text text-center mt-8 max-w-2xl">MAY ALL YOUR WISHES FIND THEIR WAY TO YOU!</motion.p>}
        {!lit && <button className="relative underline mt-5 text-sm opacity-70 min-h-[44px]" onClick={() => setLit(true)}>Relight the candles</button>}
      </div>
    </Section>)
}
