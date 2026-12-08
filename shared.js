/* Zayro shared settings. Set your WhatsApp number here: country code + number, digits only (for example 919876543210). */
const CFG={wa:"91XXXXXXXXXX",email:"",ig:""}; /* wa: country code + number, digits only. email and ig are optional. */
const R=n=>"₹"+n.toLocaleString("en-IN");
const P=[
{id:"tee",n:"Regular tee",f:"Regular fit",p:749,d:"M95 30 60 45 20 95 55 115 75 95V310H225V95L245 115 280 95 240 45 205 30Q150 70 95 30Z"},
{id:"ov",n:"Oversized tee",f:"Oversized fit",p:849,d:"M85 32 40 50 5 130 45 148 68 120V312H232V120L255 148 295 130 260 50 215 32Q150 72 85 32Z"},
{id:"ls",n:"Long sleeve tee",f:"Full sleeves, regular fit",p:999,d:"M95 30 60 42 12 250 48 262 78 120V310H222V120L252 262 288 250 240 42 205 30Q150 68 95 30Z"},
{id:"hd",n:"Hoodie",f:"Relaxed fit",p:1599,d:"M100 30 60 45 15 245 52 258 76 130V312H224V130L248 258 285 245 240 45 200 30Q150 80 100 30Z"}];
const C=[{n:"Espresso",h:"#30231F",k:1},{n:"Black",h:"#161616",k:1},{n:"Off white",h:"#F8F5F0"},{n:"Beige",h:"#CDB9A1"}];
function svg(id,col){const s='stroke="rgba(110,95,85,.55)" stroke-width="2"',p=P.find(x=>x.id===id);
let x=`<path d="${p.d}" fill="${col}" ${s}/>`;
if(id==="hd")x+=`<path d="M100 30Q110 0 150 0Q190 0 200 30Q150 85 100 30Z" fill="${col}" ${s}/><path d="M100 240H200L212 292H88Z" fill="none" ${s}/>`;
return `<svg viewBox="0 0 300 330" aria-hidden="true">${x}</svg>`}
document.getElementById("ft").innerHTML=[!/X/.test(CFG.wa)&&`<a href="https://wa.me/${CFG.wa}">WhatsApp</a>`,CFG.ig&&`<a href="${CFG.ig}">Instagram</a>`,CFG.email&&`<a href="mailto:${CFG.email}">Email</a>`].filter(Boolean).join("")||"Message us on WhatsApp to order.";
(function(){const b=document.querySelector(".mb"),n=document.getElementById("nav");if(!b||!n)return;
const set=o=>{n.classList.toggle("open",o);b.setAttribute("aria-expanded",o)};
b.onclick=()=>set(!n.classList.contains("open"));
n.onclick=e=>{if(e.target.closest("a"))set(false)};
document.onkeydown=e=>{if(e.key==="Escape")set(false)};})();
