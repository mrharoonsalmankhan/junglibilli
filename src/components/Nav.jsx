import { useEffect, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { Menu, X, ArrowUp } from 'lucide-react'
const links = [['hero','Home'],['gallery','Memories'],['note','Note'],['amazing','25 Things'],['fun','Fun Zone'],['cake','Cake'],['finale','Finale']]
export default function Nav() {
  const { scrollYProgress } = useScroll(); const [open, setOpen] = useState(false); const [top, setTop] = useState(false)
  useEffect(() => { const f = () => setTop(scrollY > 600); addEventListener('scroll', f); return () => removeEventListener('scroll', f) }, [])
  return (<>
    <motion.div className="fixed top-0 left-0 right-0 h-1 z-50 origin-left bg-gradient-to-r from-blush via-gold to-lav" style={{ scaleX: scrollYProgress }} />
    <nav className="fixed top-[max(.75rem,env(safe-area-inset-top))] left-1/2 -translate-x-1/2 z-40 glass rounded-full px-4 py-2 w-[92%] max-w-3xl">
      <div className="flex items-center justify-between"><span className="font-script text-2xl">🎂 Birthday</span>
        <div className="hidden md:flex gap-5 text-sm">{links.map(([id,l]) => <a key={id} href={`#${id}`} className="hover:text-purple-500">{l}</a>)}</div>
        <button className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div>
      {open && <div className="md:hidden flex flex-col gap-3 py-3 text-center">{links.map(([id,l]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{l}</a>)}</div>}
    </nav>
    {top && <button aria-label="Back to top" onClick={() => scrollTo({ top:0, behavior:'smooth' })} className="fixed bottom-5 left-4 z-40 glass rounded-full p-3"><ArrowUp size={20}/></button>}
  </>)
}
