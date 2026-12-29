// Tema Kuncup Jawa
const gunungan=`<svg class="gng" viewBox="0 0 200 260" fill="none" stroke="currentColor" stroke-width="2"><path d="M100 6C116 48 150 66 168 106 196 168 176 214 138 226H62C24 214 4 168 32 106 50 66 84 48 100 6z"/><path d="M100 30C112 62 140 80 154 115 176 165 160 200 132 210H68C40 200 24 165 46 115 60 80 88 62 100 30z" opacity=".6"/><path d="M100 70v184M100 180c-30-5-48-25-46-48 26 2 44 18 46 48zm0 0c30-5 48-25 46-48-26 2-44 18-46 48zm0-45c-22-4-34-20-32-38 20 2 30 16 32 38zm0 0c22-4 34-20 32-38-20 2-30 16-32 38zM78 254h44"/><circle cx="100" cy="70" r="7" fill="currentColor"/></svg>`;
// Pintu gebyok: dua daun pintu berukir
const kelopak=(x,y,r)=>[0,45,90,135,180,225,270,315].map(a=>`<path transform="translate(${x} ${y}) rotate(${a}) scale(${r/20})" d="M0-4C-8-10-6-18 0-20 6-18 8-10 0-4z"/>`).join("")+`<circle cx="${x}" cy="${y}" r="${r/6}"/>`;
const ukiran=`<svg viewBox="0 0 100 300" fill="none" stroke="#e6c27a" stroke-width="1" aria-hidden="true"><path d="M8 62C8 30 30 26 50 6 70 26 92 30 92 62V292H8zM15 66C15 42 34 34 50 18 66 34 85 42 85 66V285H15z"/>${kelopak(50,66,26)}<path d="M50 104l28 46-28 46-28-46zM50 118l19 32-19 32-19-32z"/>${kelopak(50,150,14)}<path d="M22 212h56v64H22zM50 214c26 14 26 46 0 60-26-14-26-46 0-60z"/>${kelopak(50,244,18)}</svg>`;
const pintu=["ki","ka"].map(k=>`<div class="daun ${k}">${ukiran}<i class="gelang"></i></div>`).join("");
// Ranting tertiup angin di sudut atas
const lembar=(x,y,a,i)=>`<g transform="translate(${x} ${y}) rotate(${a})"><path class="lembar" style="animation-delay:-${i*.37}s" d="M0 0Q14-13 36 0Q14 13 0 0z" fill="${i%2?"#6f8f4e":"#4f7040"}"/></g>`;
const rantingSVG=`<svg viewBox="0 0 220 220" aria-hidden="true"><path d="M0 8C60 18 110 46 150 108M52 24C70 60 68 94 56 128M104 56C140 52 168 56 196 74" fill="none" stroke="#8a5a2b" stroke-width="3" stroke-linecap="round"/>${[[28,13,70],[45,22,-35],[70,32,75],[92,46,-40],[118,68,85],[136,90,-10],[150,108,55],[62,52,140],[66,82,30],[61,108,150],[56,128,95],[130,54,-50],[160,58,55],[184,68,-35],[196,74,25]].map(([x,y,a],i)=>lembar(x,y,a,i)).join("")}${[[86,44],[66,96],[170,66],[140,96]].map(([x,y])=>`<g fill="#fff6dc">${kelopak(x,y,11)}</g>`).join("")}</svg>`;
const ranting=["ki","ka"].map(k=>`<div class="ranting r-${k}">${rantingSVG}</div>`).join("");
// Animasi gulir, dimulai setelah pintu dibuka
function mulaiGulir(){
 const io=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{e.target.style.transitionDelay=i*.12+"s";e.target.classList.add("tampak");io.unobserve(e.target)}),{rootMargin:"0px 0px -40px 0px"});
 document.querySelectorAll(".jw section>*,.galeri button,.jw .grid>.box").forEach(e=>{if(!e.matches(".grid,.galeri")){e.classList.add("gl");io.observe(e)}});
}
const img=s=>{s=String(s||"").replace(/^foto\/(desa\/)?/,"");return /^(https:\/\/|[\w-]+\.(svg|webp|png|jpe?g)$)/.test(s)?esc(s):""};
const baris=s=>String(s||"").split("\n").filter(x=>x.trim()).map(x=>x.split("|").map(y=>esc(y.trim())));
const bingkai=(src,nama)=>`<div class="foto"><b class="s">${esc((nama||"?")[0])}</b>${img(src)?`<img src="${img(src)}" alt="${esc(nama)}" loading="lazy" onerror="this.remove()">`:""}</div>`;
const salinTeks=b=>navigator.clipboard.writeText(b.dataset.t).then(()=>b.textContent="Tersalin");

