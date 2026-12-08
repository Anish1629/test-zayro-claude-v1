const PL=[["front","Front"],["back","Back"],["both","Front and back (+₹199)"]];
const SZ=["S","M","L","XL","XXL"];
const $=id=>document.getElementById(id),f=$("f"),E=f.elements;
let view="front",art="",aname="";

function chips(name,items,sel){return items.map(([v,l,x])=>`<label class="chip"><input type="radio" name="${name}" value="${v}"${v==sel?" checked":""}><span>${x||""}${l}</span></label>`).join("")}

$("o-prod").innerHTML=chips("prod",P.map(p=>[p.id,p.n+" · "+R(p.p)]),"tee");
$("o-col").innerHTML=chips("col",C.map((c,i)=>[i,c.n,`<i style="background:${c.h}"></i>`]),0);
$("o-size").innerHTML=chips("size",SZ.map(s=>[s,s]),"M");
$("o-pl").innerHTML=chips("pl",PL,"front");

function calc(){const p=P.find(x=>x.id===E.prod.value),q=Math.min(500,Math.max(1,parseInt(E.qty.value)||1)),
d=q>=50?.15:q>=25?.12:q>=10?.08:0,base=p.p+(E.pl.value==="both"?199:0),u=Math.round(base*(1-d));
return{p,q,d,base,u,t:u*q}}

function update(){const k=calc(),c=C[+E.col.value],pl=E.pl.value,show=pl==="both"||pl===view;
$("garm").innerHTML=svg(k.p.id,c.h);
$("pa").style.color=c.k?"#E9DFD2":"#30231F";$("pa").hidden=!show;
$("cap").textContent=(view==="front"?"Front view":"Back view")+(show?"":", no print here");
$("s1").textContent=R(k.u)+" per piece"+(k.d?" after "+Math.round(k.d*100)+"% bulk discount":"");
$("s2").textContent=R(k.t);
$("s3").textContent=k.q+" × "+k.p.n.toLowerCase()+", estimate before shipping. We confirm the final price on WhatsApp.";
const ok=E.nm.value.trim()&&E.pc.value.trim()&&E.rt.checked;
$("send").disabled=!ok;
$("st").textContent=ok?"":"Add your name, city and pincode, and confirm you own the artwork rights.";}

function setArt(x){const img=$("pimg"),pa=$("pa"),msg=$("msg");
if(art)URL.revokeObjectURL(art);art="";aname="";img.hidden=true;img.removeAttribute("src");pa.classList.remove("has");$("pph").hidden=false;$("rm").hidden=true;
if(!x){msg.textContent="A PNG with a transparent background works best. The preview stays on your device, so attach the file in WhatsApp after you tap Send.";update();return}
if(!/^image\/(png|jpeg|webp|svg\+xml)$/.test(x.type)){msg.textContent="Use a PNG, JPG, WebP or SVG file for the preview. For other formats, attach the file in WhatsApp.";$("file").value="";update();return}
if(x.size>10485760){msg.textContent="This file is over 10 MB, so it can't preview. You can still attach it in WhatsApp.";$("file").value="";update();return}
art=URL.createObjectURL(x);aname=x.name;
img.onload=()=>{msg.textContent=(!/svg/.test(x.type)&&Math.min(img.naturalWidth,img.naturalHeight)<1000)?"This image is under 1000 px on its short side, so the print may look soft. A file of 2000 px or more prints sharper.":"Artwork added: "+aname+". Attach the file in WhatsApp after you tap Send."};
img.onerror=()=>{msg.textContent="This image couldn't be read. Try another file."};
img.src=art;img.alt="Preview of "+aname;img.hidden=false;pa.classList.add("has");$("pph").hidden=true;$("rm").hidden=false;update()}

f.addEventListener("input",update);f.addEventListener("change",update);
$("file").onchange=e=>setArt(e.target.files[0]);
$("rm").onclick=()=>{$("file").value="";setArt(null)};
document.querySelectorAll(".vw button").forEach(b=>b.onclick=()=>{view=b.dataset.v;document.querySelectorAll(".vw button").forEach(x=>x.setAttribute("aria-pressed",x===b));update()});

$("send").onclick=()=>{const k=calc(),c=C[+E.col.value],pl=PL.find(x=>x[0]===E.pl.value)[1];
if(/X/.test(CFG.wa)){$("st").textContent="Add your WhatsApp number in the CFG block of shared.js before publishing.";return}
const m=["Hi Zayro! I'd like to order:","- Piece: "+k.p.n,"- Colour: "+c.n,"- Size: "+E.size.value,"- Print: "+pl,"- Quantity: "+k.q,"- Estimate: "+R(k.t)+" ("+R(k.u)+" per piece)","- Artwork: "+(aname?aname+" (I'll attach it here)":"I'll describe it below or attach it here"),E.notes.value.trim()?"- Notes: "+E.notes.value.trim():"","","Name: "+E.nm.value.trim(),"City and pincode: "+E.pc.value.trim(),"I confirm I own the rights to this artwork."].filter((x,i,a)=>x!==""||a[i-1]!=="").join("\n");
const a=document.createElement("a");a.href="https://wa.me/"+CFG.wa+"?text="+encodeURIComponent(m);a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove()};

const q=new URLSearchParams(location.search).get("piece");if(P.some(x=>x.id===q))E.prod.value=q;
update();
