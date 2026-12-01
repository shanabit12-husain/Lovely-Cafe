import {Link,useParams} from 'react-router-dom'
import {Tracker} from './MyOrders.jsx'
export default function OrderSuccess({orders,collect}){
  const o=orders.find(x=>x.id===useParams().id)
  if(!o)return<main className="wrap sec page"><div className="empty"><h3>Order not found</h3><Link className="btn" to="/">Back to home</Link></div></main>
  return(<main className="wrap sec page"><div className="card pad success">
    <div className="tick">✓</div><h2>Order confirmed!</h2><p className="muted">Show this token at the counter at your pickup time.</p>
    <div className="token big">{o.token}</div>
    <p>Pickup at <b>{o.slot}</b> · Total <b>₹{o.total}</b> · {o.id}</p>
    <p className="muted">{o.items.map(i=>`${i.name} × ${i.qty}`).join(', ')}</p>
    <Tracker o={o} collect={collect}/>
    <div className="row" style={{justifyContent:'center',gap:12,marginTop:20}}><Link className="btn" to="/orders">View my orders</Link><Link className="btn ghost" to="/">Order more</Link></div></div></main>)
}
