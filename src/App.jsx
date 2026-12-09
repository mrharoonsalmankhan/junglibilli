import { useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import cfg from './config/birthdayConfig'
import Opening from './components/Opening'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Gallery from './components/Gallery'
import Note from './components/Note'
import Amazing from './components/Amazing'
import FunZone from './components/FunZone'
import Cake from './components/Cake'
import Finale from './components/Finale'
import Music from './components/Music'
import { confetti } from './lib/confetti'
export default function App() {
  const [entered, setEntered] = useState(false), audio = useRef()
  const enter = () => { setEntered(true); confetti(220); audio.current?.play().catch(() => {}) }
  return (
    <>
      <audio ref={audio} src={cfg.musicPath} loop preload="auto" />
      <AnimatePresence>{!entered && <Opening onEnter={enter} />}</AnimatePresence>
      {entered && <>
        <Nav /><main><Hero /><Gallery /><Note /><Amazing /><FunZone /><Cake /><Finale /></main>
        <footer className="text-center py-10 px-4"><p className="font-script text-3xl">With love & friendship, {cfg.senderName} 🎂</p><p className="text-xs opacity-60 mt-2">Made with care for {cfg.name}</p></footer>
        <Music audio={audio} />
      </>}
    </>)
}
