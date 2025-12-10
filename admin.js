const loginSection = document.getElementById('loginSection');
const panel = document.getElementById('panel');
const loginBtn = document.getElementById('loginBtn');
const loginMsg = document.getElementById('loginMsg');
const loadProductsBtn = document.getElementById('loadProducts');
const productsList = document.getElementById('productsList');
const newProductBtn = document.getElementById('newProductBtn');
const logoutBtn = document.getElementById('logoutBtn');

const ADMIN_USER = 'admin';
const ADMIN_PASS = 'admin123'; // insecure default - change after deploy

function show(msg){ loginMsg.textContent = msg; }

loginBtn.addEventListener('click', ()=>{
  const u = document.getElementById('adminUser').value;
  const p = document.getElementById('adminPass').value;
  if(u===ADMIN_USER && p===ADMIN_PASS){ loginSection.classList.add('hidden'); panel.classList.remove('hidden'); show(''); loadProducts(); } else show('بيانات دخول غير صحيحة');
});

function loadProducts(){ fetch('../products.json').then(r=>r.json()).then(data=>{ renderProducts(data); }).catch(e=>{ productsList.innerHTML = '<p>فشل التحميل</p>'; }); }
loadProductsBtn.addEventListener('click', loadProducts);

function renderProducts(products){
  productsList.innerHTML='';
  products.forEach(p=>{
    const div = document.createElement('div'); div.className='item';
    div.innerHTML = `<input data-id="${p.id}" class="title" value="${p.title}"/><input class="price" value="${p.price}"/><textarea class="desc">${p.description}</textarea><div><button class="save">حفظ</button> <button class="delete">حذف</button></div>`;
    productsList.appendChild(div);
    div.querySelector('.save').addEventListener('click', ()=>{ alert('في نسخة البرو: هنا كود لحفظ التغييرات - حاليا عمل تجريبي') });
    div.querySelector('.delete').addEventListener('click', ()=>{ if(confirm('تحب تمسح المنتج؟')) div.remove(); });
  });
}

newProductBtn.addEventListener('click', ()=>{
  const tempId = Date.now();
  const p = {id:tempId,title:'منتج جديد',price:0,description:'وصف'};
  const div = document.createElement('div'); div.className='item';
  div.innerHTML = `<input data-id="${p.id}" class="title" value="${p.title}"/><input class="price" value="${p.price}"/><textarea class="desc">${p.description}</textarea><div><button class="save">حفظ</button> <button class="delete">حذف</button></div>`;
  productsList.prepend(div);
  div.querySelector('.save').addEventListener('click', ()=>{ alert('حفظ محلياً - لربط بالباك أند لازم ترسل POST') });
  div.querySelector('.delete').addEventListener('click', ()=> div.remove());
});

logoutBtn.addEventListener('click', ()=>{ panel.classList.add('hidden'); loginSection.classList.remove('hidden'); document.getElementById('adminPass').value=''; });
