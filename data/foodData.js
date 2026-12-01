const u=(id)=>`https://images.unsplash.com/photo-${id}?w=500&q=70&auto=format&fit=crop`
export const categories=[{n:'All',e:'🍽️'},{n:'Pizza',e:'🍕'},{n:'Burger',e:'🍔'},{n:'Sandwich',e:'🥪'},{n:'South Indian',e:'🥞'},{n:'Chinese',e:'🍜'},{n:'Snacks',e:'🥟'},{n:'Beverages',e:'🥤'},{n:'Desserts',e:'🍮'}]
export const foods=[
{id:1,name:'Veg Burger',price:60,cat:'Burger',rest:1,rating:4.4,e:'🍔',img:u('1568901346375-23c9450c58cd')},
{id:2,name:'Cheese Pizza',price:120,cat:'Pizza',rest:2,rating:4.6,e:'🍕',img:u('1513104890138-7c749659a591')},
{id:3,name:'Masala Dosa',price:80,cat:'South Indian',rest:5,rating:4.7,e:'🥞',img:u('1589301760014-d929f3979dbc')},
{id:4,name:'Paneer Sandwich',price:70,cat:'Sandwich',rest:3,rating:4.3,e:'🥪',img:u('1528735602780-2552fd46c7af')},
{id:5,name:'Samosa',price:20,cat:'Snacks',rest:4,rating:4.8,e:'🥟',img:u('1601050690597-df0568f70950')},
{id:6,name:'Cold Coffee',price:50,cat:'Beverages',rest:6,rating:4.5,e:'🥤',img:u('1461023058943-07fcbe16d735')},
{id:7,name:'French Fries',price:60,cat:'Snacks',rest:4,rating:4.2,e:'🍟',img:u('1573080496219-bb080dd4f877')},
{id:8,name:'Chole Bhature',price:90,cat:'Snacks',rest:1,rating:4.6,e:'🍛',img:u('1626132647523-66f5bf380027')},
{id:9,name:'Veg Hakka Noodles',price:90,cat:'Chinese',rest:2,rating:4.3,e:'🍜',img:u('1585032226651-759b368d7246')},
{id:10,name:'Gulab Jamun',price:40,cat:'Desserts',rest:1,rating:4.5,e:'🍮',img:u('1666190094762-1a2a2d1b4e5a')},
{id:11,name:'Masala Chai',price:15,cat:'Beverages',rest:6,rating:4.9,e:'☕',img:u('1561336313-0bd5e0b27ec8')},
{id:12,name:'Idli Sambar',price:50,cat:'South Indian',rest:5,rating:4.4,e:'🍚',img:u('1589301760014-d929f3979dbc')}]
// Simulated status: moves forward with time; "Collected" is set by the student
export const STEPS=['Order Received','Preparing','Ready for Pickup','Collected']
export const getStatus=(o,now)=>{if(o.collected)return 3;const s=(now-o.placedAt)/1000;return s<15?0:s<40?1:2}
