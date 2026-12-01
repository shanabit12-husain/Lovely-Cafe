import {useState,useMemo} from 'react'
import {X,Plus,Minus,Trash2} from 'lucide-react'
import PickupSlots,{makeSlots} from './PickupSlots.jsx'
export default function Cart({open,onClose,items,total,add,remove,onPlace}){
  const [slot,setSlot]=useState('')
  const n=items.reduce((s,i)=>s+i.qty,0), prep=Math.min(10+n*2,30)
  const slots=useMemo(()=>makeSlots(prep),[prep,open])
  return(<><div className={'overlay '+(open?'show':'')} onClick={onClose}/>
    <aside className={'drawer '+(open?'show':'')}>
      <div className="row dh"><h3>Your Cart ({n})</h3><button className="icon-btn" onClick={onClose}><X/></button></div>
      {items.length===0?<div className="empty"><span style={{fontSize:'4rem'}}>🛒</span><h3>Your cart is empty</h3><p className="muted">Add something tasty to skip the queue.</p><button className="btn" onClick={onClose}>Browse food</button></div>:<>
        <div className="citems">{items.map(i=><div key={i.id} className="citem"><span className="ce">{i.e}</span>
          <div style={{flex:1}}><b>{i.name}</b><p className="muted">₹{i.price} × {i.qty} = ₹{i.price*i.qty}</p></div>
          <div className="qty"><button onClick={()=>add(i.id,-1)}><Minus size={14}/></button>{i.qty}<button onClick={()=>add(i.id,1)}><Plus size={14}/></button></div>
          <button className="icon-btn" onClick={()=>remove(i.id)} aria-label="Remove"><Trash2 size={16}/></button></div>)}</div>
        <PickupSlots slots={slots} slot={slot} setSlot={setSlot} prep={prep}/>
        <div className="bill"><div className="row"><span>Subtotal</span><span>₹{total}</span></div><div className="row"><span>Pickup fee</span><span>Free</span></div>
          <div className="row tot"><span>Total</span><span>₹{total}</span></div>
          <button className="btn full" disabled={!slot} onClick={()=>{onPlace(slot);setSlot('')}}>{slot?'Place order & get token':'Select a pickup time'}</button></div></>}
    </aside></>)
}
