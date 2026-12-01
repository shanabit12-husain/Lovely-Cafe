import {useState,useEffect} from 'react'
import {Link} from 'react-router-dom'
import {STEPS,getStatus} from '../data/foodData.js'
export const useNow=()=>{const [n,setN]=useState(Date.now());useEffect(()=>{const t=setInterval(()=>setN(Date.now()),2000);return()=>clearInterval(t)},[]);return n}
export function Tracker({o,collect}){
  const now=useNow(),s=getStatus(o,now)
  return(<div style={{width:'100%'}}><div className="track">{STEPS.map((t,i)=><div key={t} className={'tstep '+(i<=s?'done':'')}><div className="dot">{i<s?'✓':i+1}</div><small>{t}</small></div>)}</div>
    {s===2&&<button className="btn full" onClick={()=>collect(o.id)}>I collected my food</button>}</div>)
}
export default function MyOrders({orders,collect}){
  return(<main className="wrap sec page"><h2>My Orders</h2>
    {orders.length===0?<div className="empty"><span style={{fontSize:'4rem'}}>🧾</span><h3>No orders yet</h3><p className="muted">Your orders and pickup tokens will show up here.</p><Link className="btn" to="/">Order food</Link></div>
    :orders.map(o=><div key={o.id} className="card pad order">
      <div className="row"><div><b>{o.id}</b><p className="muted">{new Date(o.date).toLocaleString('en-IN')}</p></div><div className="token">{o.token}</div></div>
      <p>{o.items.map(i=>`${i.name} × ${i.qty}`).join(', ')}</p>
      <div className="row"><span>Pickup: <b>{o.slot}</b></span><b>₹{o.total}</b></div>
      <Tracker o={o} collect={collect}/></div>)}</main>)
}
