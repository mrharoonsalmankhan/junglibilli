import { useEffect, useState } from 'react'
import { Music2, Play, Pause, Volume2 } from 'lucide-react'
export default function Music({ audio }) {
  const [open, setOpen] = useState(false), [playing, setPlaying] = useState(false), [vol, setVol] = useState(.6), [t, setT] = useState(0), [dur, setDur] = useState(0), [missing, setMissing] = useState(false)
  useEffect(() => {
    const a = audio.current; if (!a) return
    const h = { play:() => setPlaying(true), pause:() => setPlaying(false), timeupdate:() => setT(a.currentTime), loadedmetadata:() => setDur(a.duration), error:() => setMissing(true) }
    Object.entries(h).forEach(([k, f]) => a.addEventListener(k, f)); a.volume = vol
    return () => Object.entries(h).forEach(([k, f]) => a.removeEventListener(k, f))
  }, [])
  const toggle = () => { const a = audio.current; playing ? a.pause() : a.play().catch(() => setMissing(true)) }
  return (
    <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 flex flex-col items-end gap-2">
      {open && (
        <div className="glass rounded-2xl p-4 w-64">
          {missing ? <p className="text-sm">🎵 Add your song at <b>public/audio/birthday-song.mp3</b> to enable music.</p> : <>
            <div className="flex items-center gap-3"><button aria-label={playing?'Pause':'Play'} onClick={toggle} className="btn !p-3">{playing ? <Pause size={18}/> : <Play size={18}/>}</button>
              <div className="flex items-end gap-1 h-8">{[0,1,2,3,4].map(i => <span key={i} className="w-1.5 rounded bg-gold" style={{ height:'20%', animation: playing ? `bar ${.5+i*.12}s ease-in-out infinite` : 'none' }}/>)}</div></div>
            <input aria-label="Progress" type="range" min="0" max={dur||1} value={t} onChange={e => audio.current.currentTime = e.target.value} className="w-full mt-3 accent-purple-400"/>
            <div className="flex items-center gap-2 mt-1"><Volume2 size={16}/><input aria-label="Volume" type="range" min="0" max="1" step=".05" value={vol} onChange={e => { setVol(+e.target.value); audio.current.volume = +e.target.value }} className="w-full accent-purple-400"/></div></>}
        </div>)}
      <button aria-label="Music player" onClick={() => setOpen(!open)} className="btn !p-3.5"><Music2 size={22}/></button>
    </div>)
}
