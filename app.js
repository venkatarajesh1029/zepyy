const products = [
 {id:1,name:"Amul Taaza Toned Milk",size:"500 ml",price:29,old:32,cat:"Dairy",emoji:"🥛",tag:"Bestseller"},
 {id:2,name:"Farm Fresh Bananas",size:"6 pieces",price:42,old:50,cat:"Fruits",emoji:"🍌",tag:"Fresh"},
 {id:3,name:"Country Eggs",size:"6 pieces",price:54,old:60,cat:"Dairy",emoji:"🥚",tag:""},
 {id:4,name:"Aashirvaad Atta",size:"1 kg",price:68,old:75,cat:"Staples",emoji:"🌾",tag:""},
 {id:5,name:"Tomatoes",size:"500 g",price:24,old:30,cat:"Vegetables",emoji:"🍅",tag:"Fresh"},
 {id:6,name:"Potatoes",size:"1 kg",price:35,old:40,cat:"Vegetables",emoji:"🥔",tag:""},
 {id:7,name:"Fortune Sunflower Oil",size:"1 L",price:145,old:160,cat:"Staples",emoji:"🫙",tag:""},
 {id:8,name:"Tata Salt",size:"1 kg",price: saltPrice(),old: saltPrice()+5,cat:"Staples",emoji:"🧂",tag:""},
 {id:9,name:"Good Day Biscuits",size:" пач 200 g".replace(" пач ",""),price:35,old:40,cat:"Snacks",emoji:"🍪",tag:""},
 {id:10,name:" lays Classic Salted".trim(),size:"52 g",price:20,old:20,cat:"Snacks",emoji:"🥔",tag:""},
 {id:11,name:"Fresh Apples",size:"4 pieces",price:119,old:135,cat:"Fruits",emoji:"🍎",tag:""},
 {id:12,name:"Orange Juice",size:"1 L",price:99,old:115,cat:"Beverages",emoji:"🧃",tag:""},
 {id:13,name:"Coca-Cola",size:"750 ml",price:40,old:45,cat:"Beverages",emoji:"🥤",tag:""},
 {id:14,name:"Surf Excel Easy Wash",size:"1 kg",price:125,old:140,cat:"Home Care",emoji:"🧺",tag:""},
 {id:15,name:"Dishwash Bar",size:"200 g",price:25,old:30,cat:"Home Care",emoji:"🧽",tag:""},
 {id:16,name:"Toor Dal",size:"1 kg",price:155,old:175,cat:"Staples",emoji:"🫘",tag:""},
 {id:17,name:"Fresh Spinach",size:"1 bunch",price:20,old:25,cat:"Vegetables",emoji:"🥬",tag:"Fresh"},
 {id:18,name:"Onions",size:"1 kg",price:38,old:45,cat:"Vegetables",emoji:"🧅",tag:""},
 {id:19,name:"Chocolate Bar",size:"1 piece",price:40,old:45,cat:"Snacks",emoji:"🍫",tag:""},
 {id:20,name:"Curd",size:"500 g",price:38,old:42,cat:"Dairy",emoji:"🥣",tag:""}
];
function saltPrice(){return 24}
const categories=[["All","🛍️","#f1eaff"],["Fruits","🍎","#fff0e8"],["Vegetables","🥦","#eaf8ed"],["Dairy","🥛","#eaf4ff"],["Staples","🌾","#fff5df"],["Snacks","🍪","#fff0f5"],["Beverages","🧃","#eaf8fa"],["Home Care","🧼","#f1efff"]];
let cart=JSON.parse(localStorage.getItem("zepyy-cart")||"{}"),activeCategory="All",searchTerm="";
const $=id=>document.getElementById(id);
function save(){localStorage.setItem("zepyy-cart",JSON.stringify(cart))}
function qty(id){return cart[id]||0}
function renderCategories(){$("categories").innerHTML=categories.map(([name,icon,color])=>`<button class="category ${activeCategory===name?"active":""}" data-cat="${name}"><span class="category-icon" style="background:${color}">${icon}</span><b>${name==="All"?"All items":name}</b></button>`).join("");document.querySelectorAll(".category").forEach(b=>b.onclick=()=>{activeCategory=b.dataset.cat;renderCategories();renderProducts()})}
function renderProducts(){let list=products.filter(p=>(activeCategory==="All"||p.cat===activeCategory)&&(p.name.toLowerCase().includes(searchTerm)||p.cat.toLowerCase().includes(searchTerm)));let sort=$("sortSelect").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);$("productTitle").textContent=searchTerm?`Results for “${searchTerm}”`:activeCategory==="All"?"Popular near you":activeCategory;$("activeFilter").textContent=list.length?`${list.length} products · Add your favourites to cart`:"No products found. Try another search."; $("productGrid").innerHTML=list.map(p=>`<article class="product-card"><div class="product-image">${p.tag?`<span class="tag">${p.tag}</span>`:""}${p.emoji}</div><h3>${p.name}</h3><div class="product-size">${p.size}</div><div class="product-bottom"><div class="price">₹${p.price}<span class="old-price">${p.old>p.price?"₹"+p.old:""}</span></div>${qty(p.id)?`<div class="qty-control"><button data-change="-1" data-id="${p.id}">−</button><span>${qty(p.id)}</span><button data-change="1" data-id="${p.id}">+</button></div>`:`<button class="add-btn" data-add="${p.id}">ADD +</button>`}</div></article>`).join("");document.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>change(+b.dataset.add,1));document.querySelectorAll("[data-change]").forEach(b=>b.onclick=()=>change(+b.dataset.id,+b.dataset.change))}
function change(id,n){cart[id]=Math.max(0,qty(id)+n);if(!cart[id])delete cart[id];save();renderProducts();renderCart();if(n>0)toast("Added to your cart")}
function cartProducts(){return Object.entries(cart).map(([id,q])=>({p:products.find(p=>p.id===+id),q})).filter(x=>x.p)}
function renderCart(){let items=cartProducts(),count=items.reduce((s,x)=>s+x.q,0),sub=items.reduce((s,x)=>s+x.p.price*x.q,0);$("cartCount").textContent=count;$("drawerCount").textContent=`(${count})`;$("cartItems").innerHTML=items.map(({p,q})=>`<div class="cart-row"><div class="cart-emoji">${p.emoji}</div><div class="cart-info"><b>${p.name}</b><small>${p.size} · ₹${p.price}</small></div><div class="qty-control"><button data-cart-change="-1" data-id="${p.id}">−</button><span>${q}</span><button data-cart-change="1" data-id="${p.id}">+</button></div></div>`).join("");document.querySelectorAll("[data-cart-change]").forEach(b=>b.onclick=()=>change(+b.dataset.id,+b.dataset.cartChange));$("emptyCart").classList.toggle("show",!count);$("cartSummary").style.display=count?"block":"none";$("subtotal").textContent="₹"+sub;$("delivery").textContent=sub>=499?"FREE":"₹25";$("total").textContent="₹"+(sub+(sub>=499?0:25))}
function openCart(){$("overlay").classList.add("show");$("cartDrawer").classList.add("open")}function closeCart(){$("overlay").classList.remove("show");$("cartDrawer").classList.remove("open")}
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),1800)}
function showModal(id){$(id).classList.add("show")}function closeModal(id){$(id).classList.remove("show")}
$("searchInput").addEventListener("input",e=>{searchTerm=e.target.value.trim().toLowerCase();activeCategory="All";renderCategories();renderProducts();if(searchTerm)$("products").scrollIntoView({behavior:"smooth",block:"start"})});
$("sortSelect").onchange=renderProducts;$("cartOpen").onclick=openCart;$("cartClose").onclick=closeCart;$("overlay").onclick=closeCart;$("continueShopping").onclick=closeCart;
$("locationBtn").onclick=()=>showModal("addressModal");$("saveAddress").onclick=()=>{let v=$("addressInput").value.trim();if(!v)return toast("Please enter your area");$("locationText").textContent=v;closeModal("addressModal");toast("Delivery area saved")};
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>closeModal(b.dataset.close));
$("checkoutBtn").onclick=()=>{closeCart();$("checkoutAddress").value=$("locationText").textContent==="Your location"?"":$("locationText").textContent;showModal("checkoutModal")};
$("placeOrder").onclick=()=>{let name=$("customerName").value.trim(),phone=$("customerPhone").value.trim(),address=$("checkoutAddress").value.trim();if(!name||!/^\d{10}$/.test(phone)||!address)return toast("Enter name, valid 10-digit mobile and address");let total=cartProducts().reduce((s,x)=>s+x.p.price*x.q,0);$("successMessage").textContent=`Thanks, ${name}! Your demo order of ₹${total+(total>=499?0:25)} is confirmed. Order ID: ZPY${Math.floor(100000+Math.random()*900000)}.`;cart={};save();renderCart();renderProducts();closeModal("checkoutModal");showModal("successModal")};
$("doneBtn").onclick=()=>closeModal("successModal");$("accountBtn").onclick=()=>toast("Sign-in can be connected to a backend in the next version");
renderCategories();renderProducts();renderCart();
