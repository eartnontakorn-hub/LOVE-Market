// Love Market: แก้ไขรายชื่อ/ราคา/คำบรรยายได้ในตัวแปร products ด้านล่าง
const products = [
  {id:1,name:"พี่อบอุ่น",age:22,category:"สายอบอุ่น",price:99,rating:4.9,emoji:"🧸",bg:"#ffe6ec",desc:"รับฟังเก่ง ใส่ใจรายละเอียด ชอบถามว่ากินข้าวหรือยัง",tag:"ขายดี"},
  {id:2,name:"คุณชายสายฮา",age:21,category:"สายกวน",price:59,rating:4.7,emoji:"😎",bg:"#e8f1ff",desc:"มุกแป้กบ้างไม่แป้กบ้าง แต่ตั้งใจทำให้ยิ้ม",tag:"ฮอต"},
  {id:3,name:"หนุ่มโลกส่วนตัว",age:23,category:"สายเงียบ",price:129,rating:4.8,emoji:"🎧",bg:"#eee8ff",desc:"พูดไม่เยอะ แต่ถ้าสนิทแล้วคุยได้ทั้งคืน",tag:"ลึกลับ"},
  {id:4,name:"นักกิจกรรม",age:22,category:"สายกิจกรรม",price:89,rating:4.6,emoji:"🏀",bg:"#e4f6ed",desc:"ชอบออกไปทำอะไรใหม่ ๆ พร้อมชวนไปทุกที่",tag:"สายลุย"},
  {id:5,name:"เชฟประจำใจ",age:24,category:"สายอบอุ่น",price:149,rating:5.0,emoji:"👨‍🍳",bg:"#fff0d9",desc:"ทำอาหารพอได้ พร้อมเป็นคนชิมให้เสมอ",tag:"แนะนำ"},
  {id:6,name:"เจ้าพ่อมีม",age:20,category:"สายกวน",price:49,rating:4.5,emoji:"🤓",bg:"#e5f5f5",desc:"ส่งมีมได้ทุกสถานการณ์ ไม่ปล่อยให้แชตเงียบ",tag:"ราคาน่ารัก"},
  {id:7,name:"สายธรรมชาติ",age:23,category:"สายกิจกรรม",price:109,rating:4.8,emoji:"🌳",bg:"#e9f1df",desc:"ชอบคาเฟ่ เดินเล่น และดูพระอาทิตย์ตก",tag:"มาใหม่"},
  {id:8,name:"คุณนักอ่าน",age:25,category:"สายเงียบ",price:119,rating:4.7,emoji:"📚",bg:"#f8e8dc",desc:"ชอบหนังสือ หนังดี ๆ และบทสนทนาลึก ๆ",tag:"อบอุ่น"}
];
let activeCategory = "ทั้งหมด";
let saved = new Set();
const grid = document.getElementById("productGrid");
const toast = document.getElementById("toast");
let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2300)}
function render(){
  const term = document.getElementById("searchInput").value.trim().toLowerCase();
  let list = products.filter(p=>(activeCategory==="ทั้งหมด"||p.category===activeCategory) && `${p.name} ${p.category} ${p.desc}`.toLowerCase().includes(term));
  const sort = document.getElementById("sortSelect").value;
  if(sort==="price-low") list.sort((a,b)=>a.price-b.price);
  if(sort==="price-high") list.sort((a,b)=>b.price-a.price);
  if(sort==="rating") list.sort((a,b)=>b.rating-a.rating);
  grid.innerHTML = list.map(p=>`
    <article class="product-card">
      <div class="product-art" style="--bg:${p.bg}">
        <span class="tag">${p.tag}</span><span>${p.emoji}</span>
        <button class="wish ${saved.has(p.id)?"saved":""}" data-wish="${p.id}" aria-label="เพิ่มรายการที่สนใจ">${saved.has(p.id)?"♥":"♡"}</button>
      </div>
      <div class="product-info">
        <h3>${p.name} <small>(${p.age})</small></h3>
        <p class="desc">${p.desc}</p>
        <div class="meta"><span>${p.category}</span><span>★ ${p.rating.toFixed(1)}</span></div>
        <div class="price">฿${p.price} <small>ค่าขนมสมมติ</small></div>
        <button class="detail-btn" data-detail="${p.id}">ดูโปรไฟล์ / สนใจ</button>
      </div>
    </article>`).join("");
  document.getElementById("emptyState").hidden = list.length!==0;
  document.getElementById("wishCount").textContent=saved.size;
}
grid.addEventListener("click",e=>{
  const wish=e.target.closest("[data-wish]");
  const detail=e.target.closest("[data-detail]");
  if(wish){const id=Number(wish.dataset.wish);saved.has(id)?saved.delete(id):saved.add(id);render();notify(saved.has(id)?"เพิ่มในรายการที่สนใจแล้ว 💗":"นำออกจากรายการแล้ว");}
  if(detail){const p=products.find(x=>x.id===Number(detail.dataset.detail));notify(`คุณสนใจ ${p.name} แล้ว! (เดโม) 💌`);}
});
document.getElementById("categoryChips").addEventListener("click",e=>{
  const chip=e.target.closest("[data-category]");if(!chip)return;
  activeCategory=chip.dataset.category;
  document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("active",c===chip));render();
});
document.getElementById("searchInput").addEventListener("input",render);
document.getElementById("searchBtn").addEventListener("click",render);
document.getElementById("sortSelect").addEventListener("change",render);
document.getElementById("wishlistTop").addEventListener("click",()=>notify(saved.size?`คุณสนใจอยู่ ${saved.size} โปรไฟล์ 💗`:"ยังไม่มีโปรไฟล์ในรายการที่สนใจ"));
document.getElementById("requestForm").addEventListener("submit",e=>{
  e.preventDefault();
  const text=document.getElementById("requestText").value.trim();
  const name=document.getElementById("requestName").value.trim()||"ไม่ระบุชื่อ";
  if(!text)return;
  // เก็บคำขอไว้ใน Local Storage ของเบราว์เซอร์นี้เท่านั้น
  const requests=JSON.parse(localStorage.getItem("loveMarketRequests")||"[]");
  requests.push({name,text,createdAt:new Date().toISOString()});
  localStorage.setItem("loveMarketRequests",JSON.stringify(requests));
  document.getElementById("requestText").value="";
  document.getElementById("requestName").value="";
  document.getElementById("formFeedback").textContent="ส่งคำขอในเครื่องนี้แล้ว ขอบคุณที่ช่วยทดสอบ! (ยังไม่ส่งไปหาเจ้าของเว็บ)";
  notify("ขอบคุณที่ช่วยเติมไอเดียให้ Love Market 💗");
});
render();
