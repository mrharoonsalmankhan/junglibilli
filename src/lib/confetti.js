export function confetti(n = 140) {
  const c = document.createElement('canvas')
  Object.assign(c.style, { position:'fixed', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:100 })
  c.width = innerWidth; c.height = innerHeight; document.body.appendChild(c)
  const x = c.getContext('2d'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const cols = ['#f9c6d9','#c9b6f2','#e6c98a','#ffffff','#f3e2b3']
  const P = Array.from({ length: reduce ? 30 : n }, () => ({ x: innerWidth/2 + (Math.random()-.5)*200, y: innerHeight*.6, vx:(Math.random()-.5)*14, vy:-Math.random()*16-4, s:4+Math.random()*6, r:Math.random()*6, c:cols[Math.random()*5|0] }))
  let t = 0
  ;(function f(){ x.clearRect(0,0,c.width,c.height)
    P.forEach(p => { p.vy+=.35; p.x+=p.vx; p.y+=p.vy; p.r+=.1; x.save(); x.translate(p.x,p.y); x.rotate(p.r); x.fillStyle=p.c; x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2); x.restore() })
    ++t < 200 ? requestAnimationFrame(f) : c.remove() })()
}
