/* ---------------- product data ---------------- */
const products = [
  {id:1,  name:'Air Zoom Runner',            cat:'running',    brand:'Nike',          price:129.99, rating:4.7, reviews:312, tag:'NEW',  old:null,   order:1,img:'images/shop_products/01-products.jpg'},
  {id:2,  name:'Ultraboost Trainer',         cat:'running',    brand:'Adidas',        price:149.99, rating:4.8, reviews:401, tag:null,   old:null,   order:2,img:'images/shop_products/02-products.jpg'},
  {id:3,  name:'Fresh Foam 880',             cat:'running',    brand:'New Balance',   price:119.99, rating:4.5, reviews:187, tag:null,   old:null,   order:3,img:'images/shop_products/03-products.jpg'},
  {id:4,  name:'HOVR Sonic Runner',          cat:'running',    brand:'Under Armour',  price:89.99,  rating:4.3, reviews:96,  tag:'SALE', old:124.99, order:4,img:'images/shop_products/04-products.jpg'},
  {id:5,  name:'Velocity Nitro 2',           cat:'running',    brand:'Puma',          price:109.99, rating:4.4, reviews:142, tag:null,   old:null,   order:5,img:'images/shop_products/05-products.jpg'},

  {id:6,  name:'Mercurial Match Cleats',     cat:'football',   brand:'Nike',          price:159.99, rating:4.6, reviews:220, tag:'NEW',  old:null,   order:6,img:'images/shop_products/06-products.jpg'},
  {id:7,  name:'Predator Elite Boots',       cat:'football',   brand:'Adidas',        price:169.99, rating:4.7, reviews:265, tag:null,   old:null,   order:7,img:'images/shop_products/07-products.jpg'},
  {id:8,  name:'Future Match Cleats',        cat:'football',   brand:'Puma',          price:129.99, rating:4.3, reviews:118, tag:null,   old:null,   order:8,img:'images/shop_products/08-products.jpg'},
  {id:9,  name:'Magnetico Select Cleats',    cat:'football',   brand:'Under Armour',  price:85.99,  rating:4.1, reviews:74,  tag:'SALE', old:124.99, order:9,img:'images/shop_products/09-products.jpg'},
  {id:10, name:'Furon Dispatch Boots',       cat:'football',   brand:'New Balance',   price:114.99, rating:4.2, reviews:89,  tag:null,   old:null,   order:10,img:'images/shop_products/10-products.jpg'},

  {id:11, name:'Air Zoom Hoops Shoe',        cat:'basketball', brand:'Nike',          price:139.99, rating:4.6, reviews:198, tag:null,   old:null,   order:11,img:'images/shop_products/11-products.jpg'},
  {id:12, name:'Dame Certified',             cat:'basketball', brand:'Adidas',        price:99.99,  rating:4.4, reviews:156, tag:'SALE', old:119.99, order:12,img:'images/shop_products/12-products.jpg'},
  {id:13, name:'MB.03 Basketball Shoe',      cat:'basketball', brand:'Puma',          price:124.99, rating:4.5, reviews:133, tag:'NEW',  old:null,   order:13,img:'images/shop_products/13-products.jpg'},
  {id:14, name:'Curry Flow Trainer',         cat:'basketball', brand:'Under Armour',  price:149.99, rating:4.7, reviews:241, tag:null,   old:null,   order:14,img:'images/shop_products/14-products.jpg'},
  {id:15, name:'Two WXY Court Shoe',         cat:'basketball', brand:'New Balance',   price:109.99, rating:4.2, reviews:71,  tag:null,   old:null,   order:15,img:'images/shop_products/15-products.jpg'},

  {id:16, name:'Court Air Zoom Shoe',        cat:'tennis',     brand:'Nike',          price:129.99, rating:4.5, reviews:104, tag:null,   old:null,   order:16,img:'images/shop_products/16-products.jpg'},
  {id:17, name:'Barricade Court Shoe',       cat:'tennis',     brand:'Adidas',        price:119.99, rating:4.4, reviews:92,  tag:null,   old:null,   order:17,img:'images/shop_products/17-products.jpg'},
  {id:18, name:'Solarcourt Tennis Shoe',     cat:'tennis',     brand:'Puma',          price:89.99,  rating:4.1, reviews:58,  tag:'SALE', old:109.99, order:18,img:'images/shop_products/18-products.jpg'},
  {id:19, name:'Charged Rally Shoe',         cat:'tennis',     brand:'Under Armour',  price:94.99,  rating:4.0, reviews:47,  tag:null,   old:null,   order:19,img:'images/shop_products/19-products.jpg'},
  {id:20, name:'996v5 Tennis Shoe',          cat:'tennis',     brand:'New Balance',   price:109.99, rating:4.3, reviews:83,  tag:null,   old:null,   order:20,img:'images/shop_products/20-products.jpg'},

  {id:21, name:'SuperRep Cycle Shoe',        cat:'cycling',    brand:'Nike',          price:89.99,  rating:4.3, reviews:61,  tag:null,   old:null,   order:21,img:'images/shop_products/21-products.jpg'},
  {id:22, name:'Terrex Cycle Shoe',          cat:'cycling',    brand:'Adidas',        price:58.99,  rating:4.4, reviews:78,  tag:'NEW',  old:null,   order:22,img:'images/shop_products/22-products.jpg'},
  {id:23, name:'Cell Cycle Trainer',         cat:'cycling',    brand:'Puma',          price:79.99,  rating:4.0, reviews:39,  tag:null,   old:null,   order:23,img:'images/shop_products/23-products.jpg'},
  {id:24, name:'HOVR Cycle Shoe',            cat:'cycling',    brand:'Under Armour',  price:94.99,  rating:4.2, reviews:52,  tag:null,   old:null,   order:24,img:'images/shop_products/24-products.jpg'},
  {id:25, name:'Cycling Trainer Pro',        cat:'cycling',    brand:'New Balance',   price:84.99,  rating:4.1, reviews:44,  tag:'SALE', old:99.99,  order:25,img:'images/shop_products/25-products.jpg'}
];


