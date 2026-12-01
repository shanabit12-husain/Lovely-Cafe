import {Link} from 'react-router-dom'
export default function Footer(){
  return(<footer className="footer"><div className="wrap fgrid">
    <div><div className="logo" style={{color:'#fff'}}>🍒 Lovely<b>Cafe</b></div><p>Your Break. Your Food. Your Time.</p></div>
    <div><h4>Links</h4><Link to="/">Home</Link><Link to="/orders">My Orders</Link></div>
    <div><h4>Contact</h4><p>Food Court, Lovely Professional University, Phagwara, Punjab</p><p>hello@lovelycafe.demo · +91 98765 43210</p></div>
  </div><p className="copy">© 2026 Lovely Cafe – frontend demo project. No real payments.</p></footer>)
}
