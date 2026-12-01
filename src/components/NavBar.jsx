import {useState} from 'react'
import {Link,useNavigate,useLocation} from 'react-router-dom'
import {Search,ShoppingBag,User,Menu,X} from 'lucide-react'
export const goTo=(nav,loc,id)=>{const go=()=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'});loc.pathname==='/'?go():(nav('/'),setTimeout(go,150))}
export default function Navbar({count,q,setQ,onCart}){
  const [m,setM]=useState(false);const nav=useNavigate();const loc=useLocation()
  const link=(id)=>()=>{setM(false);goTo(nav,loc,id)}
  return(<header className="nav"><div className="wrap nav-in">
    <Link to="/" className="logo" onClick={()=>setM(false)}>🍒 Lovely<b>Cafe</b></Link>
    <nav className={'links '+(m?'show':'')}>
      <Link to="/" onClick={()=>{setM(false);window.scrollTo(0,0)}}>Home</Link>
      <a onClick={link('food')}>Explore Food</a><a onClick={link('restaurants')}>Restaurants</a>
      <Link to="/orders" onClick={()=>setM(false)}>My Orders</Link>
    </nav>
    <div className="search nav-search"><Search size={16}/><input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&goTo(nav,loc,'food')} placeholder="Search dishes..."/></div>
    <button className="icon-btn" aria-label="Cart" onClick={onCart}><ShoppingBag size={20}/>{count>0&&<span className="badge">{count}</span>}</button>
    <Link to="/orders" className="icon-btn" aria-label="Profile"><User size={20}/></Link>
    <button className="icon-btn menu-btn" onClick={()=>setM(!m)} aria-label="Menu">{m?<X/>:<Menu/>}</button>
  </div></header>)
}