function jawa(v,to,wishes,key){
 cur={key,wishes};
 const q=encodeURIComponent(v.titik||`${v.tempat} ${v.alamat}`),m=safe(v.maps)||"https://www.google.com/maps/search/?api=1&query="+q,lagu=safe(v.lagu),d=new Date(v.akad);
 const hari=d.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
 const z=x=>x.toISOString().replace(/[-:]|\.\d+/g,"");
 const kal="https://calendar.google.com/calendar/render?action=TEMPLATE&"+new URLSearchParams({text:`Pernikahan ${v.pria} & ${v.wanita}`,dates:z(d)+"/"+z(new Date(+d+36e5*5)),location:`${v.tempat}, ${v.alamat}`});
 const off=String(v.off||"").split(","),on=k=>!off.includes(k);
 const sec=(judul,isi,k)=>isi&&on(k)?`<section class="muncul"><h2>${judul}</h2>${isi}</section>`:"";
 const orang=(n,o,f,l)=>`${bingkai(f,n)}<h3 class="s nama">${esc(n)}</h3><p>${l} dari ${esc(o)}</p>`;
 const galeri=String(v.galeri||"").split("\n").map(x=>img(x.trim())).filter(Boolean);
 app.innerHTML=`<div class="jw inv">${ranting}
 <div class="cover" id="cv" ${img(v.sampul)?`style="background-image:linear-gradient(#1f120acc,#1f120af2),url('${img(v.sampul).replace(/&#39;/g,"%27")}')"`:""}>${pintu}<div class="gapura">${gunungan}<p>Pawiwahan</p><h1 class="s">${esc(v.pria.split(" ")[0])} & ${esc(v.wanita.split(" ")[0])}</h1><p>${hari}</p><br><p>Katur dhumateng</p><h2>${esc(to||"Tamu Undangan")}</h2><br><button onclick="buka()">${ic("mail")}Buka undangan</button></div></div>
 <div class="w">
 <section>${gunungan}<h1 class="s">${esc(v.pria.split(" ")[0])} & ${esc(v.wanita.split(" ")[0])}</h1>${img(v.sampul)?`<img class="sampul" src="${img(v.sampul)}" alt="Foto mempelai" onerror="this.remove()">`:""}<p>${esc(v.sambutan)}</p></section>
 <section class="muncul kertas" id="mempelai"><h2>Sugeng rawuh</h2><p>${esc(v.kutipan||"Di antara tanda kebesaran-Nya, Dia menciptakan pasangan agar kalian merasa tenteram, dan menumbuhkan kasih sayang di antara kalian. (Makna QS. Ar-Rum: 21)")}</p></section>
 <section class="muncul">${orang(v.pria,v.ortupria,v.fotopria,"Putra")}<h1 class="s">&</h1>${orang(v.wanita,v.ortuwanita,v.fotowanita,"Putri")}</section>
 <section class="muncul kertas" id="acara"><h2>Ngentosi dinten bahagia</h2><p>Menghitung hari menuju pawiwahan</p><div id="cd" class="hitung" ${on("hitung")?"":"hidden"}></div>${[["Ijab Kabul",v.akad],["Panggih & Resepsi",v.resepsi]].filter(x=>x[1]).map(([n,w])=>{const t=new Date(w),f=o=>t.toLocaleDateString("id-ID",o);return `<div class="jadwal"><h3>${n}</h3><p>${f({weekday:"long"})}</p><b>${t.getDate()}</b><p>${f({month:"long",year:"numeric"})}</p><strong>Pukul ${String(t.getHours()).padStart(2,"0")}.${String(t.getMinutes()).padStart(2,"0")} ${esc(v.zona||"WIB")}</strong></div>`}).join("")}<h3 class="tmp">${esc(v.tempat)}</h3><p>${esc(v.alamat)}</p><iframe class="peta" ${on("peta")?"":"hidden"} title="Peta lokasi acara" loading="lazy" src="https://www.google.com/maps?q=${q}&output=embed"></iframe><a class="btn" target="_blank" rel="noopener" href="${m}">${ic("pin")}Petunjuk arah</a> <a class="btn o" target="_blank" rel="noopener" href="${esc(kal)}">Simpan tanggal</a></section>
 ${sec("Susunan acara",baris(v.susunan).map(([j,n])=>`<p><b>${j}</b> ${n||""}</p>`).join(""),"susunan")}
 ${sec("Tata upacara adat",`<div class="grid">${baris(v.adat||"Siraman|Penyucian diri dengan air kembang setaman.\nMidodareni|Malam doa dan tirakat sebelum akad.\nPanggih|Temu pengantin dengan balangan gantal.\nSungkeman|Memohon doa restu orang tua.").map(([a,b])=>`<div class="box"><h3>${a}</h3><p>${b}</p></div>`).join("")}</div>`,"adat")}
 ${sec("Cerita kami",baris(v.cerita).map(([t,j,i])=>`<div class="box cerita"><b>${t}</b><h3>${j||""}</h3><p>${i||""}</p></div>`).join(""),"cerita")}
 ${sec("Galeri",galeri.length?`<p id="galeri">Sebagian cerita yang kami simpan</p><div class="galeri">${galeri.map(g=>`<button onclick="buramkan(this)" aria-label="Perbesar foto"><img src="${g}" alt="Foto galeri" loading="lazy" onerror="this.parentNode.remove()"></button>`).join("")}</div>`:"","galeri")}
 ${sec("Busana tamu",v.dress?`<p>${esc(v.dress)}</p>`:"","dress")}
 ${baris(v.tambahan).map(([t,i])=>sec(t,`<p>${i||""}</p>`)).join("")}
 ${sec("Tanda kasih",(v.rek?`<p>Doa restu Anda adalah hadiah terindah. Bila ingin memberi tanda kasih, dapat melalui:</p>`:"")+baris(v.rek).map(([b,no,an])=>`<div class="box cerita"><h3>${b}</h3><p>${no||""}<br>${an||""}</p>${no?`<button data-t="${no}" onclick="salinTeks(this)">Salin nomor</button>`:""}</div>`).join(""),"amplop")}
 <section class="muncul kertas" id="ucapan" ${on("ucapan")?"":"hidden"}><h2>Konfirmasi dan ucapan</h2><p>Mohon kabari kehadiran Anda dan titipkan doa untuk kami.</p><input id="wn" placeholder="Nama" maxlength="60" value="${esc(to)}"><select id="wh"><option>Akan hadir</option><option>Masih ragu</option><option>Berhalangan hadir</option></select><select id="wj">${[1,2,3,4].map(n=>`<option value="${n}">${n} orang</option>`).join("")}</select><input id="wl" placeholder="Request gending atau lagu" maxlength="80"><textarea id="wt" maxlength="500" placeholder="Doa dan ucapan untuk mempelai"></textarea><button id="kirim" onclick="ucap()">${ic("heart")}Kirim</button><div class="grid" id="ws">${kartu(wishes)}</div></section>
 <section>${gunungan}<h2>Matur nuwun</h2><p>${esc(v.penutup||"Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara berkenan hadir. Atas doa restunya kami ucapkan terima kasih. Wassalamu’alaikum warahmatullahi wabarakatuh.")}</p><h1 class="s">${esc(v.pria.split(" ")[0])} & ${esc(v.wanita.split(" ")[0])}</h1><p>Beserta keluarga besar kedua mempelai</p></section></div>
 ${menuBawah(key.demo)}
 ${on("musik")?`${lagu||/^drive:/.test(v.lagu)?`<audio id="au" loop ${lagu?`src="${lagu}"`:""}></audio>`:""}<button class="putar" aria-label="Putar atau jeda musik" onclick="musik()">${ic("music")}</button>`:""}</div>`;
 if(!on("ucapan"))$(".menu button:nth-child(3)").hidden=true;
 $("#cv button")?.addEventListener("click",mulaiGulir);
 const tick=()=>{const s=Math.max(0,(d-Date.now())/1000|0);$("#cd").innerHTML=s?[[s/86400,"Hari"],[s/3600%24,"Jam"],[s/60%60,"Menit"],[s%60,"Detik"]].map(([n,l])=>`<div><b>${n|0}</b>${l}</div>`).join(""):"Hari bahagia telah tiba"};
 tick();timer=setInterval(tick,1000);nada=v.nada;muatLagu(v);
}

