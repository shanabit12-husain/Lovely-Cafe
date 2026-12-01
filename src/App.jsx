import {useState,useEffect} from 'react'
import {Routes,Route,useNavigate} from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Cart from './components/Cart.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import MyOrders from './pages/MyOrders.jsx'
import OrderSuccess from './pages/OrderSuccess.jsx'
import {foods} from './data/foodData.js'
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
export default function App(){
  const [cart,setCart]=useState(()=>load('lc_cart',{}))
  const [orders,setOrders]=useState(()=>load('lc_orders',[]))
  const [open,setOpen]=useState(false)
  const [q,setQ]=useState('')
  const nav=useNavigate()
  useEffect(()=>localStorage.setItem('lc_cart',JSON.stringify(cart)),[cart])
  useEffect(()=>localStorage.setItem('lc_orders',JSON.stringify(orders)),[orders])
  const add=(id,d=1)=>setCart(c=>{const n=(c[id]||0)+d,x={...c};n<=0?delete x[id]:x[id]=n;return x})
  const remove=id=>setCart(c=>{const x={...c};delete x[id];return x})
  const count=Object.values(cart).reduce((a,b)=>a+b,0)
  const items=Object.entries(cart).map(([id,qty])=>({...foods.find(f=>f.id==id),qty}))
  const total=items.reduce((s,i)=>s+i.price*i.qty,0)
  const place=slot=>{
    const num=Math.max(101,...orders.map(o=>o.num))+1
    const o={id:'ORD'+Date.now().toString().slice(-6),num,token:'LC'+num,items:items.map(({id,name,price,qty})=>({id,name,price,qty})),total,slot,date:new Date().toISOString(),placedAt:Date.now(),collected:false}
    setOrders([o,...orders]);setCart({});setOpen(false);nav('/success/'+o.id)
  }
  const collect=id=>setOrders(os=>os.map(o=>o.id===id?{...o,collected:true}:o))
  return(<>
    <Navbar count={count} q={q} setQ={setQ} onCart={()=>setOpen(true)}/>
    <Routes>
      <Route path="/" element={<Home q={q} setQ={setQ} cart={cart} add={add}/>}/>
      <Route path="/orders" element={<MyOrders orders={orders} collect={collect}/>}/>
      <Route path="/success/:id" element={<OrderSuccess orders={orders} collect={collect}/>}/>
    </Routes>
    <Footer/>
    <Cart open={open} onClose={()=>setOpen(false)} items={items} total={total} add={add} remove={remove} onPlace={place}/>
  </>)
}
