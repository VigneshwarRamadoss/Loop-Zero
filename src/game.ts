import {actions,records,type Rule,type Scene,type Memory} from './story.ts'
const fresh = (scene:Scene='arrival')=>({scene,seen:[] as string[],stamp:''})
export const initial = ()=>({desk:fresh(),facts:[] as Memory[],approvals:[] as string[]})
export type State = ReturnType<typeof initial>

export function available({desk,facts}:State):Rule[]{
  const [a,b]=records
  return actions.filter((r:Rule)=>r.from===desk.scene &&
    (!r.needs||facts.includes(r.needs)) &&
    (!r.learn||!facts.includes(r.learn)||!!r.stamp) &&
    (!r.learnDesk||!desk.seen.includes(r.learnDesk)) &&
    (!r.requires||r.requires.every(id=>desk.seen.includes(id))) &&
    (!r.match||(a.number===b.number&&a.portrait===b.portrait)))
}
export function transition(s:State,id:string):State{
  const r=available(s).find(a=>a.id===id)
  if(!r)return s
  const scene=r.to==='reveal'&&s.facts.includes('trained')?'inspect':r.to??s.desk.scene
  return {
    desk:r.death?fresh(scene):{scene,stamp:r.stamp??s.desk.stamp,
      seen:r.learnDesk?[...s.desk.seen,r.learnDesk]:s.desk.seen},
    facts:r.learn?[...new Set([...s.facts,r.learn])]:s.facts,
    approvals:r.stamp?[...s.approvals,r.stamp]:s.approvals
  }
}
