// RicurasCake - carrito, cuenta de demostración y formulario de facturación
// Catalogo - productos
const PRODUCTS = [
{id:1,name:"Torta de chocolate",description:"Bizcocho húmedo con cobertura de chocolate.",price:45000,image:"https://i.pinimg.com/1200x/6c/0e/2a/6c0e2a1c94a478165bf4dd78017c1626.jpg"},
{id:2,name:"Cupcakes de vainilla",description:"Caja de 6 cupcakes con crema suave.",price:28000,image:"https://i.pinimg.com/736x/dc/64/67/dc64671ccc1f0e10a8f160d1c6bd7997.jpg"},
{id:3,name:"Cheesecake de frutos rojos",description:"Cremoso cheesecake con salsa de frutos rojos.",price:52000,image:"https://i.pinimg.com/736x/ae/ad/ed/aeaded7004e145b5e3a7910fca3776e3.jpg"},
{id:4,name:"Torta de zanahoria",description:"Con nueces y cubierta de queso crema.",price:48000,image:"https://i.pinimg.com/736x/86/df/48/86df4861d79708f1046e1239cd436035.jpg"},
{id:5,name:"Brownies",description:"Porción de brownie de chocolate intenso.",price:9000,image:"https://i.pinimg.com/736x/99/24/37/99243755220ec98e291d447af785a592.jpg"},
{id:6,name:"Tartaleta de fresa",description:"Base crocante, crema pastelera y fresas.",price:15000,image:"https://i.pinimg.com/736x/97/84/08/9784087bc4b4106ec6b9aeed15e4714e.jpg"},
{id:7,name:"Alfajores",description:"Galletas suaves rellenas de arequipe.",price:7000,image:"https://i.pinimg.com/736x/5e/85/f0/5e85f08c8d892880526a02b01f30b253.jpg"},
{id:8,name:"Mini torta de celebración",description:"Decoración especial para pequeños festejos.",price:35000,image:"https://i.pinimg.com/736x/6e/55/de/6e55de513fe9334c2a5ae5ec4183ce3c.jpg"}
];
const money = value => new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(value);
const getCart = () => JSON.parse(localStorage.getItem("ricurasCart") || "[]");
const saveCart = cart => { localStorage.setItem("ricurasCart",JSON.stringify(cart)); renderCart(); };