/* ---------------- icon paths per category ---------------- */
const icons = {
  running: '<path d="M3 18h16a2 2 0 0 0 2-2v-1c0-1-1-2-3-2.5L14 10 9 6 5 9c-1 .5-2 1.5-2 3v6z"/><path d="M9 6l1 4"/>',
  football: '<circle cx="12" cy="12" r="9"/><path d="M12 8l3.4 2.5-1.3 4.1H9.9L8.6 10.5z"/><path d="M12 8V4M15.4 10.5l3.4-1.5M14.1 14.6l2.1 3.3M9.9 14.6l-2.1 3.3M8.6 10.5l-3.4-1.5"/>',
  basketball: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18"/><path d="M5.5 5.5a9 9 0 0 1 0 13M18.5 5.5a9 9 0 0 0 0 13"/>',
  tennis: '<ellipse cx="12" cy="8" rx="5.5" ry="6.5"/><path d="M12 14.5V21M9 8h6M12 4.5c0 2-.9 3.5-2.4 3.5M12 4.5c0 2 .9 3.5 2.4 3.5"/>',
  cycling: '<circle cx="6" cy="17" r="3.5"/><circle cx="18" cy="17" r="3.5"/><path d="M6 17l4-9h4l4 9M10 8H8M14 8l3 5"/>'
};

const catMeta = {
  running:    {label:'Running',    color:'var(--c-running)'},
  football:   {label:'Football',   color:'var(--c-football)'},
  basketball: {label:'Basketball', color:'var(--c-basketball)'},
  tennis:     {label:'Tennis',     color:'var(--c-tennis)'},
  cycling:    {label:'Cycling',    color:'var(--c-cycling)'}
};
const brands = ['Nike','Adidas','Puma','Under Armour','New Balance'];

/* ---------------- state ---------------- */
let state = { cats:new Set(), brands:new Set(), maxPrice:100, minRating:0, search:'', sort:'popular', page:1 };
const perPage = 8;
let cart = 3, wishlist = new Set();


