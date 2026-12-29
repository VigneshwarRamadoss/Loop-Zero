const base=import.meta.env.BASE_URL
export function Office(){
 return <div className="office" aria-hidden><img src={base+'office.png'} alt=""/><i/></div>
}
export function Portrait(){
 return <img className="portrait" src={base+'kael.png'} alt="Kael Vance, wavy dark hair and navy archive uniform"/>
}
export function Envelope(){
 return <div className="folder"><img src={base+'envelope.png'} alt="String-tied citizen file"/><b>SEALED</b></div>
}