// Unggah foto dari HP: diperkecil lalu disimpan di Google Drive
async function unggah(el,id){
 for(const f of el.files){
  const b=await createImageBitmap(f),k=Math.min(1,1200/Math.max(b.width,b.height)),c=document.createElement("canvas");
  c.width=b.width*k;c.height=b.height*k;c.getContext("2d").drawImage(b,0,0,c.width,c.height);
  el.disabled=true;
  try{const r=await call("foto",{data:c.toDataURL("image/jpeg",.8).split(",")[1]}),t=$("#"+id);t.value=t.tagName=="TEXTAREA"&&t.value?t.value+"\n"+r.url:r.url;t.dispatchEvent(new Event("input"))}
  finally{el.disabled=false}
 }
 alert("Foto terunggah. Jangan lupa tekan tombol simpan.");
}

// Gambar contoh, bisa diganti dari dasbor admin
const SLOT=[["sampul","Foto berdua"],["fotopria","Mempelai pria"],["fotowanita","Mempelai wanita"],["g1","Galeri 1"],["g2","Galeri 2"],["g3","Galeri 3"],["g4","Galeri 4"]];
const AWAL={sampul:"sampul.svg",fotopria:"pria.svg",fotowanita:"wanita.svg",g1:"g1.svg",g2:"g2.svg",g3:"g3.svg",g4:"g4.svg"};
async function gambarContoh(){
 let g={...AWAL};
 if(API)try{Object.assign(g,(await call("contoh")).g)}catch(e){}
 return {...g,galeri:[g.g1,g.g2,g.g3,g.g4].join("\n")};
}
async function gambarAdmin(){
 const g=await gambarContoh();
 $("#g_box").insertAdjacentHTML("beforeend",`<div class="box"><h2>Gambar contoh tema Jawa</h2><div class="grid">${SLOT.map(([k,l])=>`<label>${l}<img src="${img(g[k])}" alt="" style="display:block;width:100%;height:200px;object-fit:cover;border-radius:8px"><input type="file" accept="image/*" onchange="unggah(this,'c_${k}')"><input id="c_${k}" value="${esc(g[k])}"></label>`).join("")}</div><button onclick="simpanGambar()">Simpan gambar</button></div>`);
}
async function simpanGambar(){
 const g={};SLOT.forEach(([k])=>g[k]=$("#c_"+k).value.trim()||AWAL[k]);
 await call("setContoh",{g});alert("Gambar contoh tersimpan.");admin();
}

