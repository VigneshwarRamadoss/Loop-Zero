import {initial,transition} from './game.ts'
const key='lz.g1.v1'
export function read():string[]|null{
 try{
  const ids=JSON.parse(localStorage.getItem(key)??'null')
  if(!Array.isArray(ids))return null
  let s=initial()
  for(const id of ids){
   const next=transition(s,id)
   if(next===s)return null
   s=next
  }
  return ids
 }catch{return null}
}
export function save(ids:string[]|null){
 try{
  if(ids)localStorage.setItem(key,JSON.stringify(ids))
  else localStorage.removeItem(key)
  return true
 }catch{return false}
}
