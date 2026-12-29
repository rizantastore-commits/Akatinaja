// Isi dua baris ini. API = URL Web App dari Apps Script (lihat PANDUAN.txt)
const API="https://script.google.com/macros/s/AKfycbyCAAVMWBrLm_MZnnCJbhUgnYklTSZpmAj-QkfOwbhHVQ1RqMxzKYLqljEMkGHqLyhA/exec";
const TOKO={wa:"6281234567890",harga:"35",cp:"Admin AkatinAja",email:"",ig:"",banner:"",img0:"",img1:"",img2:"",img3:"",img4:"",img5:""};

const $=s=>document.querySelector(s), app=$("#app");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const safe=u=>/^https?:\/\//i.test(u||"")?esc(u):"";
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage[k]||"null");localStorage[k]=JSON.stringify(v)}catch(e){return null}};
let me=null,timer,list=[],cur;
try{me=JSON.parse(sessionStorage.me||"null")}catch(e){}

async function call(a,d={}){
 if(!API){alert("Database belum disambungkan. Ikuti PANDUAN.txt.");throw Error("Database belum disambungkan.")}
 let r;const c=new AbortController(),w=setTimeout(()=>c.abort(),30000);
 try{r=await(await fetch(API,{method:"POST",body:JSON.stringify({a,t:me?.t,...d}),signal:c.signal})).json()}
 catch(e){const m=e.name=="AbortError"?"Server terlalu lama menjawab. Coba lagi.":"Server tidak bisa dihubungi. Periksa internet atau deployment Apps Script.";if(a!="contoh")alert(m);throw Error(m)}
 finally{clearTimeout(w)}
 if(r.err){alert(r.err);if(r.err.startsWith("Sesi"))out();throw Error(r.err)}
 return r;
}
// Layar gagal muat, supaya tidak berhenti di "Memuat"
function gagal(e,ulang){
 if(!me)return;
 app.innerHTML=`<div class="w mid" style="max-width:420px;padding-top:60px"><div class="box"><h2>Dasbor gagal dimuat</h2><p>${esc(e.message)}</p><br><button onclick="${ulang}">Coba lagi</button> <button class="o" onclick="go('')">Beranda</button> <button class="o" onclick="out()">Keluar</button></div></div>`;
}
const P={check:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12l3 3 5-6",clock:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l4 2",gift:"M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C8 7 7 3 9 3s3 4 3 4 1-4 3-4 1 4-3 4",chat:"M4 4h16v12H9l-5 4zM8 9h8M8 12h5",send:"M21 3L3 10l7 3 3 7zM10 13l5-5",flower:"M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 9c-4-7 4-7 0 0M15 12c7-4 7 4 0 0M12 15c4 7-4 7 0 0M9 12c-7 4-7-4 0 0",user:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",shop:"M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-6h4v6",photo:"M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4",home:"M3 11l9-8 9 8M5 10v10h14V10",grid:"M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",heart:"M12 21S3 15 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.5C21 15 12 21 12 21z",link:"M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1",mail:"M3 6h18v12H3zM3 7l9 7 9-7",pin:"M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4",music:"M9 18V5l11-2v13M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3M20 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3"};
const ic=n=>`<svg class="i" viewBox="0 0 24 24"><path d="${P[n]}"/></svg>`;
const rose=`<svg class="rose" viewBox="-60 -60 120 120" fill="none" stroke="var(--g)" stroke-width="1.2">${[0,45,90,135,180,225,270,315].map(r=>`<path transform="rotate(${r})" d="M0-8C-22-28-14-52 0-55 14-52 22-28 0-8z" fill="var(--c)" fill-opacity=".35"/>`).join("")}<circle r="14" fill="var(--b)"/><path d="M-7 1a7 7 0 1 1 7 7 5 5 0 1 1 3-9"/></svg>`;
const menuBawah=demo=>`<div class="menu">${[["mempelai","heart","Mempelai"],["acara","pin","Acara"],["ucapan","mail","Ucapan"]].map(([id,i,l])=>`<button onclick="$('#${id}').scrollIntoView({behavior:'smooth'})">${ic(i)}${l}</button>`).join("")}${demo?`<button onclick="go(me?'dash':'')">${ic("home")}${me?"Dasbor":"Beranda"}</button>`:""}</div>`;
const TEMA=["Kuncup Jawa","Anggrek Senja","Delima Emas","Taman Kedaton","Desa Piksel","Surat Marun"];

const CONTOH=[
{tema:0,pria:"Raka Pratama",wanita:"Sinta Maharani",ortupria:"Bpk. Hendra Wibowo & Ibu Ratna Sari",ortuwanita:"Bpk. Surya Atmaja & Ibu Dewi Lestari",sambutan:"Assalamu’alaikum warahmatullahi wabarakatuh. Kanthi nyuwun rahmat Gusti Allah, dengan penuh syukur kami mengundang Bapak/Ibu/Saudara untuk hadir dan memberi doa restu di hari pernikahan putra-putri kami.",akad:"2027-02-14T08:00",resepsi:"2027-02-14T11:00",tempat:"Pendopo Ndalem Melati (contoh)",alamat:"Surakarta, Jawa Tengah",titik:"Keraton Surakarta Hadiningrat",rek:"BCA|000000000|a.n. Sinta (contoh)\nDANA|080000000000|a.n. Raka (contoh)",sampul:"sampul.svg",fotopria:"pria.svg",fotowanita:"wanita.svg",galeri:"g1.svg\ng2.svg\ng3.svg\ng4.svg",susunan:"08.00|Ijab kabul\n09.30|Upacara panggih\n10.30|Sungkeman\n11.00|Resepsi dan ramah tamah\n14.00|Penutup",cerita:"2022|Tepang (berkenalan)|Kami bertemu di sebuah kegiatan kampus, berawal dari satu kelompok kerja.\n2025|Lamaran|Keluarga Raka datang menyampaikan niat baik kepada keluarga Sinta.\n2027|Pawiwahan|Kami memohon doa restu untuk memulai rumah tangga.",dress:"Batik atau kebaya bernuansa sogan, cokelat, dan emas."},
{tema:1,pria:"Dimas Aditya",wanita:"Laras Ayu",ortupria:"Bpk. Joko & Ibu Sri",ortuwanita:"Bpk. Bambang & Ibu Wati",sambutan:"Dua cerita kini menjadi satu. Kami ingin Anda ikut menyaksikan awalnya.",akad:"2027-04-10T09:00",resepsi:"2027-04-10T18:30",tempat:"Taman Anggrek Hall",alamat:"Jl. Anggrek Raya No. 5, Bandung",rek:"Mandiri 000000000 a.n. Laras (contoh)"},
{tema:2,pria:"Fajar Nugroho",wanita:"Nadia Putri",ortupria:"Bpk. Agus & Ibu Lina",ortuwanita:"Bpk. Rudi & Ibu Maya",sambutan:"Dengan penuh syukur, kami mengundang keluarga dan sahabat merayakan pernikahan kami.",akad:"2027-06-20T08:30",resepsi:"2027-06-20T12:00",tempat:"Pendopo Delima",alamat:"Jl. Delima No. 8, Yogyakarta",rek:"BRI 000000000 a.n. Nadia (contoh)"}];

// Logo: dua cincin bertaut dengan permata
const logo=`<img class="logo" src="cincin.webp" alt="">`;
const nav=r=>`<nav class="w"><h2>${logo}AkatInAja.id</h2><div>${r}</div></nav>`;
const go=h=>{location.hash=h};
const out=()=>{me=null;sessionStorage.removeItem("me");go("")};

async function muatToko(){if(API)try{Object.assign(TOKO,(await call("contoh")).s)}catch(e){}}
function formAkun(judul,sub,isi,aksi,tombol,kaki){
 app.innerHTML=`<div class="masuk"><button class="o kembali" onclick="go('')">Beranda</button><div class="kartu-masuk">${logo}<h1 class="s">AkatinAja</h1><h2>${judul}</h2><p>${sub}</p><div onkeydown="if(event.key=='Enter')${aksi}">${isi}<button onclick="${aksi}">${tombol}</button></div><p>${kaki}</p></div></div>`;
}
const isian=(id,l,t="text")=>`<label>${l}<input id="${id}" type="${t}" autocapitalize="none"></label>`;
function login(){formAkun("Selamat datang","Masuk untuk mengelola undanganmu.",isian("u","Username")+isian("p","Kata sandi","password"),"masuk()","Masuk",`Belum punya akun? <a href="#" onclick="go('');setTimeout(()=>keBagian('order'),300);return false">Daftar akun</a>`)}
async function masuk(){
 const u=$("#u").value.trim(),p=$("#p").value,b=$(".kartu-masuk button");
 if(!u||!p)return alert("Isi username dan kata sandi.");
 if(b?.disabled)return;
 const teks=b?.textContent;if(b){b.disabled=true;b.textContent="Memproses…"}
 try{me={...await call("login",{u,p}),u};sessionStorage.me=JSON.stringify(me);go("dash")}
 catch(e){if(b){b.disabled=false;b.textContent=teks}}
}
async function simpanToko(){const s={};for(const k in TOKO)s[k]=$("#s_"+k).value.trim();await call("setToko",{s});alert("Pengaturan tersimpan.")}
async function reset(u){const p=prompt("Sandi baru untuk "+u+" (min. 6)");if(p){await call("resetPass",{u,p});alert("Sandi diganti.")}}
const dash=()=>me.admin?admin():member();
const kotak=(v,i)=>`<div class="box arch t${+v.tema}"><h2 class="s">${esc(v.pria)} & ${esc(v.wanita)}</h2><p>${TEMA[v.tema]}${me.admin?", milik "+esc(v.owner):""}</p><input id="to${i}" placeholder="Nama tamu"><button onclick="salin(${i})">${ic("link")}Salin link</button> <button class="o" onclick="go('u=${esc(v.slug)}')">Lihat</button> <button class="o" onclick="edit(${i})">Ubah</button> <button class="o" onclick="ucapan(${i})">Ucapan</button> <button class="o" onclick="hapus(${i})">Hapus</button></div>`;
async function hapus(i){if(confirm("Hapus undangan ini beserta ucapannya?")){await call("delInv",{slug:list[i].slug});dash()}}
async function ucapan(i){
 const slug=list[i].slug,{wishes}=await call("get",{slug});
 app.innerHTML=nav(`<button class="o" onclick="dash()">Kembali</button>`)+`<div class="w"><h2>Ucapan tamu</h2><div class="grid">${wishes.map(x=>`<div class="box"><h3>${esc(x.nama)}</h3><small>${esc(x.hadir)}</small><p>${esc(x.teks)}</p><button class="o" onclick="hapusUcapan(${i},'${esc(x.id)}')">Hapus</button></div>`).join("")||"<p>Belum ada ucapan.</p>"}</div></div>`;
}
async function hapusUcapan(i,id){if(confirm("Hapus ucapan ini?")){await call("delWish",{slug:list[i].slug,id});ucapan(i)}}
async function delM(u){if(confirm("Hapus akun ini beserta undangannya?")){await call("delMember",{u});admin()}}

const F=[["pria","Nama mempelai pria"],["wanita","Nama mempelai wanita"],["ortupria","Orang tua mempelai pria"],["ortuwanita","Orang tua mempelai wanita"],["sambutan","Pesan sambutan"],["akad","Waktu akad","datetime-local"],["resepsi","Waktu resepsi","datetime-local"],["tempat","Nama tempat"],["alamat","Alamat lengkap"],["titik","Titik peta: nama tempat atau koordinat (-7.57,110.82)"],["maps","Link Google Maps (opsional)"],["nada","Musik bawaan"],["lagu","Lagu"],["zona","Zona waktu (WIB, WITA, WIT)"],["kutipan","Kutipan atau ayat","area"],["penutup","Kalimat penutup","area"],["adat","Upacara adat: Nama|Penjelasan","area"],["tambahan","Bagian tambahan: Judul|Isi","area"],["rek","Amplop digital, satu per baris: Bank|Nomor|Nama","area"],["fotopria","Foto mempelai pria","foto"],["fotowanita","Foto mempelai wanita","foto"],["sampul","Foto berdua","foto"],["galeri","Foto galeri","area"],["susunan","Susunan acara: Jam|Kegiatan","area"],["cerita","Cerita: Tahun|Judul|Isi","area"],["dress","Busana tamu"]];
async function simpan(){
 const d={tema:+$("#f_tema").value};F.forEach(([k])=>d[k]=$("#f_"+k).value.trim());
 d.off=[...document.querySelectorAll(".sw input:not(:checked)")].map(x=>x.value).join(",");
 if(!d.pria||!d.wanita||!d.akad)return alert("Isi nama kedua mempelai dan waktu akad.");
 await call("save",{slug:cur.slug,d});dash();
}

const tgl=s=>new Date(s).toLocaleString("id-ID",{dateStyle:"full",timeStyle:"short"});
const kartu=w=>w.map(x=>`<div class="box"><h3>${esc(x.nama)}</h3><small>${esc(x.hadir)}</small><p>${esc(x.teks)}</p></div>`).join("")||"<p>Jadilah yang pertama memberi ucapan.</p>";
function undangan(v,to,wishes,key){
 if(+v.tema>2)return baru(v,to,wishes,key);
 if(+v.tema===0)return jawa(v,to,wishes,key);
 const m=safe(v.maps),lagu=safe(v.lagu);cur={key,wishes};
 app.innerHTML=`<div class="themed t${+v.tema} inv"><div class="cover" id="cv"><div>${rose}<p>Undangan pernikahan</p><h1 class="s" style="font-size:52px">${esc(v.pria)} & ${esc(v.wanita)}</h1><p>Kepada Yth.</p><h2>${esc(to||"Tamu Undangan")}</h2><br><button onclick="buka()">${ic("mail")}Buka undangan</button></div></div>
 <div class="w"><section id="mempelai">${rose}<p>${esc(v.sambutan)}</p><h1 class="s" style="font-size:58px">${esc(v.pria)}</h1><p>Putra ${esc(v.ortupria)}</p><h1 class="s">&</h1><h1 class="s" style="font-size:58px">${esc(v.wanita)}</h1><p>Putri ${esc(v.ortuwanita)}</p></section>
 <section id="acara"><h3 id="cd"></h3><div class="grid">${[["Akad nikah",v.akad],["Resepsi",v.resepsi]].filter(x=>x[1]).map(([n,w])=>`<div class="box arch"><h2 class="s">${n}</h2><p>${tgl(w)}</p></div>`).join("")}</div><h2>${esc(v.tempat)}</h2><p>${esc(v.alamat)}</p><br>${m?`<a class="btn" target="_blank" rel="noopener" href="${m}">${ic("pin")}Buka peta</a>`:""}</section>
 ${v.rek?`<section class="box"><h2>Amplop digital</h2><p>${esc(v.rek)}</p></section>`:""}
 <section id="ucapan"><h2>Ucapan untuk mempelai</h2><input id="wn" placeholder="Nama" maxlength="60" value="${esc(to)}"><select id="wh"><option>Akan hadir</option><option>Berhalangan hadir</option></select><textarea id="wt" maxlength="500" placeholder="Tulis doa dan ucapan"></textarea><button id="kirim" onclick="ucap()">${ic("heart")}Kirim ucapan</button><div class="grid" id="ws">${kartu(wishes)}</div></section></div>
 ${lagu||/^drive:/.test(v.lagu)?`<audio id="au" loop ${lagu?`src="${lagu}"`:""}></audio><button class="putar" aria-label="Putar atau jeda lagu" onclick="au.paused?au.play():au.pause()">${ic("music")}</button>`:""}${menuBawah(key.demo)}</div>`;
 const tick=()=>{const s=Math.max(0,(new Date(v.akad)-Date.now())/1000|0);$("#cd").textContent=s?`${s/86400|0} hari ${s/3600%24|0} jam ${s/60%60|0} menit ${s%60} detik`:"Hari bahagia telah tiba"};
 tick();timer=setInterval(tick,1000);muatLagu(v);hidupBaru(+v.tema);
}
function buka(){$("#cv").classList.add("go");if($(".putar"))musik();else $("#au")?.play().catch(()=>{})}
async function ucap(){
 const x={nama:$("#wn").value.trim(),hadir:$("#wh").value,teks:$("#wt").value.trim()};
 if(!x.nama||!x.teks)return alert("Isi nama dan ucapan.");
 if($("#wj")){if(x.hadir!="Berhalangan hadir")x.hadir+=", "+$("#wj").value+" orang";if($("#wl").value.trim())x.teks+=" (Request lagu: "+$("#wl").value.trim()+")"}
 $("#kirim").disabled=true;
 try{
  if(cur.key.slug)await call("wish",{slug:cur.key.slug,...x});
  cur.wishes.unshift(x);if(!cur.key.slug)ls(cur.key.demo,cur.wishes);
  $("#ws").innerHTML=kartu(cur.wishes);$("#wt").value="";
 }finally{$("#kirim").disabled=false}
}
const tombolKembali=(l,a)=>app.insertAdjacentHTML("beforeend",`<button class="balik" onclick="henti();${a}">${l}</button>`);
async function route(){
 clearInterval(timer);henti();scrollTo(0,0);
 const h=location.hash.slice(1),q=new URLSearchParams(h);
 document.documentElement.classList.toggle("undg",q.has("c")||q.has("u"));
 if(q.has("c")){let v=CONTOH[q.get("c")]||CONTOH[0];if(+q.get("c")>2)v={...CONTOH[0],tema:+q.get("c")};const k="w"+v.tema;if(v.tema===0)v={...v,...await gambarContoh()};undangan(v,q.get("to")||"",ls(k)||[],{demo:k});return me?tombolKembali("Kembali ke dasbor","go('dash')"):tombolKembali("Kembali ke beranda","go('')")}
 if(q.has("u")){app.innerHTML='<p class="w mid">Memuat undangan…</p>';const r=await call("get",{slug:q.get("u")});undangan(r.d,q.get("to")||"",r.wishes,{slug:q.get("u")});if(me)tombolKembali("Kembali ke dasbor","go('dash')");return}
 if(h=="login")return login();
 if(h=="dash"&&me)return me.admin?admin():member();
 home();
}
for(let i=0;i<14;i++){const p=document.createElement("i");p.className="petal";p.style.cssText=`left:${Math.random()*100}%;opacity:.6;animation-duration:${7+Math.random()*8}s;animation-delay:-${Math.random()*10}s`;document.body.append(p)}
onhashchange=route;route();
