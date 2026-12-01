import {Search} from 'lucide-react'
export default function Hero({q,setQ}){
  const go=()=>document.getElementById('food')?.scrollIntoView({behavior:'smooth'})
  return(<section className="hero"><div className="wrap hero-in">
    <div><span className="pill">Your Break. Your Food. Your Time.</span>
      <h1>Discover the best food around your campus.</h1><p>Order online and skip the queue.</p>
      <div className="search hero-search"><Search size={18}/><input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&go()} placeholder="Search for dishes, restaurants..."/></div>
      <button className="btn" onClick={go}>Explore Food</button></div>
    <div className="hero-art"><span style={{fontSize:'7rem'}}>🍔</span><span style={{fontSize:'5rem'}}>🍕</span><span style={{fontSize:'5rem'}}>🥟</span><span style={{fontSize:'6rem'}}>🥤</span></div>
  </div></section>)
}
