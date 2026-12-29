// Template 5: Surat Marun. Amplop bersegel lilin yang dibuka, lalu undangan berupa lembaran surat.
const inisial=v=>`${String(v.pria||"").trim()[0]||""}<i>&amp;</i>${String(v.wanita||"").trim()[0]||""}`;
// Mawar gambar kode: kelopak berlapis
const mawarSurat=(c="#a8243c",t="#7a1227")=>`<svg class="rose-lilin" viewBox="-50 -50 100 100" aria-hidden="true"><g fill="#56704a">${[20,150,265].map(a=>`<path transform="rotate(${a})" d="M20 0C30-16 46-12 49 0 44 12 30 15 20 0z"/>`).join("")}</g>${[[34,0,c],[27,36,t],[21,8,c],[15,44,t],[9,20,c]].map(([r,p,f])=>[0,72,144,216,288].map(a=>`<circle cx="0" cy="${-r*.55}" r="${r*.62}" fill="${f}" stroke="#e79aa4" stroke-opacity=".35" transform="rotate(${a+p})"/>`).join("")).join("")}<circle r="5" fill="${t}"/></svg>`;
// Sulur emas pemisah, tergambar saat terlihat
const sulur=`<svg class="sulur" viewBox="0 0 220 30" aria-hidden="true"><path pathLength="1" d="M110 15C96-2 74 4 80 15s22 4 12-4M80 15C60 26 40 22 8 15"/><path pathLength="1" d="M110 15c14-17 36-11 30 0s-22 4-12-4M140 15c20 11 40 7 72 0"/><path class="hati" d="M110 22c-12-8-9-16-4-15 2 0 4 2 4 4 0-2 2-4 4-4 5-1 8 7-4 15z"/></svg>`;
let jamSurat;
// Isi undangan, dipakai Surat Marun dan Taman Kedaton
function lembaran(v,to,wishes,m,hias=sulur,j=["Mempelai","Hari Bahagia","Susunan Acara","Cerita Kami","Galeri","Tanda Kasih","Balas Surat Ini"]){
 const off=String(v.off||"").split(","),zona=esc(v.zona||"WIB");
 const foto=(f,a="")=>img(f)?`<img src="${img(f)}" alt="${a}">`:"";
 const baris=s=>String(s||"").split("\n").filter(Boolean).map(x=>x.split("|").map(esc));
 const jam=w=>new Date(w).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"});
 const lembar=(id,judul,isi)=>isi?`<section class="helai" id="${id}"><h2>${judul}</h2>${hias}${isi}</section>`:"";
 const orang=(n,f,anak,ortu)=>`<div class="orang">${img(f)?`<figure class="prangko">${foto(f,esc(n))}</figure>`:""}<h3>${esc(n)}</h3><p>${anak} ${esc(ortu)}</p></div>`;
 const kronologi=a=>a.length?`<ol class="linimasa">${a.map(([w,j,k])=>`<li><time>${w}</time><b>${j||""}</b>${k?`<p>${k}</p>`:""}</li>`).join("")}</ol>`:"";
 const galeri=String(v.galeri||"").split("\n").map(x=>x.trim()).filter(x=>img(x));
 return ` ${lembar("mempelai",j[0],`<p class="pembuka">${esc(v.sambutan)}</p>${orang(v.pria,v.fotopria,"Putra",v.ortupria)}<div class="dan">&amp;</div>${orang(v.wanita,v.fotowanita,"Putri",v.ortuwanita)}${v.kutipan?`<blockquote>${esc(v.kutipan)}</blockquote>`:""}`)}
 ${lembar("acara",j[1],`<div id="cd" hidden></div><div class="mundur">${["Hari","Jam","Menit","Detik"].map(x=>`<div><b>00</b><small>${x}</small></div>`).join("")}</div>
  ${[["Akad nikah",v.akad],["Resepsi",v.resepsi]].filter(x=>x[1]).map(([n,w])=>`<div class="tiket"><div class="tgl"><b>${new Date(w).getDate()}</b><small>${new Date(w).toLocaleDateString("id-ID",{month:"short"})}</small></div><div><h3>${n}</h3><p>${new Date(w).toLocaleDateString("id-ID",{weekday:"long"})}, ${jam(w)} ${zona}</p></div></div>`).join("")}
  <p class="tempat">${ic("pin")}<b>${esc(v.tempat)}</b>${esc(v.alamat)}</p><a class="btn" target="_blank" rel="noopener" href="${m}">${ic("pin")}Buka peta</a>${v.dress?`<p class="busana">Busana: ${esc(v.dress)}</p>`:""}`)}
 ${off.includes("susunan")?"":lembar("susunan",j[2],kronologi(baris(v.susunan)))}
 ${off.includes("cerita")?"":lembar("cerita",j[3],kronologi(baris(v.cerita)))}
 ${off.includes("galeri")?"":lembar("galeri",j[4],galeri.length?`<div class="album">${galeri.map((x,i)=>`<button class="polaroid" onclick="perbesar(this)" aria-label="Perbesar foto ${i+1}">${foto(x,`Foto ${i+1}`)}</button>`).join("")}</div>`:"")}
 ${lembar("amplop",j[5],baris(v.rek).map(([a,b,c])=>`<div class="kartu-bank"><i></i><b>${a}</b><span>${b||""}</span><small>${c||""}</small>${b?`<button data-no="${b}" onclick="salinRek(this)">Salin nomor</button>`:""}</div>`).join(""))}
 ${lembar("ucapan",j[6],`<input id="wn" placeholder="Nama" maxlength="60" value="${esc(to)}" aria-label="Nama"><select id="wh" aria-label="Kehadiran"><option>Akan hadir</option><option>Berhalangan hadir</option></select><textarea id="wt" maxlength="500" placeholder="Tulis doa dan ucapan" aria-label="Ucapan"></textarea><button id="kirim" onclick="kirimSurat()">${ic("send")}Kirim ucapan</button><div id="ws">${kartu(wishes)}</div>`)}`;
}
function surat(v,to,wishes,key,m){
 const foto=(f,a="")=>img(f)?`<img src="${img(f)}" alt="${a}">`:"";
 const d=new Date(v.akad),titik=[d.getDate(),d.getMonth()+1,d.getFullYear()].map(n=>String(n).padStart(2,"0")).join(" . ");
 const lagu=safe(v.lagu);
 app.innerHTML=`<div class="themed inv baru t5">
 <div class="cover c5" id="cv"><div class="meja">
  <p class="salam">Sepucuk surat untukmu</p><h1>${nm(v.pria)} <small>&amp;</small> ${nm(v.wanita)}</h1>
  <div class="panggung-surat"><div class="amplop">
   <div class="belakang"></div>
   <div class="isisurat"><span>${inisial(v)}</span><b>${nm(v.pria)} &amp; ${nm(v.wanita)}</b><small>${titik}</small></div>
   <div class="saku"></div>
   <div class="alamat"><small>Kepada Yth.</small><b>${esc(to||"Tamu Undangan")}</b></div>
   <div class="klep"></div>
   <button class="segel" onclick="bukaSurat()" aria-label="Buka undangan"><span class="belah-a">${inisial(v)}</span><span class="belah-b">${inisial(v)}</span></button>
   ${mawarSurat()}${mawarSurat("#f1d9c4","#d9b294")}
  </div></div>
  <p class="petunjuk">Sentuh segel lilin untuk membuka</p>
  <button class="buka-surat" onclick="bukaSurat()">${ic("mail")}Buka undangan</button>
 </div></div>
 <div class="garis-baca" aria-hidden="true"></div>
 <header class="kop-surat">
  <div class="cap"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><path id="lingkar" d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0"/></defs><circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="27"/><text><textPath href="#lingkar" textLength="220">SIMPAN TANGGALNYA · SAVE THE DATE ·</textPath></text></svg><b>${d.getDate()}<small>${d.toLocaleDateString("id-ID",{month:"short"})} ${d.getFullYear()}</small></b></div>
  <p class="kecil">The wedding of</p>
  <h1 class="tinta"><span>${nm(v.pria)}</span><small>&amp;</small><span>${nm(v.wanita)}</span></h1>
  ${sulur}
  ${img(v.sampul)?`<figure class="polaroid utama"><i class="selotip"></i>${foto(v.sampul,"Foto mempelai")}<figcaption>${titik}</figcaption></figure>`:""}
  <p>${tgl(v.akad)}</p>
  <a class="gulir" href="javascript:void 0" onclick="$('#mempelai').scrollIntoView({behavior:'smooth'})">Baca suratnya<span></span></a>
 </header>
 <div class="w">
 ${lembaran(v,to,wishes,m)}
 <footer class="tutupan">${mawarSurat()}<p>${esc(v.penutup||"Terima kasih atas doa restunya.")}</p><small>Dengan penuh cinta,</small><h2>${nm(v.pria)} &amp; ${nm(v.wanita)}</h2></footer></div>
 ${lagu||/^drive:/.test(v.lagu)?`<audio id="au" loop ${lagu?`src="${lagu}"`:""}></audio>`:""}<button class="putar" aria-label="Putar atau jeda lagu" onclick="$('#au')?(au.paused?au.play():au.pause()):gam?henti():musik()">${ic("music")}</button>${menuBawah(key.demo)}
 <div class="kelopak-jatuh" aria-hidden="true">${Array.from({length:11},(_,i)=>`<i style="left:${Math.random()*100}%;--d:${9+Math.random()*9}s;--w:-${Math.random()*18}s;--s:${.6+Math.random()*.7};--x:${Math.random()*160-80}px"></i>`).join("")}${Array.from({length:16},()=>`<b style="left:${Math.random()*100}%;top:${Math.random()*100}%;--w:-${Math.random()*4}s"></b>`).join("")}</div></div>`;
 nada=v.nada||nada;muatLagu(v);hidupSurat(d);
}
function hidupSurat(d){
 const el=$(".inv"),kotak=el.querySelectorAll(".mundur b");
 const tick=()=>{if(!el.isConnected)return clearInterval(jamSurat);const s=Math.max(0,(d-Date.now())/1000|0);
  [s/86400|0,s/3600%24|0,s/60%60|0,s%60].forEach((n,i)=>{const t=String(n).padStart(2,"0"),b=kotak[i];if(b&&b.textContent!=t){b.textContent=t;b.animate?.([{transform:"translateY(-60%)",opacity:0},{transform:"none",opacity:1}],{duration:350,easing:"ease-out"})}})};
 clearInterval(jamSurat);tick();jamSurat=setInterval(tick,1000);
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("tampil");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -60px"});
 el.querySelectorAll(".helai,.helai .orang,.sulur,.tiket,.linimasa li,.album .polaroid,.kartu-bank,.tutupan").forEach(e=>{e.classList.add("muncul5");io.observe(e)});
 // amplop ikut miring mengikuti jari atau kursor
 const cv=$("#cv"),am=cv.querySelector(".panggung-surat");
 if(am)cv.onpointermove=e=>{am.style.setProperty("--ry",(e.clientX/innerWidth-.5)*16+"deg");am.style.setProperty("--rx",(.5-e.clientY/innerHeight)*12+"deg")};
 const garis=el.querySelector(".garis-baca"),gulir=()=>{if(!el.isConnected)return removeEventListener("scroll",gulir);garis.style.scale=`${scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)} 1`};
 addEventListener("scroll",gulir,{passive:true});gulir();
}
// Urutan buka: segel patah, klep terbuka, surat keluar, lalu halaman undangan
function bukaSurat(){
 const cv=$("#cv");if(!cv||cv.classList.contains("patah"))return;
 musik();cv.classList.add("patah");
 percik(cv.querySelector(".segel"),26);
 [["terbuka",500],["meluncur",1250],["go",2700]].forEach(([k,w])=>setTimeout(()=>cv.classList.add(k),w));
 setTimeout(()=>$(".t5")?.classList.add("dibuka"),2750);
}
function percik(asal,n){
 const r=asal.getBoundingClientRect();
 for(let i=0;i<n;i++){const s=document.createElement("span");s.className="percik";s.style.left=r.left+r.width/2+"px";s.style.top=r.top+r.height/2+"px";document.body.append(s);
  const a=i/n*6.283,j=50+Math.random()*90;
  s.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:`translate(${Math.cos(a)*j}px,${Math.sin(a)*j+40}px) scale(0)`,opacity:0}],{duration:700+Math.random()*500,easing:"cubic-bezier(.1,.7,.3,1)"}).onfinish=()=>s.remove()}
}
// Ucapan terkirim: pesawat kertas terbang dari tombol
async function kirimSurat(){
 const t=$("#kirim"),r=t.getBoundingClientRect(),ada=cur.wishes.length;
 await ucap();
 if(cur.wishes.length==ada)return;
 const p=document.createElement("span");p.className="pesawat";p.innerHTML=`<svg viewBox="0 0 48 40"><path fill="#fff8ec" d="M0 18L48 0 30 40l-9-14z"/><path fill="#e6d3b8" d="M21 26L48 0 24 36z"/></svg>`;p.style.left=r.left+r.width/2+"px";p.style.top=r.top+"px";document.body.append(p);
 p.animate([{transform:"translate(-50%,0) rotate(0) scale(.4)",opacity:0},{transform:"translate(-90%,-40px) rotate(-14deg) scale(1.1)",opacity:1,offset:.25},{transform:"translate(60vw,-70vh) rotate(8deg) scale(.5)",opacity:0}],{duration:1500,easing:"ease-in"}).onfinish=()=>p.remove();
}
function perbesar(b){
 const d=document.createElement("div");d.id="lb";d.className="lb5";d.innerHTML=`<img src="${esc(b.firstElementChild.src)}" alt=""><button>Tutup</button>`;d.onclick=()=>d.remove();document.body.append(d);
}
