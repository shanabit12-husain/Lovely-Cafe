import {Star,Clock} from 'lucide-react'
export default function RestaurantCard({r,active,onClick}){
  return(<div className={'card rest '+(active?'sel':'')} onClick={onClick}>
    <div className="img" style={{background:'#ffe3e6'}}><span className="emo">{r.e}</span><img src={r.img} alt={r.name} loading="lazy" onError={e=>e.target.style.display='none'}/>
      <span className={'status '+(r.open?'open':'closed')}>{r.open?'Open':'Closed'}</span></div>
    <div className="body"><div className="row"><h3>{r.name}</h3><span className="rate"><Star size={12} fill="#fff"/>{r.rating}</span></div>
      <p className="muted">{r.cat}</p><p className="muted row"><span><Clock size={13}/> {r.time} min prep</span><span>{r.price}</span></p></div></div>)
}
