// Animasi klik, notifikasi, dan isi tambahan dasbor
addEventListener("pointerdown",e=>{
 const b=e.target.closest("button,.btn");
 if(!b||document.documentElement.classList.contains("undg"))return;
 const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,s=document.createElement("span");
 s.className="riak";s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;
 b.append(s);setTimeout(()=>s.remove(),600);
});
window.alert=m=>{document.querySelector(".toast")?.remove();const t=document.createElement("div");t.className="toast";t.setAttribute("role","status");t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),3500)};
// Banner berganti otomatis, diatur dari admin > Toko
const bannerHTML=s=>{const l=String(s||"").split("\n").map(x=>img(x.trim())).filter(Boolean);return l.length?`<div class="banner">${l.map((u,i)=>`<img src="${u}" alt="Banner ${i+1}" ${i?"":'class="aktif"'}>`).join("")}</div>`:""};
setInterval(()=>document.querySelectorAll(".banner").forEach(b=>{const l=[...b.children],i=l.findIndex(x=>x.classList.contains("aktif"));l[i]?.classList.remove("aktif");l[(i+1)%l.length]?.classList.add("aktif")}),4500);
const lihatBanner=()=>{$("#pv_banner").innerHTML=bannerHTML($("#s_banner").value)||"<p><small>Belum ada banner.</small></p>"};
const sisa=v=>Math.ceil((new Date(v.akad)-Date.now())/864e5);
const hari=s=>new Date(s).toLocaleDateString("id-ID",{dateStyle:"long"});
const angka=a=>`<div class="angka">${a.map(([n,l,id,i])=>`<div class="box">${i?ic(i):""}<b ${id?`id="${id}"`:""}>${n}</b>${l}</div>`).join("")}</div>`;
const lajur=(a,kosong)=>a.map(([x,y])=>`<div class="baris"><span>${x}</span><small>${y}</small></div>`).join("")||`<p>${kosong}</p>`;
const meter=(l,n,t,ket)=>`<div>${l} <small>(${ket})</small><div class="bar"><i style="width:${t?Math.round(n/t*100):0}%"></i></div></div>`;
const dekat=()=>list.filter(v=>sisa(v)>0).sort((a,b)=>new Date(a.akad)-new Date(b.akad));
const LENGKAP=[["sambutan","Pesan sambutan"],["resepsi","Waktu resepsi"],["tempat","Nama tempat"],["titik","Titik peta"],["sampul","Foto berdua"],["galeri","Foto galeri"],["susunan","Susunan acara"],["rek","Amplop digital"]];
const galeriTema=()=>`<div class="pilihan">${TPL.map(([n,t],i)=>{const g=img(TOKO["img"+i])||(i?"":"sampul.svg");return `<a class="tema" href="#c=${i}"><span class="rupa k${i}">${g?`<img src="${g}" alt="">`:logo}</span><b>${n}</b><small>${t}</small></a>`}).join("")}</div>`;
function isiMember(){
 const d=dekat();
 return angka([[list.length,"Undangan","","mail"],[d[0]?sisa(d[0]):0,"Hari menuju acara terdekat","","clock"],["…","Ucapan masuk","n-ucap","chat"],["…","Tamu akan hadir","n-hadir","heart"]])+
 `<div class="box"><h3>Template undangan</h3>${galeriTema()}</div>
 <div class="duo"><div class="box"><h3>Kelengkapan undangan</h3>${list.map((v,i)=>{const k=LENGKAP.filter(([f])=>!v[f]),n=LENGKAP.length-k.length;return meter(`${esc(v.pria.split(" ")[0])} & ${esc(v.wanita.split(" ")[0])}`,n,LENGKAP.length,`${n} dari ${LENGKAP.length}`)+(k.length?`<p><small>Belum diisi: ${k.map(x=>x[1]).join(", ")}</small></p><button class="o" onclick="edit(${i})">Lengkapi</button>`:"")}).join("")||"<p>Buat undangan pertamamu untuk melihat kelengkapannya.</p>"}</div>
 <div class="box"><h3>Ucapan terbaru</h3><div id="ucap-baru"><p>Memuat ucapan…</p></div></div></div>
 <div class="duo"><div class="box"><h3>Jadwal acara</h3>${lajur(d.map(v=>[`${esc(v.pria.split(" ")[0])} & ${esc(v.wanita.split(" ")[0])}`,`${hari(v.akad)}, ${esc(v.tempat||"tempat belum diisi")}`]),"Belum ada acara mendatang.")}</div>
 <div class="box"><h3>Persiapan sebar undangan</h3>${["Cek ejaan nama mempelai dan orang tua","Coba tombol peta di halaman undangan","Dengarkan musiknya","Kirim ke keluarga dulu sebagai uji coba","Sebar ke tamu 2 sampai 4 minggu sebelum acara"].map(x=>`<label class="baris"><span>${x}</span><input type="checkbox" style="width:auto;margin:0"></label>`).join("")}</div></div>`;
}
async function ringkasUcapan(){
 const semua=[];
 try{for(const v of list){const r=await call("get",{slug:v.slug});semua.push(...r.wishes)}}
 catch(e){if($("#ucap-baru"))$("#ucap-baru").textContent="Ucapan belum bisa dimuat.";return}
 if(!$("#ucap-baru"))return;
 $("#n-ucap").textContent=semua.length;
 $("#n-hadir").textContent=semua.filter(x=>String(x.hadir).startsWith("Akan")).reduce((n,x)=>n+(parseInt(String(x.hadir).split(",")[1])||1),0);
 $("#ucap-baru").innerHTML=lajur(semua.slice(0,5).map(x=>[`<b>${esc(x.nama)}</b><br>${esc(String(x.teks).slice(0,80))}`,esc(x.hadir)]),"Belum ada ucapan. Sebar link undanganmu.");
}
function isiAdmin(members){
 const d=dekat(),kosong=members.filter(m=>!list.some(v=>v.owner==m.u));
 return `<div class="duo"><div class="box"><h3>Acara terdekat</h3>${lajur(d.slice(0,6).map(v=>[`${esc(v.pria)} & ${esc(v.wanita)}`,`${hari(v.akad)}<br>${sisa(v)} hari lagi`]),"Belum ada acara mendatang.")}</div>
 <div class="box"><h3>Tema yang dipakai</h3>${TEMA.map((t,i)=>{const n=list.filter(v=>+v.tema===i).length;return meter(t,n,list.length,n+" undangan")}).join("")}</div></div>
 <div class="duo"><div class="box"><h3>Member belum punya undangan</h3>${lajur(kosong.slice(0,8).map(m=>[esc(m.n),esc(m.u)]),"Semua member sudah punya undangan.")}</div>
 <div class="box"><h3>Harga per slot</h3><p>Rp${esc(TOKO.harga)}.000, semua template</p><br><button class="o" onclick="buka_tab('toko')">Ubah harga dan kontak</button></div></div>`;
}
// Jendela kirim undangan dengan pesan siap pakai
const PESAN={
 Formal:d=>`Kepada Yth.\nBapak/Ibu/Saudara/i ${d.tamu}\ndi tempat\n\nTanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada acara pernikahan kami:\n\n${d.nama}\n${d.waktu}\n${d.tempat}\n\nUndangan lengkap:\n${d.link}\n\nMerupakan kehormatan bagi kami apabila berkenan hadir dan memberikan doa restu. Terima kasih.`,
 Islami:d=>`Assalamu’alaikum warahmatullahi wabarakatuh.\n\nKepada Yth. ${d.tamu}\n\nDengan memohon rahmat Allah SWT, kami mengundang Bapak/Ibu/Saudara/i pada pernikahan kami:\n\n${d.nama}\n${d.waktu}\n${d.tempat}\n\nUndangan lengkap:\n${d.link}\n\nAtas kehadiran dan doa restunya kami ucapkan terima kasih.\nWassalamu’alaikum warahmatullahi wabarakatuh.`,
 Jawa:d=>`Katur dhumateng ${d.tamu}\n\nKanthi nyuwun rahmat Gusti Allah, kula ngaturi rawuh panjenengan wonten ing pawiwahan:\n\n${d.nama}\n${d.waktu}\n${d.tempat}\n\nSeratan ulem jangkep:\n${d.link}\n\nMatur nuwun.`,
 Santai:d=>`Halo ${d.tamu}!\n\nKami mau menikah, dan senang sekali kalau kamu bisa datang.\n\n${d.nama}\n${d.waktu}\n${d.tempat}\n\nDetailnya ada di sini:\n${d.link}\n\nDitunggu ya!`};
