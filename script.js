const API = './products.json';
const productsEl = document.getElementById('products');
const cartCount = document.getElementById('cartCount');
let products = [];
let cart = JSON.parse(localStorage.getItem('ps_cart') || '[]');
function saveCart(){ localStorage.setItem('ps_cart', JSON.stringify(cart)); renderCartCount(); }
function renderCartCount(){ cartCount.textContent = cart.reduce((s,i)=>s+i.qty,0); }
function renderProducts(){ productsEl.innerHTML=''; products.forEach(p=>{ const card=document.createElement('div');card.className='card'; card.innerHTML=`<img src="${p.image}" alt="${p.title}"><h4>${p.title}</h4><p>${p.price.toFixed(2)} ج.م</p><button data-id="${p.id}">عرض</button>`; productsEl.appendChild(card); card.querySelector('button').addEventListener('click', ()=>{ addToCart(p.id,1); }); }); }
function addToCart(id,qty){ const prod = products.find(p=>p.id===id); const inCart = cart.find(c=>c.id===id); if(inCart) inCart.qty+=qty; else cart.push({id:prod.id,title:prod.title,price:prod.price,qty}); saveCart(); alert('اتضاف للسلّة'); }
fetch(API).then(r=>r.json()).then(data=>{ products=data; renderProducts(); renderCartCount(); }).catch(e=>{ console.error(e); products=[{id:1,title:'تيشيرت',price:150,image:'https://via.placeholder.com/400x300?text=تيشيرت'}]; renderProducts(); });