function productCard(p){
return `<div class="col-sm-6 col-lg-4"><article class="card product-card">
<img src="${p.image}" class="card-img-top" alt="${p.name}" loading="lazy">
<div class="card-body d-flex flex-column"><h5 class="card-title">${p.name}</h5><p class="text-muted flex-grow-1">${p.description}</p>
<div class="d-flex justify-content-between align-items-center"><span class="product-price">${money(p.price)}</span><button class="btn btn-cake btn-sm" onclick="addToCart(${p.id})">Agregar</button></div></div></article></div>`;
}
function renderProducts(){
const featured=document.getElementById("featured-products");
if(featured) featured.innerHTML=PRODUCTS.slice(0,3).map(productCard).join("");
const all=document.getElementById("all-products");
if(all) all.innerHTML=PRODUCTS.map(productCard).join("");
}
function addToCart(id){
const product=PRODUCTS.find(p=>p.id===id); if(!product)return;
const cart=getCart(); const item=cart.find(i=>i.id===id);
if(item)item.quantity++; else cart.push({id,quantity:1});
saveCart(cart);
}
function changeQuantity(id,delta){
const cart=getCart(); const item=cart.find(i=>i.id===id); if(!item)return;
item.quantity+=delta; saveCart(cart.filter(i=>i.quantity>0));
}
function removeItem(id){saveCart(getCart().filter(i=>i.id!==id));}
function renderCart(){
const cart=getCart(); const count=cart.reduce((sum,i)=>sum+i.quantity,0);
const countEl=document.getElementById("cart-count"); if(countEl)countEl.textContent=count;
const container=document.getElementById("cart-items");
if(!container)return;
if(!cart.length){container.innerHTML='<p class="text-center text-muted py-3">Tu carrito está vacío. ¡Agrega algo delicioso!</p>'; }
else {container.innerHTML=cart.map(i=>{const p=PRODUCTS.find(x=>x.id===i.id); if(!p)return "";
return `<div class="cart-row"><div><strong>${p.name}</strong><br><small>${money(p.price)} c/u</small></div><div class="qty-controls"><button type="button" onclick="changeQuantity(${p.id},-1)" aria-label="Restar">−</button><span>${i.quantity}</span><button type="button" onclick="changeQuantity(${p.id},1)" aria-label="Sumar">+</button><button type="button" class="btn btn-sm btn-outline-danger ms-1" onclick="removeItem(${p.id})">Quitar</button></div><strong>${money(p.price*i.quantity)}</strong></div>`;
}).join("");}
const total=cart.reduce((sum,i)=>{const p=PRODUCTS.find(x=>x.id===i.id);return sum+(p?p.price*i.quantity:0)},0);
const totalEl=document.getElementById("cart-total"); if(totalEl)totalEl.textContent=money(total);
}
// Registro
function registerUser(event){
event.preventDefault();
const name=document.getElementById("register-name").value.trim();
const email=document.getElementById("register-email").value.trim().toLowerCase();
const phone=document.getElementById("register-phone").value.trim();
const password=document.getElementById("register-password").value;
const users=JSON.parse(localStorage.getItem("ricurasUsers")||"[]");
const message=document.getElementById("auth-message");
if(users.some(u=>u.email===email)){message.className="small mt-3 text-danger";message.textContent="Este correo ya está registrado.";return;}
users.push({name,email,phone,password}); localStorage.setItem("ricurasUsers",JSON.stringify(users));
message.className="small mt-3 text-success";message.textContent="¡Registro exitoso! Ya puedes ingresar a tu cuenta.";
event.target.reset();
}
// Inicio secion
function loginUser(event){
event.preventDefault();
const email=document.getElementById("login-email").value.trim().toLowerCase();
const password=document.getElementById("login-password").value;
const users=JSON.parse(localStorage.getItem("ricurasUsers")||"[]");
const user=users.find(u=>u.email===email&&u.password===password);
const message=document.getElementById("auth-message");
if(!user){message.className="small mt-3 text-danger";message.textContent="Correo o contraseña incorrectos.";return;}
localStorage.setItem("ricurasSession",JSON.stringify({name:user.name,email:user.email}));
message.className="small mt-3 text-success";message.textContent=`¡Bienvenido/a, ${user.name}! Has iniciado sesión.`;
document.getElementById("bill-name").value=user.name;
document.getElementById("bill-email").value=user.email;
document.getElementById("bill-phone").value=user.phone;
}
// Carrito 
function submitBilling(event){
event.preventDefault();
const cart=getCart(); const output=document.getElementById("order-message");
if(!cart.length){output.innerHTML='<div class="alert alert-warning">Agrega al menos un producto antes de confirmar el pedido.</div>';return;}
const fields={name:document.getElementById("bill-name").value.trim(),document:document.getElementById("bill-document").value.trim(),email:document.getElementById("bill-email").value.trim(),phone:document.getElementById("bill-phone").value.trim(),address:document.getElementById("bill-address").value.trim(),notes:document.getElementById("bill-notes").value.trim()};
const lines=cart.map(i=>{const p=PRODUCTS.find(x=>x.id===i.id);return `${p.name} x ${i.quantity} = ${money(p.price*i.quantity)}`;});
const total=cart.reduce((s,i)=>s+PRODUCTS.find(p=>p.id===i.id).price*i.quantity,0);
const order={number:"RC-"+Date.now(),date:new Date().toLocaleString("es-CO"),customer:fields,items:lines,total};
const orders=JSON.parse(localStorage.getItem("ricurasOrders")||"[]");orders.push(order);localStorage.setItem("ricurasOrders",JSON.stringify(orders));
output.innerHTML=`<div class="alert alert-success"><h6>¡Pedido registrado!</h6><strong>Pedido ${order.number}</strong><br>Cliente: ${fields.name}<br>Documento: ${fields.document}<br>Correo: ${fields.email}<hr>${lines.map(x=>`<div>${x}</div>`).join("")}<hr><strong>Total: ${money(total)}</strong><br><small>Fecha: ${order.date}</small><br><small>Este es un comprobante de demostración, no una factura electrónica oficial.</small><div class="mt-3"><button type="button" class="btn btn-sm btn-outline-dark" onclick="window.print()">Imprimir resumen</button></div></div>`;
localStorage.removeItem("ricurasCart");renderCart();event.target.reset();
}

//
document.addEventListener("DOMContentLoaded",()=>{
renderProducts();renderCart();
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
const reg=document.getElementById("register-form");if(reg)reg.addEventListener("submit",registerUser);
const login=document.getElementById("login-form");if(login)login.addEventListener("submit",loginUser);
const billing=document.getElementById("billing-form");if(billing)billing.addEventListener("submit",submitBilling);
const search=document.getElementById("product-search");
if(search)search.addEventListener("input",()=>{const term=search.value.toLowerCase();const filtered=PRODUCTS.filter(p=>(p.name+" "+p.description).toLowerCase().includes(term));document.getElementById("all-products").innerHTML=filtered.map(productCard).join("");document.getElementById("no-results").classList.toggle("d-none",filtered.length>0);});
});