// Musik: lagu member, atau nada buatan sistem
let nada="gamelan";
const NADA={gamelan:["Gamelan Jawa",[262,294,349,392,440,523],520],kotak:["Kotak musik romantis",[523,587,659,784,880,1047],380],syahdu:["Syahdu pelan",[220,262,294,330,392,440],800]};
let ac,gam;
function henti(){clearInterval(gam);gam=0;ac?.close();ac=null;$("#au")?.pause();$("#lb")?.remove()}
function musik(){
 const a=$("#au");
 if(a){if(!a.getAttribute("src")){a.dataset.mau=1;return}return a.paused?a.play().catch(()=>{}):a.pause()}
 if(gam){clearInterval(gam);gam=0;return}
 ac=ac||new AudioContext();ac.resume();
 const [,n,jeda]=NADA[nada]||NADA.gamelan,p=[0,2,3,4,3,2,1,2,3,5,4,3];let i=0;
 gam=setInterval(()=>{const t=ac.currentTime;[1,2.76].forEach((h,k)=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=n[p[i%12]]*h;g.gain.setValueAtTime(k?.02:.12,t);g.gain.exponentialRampToValueAtTime(.001,t+1.6);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1.7)});i++},jeda);
}
// Popup galeri
function buramkan(btn){
 const all=[...document.querySelectorAll(".galeri img")];let i=all.indexOf(btn.firstChild);
 const d=document.createElement("div");d.id="lb";
 const show=()=>d.innerHTML=`<img src="${esc(all[i].src)}" alt="Foto ${i+1}"><nav><button data-k="-1">Sebelumnya</button><button data-k="0">Tutup</button><button data-k="1">Berikutnya</button></nav>`;
 d.onclick=e=>{const k=e.target.dataset.k;if(k==="0"||e.target===d)return d.remove();if(k){i=(i+ +k+all.length)%all.length;show()}};
 show();document.body.append(d);
}
onkeydown=e=>{if(e.key=="Escape")$("#lb")?.remove()};
// Pratinjau dan hapus foto di form member
function pratinjau(k){
 const f=$("#f_"+k),l=f.value.split("\n").filter(x=>x.trim());
 $("#pv_"+k).innerHTML=l.map((u,i)=>img(u.trim())?`<figure><img src="${img(u.trim())}" alt=""><button type="button" onclick="buang('${k}',${i})">Hapus</button></figure>`:"").join("");
}
function buang(k,i){const f=$("#f_"+k),l=f.value.split("\n").filter(x=>x.trim());l.splice(i,1);f.value=l.join("\n");pratinjau(k)}
const BAGIAN=[["musik","Musik"],["hitung","Hitung mundur"],["peta","Peta"],["susunan","Susunan acara"],["adat","Upacara adat"],["cerita","Cerita"],["galeri","Galeri"],["dress","Busana tamu"],["amplop","Amplop digital"],["ucapan","Konfirmasi dan ucapan"]];
