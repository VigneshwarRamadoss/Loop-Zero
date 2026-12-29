import {writeFileSync} from 'node:fs'
// Deterministic original foley, mono PCM.
let seed=717
for(const [name,length] of Object.entries({clock:.22,delivery:1.1,paper:.32,stamp:.45,reverse:1.2})){
 const n=Math.floor(length*22050), b=Buffer.alloc(44+n*2)
 b.write('RIFF');b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8)
 b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22)
 b.writeUInt32LE(22050,24);b.writeUInt32LE(44100,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34)
 b.write('data',36);b.writeUInt32LE(n*2,40)
 for(let i=0;i<n;i++){
  const t=i/22050,h=(seed=seed*16807%2147483647)/1073741824-1
  const tick=x=>Math.exp(-48*x)*(Math.sin(7900*x)+h)
  const hit=x=>Math.exp(-19*x)*(Math.sin(580*x)+h*.65)
  const v={clock:tick(t),paper:h*Math.sin(t*10)**4*.45,stamp:hit(t),
  reverse:tick((length-t)%.24),delivery:t<.85?Math.sin(t*3.69)*(.22*h+.19*Math.sin(500*t+t*t*680)):hit(t-.85)}[name]
  b.writeInt16LE(v*15000,44+2*i)
 }
 writeFileSync('public/'+name+'.wav',b)
}