/* ---------------- build filter UI ---------------- */
const catCounts = {};
products.forEach(p=>catCounts[p.cat]=(catCounts[p.cat]||0)+1);
document.getElementById('categoryOptions').innerHTML = Object.keys(catMeta).map(c=>`
  <label class="opt"><input type="checkbox" data-cat="${c}"> ${catMeta[c].label} <span class="count">(${catCounts[c]||0})</span></label>
`).join('');

document.getElementById('brandOptions').innerHTML = brands.map(b=>`
  <label class="opt"><input type="checkbox" data-brand="${b}"> ${b}</label>
`).join('');

document.getElementById('ratingOptions').innerHTML = [4,3].map(r=>`
  <label class="rating-opt"><input type="radio" name="rating" data-rating="${r}"> <span class="stars-mini">${'★'.repeat(r)}${'☆'.repeat(5-r)}</span> & up</label>
`).join('') + `<label class="rating-opt"><input type="radio" name="rating" data-rating="0" checked> Any rating</label>`;

document.querySelectorAll('[data-cat]').forEach(el=>el.addEventListener('change', e=>{
  e.target.checked ? state.cats.add(e.target.dataset.cat) : state.cats.delete(e.target.dataset.cat);
  state.page=1; render();
}));
document.querySelectorAll('[data-brand]').forEach(el=>el.addEventListener('change', e=>{
  e.target.checked ? state.brands.add(e.target.dataset.brand) : state.brands.delete(e.target.dataset.brand);
  state.page=1; render();
}));
document.querySelectorAll('[data-rating]').forEach(el=>el.addEventListener('change', e=>{
  state.minRating = Number(e.target.dataset.rating); state.page=1; render();
}));
document.getElementById('priceRange').addEventListener('input', e=>{
  state.maxPrice = Number(e.target.value);
  document.getElementById('priceLabel').textContent = state.maxPrice>=100 ? 'Up to $100' : `Up to $${state.maxPrice}`;
  state.page=1; render();
});
const searchInput = document.getElementById('searchInput');
const mobileSearchInput = document.getElementById('mobileSearchInput');

function updateSearch(value){
  state.search = value.toLowerCase();
  state.page = 1;
  if (searchInput) searchInput.value = value;
  if (mobileSearchInput) mobileSearchInput.value = value;
  render();
}

document.getElementById('resetFilters').addEventListener('click', ()=>{
  state = {cats:new Set(),brands:new Set(),maxPrice:100,minRating:0,search:'',sort:state.sort,page:1};
  document.querySelectorAll('[data-cat],[data-brand]').forEach(el=>el.checked=false);
  document.querySelector('[data-rating="0"]').checked=true;
  document.getElementById('priceRange').value=100;
  document.getElementById('priceLabel').textContent='Up to $100';
  if (searchInput) searchInput.value='';
  if (mobileSearchInput) mobileSearchInput.value='';
  render();
});

if (searchInput) {
  searchInput.addEventListener('input', e=>updateSearch(e.target.value));
}

if (mobileSearchInput) {
  mobileSearchInput.addEventListener('input', e=>updateSearch(e.target.value));
}
document.getElementById('sortSelect').addEventListener('change', e=>{
  state.sort = e.target.value; render();
});

/* mobile drawer */
const panel = document.getElementById('filterPanel'), overlay = document.getElementById('filterOverlay');
const openFiltersBtn = document.getElementById('openFilters');
const closeFiltersBtn = document.getElementById('closeFilters');

