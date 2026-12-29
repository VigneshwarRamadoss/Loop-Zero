import test from 'node:test'
import assert from 'node:assert/strict'
import {transition,initial,available} from '../src/game.ts'
const run=(...ids)=>ids.reduce(transition,initial())
const inspect=['open','listen','file','registry']
const stamp=[...inspect,'compare','match','approve']
const reset=[...stamp,'reset','begin']
test('both inspections and comparison required',()=>{
 for(const id of ['file','registry','compare','match']){
  assert.equal(run(...stamp.filter(x=>x!==id)).approvals.length,0)
 }
 assert.equal(run(...stamp).desk.scene,'erased')
})
test('deterministic replay',()=>assert.deepEqual(run(...reset),run(...reset)))
test('death clears desk and retains facts and history',()=>{
 const s=run(...reset)
 assert.deepEqual(s.desk,initial().desk)
 assert.deepEqual(s.facts,['trained','approvalErases'])
 assert.deepEqual(s.approvals,['KV–0714'])
})
test('knowledge gates request and skips training',()=>{
 for(let i=0;i<reset.length;i++)assert.ok(!available(run(...reset.slice(0,i))).some(r=>r.id==='request'))
 assert.equal(run(...reset,'request').desk.scene,'requested')
 assert.equal(run(...reset,'open').desk.scene,'inspect')
})
test('invalid, duplicate and waiting events are inert',()=>{
 for(const seq of [inspect,stamp]){
  const s=run(...seq)
  for(const id of ['wait','tick','pause','approve','__proto__','file',null])assert.equal(transition(s,id),s)
 }
})
