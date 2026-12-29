// Provisional Gate 1 script
export const records = ['Citizen file','Registry copy'].map((label,i)=>({
  label, name:'Kael Vance', number:'KV–0714', id:i?'registry':'file', portrait:'kael'
}))
export const scenes = {
  arrival:['Pneumatic delivery','A sealed citizen file lands on your desk.'],
  reveal:['Kael Vance','That’s my photograph.'],
  inspect:['Thorne · Intercom','Match the face. Check the number. Approve to restore the record.'],
  compare:['Identity check','Compare the portraits and citizen numbers side by side.'],
  matched:['✓ Identity confirmed','Both portraits and numbers match. Approve this file to restore the record.'],
  erased:['KAEL VANCE / RECORD ERASED','Your approval erased you.'],
  rewind:['Clock reversing','The same shift begins again.'],
  requested:['Earlier copy requested','Request accepted. End of Gate 1 prototype.']
}
export type Scene = keyof typeof scenes
export const actions = [
  {id:'open',from:'arrival',label:'Open citizen file',to:'reveal'},
  {id:'listen',from:'reveal',label:'Answer intercom',to:'inspect',learn:'trained'},
  {id:'file',from:'inspect',label:'Inspect citizen file',learnDesk:'file'},
  {id:'registry',from:'inspect',label:'Inspect registry copy',learnDesk:'registry'},
  {id:'compare',from:'inspect',label:'Compare records',requires:['file','registry'],to:'compare'},
  {id:'match',from:'compare',label:'Confirm face & number match',match:true,to:'matched'},
  {id:'approve',from:'matched',label:'Approve Kael’s file',stamp:'KV–0714',learn:'approvalErases',to:'erased'},
  {id:'reset',from:'erased',label:'Return to the clock',death:true,to:'rewind'},
  {id:'begin',from:'rewind',label:'Begin Shift',to:'arrival'},
  {id:'request',from:'arrival',label:'Request earlier copy',needs:'approvalErases',to:'requested'}
] satisfies Rule[]
export type Memory = 'trained'|'approvalErases'
export type Rule = {id:string,from:Scene,label:string,to?:Scene,learn?:Memory,needs?:Memory,
  requires?:string[],learnDesk?:string,match?:boolean,stamp?:string,death?:boolean}
export const replay = ['Kael Vance','I remember the stamp. I can ask for an earlier copy.']
export const shortcut = ['Identity check','Inspect both copies.']
