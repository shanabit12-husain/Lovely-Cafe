import {categories} from '../data/foodData.js'
export default function CategorySection({cat,setCat}){
  return(<section className="wrap sec"><h2>What's on your mind?</h2><div className="cats">
    {categories.map(c=><button key={c.n} className={'cat '+(cat===c.n?'on':'')} onClick={()=>setCat(c.n)}><span>{c.e}</span>{c.n}</button>)}
  </div></section>)
}
