const products=[
{id:1,name:'Ayam Geprek + Nasi',cat:'makanan', price:12000,img :"nasi_geprek.jpg",desc:'Burger juicy dengan sayur segar dan saus spesial.',},
{id:2,name:'Ayam Krispy + Nasi',cat:'makanan',price:11000,img :"nasi_krispi.jpg",desc:'Ayam crispy renyah dengan bumbu gurih.',tag:'Favorit'},
{id:3,name:'Ayam Krispy + Nasi + Teh',cat:'makanan',price:18000,img:"nasi_krispi_teh.jpg",desc:'Nasi hangat dengan ayam dan sambal pilihan.',tag:''},
{id:4,name:'Ayam Geprek',cat:'makanan',price:12000,img:'geprek.jpg',desc:'Kentang goreng renyah, cocok untuk teman santai.',tag:''},
{id:5,name:'Ayam Krispi',cat:'makanan',price:11000,img:'krispi.jpg',desc:'Kentang goreng renyah, cocok untuk teman santai.',tag:''},
{id:6,name:'Es Teh',cat:'minuman',price:11000,img:'esteh.jpg',desc:'Kopi susu creamy dengan rasa yang seimbang.',tag:'Favorit'},
];
let cart=[];
const $=s=>
    document.querySelector(s);
const rupiah=n=>'Rp'+n.toLocaleString('id-ID');
function renderMenu(cat='all'){
    const grid=$('#menuGrid');
    const list=cat==='all'?products:products.filter(p=>p.cat===cat);
    grid.innerHTML=list.map(p=>`<article class="menu-card">
        <div class="menu-img">${p.tag?`
            <span class="tag">${p.tag}</span>`:''}
            <img src="${p.img}" alt="${p.name}"></div><div class="menu-info"><h3>${p.name}</h3><p>${p.desc}</p><div class="menu-bottom"><span class="price">${rupiah(p.price)}</span><button class="add" onclick="addToCart(${p.id})" aria-label="Tambah ${p.name}">+</button></div></div></article>`).join('')}
function addToCart(id){const p=products.find(x=>x.id===id);const found=cart.find(x=>x.id===id);found?found.qty++:cart.push({...p,qty:1});renderCart();toast(`${p.name} ditambahkan ke keranjang`)}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);renderCart()}
function renderCart(){const box=$('#cartItems');
    $('#cartCount').textContent=cart.reduce((s,x)=>s+x.qty,0);
    const total=cart.reduce((s,x)=>s+x.price*x.qty,0);
    $('#cartTotal').textContent=rupiah(total);
    if(!cart.length){box.innerHTML='<div class="empty">Keranjang masih kosong.<br><span>Pilih menu favoritmu terlebih dahulu.</span></div>';
        return}box.innerHTML=cart.map(x=>`<div class="cart-item"><div class="mini" style="flex:none;width:64px;height:64px;border-radius:13px;overflow:hidden;background:#FFF8EF"><img src="${x.img}" alt="${x.name}" width="64" height="64" style="width:100%;height:100%;object-fit:cover;display:block"></div><div class="cart-item-info"><b>${x.name}</b><small>${rupiah(x.price)}</small><div class="qty"><button onclick="changeQty(${x.id},-1)">−</button><span>${x.qty}</span><button onclick="changeQty(${x.id},1)">+</button><button class="remove" onclick="changeQty(${x.id},-${x.qty})">Hapus</button></div></div></div>`).join('')}
function openCart(){$('#cartPanel').classList.add('open');$('#overlay').classList.add('show')}function closeCart(){$('#cartPanel').classList.remove('open');$('#overlay').classList.remove('show')}
function openCheckout(){if(!cart.length){toast('Keranjang masih kosong');return}closeCart();const total=cart.reduce((s,x)=>s+x.price*x.qty,0);$('#orderSummary').innerHTML=cart.map(x=>`${x.name} × ${x.qty} — <b>${rupiah(x.price*x.qty)}</b>`).join('<br>')+`<hr><strong>Total: ${rupiah(total)}</strong>`;$('#checkoutModal').classList.add('show')}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}
$('#filters').addEventListener('click',e=>{if(!e.target.matches('.filter'))return;document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));e.target.classList.add('active');renderMenu(e.target.dataset.cat)});
$('#cartBtn').onclick=openCart;$('#closeCart').onclick=closeCart;$('#overlay').onclick=closeCart;$('#checkoutBtn').onclick=openCheckout;$('#closeModal').onclick=()=>$('#checkoutModal').classList.remove('show');$('#menuBtn').onclick=()=>$('#mobileNav').classList.toggle('open');document.querySelectorAll('.mobile-nav a').forEach(a=>a.onclick=()=>$('#mobileNav').classList.remove('open'));
$('#checkoutForm').addEventListener('submit',e=>{e.preventDefault();const name=$('#customerName').value.trim(),phone=$('#customerPhone').value.trim(),note=$('#customerNote').value.trim();const lines=cart.map(x=>`• ${x.name} x${x.qty} = ${rupiah(x.price*x.qty)}`).join('\n');const total=cart.reduce((s,x)=>s+x.price*x.qty,0);const text=`Halo D'Brothers, saya ${name}.\n\nSaya ingin memesan:\n${lines}\n\nTotal: ${rupiah(total)}\nNo. WhatsApp: ${phone}\nCatatan: ${note||'-'}`;window.open('https://wa.me/6285754576277?text='+encodeURIComponent(text),'_blank');$('#checkoutModal').classList.remove('show');toast('Pesanan disiapkan untuk WhatsApp')});
renderMenu();renderCart();
