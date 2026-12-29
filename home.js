// Halaman depan
const FACET=["#e9d6ad","#dcc391","#9c3c4f","#8f3345","#812b3c","#742333"];
const poli=(r,a,n=0)=>`${(Math.cos(a)*r).toFixed(1)},${(Math.sin(a)*r+n).toFixed(1)}`;
const mawar=`<svg class="mawar" viewBox="-100 -100 200 200" aria-hidden="true">${[[96,62,8,4,0],[64,36,7,3,.4],[38,16,6,2,.1],[18,0,5,0,.6]].map(([R,r,n,c,o])=>Array.from({length:n},(_,i)=>{const a=o+i*2*Math.PI/n,h=Math.PI/n;return `<polygon points="${poli(r,a-h)} ${poli(R*.9,a-h*.7)} ${poli(R,a)}" fill="${FACET[c]}"/><polygon points="${poli(r,a-h)} ${poli(R,a)} ${poli(R*.9,a+h*.7)} ${poli(r,a+h)}" fill="${FACET[c+1]}"/>`}).join("")).join("")}<circle r="6" fill="#f3d9a4"/></svg>`;
const TPL=[["Kuncup","Tema Jawa","Pintu gebyok, ranting tertiup angin, dan tata upacara adat",["Foto dan galeri","Susunan acara dan cerita"]],["Mekar","Anggrek Senja","Nuansa ungu anggur yang lembut dan romantis",["Hitung mundur acara","Amplop digital"]],["Taman","Delima Emas","Merah delima dengan aksen emas yang hangat",["Hitung mundur acara","Amplop digital"]],["Kedaton","Taman Kedaton","Gapura candi bentar di tengah taman bunga",["Foto, galeri, dan cerita","Amplop digital"]],["Desa","Desa Piksel","Jalan-jalan di desa untuk membuka undangan",["Foto, galeri, dan cerita","Amplop digital"]],["Surat","Surat Marun","Amplop marun bersegel yang terbuka perlahan",["Foto, galeri, dan cerita","Amplop digital"]]];
const waNum=()=>String(TOKO.wa).replace(/\D/g,"").replace(/^0/,"62");
const pesan=t=>`https://wa.me/${waNum()}?text=${encodeURIComponent(t)}`;
const keBagian=id=>$("#"+id).scrollIntoView({behavior:"smooth"});
const rupiah=n=>"Rp"+(n*(parseInt(TOKO.harga)||0)*1000).toLocaleString("id-ID");
const jumlahSlot=()=>Math.min(50,Math.max(1,parseInt($("#d_sl").value)||1));
const hitungSlot=()=>{$("#d_total").textContent=rupiah(jumlahSlot())};
function daftar(){
 const n=$("#d_n").value.trim(),u=$("#d_u").value.trim(),w=$("#d_wa").value.trim(),sl=jumlahSlot();
 if(!n)return alert("Isi nama lengkapmu.");
 if(!/^\w{3,20}$/.test(u))return alert("Username 3-20 huruf atau angka, tanpa spasi.");
 if(w.replace(/\D/g,"").length<9)return alert("Isi nomor WhatsApp yang benar.");
 open(pesan(`Halo admin AkatInAja, saya mau daftar akun.\nNama: ${n}\nUsername: ${u}\nNo. WhatsApp: ${w}\nSlot undangan: ${sl}\nTotal: ${rupiah(sl)}`),"_blank","noopener");
}
function gambarHome(){
 const gbr=i=>img(TOKO["img"+i])||(i?"":"sampul.svg");
 const akun=me?["Dasbor","go('dash')"]:["Masuk","go('login')"];
 const order=pesan("Halo AkatinAja, saya mau pesan 1 slot undangan.\nNama: \nTanggal acara: ");
 const wa=(l,c="")=>`<a class="btn ${c}" target="_blank" rel="noopener" href="${order}">${l}</a>`;
 const layar=i=>gbr(i)?`<img src="${gbr(i)}" alt="Tampilan template ${TPL[i][0]}">`:`<span><small>The wedding of</small>Raka & Sinta<small>${TPL[i][1]}</small></span>`;
 const ig=String(TOKO.ig||"").replace(/^@/,"");
 const menu=[["template","Template"],["fitur","Fitur"],["order","Daftar"],["harga","Harga"],["kontak","Kontak"]];
 app.innerHTML=`<div class="beranda"><div class="prog"></div><nav><h2>${logo}AkatInAja.id</h2><div class="tautan">${menu.map(([i,l])=>`<button onclick="keBagian('${i}')">${l}</button>`).join("")}</div><button class="emas" onclick="${akun[1]}">${akun[0]}</button></nav>
 <header class="hero"><div class="kiri"><p class="pil">${ic("flower")} Undangan pernikahan digital</p><h1>Kabar bahagiamu, sampai dengan cantik</h1><p>Pintu gebyok terbuka, nama tamu menyapa, musik mengalun. Kamu cukup isi data dan kirim link.</p><button class="emas" onclick="keBagian('order')">Daftar akun</button> <button class="garis" onclick="keBagian('template')">Lihat template</button></div>
 <div class="panggung"><div class="stiker s1">${ic("mail")}<span><b>Kepada Budi</b><small>nama tamu otomatis</small></span></div><div class="stiker s2">${ic("check")}<span><b>Akan hadir</b><small>contoh konfirmasi tamu</small></span></div><div class="stiker s3">${ic("music")}<span><b>Gamelan Jawa</b><small>musik bawaan</small></span></div><img class="cincin" src="cincin.webp" alt="Sepasang cincin emas berpermata"></div></header>
 <div class="angka-b">${[[TPL.length,"template didapat"],[`Rp${esc(TOKO.harga)}rb`,"per slot undangan"],["1x","bayar, tanpa bulanan"]].map(([a,b])=>`<div class="papan"><b>${a}</b>${b}</div>`).join("")}</div>
 ${bannerHTML(TOKO.banner)?`<div class="wadah">${bannerHTML(TOKO.banner)}</div>`:""}
 <div class="pita" aria-hidden="true"><div>${"<span>Pintu gebyok</span><span>Nama tamu</span><span>Peta lokasi</span><span>Amplop digital</span><span>Ucapan tamu</span><span>Hitung mundur</span>".repeat(2)}</div></div>
 <section id="template"><h2>Pilih tampilanmu</h2><p>Satu slot membuka semuanya, bisa diganti kapan saja.</p><div class="tpl">${TPL.map(([n,t,d],i)=>`<article class="papan"><button class="layar k${i}" aria-label="Lihat contoh ${n}" onclick="go('c=${i}&to=Tamu+Contoh')">${layar(i)}</button><h3>${n}</h3><p>${d}</p><button onclick="go('c=${i}&to=Tamu+Contoh')">Coba lihat</button></article>`).join("")}</div></section>
 <section id="fitur" class="gelap"><h2>Isinya lengkap</h2><p>Semua diatur sendiri dari dasbor.</p><div class="kisi">${[["mail","Nama tamu","Tiap link menyapa tamunya."],["pin","Peta lokasi","Tamu tinggal buka arah ke acara."],["music","Musik","Nada bawaan atau MP3 sendiri."],["clock","Hitung mundur","Menuju hari akad."],["gift","Amplop digital","Nomor rekening tinggal disalin."],["chat","Ucapan dan hadir","Terkumpul di dasbormu."],["send","Pesan siap kirim","Formal, Islami, Jawa, atau santai."],["photo","Galeri dan cerita","Tersedia di template Jawa."]].map(([e,j,d])=>`<div class="papan"><i>${ic(e)}</i><h3>${j}</h3><p>${d}</p></div>`).join("")}</div></section>
 <section id="order"><h2>Daftar akun</h2><p>Isi data ini, lalu admin membuatkan akunmu.</p><div class="daftar-akun papan" onkeydown="if(event.key=='Enter')daftar()">${isian("d_n","Nama lengkap")}${isian("d_u","Username yang diinginkan (3-20 huruf atau angka)")}${isian("d_wa","Nomor WhatsApp","tel")}<label>Jumlah slot undangan<input id="d_sl" type="number" min="1" max="50" value="1" oninput="hitungSlot()"></label><p class="total">Total bayar <b id="d_total">${rupiah(1)}</b></p><button onclick="daftar()">Daftar lewat WhatsApp</button><p><small>WhatsApp akan terbuka berisi datamu. Tekan kirim, bayar sesuai petunjuk admin, lalu terima username dan sandi.</small></p></div></section>
 <section id="harga" class="gelap"><h2>Satu harga, semua terbuka</h2><div class="harga papan"><p>1 slot undangan</p><b>Rp${esc(TOKO.harga)}.000</b><ul>${["Semua template","Ubah isi sendiri","Link untuk setiap tamu","Sekali bayar"].map(x=>`<li>${ic("check")} ${x}</li>`).join("")}</ul><button onclick="keBagian('order')">Daftar akun</button></div></section>
 <section><h2>Sering ditanyakan</h2>${[["Bagaimana cara punya akun?","Isi form daftar akun. Admin membuatkannya setelah pembayaran."],["Bisa ganti template?","Bisa, pilih di form undangan lalu simpan."],["Mau undangan kedua?","Tambah satu slot lewat admin, akunnya tetap."],["Slot kembali kalau undangan dihapus?","Tidak. Satu slot untuk satu undangan."]].map(([q,a])=>`<details class="papan"><summary>${q}</summary><p>${a}</p></details>`).join("")}</section>
 <section id="kontak" class="gelap"><h2>Siap sebar kabar bahagia?</h2><p>Hubungi ${esc(TOKO.cp)} di WhatsApp +${waNum()}</p>${TOKO.email?`<p><a href="mailto:${esc(TOKO.email)}">${esc(TOKO.email)}</a></p>`:""}${ig?`<p><a target="_blank" rel="noopener" href="https://instagram.com/${encodeURIComponent(ig)}">Instagram @${esc(ig)}</a></p>`:""}${wa("Chat admin","emas")}<footer>AkatinAja.id</footer></section>
 <a class="apung" target="_blank" rel="noopener" href="${order}">Chat admin</a>
 <div class="menu">${[["Beranda","home","scrollTo({top:0,behavior:'smooth'})"],["Template","grid","keBagian('template')"],["Harga","shop","keBagian('harga')"],["Kontak","mail","keBagian('kontak')"],[akun[0],"user",akun[1]]].map(([l,i,a])=>`<button onclick="${a}">${ic(i)}${l}</button>`).join("")}</div></div>`;
 hidupkan();gulir();
}
// Bagian muncul saat digulir, arahnya berselang
function hidupkan(){
 const io=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{e.target.style.transitionDelay=i*.09+"s";e.target.classList.add("tampil");io.unobserve(e.target)}));
 document.querySelectorAll(".beranda section>h2,.beranda .papan,.bln").forEach(e=>{e.classList.add("naik");io.observe(e)});
}
function gulir(){
 const p=$(".prog");if(!p)return;
 p.style.width=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100+"%";
 $(".beranda nav").classList.toggle("padat",scrollY>30);
}
addEventListener("scroll",gulir,{passive:true});
setInterval(()=>{const l=[...document.querySelectorAll(".slide")];if(!l.length)return;const i=l.findIndex(x=>x.classList.contains("on"));l[i]?.classList.remove("on");l[(i+1)%l.length].classList.add("on")},3200);
async function home(){
 gambarHome();const lama=JSON.stringify(TOKO);await muatToko();
 if(location.hash.length<2&&JSON.stringify(TOKO)!=lama)gambarHome();
}