function closeDrawer(){
  panel.classList.remove('open');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function syncFilterUI(){
  const isMobile = window.innerWidth <= 1024;
  if (!isMobile) {
    closeDrawer();
    if (openFiltersBtn) {
      openFiltersBtn.style.display = 'none';
    }
    return;
  }

  if (openFiltersBtn) {
    openFiltersBtn.style.display = '';
  }
}

if (openFiltersBtn) {
  openFiltersBtn.addEventListener('click', ()=>{
    panel.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
}

if (closeFiltersBtn) {
  closeFiltersBtn.addEventListener('click', closeDrawer);
}

if (overlay) {
  overlay.addEventListener('click', closeDrawer);
}

window.addEventListener('resize', syncFilterUI);
syncFilterUI();

/* ---------------- render ---------------- */
function getFiltered(){
  return products.filter(p=>{
    if(state.cats.size && !state.cats.has(p.cat)) return false;
    if(state.brands.size && !state.brands.has(p.brand)) return false;
    if(p.price > state.maxPrice) return false;
    if(p.rating < state.minRating) return false;
    if(state.search && !p.name.toLowerCase().includes(state.search)) return false;
    return true;
  });
}
function getSorted(list){
  const l = [...list];
  if(state.sort==='low') l.sort((a,b)=>a.price-b.price);
  else if(state.sort==='high') l.sort((a,b)=>b.price-a.price);
  else if(state.sort==='rating') l.sort((a,b)=>b.rating-a.rating);
  else if(state.sort==='newest') l.sort((a,b)=>b.id-a.id);
  else l.sort((a,b)=>a.order-b.order);
  return l;
}
function starString(r){
  const full = Math.round(r);
  return '★'.repeat(full)+'☆'.repeat(5-full);
}
function render(){
  const filtered = getSorted(getFiltered());
  document.getElementById('resultCount').textContent = filtered.length;
  const totalPages = Math.max(1, Math.ceil(filtered.length/perPage));
  if(state.page>totalPages) state.page=totalPages;
  const start = (state.page-1)*perPage;
  const pageItems = filtered.slice(start, start+perPage);
  const grid = document.getElementById('productGrid');

  if(!pageItems.length){
    grid.innerHTML = `<div class="empty-state"><h3>No products match those filters</h3><p>Try widening your price range or clearing a category.</p></div>`;
  } else {
    grid.innerHTML = pageItems.map(p=>{
      const meta = catMeta[p.cat];
      const wished = wishlist.has(p.id);
      return `
      <div class="card" data-id="${p.id}">
        <div class="tile">
          ${p.tag ? `<span class="tag ${p.tag==='NEW'?'new':'sale'}">${p.tag}</span>` : ''}
          <img src="${p.img}" alt="${p.name}" class="tile-img">
        </div>
        <div class="card-body">
          <div class="card-cat">${meta.label}</div>
          <div class="card-name">${p.name}</div>
          <div class="card-rating"><span class="stars-mini">${starString(p.rating)}</span> (${p.reviews})</div>
          <div class="card-price-row">
            <span class="card-price">$${p.price.toFixed(2)}</span>
            ${p.old ? `<span class="card-oldprice">$${p.old.toFixed(2)}</span>` : ''}
          </div>
      <button class="add-btn" data-add="${p.id}">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" style="width:15px;height:15px;">
              <circle cx="9" cy="21" r="1"/>
              <circle cx="19" cy="21" r="1"/>
              <path d="M2 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L22 7H5"/>
            </svg>
            Buy
        </button>
        </div>
      </div>`;
    }).join('');
  }

  /* pagination */
  const pag = document.getElementById('pagination');
  if(totalPages<=1){ pag.innerHTML=''; }
  else {
    let html='';
    for(let i=1;i<=totalPages;i++){
      html += `<button class="${i===state.page?'active':''}" data-page="${i}">${i}</button>`;
    }
    pag.innerHTML = html;
    pag.querySelectorAll('button').forEach(btn=>btn.addEventListener('click', e=>{
      state.page = Number(e.target.dataset.page);
      render();
      window.scrollTo({top:0,behavior:'smooth'});
    }));
  }

  /* card interactions */
  grid.querySelectorAll('[data-add]').forEach(btn => btn.addEventListener('click', e => {
    e.stopPropagation(); // Prevent opening the product page

    const p = products.find(x => x.id === Number(e.currentTarget.dataset.add));

    // Redirect to the purchase page
    localStorage.setItem("selectedProduct", JSON.stringify(p));
    window.location.href = "payment.html";  
  }));
}
let toastTimer;
function showToast(msg){
  const t = document.getElementById('toast');
  document.getElementById('toastText').textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove('show'), 2200);
}

render();