document.getElementById("year").textContent=new Date().getFullYear();
const menu=document.getElementById("menuBtn"),nav=document.getElementById("nav");
if(menu&&nav){menu.addEventListener("click",()=>nav.classList.toggle("open"));nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));}
const current=location.pathname.split("/").pop()||"index.html";
document.querySelectorAll("#nav a").forEach(a=>{if(a.getAttribute("href")===current)a.classList.add("active");});