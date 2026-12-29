// Dasbor dan editor member
let mtab="beranda",kuota=null;
const habis=()=>kuota&&kuota.pakai>=kuota.slot;
const beliSlot=()=>`https://wa.me/${esc(TOKO.wa)}?text=${encodeURIComponent("Halo AkatinAja, saya "+(me.u||"")+" mau tambah slot undangan.")}`;
// Pilihan template bergambar
const pemilihTema=aktif=>`<div class="box"><h3>Pilih template</h3><input type="hidden" id="f_tema" value="${+aktif||0}"><div class="pilihan">${TPL.map(([n,t],i)=>{const g=img(TOKO["img"+i])||(i?"":"sampul.svg");return `<div><button type="button" class="pilih k${i}" data-n="${i}" aria-pressed="${+aktif===i}" onclick="pilihTema(${i})">${g?`<img src="${g}" alt="">`:`<span>${t}</span>`}</button><b>${n}</b><small>${t}</small><a href="#c=${i}" target="_blank" rel="opener">Lihat contoh</a></div>`}).join("")}</div></div>`;
function pilihTema(n){$("#f_tema").value=n;document.querySelectorAll(".pilih").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.n===n))}
const PANDUAN=`<div class="box"><h3>Cara mengisi peta</h3><ol><li>Buka Google Maps, cari gedung atau rumah acara.</li><li>Tekan lama tepat di titiknya sampai muncul pin merah.</li><li>Salin angka koordinatnya, contoh -7.5777, 110.8279.</li><li>Tempel di kolom "Titik peta", lalu tekan "Cek lokasi".</li></ol><p>Koordinat paling tepat. Nama tempat juga bisa, asalkan sudah terdaftar di Google Maps.</p></div>
<div class="box"><h3>Cara mengisi musik</h3><ol><li>Paling mudah: pilih "Musik bawaan", lalu tekan "Dengarkan".</li><li>Punya lagu sendiri: tekan "Pilih file", ambil MP3 dari HP (maksimal 5 MB).</li><li>Tunggu tulisan "Lagu terpasang", lalu tekan "Simpan undangan".</li></ol><p>Link YouTube atau Spotify tidak bisa dipakai.</p></div>`;
async function member(){
 app.innerHTML='<p class="w mid">Memuat dasbor…</p>';
 let res;
 try{[res]=await Promise.all([call("list"),muatToko()])}catch(e){return gagal(e,"member()")}
 if(!me||location.hash!="#dash")return;
 list=res.list;kuota=res.kuota;
 const hr=v=>Math.ceil((new Date(v.akad)-Date.now())/864e5);
 app.innerHTML=nav(`<button class="o" onclick="go('')">Beranda</button> <button class="o" onclick="out()">Keluar</button>`)+`<div class="w adm">
 <div class="box sapa"><img class="cincin" src="cincin.webp" alt=""><div><h2>Selamat datang, ${esc(me.u||"mempelai")}</h2><p>${list.length} undangan tersimpan${kuota?`, slot terpakai ${kuota.pakai} dari ${kuota.slot}`:""}</p>${habis()?`<a class="btn" target="_blank" rel="noopener" href="${beliSlot()}">Beli slot</a>`:`<button onclick="edit(-1)">${ic("mail")}Buat undangan</button>`}</div></div>
 ${bannerHTML(TOKO.banner)}
 <div class="tabs">${[["beranda","Beranda","home"],["undangan","Undangan","mail"],["panduan","Panduan","grid"]].map(([k,l,i])=>`<button data-tab="${k}" onclick="pindah('${k}');scrollTo(0,0)">${ic(i)}${l}</button>`).join("")}</div>
 <div data-isi="beranda">${isiMember()}</div>
 <div data-isi="undangan" class="daftar">${list.map((v,i)=>`<div class="box kartu"><div class="atas"><div class="thumb">${img(v.sampul)?`<img src="${img(v.sampul)}" alt="">`:logo}</div><div><h2 class="s">${esc(v.pria.split(" ")[0])} & ${esc(v.wanita.split(" ")[0])}</h2><p>${TEMA[v.tema]}</p><p>${new Date(v.akad).toLocaleDateString("id-ID",{dateStyle:"long"})}</p><span class="chip">${hr(v)>0?hr(v)+" hari lagi":"Acara sudah tiba"}</span></div></div><label>Kirim ke siapa?<input id="to${i}" placeholder="Contoh: Budi & keluarga"></label><button class="besar" onclick="salin(${i})">${ic("link")}Kirim undangan</button><div class="aksi"><button class="o" onclick="go('u=${esc(v.slug)}')">Lihat</button><button class="o" onclick="edit(${i})">Ubah</button><button class="o" onclick="ucapan(${i})">Ucapan</button><button class="o" onclick="hapus(${i})">Hapus</button></div></div>`).join("")||"<div class='box'><p>Belum ada undangan. Tekan \"Buat undangan\" untuk mulai.</p></div>"}</div>
 <div data-isi="panduan">${PANDUAN}</div></div>`;
 pindah(mtab);
 ringkasUcapan();
}
function pindah(k){
 mtab=k;
 document.querySelectorAll("[data-isi]").forEach(e=>e.hidden=e.dataset.isi!=k);
 document.querySelectorAll("[data-tab]").forEach(e=>e.classList.toggle("o",e.dataset.tab!=k));
}

