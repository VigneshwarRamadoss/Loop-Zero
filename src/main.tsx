import {useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import '@fontsource-variable/space-grotesk/index.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './style.css'
import {Office,Portrait,Envelope} from './Art'
import {records,scenes,replay,shortcut} from './story'
import {available,initial,transition} from './game'
import {read,save} from './save'

const defaults={master:75,effects:80,music:60,voice:80,mute:false,large:false,reduced:matchMedia('(prefers-reduced-motion)').matches}
function prefs(){
 try{return {...defaults,...JSON.parse(localStorage.getItem('lz.options')||'{}')} as typeof defaults}
 catch{return defaults}
}
function App(){
 const [ids,setIds]=useState(read)
 const [playing,start]=useState(false)
 const [options,set]=useState(prefs)
 const [warning,warn]=useState(false)
 const [confirming,confirm]=useState(false)
 const modal=useRef<HTMLDialogElement>(null)
 const main=useRef<HTMLElement>(null)
 const state=(ids??[]).reduce(transition,initial())
 const {scene,seen}=state.desk
 const wide=!playing||scene==='rewind'
 const learned=state.facts.includes('approvalErases')
 const [title,line]=scene==='arrival'&&learned?replay:scene==='inspect'&&learned?shortcut:scenes[scene]
 const sounds=useRef(new Set<HTMLAudioElement>())
 function sound(name:string){
  const a=new Audio(import.meta.env.BASE_URL+name+'.wav')
  a.volume=options.mute?0:options.master*options.effects/10000
  sounds.current.add(a)
  a.onended=()=>sounds.current.delete(a)
  a.play().catch(()=>sounds.current.delete(a))
 }
 function commit(next:string[]|null){
  warn(!save(next));setIds(next)
 }
 function enter(){
  if(!ids)commit([])
  start(true);sound('clock')
  if(scene==='arrival')sound('delivery')
 }
 function act(id:string){
  if(transition(state,id)===state)return
  commit([...(ids??[]),id])
  sound(id==='approve'?'stamp':id==='reset'?'reverse':id==='begin'?'delivery':'paper')
 }
 useEffect(()=>{
  try{localStorage.setItem('lz.options',JSON.stringify(options))}catch{warn(true)}
  sounds.current.forEach(a=>a.volume=options.mute?0:options.master*options.effects/10000)
 },[options])
 useEffect(()=>{
  if(playing)main.current?.querySelector('button')?.focus({preventScroll:true})
 },[playing,ids])
 useEffect(()=>{
  function key(e:KeyboardEvent){
   const d=modal.current!
   if(e.key==='Enter'&&e.repeat)e.preventDefault()
   if(e.key==='Escape'){
    e.preventDefault()
    if(confirming)confirm(false)
    else if(d.open)d.close()
    else d.showModal()
   }
   if(e.key.startsWith('Arrow')&&document.activeElement instanceof HTMLButtonElement){
    const buttons=Array.from((d.open?d:main.current!).querySelectorAll('button'))
    const i=buttons.indexOf(document.activeElement)
    if(i>=0){e.preventDefault();buttons[(i+buttons.length+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1))%buttons.length].focus()}
   }
  }
  window.addEventListener('keydown',key)
  return ()=>window.removeEventListener('keydown',key)
 },[confirming])
 function restart(){confirm(true);if(!modal.current?.open)modal.current?.showModal()}
 return <div className={'game '+(options.large?'large ':'')+(options.reduced?'still ':'')+(wide?'wide '+(playing?'rewind':'title'):scene)}>
 {wide&&<Office/>}
 <header><button aria-label={playing?'Pause':'Settings'} onClick={()=>modal.current?.showModal()}>{playing?'Ⅱ':'⚙'}</button></header>
 {warning&&<strong role="alert">Storage unavailable. Progress may be lost.</strong>}
 <main ref={main}>
 
 {!playing?<section className="menu">
 <button onClick={enter}>{ids?'Continue':'Begin Shift'}</button>
 {ids&&<button className="alt" onClick={restart}>New Game</button>}
 <small>Desktop recommended</small></section>:<>
 {scene==='arrival'&&<Envelope/>}
 {['reveal','inspect','compare','matched','erased'].includes(scene)&&<div className="pair">
 {records.slice(0,scene==='reveal'?1:2).map(r=>{
 const visible=seen.includes(r.id)
 const inspect=available(state).find(a=>a.id===r.id)
 return <article key={r.id}><div className="letterhead">◆　CIVIL ARCHIVE <span>{r.id==='file'?'01':'02'}</span></div><h2>{r.label}</h2><div className="fields">
 <Portrait/><div>CITIZEN<h3>{r.name}</h3>IDENTIFIER<h3>{visible?r.number:'••–••••'}</h3></div></div>
 <footer>{inspect?<button onClick={()=>act(inspect.id)}>{inspect.label}</button>:visible?'✓ Inspected':'Personal record'}<i/></footer></article>
 })}
 {scene==='erased'&&<strong className="stamp">APPROVED</strong>}
 </div>}
 <section aria-live="polite">{scene!=='arrival'&&<b>{title}</b>}{scene!=='requested'&&<p>{line}</p>}
 {available(state).filter(r=>!r.learnDesk).map(r=><button key={r.id} className={r.id==='open'&&learned?'alt':r.id} onClick={()=>act(r.id)}>{r.label}</button>)}
 {scene==='requested'&&<button onClick={restart}>New Game</button>}
 </section></>}
 </main>
 <dialog ref={modal} onClose={()=>confirm(false)} aria-label="Game menu">
 {confirming?<><h2>Clear all story progress?</h2><button onClick={()=>{confirm(false);modal.current?.close()}}>Cancel</button>
 <button className="approve" onClick={()=>{commit(null);start(false);modal.current?.close()}}>Confirm New Game</button></>:<>
 <h2>{playing?'Paused':'Settings'}</h2>
 {(['master','effects','voice','music'] as const).map(k=><label key={k}>{k}<input type="range" value={options[k]} onChange={e=>set({...options,[k]:+e.target.value})}/></label>)}
 
 {(['mute','large','reduced'] as const).map((k,i)=><label key={k}>{['Mute','Large text','Reduced motion'][i]}<input type="checkbox" checked={options[k]} onChange={e=>set({...options,[k]:e.target.checked})}/></label>)}
 <button onClick={()=>modal.current?.close()}>{playing?'Resume':'Close'}</button>
 {ids&&<button className="alt" onClick={restart}>New Game</button>}</>}
 </dialog></div>
}
createRoot(document.getElementById('root')!).render(<App/>)




