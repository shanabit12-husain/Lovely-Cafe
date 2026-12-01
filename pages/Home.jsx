import {useState} from 'react'
import Hero from '../components/Hero.jsx'
import CategorySection from '../components/CategorySection.jsx'
import RestaurantCard from '../components/RestaurantCard.jsx'
import FoodCard from '../components/FoodCard.jsx'
import {foods} from '../data/foodData.js'
import {restaurants} from '../data/restaurantData.js'
const steps=[['🍔','Browse your favourite food'],['⏰','Order and select pickup time'],['🎟️','Collect using your digital token']]
const why=[['⚡','Skip the queue','Order during class, pick up in seconds.'],['🎟️','Digital tokens','One token number per order, no shouting.'],['📈','Happier vendors','Orders arrive evenly, not all at once.']]
const reviews=[['Aarav, B.Tech CSE','Got my samosa in the 15-minute break and still made it to class.'],['Simran, BBA','The token system is so easy. No more fighting at the counter.'],['Rohan, MCA','Cold coffee ready exactly when I reached. Love it!']]
export default function Home({q,setQ,cart,add}){
  const [cat,setCat]=useState('All'),[rest,setRest]=useState(0)
  const list=foods.filter(f=>(cat==='All'||f.cat===cat)&&(!rest||f.rest===rest)&&(f.name+restaurants.find(r=>r.id===f.rest).name).toLowerCase().includes(q.toLowerCase()))
  const pickRest=id=>{setRest(rest===id?0:id);document.getElementById('food').scrollIntoView({behavior:'smooth'})}
  return(<main>
    <Hero q={q} setQ={setQ}/>
    <CategorySection cat={cat} setCat={setCat}/>
    <section className="wrap sec" id="restaurants"><h2>Popular restaurants</h2><div className="grid">
      {restaurants.map(r=><RestaurantCard key={r.id} r={r} active={rest===r.id} onClick={()=>pickRest(r.id)}/>)}</div></section>
    <section className="wrap"><div className="special"><div><span className="pill light">Today's Special</span><h2>Hot Samosa Combo</h2><p>Samosa + Masala Chai for just ₹35. Perfect for a 15-minute break.</p>
      <button className="btn white" onClick={()=>{add(5,1);add(11,1)}}>Add combo to cart</button></div><span style={{fontSize:'6rem'}}>🥟</span></div></section>
    <section className="wrap sec" id="food"><div className="row"><h2>Popular food {rest?`· ${restaurants.find(r=>r.id===rest).name}`:''}</h2>
      {(rest||cat!=='All'||q)&&<button className="link" onClick={()=>{setRest(0);setCat('All');setQ('')}}>Clear filters</button>}</div>
      {list.length?<div className="grid">{list.map(f=><FoodCard key={f.id} f={f} qty={cart[f.id]} add={add}/>)}</div>:<div className="empty"><span style={{fontSize:'3rem'}}>🔍</span><p>No dishes match your search. Try clearing filters.</p></div>}</section>
    <section className="wrap sec"><h2>Bestsellers</h2><div className="grid">{foods.filter(f=>f.rating>=4.6).map(f=><FoodCard key={'b'+f.id} f={f} qty={cart[f.id]} add={add}/>)}</div></section>
    <section className="alt"><div className="wrap sec"><h2>How it works</h2><div className="grid3">{steps.map(([e,t],i)=><div key={t} className="step"><div className="circle">{e}</div><b>Step {i+1}</b><p>{t}</p></div>)}</div></div></section>
    <section className="wrap sec"><h2>Why choose Lovely Cafe</h2><div className="grid3">{why.map(([e,t,d])=><div key={t} className="card pad"><span style={{fontSize:'2rem'}}>{e}</span><h3>{t}</h3><p className="muted">{d}</p></div>)}</div></section>
    <section className="alt"><div className="wrap sec"><h2>What students say</h2><div className="grid3">{reviews.map(([n,t])=><div key={n} className="card pad"><p>“{t}”</p><b>{n}</b></div>)}</div></div></section>
  </main>)
}
