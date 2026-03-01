// Countdown Timer
function updateCountdown() {
  let h = parseInt(document.getElementById('cd-h').textContent);
  let m = parseInt(document.getElementById('cd-m').textContent);
  let s = parseInt(document.getElementById('cd-s').textContent);
  s--;
  if (s < 0) { s = 59; m--; }
  if (m < 0) { m = 59; h--; }
  if (h < 0) { h = 23; m = 59; s = 59; }
  document.getElementById('cd-h').textContent = String(h).padStart(2,'0');
  document.getElementById('cd-m').textContent = String(m).padStart(2,'0');
  document.getElementById('cd-s').textContent = String(s).padStart(2,'0');
}
setInterval(updateCountdown, 1000);

// Fade-up on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
const products = [
  {name:'Premium Smartphone X12',cat:'Electronics',price:'$549',old:'$1,099',badge:'50% OFF',img:'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&q=80',stars:5,reviews:128},
  {name:'Ultra Boost Running Shoes',cat:'Sports',price:'$69.99',old:'$99.99',badge:'30% OFF',img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=80',stars:4,reviews:86},
  {name:'Noise Cancelling Headphones',cat:'Electronics',price:'$119',old:'$199',badge:'40% OFF',img:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80',stars:5,reviews:240},
  {name:'4K Smart TV 55"',cat:'Electronics',price:'$899',old:'',badge:'',img:'https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=300&q=80',stars:5,reviews:128},
  {name:'Luxury Leather Bag',cat:'Fashion',price:'$189',old:'',badge:'NEW',img:'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&q=80',stars:4,reviews:86},
  {name:'True Wireless Earbuds',cat:'Electronics',price:'$79',old:'$110',badge:'20% OFF',img:'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&q=80',stars:5,reviews:240},
  {name:'Mirrorless Camera Pro',cat:'Electronics',price:'$1,249',old:'',badge:'',img:'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=300&q=80',stars:5,reviews:52},
  {name:'Signature Perfume Set',cat:'Beauty',price:'$59',old:'',badge:'NEW',img:'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=300&q=80',stars:4,reviews:74},
  {name:'Ultra Slim Laptop',cat:'Electronics',price:'$1,099',old:'$1,399',badge:'21% OFF',img:'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&q=80',stars:5,reviews:197},
  {name:'Smart Fitness Watch',cat:'Sports',price:'$149',old:'$199',badge:'25% OFF',img:'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=300&q=80',stars:4,reviews:160},
  {name:'Coffee Maker Pro',cat:'Home & Living',price:'$89',old:'',badge:'',img:'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&q=80',stars:5,reviews:92},
  {name:'Yoga Mat Premium',cat:'Sports',price:'$45',old:'$60',badge:'25% OFF',img:'https://images.unsplash.com/photo-1601925228226-0e0b5db1d921?w=300&q=80',stars:4,reviews:44},
];
const grid = document.getElementById('productGrid');
products.forEach(p => {
  const stars = '★'.repeat(p.stars) + '☆'.repeat(5-p.stars);
  grid.innerHTML += `<div class="col-6 col-md-4 col-xl-3">
    <div class="product-card">
      ${p.badge ? `<div class="product-badge${p.badge==='NEW'?' new':''}">${p.badge}</div>` : ''}
      <div class="product-img-wrap"><img src="${p.img}" alt="${p.name}" loading="lazy"/></div>
      <div class="product-body">
        <div class="product-cat">${p.cat}</div>
        <div class="product-name">${p.name}</div>
        <div class="rating-stars">${stars} <span style="color:var(--muted);font-size:0.72rem;">(${p.reviews})</span></div>
        <div class="my-2"><span class="product-price">${p.price}</span>${p.old?`<span class="product-old">${p.old}</span>`:''}</div>
        <button class="btn-addcart"><i class="fas fa-cart-plus me-1"></i>Add to Cart</button>
      </div>
    </div>
  </div>`;
});


document.getElementById('priceRange').addEventListener('input', function() {
  document.getElementById('priceVal').textContent = '$' + parseInt(this.value).toLocaleString();
});
                 // vendors

const vendors = [
  {name:'SportifyGear',cat:'Sports & Outdoor',count:'850 Products',img:'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&q=80',rating:4.8},
  {name:'BeautyHub',cat:'Beauty & Cosmetics',count:'980 Products',img:'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=100&q=80',rating:4.7},
  {name:'ToyWorld',cat:'Toys & Games',count:'1.1k Products',img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100&q=80',rating:4.6},
  {name:'GadgetZone',cat:'Electronics & Gadgets',count:'2.3k Products',img:'https://images.unsplash.com/photo-1518770660439-4636190af475?w=100&q=80',rating:4.9},
  {name:'FreshWardrobe',cat:'Fashion & Apparel',count:'1.5k Products',img:'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100&q=80',rating:4.5},
  {name:'KitchenMasters',cat:'Home & Kitchen',count:'760 Products',img:'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=100&q=80',rating:4.7},
  {name:'PetPalace',cat:'Pet Supplies',count:'420 Products',img:'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=100&q=80',rating:4.6},
  {name:'AutoDrive',cat:'Automotive',count:'330 Products',img:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=100&q=80',rating:4.4},
];
const list = document.getElementById('vendorList');
vendors.forEach(v => {
  const stars = '★'.repeat(Math.round(v.rating)) + '☆'.repeat(5-Math.round(v.rating));
  list.innerHTML += `<div class="vendor-list-card">
    <img src="${v.img}" alt="${v.name}" class="vendor-list-img"/>
    <div class="flex-grow-1">
      <div class="vendor-list-name">${v.name}</div>
      <div class="vendor-list-cat">${v.cat}</div>
      <div class="d-flex align-items-center gap-2 mt-1">
        <span class="vendor-list-count"><i class="fas fa-box me-1"></i>${v.count}</span>
        <span class="vendor-rating">${stars} <span style="color:var(--muted);font-size:0.72rem;">(${v.rating})</span></span>
      </div>
    </div>
    <a href="shop.html" class="btn-visit-sm">Visit Store <i class="fas fa-chevron-right ms-1"></i></a>
  </div>`;
});
          // Deals
          const deals = [
  {name:'Premium Smartphone X12',cat:'electronics',discount:'50% OFF',price:'$549',old:'$1,099',img:'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&q=80',sold:78,total:100},
  {name:'Noise Cancelling Headphones',cat:'electronics',discount:'40% OFF',price:'$119',old:'$199',img:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80',sold:65,total:80},
  {name:'Ultra Slim Laptop',cat:'electronics',discount:'21% OFF',price:'$1,099',old:'$1,399',img:'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&q=80',sold:42,total:60},
  {name:'Ultra Boost Shoes',cat:'fashion',discount:'30% OFF',price:'$69.99',old:'$99.99',img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=80',sold:55,total:70},
  {name:'Luxury Leather Bag',cat:'fashion',discount:'35% OFF',price:'$119',old:'$189',img:'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&q=80',sold:30,total:50},
  {name:'Smart Fitness Watch',cat:'electronics',discount:'25% OFF',price:'$149',old:'$199',img:'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=300&q=80',sold:90,total:120},
  {name:'Coffee Maker Pro',cat:'home',discount:'33% OFF',price:'$59',old:'$89',img:'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&q=80',sold:18,total:40},
  {name:'Premium Perfume Set',cat:'fashion',discount:'20% OFF',price:'$47',old:'$59',img:'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=300&q=80',sold:60,total:100},
];

let currentTab = 'all';
function renderDeals() {
  const filtered = currentTab === 'all' ? deals : deals.filter(d => d.cat === currentTab);
  const grid = document.getElementById('dealsGrid');
  grid.innerHTML = '';
  filtered.forEach(d => {
    const pct = Math.round((d.sold/d.total)*100);
    grid.innerHTML += `<div class="col-6 col-md-4 col-lg-3">
      <div class="deal-card">
        <div class="deal-badge">${d.discount}</div>
        <div class="deal-img-wrap"><img src="${d.img}" alt="${d.name}" loading="lazy"/></div>
        <div class="deal-body">
          <div class="deal-name">${d.name}</div>
          <div><span class="deal-price">${d.price}</span><span class="deal-old">${d.old}</span></div>
          <div class="deal-progress"><div class="deal-progress-bar" style="width:${pct}%"></div></div>
          <div class="deal-sold"><i class="fas fa-fire" style="color:var(--accent);"></i> ${d.sold} sold of ${d.total}</div>
          <button class="btn-addcart"><i class="fas fa-cart-plus me-1"></i>Add to Cart</button>
        </div>
      </div>
    </div>`;
  });
}
function setTab(el, tab) {
  document.querySelectorAll('.deal-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  currentTab = tab;
  renderDeals();
}
renderDeals();

// Countdown
function updateCountdown() {
  let h = parseInt(document.getElementById('cd-h').textContent);
  let m = parseInt(document.getElementById('cd-m').textContent);
  let s = parseInt(document.getElementById('cd-s').textContent);
  s--; if(s<0){s=59;m--;} if(m<0){m=59;h--;} if(h<0){h=23;m=59;s=59;}
  document.getElementById('cd-h').textContent=String(h).padStart(2,'0');
  document.getElementById('cd-m').textContent=String(m).padStart(2,'0');
  document.getElementById('cd-s').textContent=String(s).padStart(2,'0');
}
setInterval(updateCountdown,1000);


          //  contect
          function sendMsg() {
  const toast = document.getElementById('successToast');
  toast.style.display = 'block';
  toast.style.animation = 'none';
  setTimeout(() => { toast.style.display = 'none'; }, 3500);
}