const tutupKirim=()=>$(".sheet")?.remove();
addEventListener("hashchange",tutupKirim);
addEventListener("keydown",e=>e.key=="Escape"&&tutupKirim());
function salin(i){
 tutupKirim();const el=document.createElement("div");el.className="sheet";
 el.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Kirim undangan"><h3>Kirim undangan</h3><label>Nama tamu<input id="k-tamu" value="${esc($("#to"+i).value.trim())}" placeholder="Contoh: Budi & keluarga"></label><div class="gaya">${Object.keys(PESAN).map(k=>`<button class="o" data-g="${k}">${k}</button>`).join("")}</div><label>Pesan (boleh diubah)<textarea id="k-teks" rows="10"></textarea></label><button data-k="salin">Salin pesan</button><button data-k="wa">Kirim lewat WhatsApp</button><button class="o" data-k="link">Salin link saja</button><button class="o" data-k="tutup">Tutup</button></div>`;
 document.body.append(el);
 let gaya="Formal";const v=list[i];
 const link=()=>location.href.split("#")[0]+"#u="+v.slug+"&to="+encodeURIComponent($("#k-tamu").value.trim());
 const isi=()=>{$("#k-teks").value=PESAN[gaya]({tamu:$("#k-tamu").value.trim()||"Tamu Undangan",nama:`${v.pria} & ${v.wanita}`,waktu:tgl(v.akad),tempat:v.tempat||"",link:link()});el.querySelectorAll("[data-g]").forEach(b=>b.classList.toggle("o",b.dataset.g!=gaya))};
 const tulis=(s,ok)=>navigator.clipboard.writeText(s).then(()=>alert(ok),()=>prompt("Salin teks ini:",s));
 el.oninput=e=>e.target.id=="k-tamu"&&isi();
 el.onclick=e=>{const b=e.target.closest("button");if(e.target===el)return el.remove();if(!b)return;
  if(b.dataset.g){gaya=b.dataset.g;return isi()}
  const k=b.dataset.k;
  if(k=="salin")tulis($("#k-teks").value,"Pesan tersalin.");
  if(k=="link")tulis(link(),"Link tersalin.");
  if(k=="wa")open("https://wa.me/?text="+encodeURIComponent($("#k-teks").value),"_blank","noopener");
  if(k=="tutup")el.remove()};
 isi();
}