const GRUP=[["Mempelai",["pria","wanita","ortupria","ortuwanita","sambutan"]],["Jadwal dan lokasi",["akad","resepsi","zona","tempat","alamat","titik","maps"]],["Foto",["fotopria","fotowanita","sampul","galeri"]],["Musik",["nada","lagu"]],["Isi tambahan",["rek","susunan","cerita","adat","dress","kutipan","penutup","tambahan"]]];
function kolom([k,l,t]){
 const x=cur[k];
 if(k=="nada")return `<label>${l}<select id="f_nada">${Object.entries(NADA).map(([n,o])=>`<option value="${n}" ${x==n?"selected":""}>${o[0]}</option>`).join("")}</select></label><button class="o" onclick="coba()">${ic("music")}Dengarkan atau hentikan</button><br><br>`;
 if(k=="lagu")return `<label>Lagu sendiri (MP3, maks. 5 MB)<input type="file" accept="audio/mpeg,.mp3" onchange="unggahLagu(this)"></label><p id="st">${x?"Lagu terpasang.":"Belum ada lagu, memakai musik bawaan."}</p><input type="hidden" id="f_lagu" value="${esc(x)}"><button class="o" onclick="$('#f_lagu').value='';$('#st').textContent='Lagu dihapus. Simpan undangan.'">Hapus lagu</button>`;
 const foto=t=="foto"||k=="galeri",pv=foto?`oninput="pratinjau('${k}')"`:"";
 return `<label>${l}${t=="area"?`<textarea id="f_${k}" rows="3" ${pv}>${esc(x)}</textarea>`:`<input id="f_${k}" type="${t=="datetime-local"?t:"text"}" value="${esc(x)}" ${pv}>`}${foto?`<input type="file" accept="image/*" ${k=="galeri"?"multiple":""} onchange="unggah(this,'f_${k}')">`:""}</label>${foto?`<div class="pv" id="pv_${k}"></div>`:""}${k=="titik"?`<button class="o" onclick="cekPeta()">${ic("pin")}Cek lokasi</button><div id="pvmap"></div><br>`:""}`;
}
function edit(i){
 if(i<0&&!me.admin&&habis())return alert("Slot undangan habis. Hubungi admin.");
 cur=list[i]||{tema:0};
 app.innerHTML=nav(`<button class="o" onclick="henti();dash()">Kembali</button>`)+`<div class="w adm" style="max-width:620px">${pemilihTema(cur.tema)}
 ${GRUP.map(([judul,ks],n)=>`<details class="box" ${n?"":"open"}><summary>${judul}</summary>${ks.map(k=>kolom(F.find(f=>f[0]==k)||[k,"Musik bawaan"])).join("")}</details>`).join("")}
 <details class="box"><summary>Bagian yang ditampilkan (tema Jawa)</summary>${BAGIAN.map(([k,l])=>`<label class="sw"><input type="checkbox" value="${k}" ${String(cur.off||"").split(",").includes(k)?"":"checked"}> ${l}</label>`).join("")}</details>
 <details class="box"><summary>Butuh bantuan?</summary>${PANDUAN}</details><button class="besar" onclick="simpan()">Simpan undangan</button></div>`;
 ["fotopria","fotowanita","sampul","galeri"].forEach(pratinjau);
}
function cekPeta(){
 const q=$("#f_titik").value.trim()||`${$("#f_tempat").value} ${$("#f_alamat").value}`;
 $("#pvmap").innerHTML=`<iframe class="peta" title="Cek lokasi" src="https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed"></iframe>`;
}
function coba(){if(gam)return henti();nada=$("#f_nada").value;musik()}
async function unggahLagu(el){
 const f=el.files[0];if(!f)return;
 if(f.size>5*1024*1024)return alert("Ukuran lagu maksimal 5 MB.");
 $("#st").textContent="Mengunggah…";
 const data=await new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(r.result.split(",")[1]);r.readAsDataURL(f)});
 try{$("#f_lagu").value=(await call("lagu",{data})).id;$("#st").textContent="Lagu terpasang. Tekan Simpan undangan."}
 catch(e){$("#st").textContent="Gagal mengunggah, coba lagi."}
}
// Lagu unggahan diambil dari Google Drive lewat Apps Script
async function muatLagu(v){
 if(!/^drive:/.test(v.lagu||""))return;
 const a=$("#au");if(!a||!API)return;
 const r=await call("getLagu",{id:v.lagu});
 a.src="data:audio/mpeg;base64,"+r.data;
 if(a.dataset.mau)a.play().catch(()=>{});
}
