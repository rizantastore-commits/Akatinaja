// Dasbor admin
let tab="ringkas";
const TAB=[["ringkas","Ringkasan"],["member","Member"],["undangan","Undangan"],["toko","Toko"],["gambar","Gambar"]];
async function admin(){
 app.innerHTML='<p class="w mid">Memuat dasbor…</p>';
 let members;
 try{const [m,l]=await Promise.all([call("members"),call("list"),muatToko()]);members=m.members;list=l.list}
 catch(e){return gagal(e,"admin()")}
 if(!me||location.hash!="#dash")return;
 const jml=u=>list.filter(v=>v.owner==u).length;
 app.innerHTML=nav(`<button class="o" onclick="go('')">Beranda</button> <button class="o" onclick="admin()">Muat ulang</button> <button class="o" onclick="out()">Keluar</button>`)+`<div class="w adm">
 <div class="tabs">${TAB.map(([k,l])=>`<button data-tab="${k}" onclick="buka_tab('${k}');scrollTo(0,0)">${ic({ringkas:"home",member:"user",undangan:"mail",toko:"shop",gambar:"photo"}[k])}${l}</button>`).join("")}</div>
 <div data-isi="ringkas">${bannerHTML(TOKO.banner)}<div class="angka">${[[members.length,"Member"],[list.length,"Undangan"],[dekat().length,"Acara mendatang"],[dekat().filter(v=>sisa(v)<=30).length,"Acara 30 hari ke depan"]].map(([n,l])=>`<div class="box"><b>${n}</b>${l}</div>`).join("")}</div>
 ${isiAdmin(members)}
 <div class="box"><h3>Ada pembeli baru?</h3><p>Buat akunnya, lalu salin data login untuk dikirim lewat WhatsApp.</p><button onclick="buka_tab('member')">Buat akun member</button></div></div>
 <div data-isi="member"><div class="box"><h3>Akun baru</h3><input id="n" placeholder="Nama pelanggan"><input id="u" placeholder="Username (huruf/angka, tanpa spasi)"><input id="p" placeholder="Kata sandi (min. 6)"><label>Slot undangan<input id="sl" type="number" min="1" value="1"></label><button class="o" onclick="$('#p').value=Math.random().toString(36).slice(2,10)">Acak sandi</button> <button onclick="addM()">Buat akun</button></div>
 <input placeholder="Cari member" oninput="cari(this)">${members.map(m=>`<div class="item"><div><b>${esc(m.n)}</b><small>${esc(m.u)}, ${jml(m.u)} undangan, slot terpakai ${m.pakai??jml(m.u)} dari ${m.slot??1}</small></div><div><button onclick="gantiSlot('${esc(m.u)}',${(m.slot??1)+1})">Tambah slot</button><button class="o" onclick="gantiSlot('${esc(m.u)}',${Math.max(0,(m.slot??1)-1)})">Kurangi slot</button><button class="o" onclick="reset('${esc(m.u)}')">Ganti sandi</button><button class="o" onclick="delM('${esc(m.u)}')">Hapus</button></div></div>`).join("")||"<p>Belum ada member.</p>"}</div>
 <div data-isi="undangan"><input placeholder="Cari nama mempelai atau member" oninput="cari(this)">${list.map((v,i)=>`<div class="item"><div><b>${esc(v.pria)} & ${esc(v.wanita)}</b><small>${TEMA[v.tema]}, milik ${esc(v.owner)}, ${new Date(v.akad).toLocaleDateString("id-ID",{dateStyle:"medium"})}</small></div><div><input id="to${i}" placeholder="Nama tamu"><button onclick="salin(${i})">Salin link</button><button class="o" onclick="go('u=${esc(v.slug)}')">Lihat</button><button class="o" onclick="edit(${i})">Ubah</button><button class="o" onclick="ucapan(${i})">Ucapan</button><button class="o" onclick="hapus(${i})">Hapus</button></div></div>`).join("")||"<p>Belum ada undangan.</p>"}</div>
 <div data-isi="toko"><div class="box">${[["wa","Nomor WhatsApp toko (62...)"],["harga","Harga per slot (ribu)"],["cp","Nama kontak person"],["email","Email (opsional)"],["ig","Instagram (opsional)"]].map(([k,l])=>`<label>${l}<input id="s_${k}" value="${esc(TOKO[k])}"></label>`).join("")}<label>Banner foto (satu link per baris, ukuran ideal 1200×450)<textarea id="s_banner" rows="3" oninput="lihatBanner()">${esc(TOKO.banner)}</textarea></label><label>Unggah banner<input type="file" accept="image/*" multiple onchange="unggah(this,'s_banner')"></label><div id="pv_banner"></div>${TPL.map(([n],i)=>`<label>Gambar depan template ${n} (potret, ideal 900×1600)<input id="s_img${i}" value="${esc(TOKO["img"+i])}"></label><input type="file" accept="image/*" aria-label="Unggah gambar ${n}" onchange="unggah(this,'s_img${i}')">`).join("")}<button onclick="simpanToko()">Simpan pengaturan</button></div></div>
 <div data-isi="gambar" id="g_box"></div></div>`;
 buka_tab(tab);
 lihatBanner();
 await gambarAdmin();
}
function buka_tab(k){
 tab=k;
 document.querySelectorAll("[data-isi]").forEach(e=>e.hidden=e.dataset.isi!=k);
 document.querySelectorAll("[data-tab]").forEach(e=>e.classList.toggle("o",e.dataset.tab!=k));
}
function cari(el){
 const q=el.value.toLowerCase();
 el.parentNode.querySelectorAll(".item").forEach(e=>e.hidden=!e.firstElementChild.textContent.toLowerCase().includes(q));
}
async function gantiSlot(u,slot){await call("setSlot",{u,slot});alert("Slot diperbarui.");admin()}
// Setelah akun dibuat, data login bisa disalin untuk pembeli
async function addM(){
 const n=$("#n").value.trim(),u=$("#u").value.trim(),p=$("#p").value;
 await call("addMember",{n,u,p,slot:$("#sl").value});
 prompt("Akun dibuat. Salin pesan ini untuk pembeli:",`Halo ${n}, akun AkatinAja kamu sudah aktif. Username: ${u} | Sandi: ${p} | Masuk di ${location.href.split("#")[0]}#login`);
 admin();
}
