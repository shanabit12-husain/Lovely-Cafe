import {Clock} from 'lucide-react'
export const makeSlots=(prep)=>{const t=new Date(Date.now()+prep*60000);t.setMinutes(Math.ceil(t.getMinutes()/10)*10,0,0)
  return Array.from({length:6},(_,i)=>new Date(t.getTime()+i*10*60000).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'}))}
export default function PickupSlots({slots,slot,setSlot,prep}){
  return(<div className="slots"><h4>Pick-up time</h4><p className="muted"><Clock size={13}/> Estimated preparation: {prep} min</p>
    <div className="slot-grid">{slots.map(s=><button key={s} className={'slot '+(slot===s?'on':'')} onClick={()=>setSlot(s)}>{s}</button>)}</div></div>)
}
