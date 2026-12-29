// Tiga template tambahan: 3 Taman Kedaton, 4 Desa Piksel, 5 Surat Marun
const nm=s=>esc(String(s||"").split(" ")[0]);
const kotakSvg=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const bunga=(x,y,r,f)=>`<g class="goyang" style="animation-delay:-${x%7*.6}s"><g transform="translate(${x} ${y})" fill="${f}">${[0,60,120,180,240,300].map(a=>`<ellipse cy="${-r}" rx="${r*.62}" ry="${r}" transform="rotate(${a})"/>`).join("")}<circle r="${r*.5}" fill="#f5c542"/></g></g>`;
const semak=`<svg class="semak" viewBox="0 0 400 110" preserveAspectRatio="xMidYMax slice">${Array.from({length:34},(_,i)=>`<ellipse cx="${i*12}" cy="${92+i%3*7}" rx="9" ry="30" fill="${i%2?"#587a45":"#7d9a5c"}" transform="rotate(${i%5*16-32} ${i*12} 110)"/>`).join("")+Array.from({length:15},(_,i)=>bunga(i*29+4,62+(i*37)%38,9+i%3*3,["#9c2f63","#a98fd6","#fff4e4","#e8912d","#d5607f"][i%5])).join("")}</svg>`;
// Candi bentar (gapura belah) dengan gunung di belakang
const sisi=`<path fill="#a8774b" d="M150 320V70h-12v30h-14v34h-16v40H92v146z"/><path stroke="#7d5232" stroke-width="5" d="M92 180h58M108 140h42M124 106h26M96 214h54M96 290h54"/>`;
const gapura=`<svg class="bentar" viewBox="0 0 400 320"><path fill="#c9b8c9" opacity=".55" d="M0 250L90 120l70 90 80-130 160 170v70H0z"/>${sisi}<g transform="translate(400) scale(-1 1)">${sisi}</g></svg>`;
// Desa piksel: peta 20 x 26 petak
function jalan(p){window.peran=p;if(G)G.p=p;buka()}
const salinRek=b=>navigator.clipboard.writeText(b.dataset.no).then(()=>alert("Nomor tersalin."));
function infoPx(v,d,m){
 const jam=w=>new Date(w).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"});
 return `<div class="info"><div class="foto">${img(v.sampul)?`<img src="${img(v.sampul)}" alt="Foto mempelai">`:ic("heart")}</div><div>${[["heart","Nama mempelai",`${nm(v.pria)} & ${nm(v.wanita)}`],["grid","Tanggal acara",d.toLocaleDateString("id-ID",{weekday:"short",day:"numeric",month:"short",year:"numeric"})],["clock","Waktu",`Akad ${jam(v.akad)}${v.resepsi?`, resepsi ${jam(v.resepsi)}`:""} ${esc(v.zona||"WIB")}`],["pin","Lokasi",`${esc(v.tempat)}<small>${esc(v.alamat)}</small>`]].map(([i,l,x])=>`<div class="baris-i">${ic(i)}<p><small>${l}</small><b>${x}</b></p></div>`).join("")}</div></div><h3 id="cd"></h3><a class="btn" target="_blank" rel="noopener" href="${m}">${ic("pin")}Lihat lokasi</a>${v.dress?`<p>Busana: ${esc(v.dress)}</p>`:""}`;
}
function baru(v,to,wishes,key){
 cur={key,wishes};
 const t=+v.tema,m=safe(v.maps)||`https://www.google.com/maps?q=${encodeURIComponent(v.titik||v.tempat+" "+v.alamat)}`;
 if(t==5)return surat(v,to,wishes,key,m);
 if(t==3)return kedaton(v,to,wishes,key,m);
 const lagu=safe(v.lagu),off=String(v.off||"").split(",");
 const d=new Date(v.akad),titik=d.toLocaleDateString("id-ID",{day:"2-digit",month:"2-digit",year:"numeric"}).replace(/\//g," . ");
 const nama=`<h1>${nm(v.pria)}<small>&</small>${nm(v.wanita)}</h1>`,kepada=`<p>Kepada Yth.<br><b>${esc(to||"Tamu Undangan")}</b></p>`;
 const foto=(f,c="")=>img(f)?`<img class="${c}" src="${img(f)}" alt="">`:"";
 const baris=s=>String(s||"").split("\n").filter(Boolean).map(x=>x.split("|").map(esc));
 const bag=(id,j,isi)=>isi?`<section class="box" id="${id}"><h2>${j}</h2>${isi}</section>`:"";
 const cover=t==4?`<div class="cover c4" id="cv"><div class="isi"><p>The wedding of</p>${nama}<p>${titik}</p>${kepada}<p>Pilih karaktermu</p><div class="pilih-k"><button onclick="jalan(0)"><img src="pria.webp" alt="">Laki-laki</button><button onclick="jalan(1)"><img src="wanita.webp" alt="">Perempuan</button></div></div></div>`
 :"";
 const atas=t==4?`<div class="game"><canvas id="gc" aria-label="Peta desa"></canvas><div id="stik" aria-label="Joystick"><i></i></div><button id="aksi" hidden onclick="bukaTempat(TEMPAT.indexOf(G.dekat))"></button><div id="bicara" onclick="lewati()"><b>${nm(v.pria)} & ${nm(v.wanita)}</b><p></p><small>Ketuk untuk lanjut</small></div></div>`
 :"";
 app.innerHTML=`<div class="themed inv baru t${t}">${t==4?"":ranting}${cover}${atas}<div class="w">
 ${bag("mempelai","Mempelai",`<p>${esc(v.sambutan)}</p>${[[v.pria,v.fotopria,"Putra",v.ortupria],[v.wanita,v.fotowanita,"Putri",v.ortuwanita]].map(([n,f,a,o])=>`${foto(f,"oval")}<h3>${esc(n)}</h3><p>${a} ${esc(o)}</p>`).join("")}${v.kutipan?`<p><i>${esc(v.kutipan)}</i></p>`:""}`)}
 ${t==4?bag("acara","Info Undangan",infoPx(v,d,m)):bag("acara","Detail acara",`<h3 id="cd"></h3>${[["Akad nikah",v.akad],["Resepsi",v.resepsi]].filter(x=>x[1]).map(([n,w])=>`<h3>${n}</h3><p>${tgl(w)} ${esc(v.zona||"WIB")}</p>`).join("")}<p><b>${esc(v.tempat)}</b><br>${esc(v.alamat)}</p><a class="btn" target="_blank" rel="noopener" href="${m}">${ic("pin")}Buka peta</a>${v.dress?`<p>Busana: ${esc(v.dress)}</p>`:""}`)}
 ${off.includes("susunan")?"":bag("susunan","Susunan acara",baris(v.susunan).map(([a,b])=>`<p><b>${a}</b> ${b||""}</p>`).join(""))}
 ${off.includes("cerita")?"":bag("cerita","Cerita kami",baris(v.cerita).map(([a,b,c])=>`<h3>${a} ${b||""}</h3><p>${c||""}</p>`).join(""))}
 ${off.includes("galeri")?"":bag("galeri","Galeri",String(v.galeri||"").split("\n").map(x=>foto(x.trim())).join(""))}
 ${bag("amplop","Amplop digital",baris(v.rek).map(([a,b,c])=>`<p><b>${a}</b><br>${b||""}<br>${c||""}</p>${b?`<button data-no="${b}" onclick="salinRek(this)">Salin nomor</button>`:""}`).join(""))}
 ${bag("ucapan","Ucapan dan doa",`<input id="wn" placeholder="Nama" maxlength="60" value="${esc(to)}"><select id="wh"><option>Akan hadir</option><option>Berhalangan hadir</option></select><textarea id="wt" maxlength="500" placeholder="Tulis doa dan ucapan"></textarea><button id="kirim" onclick="ucap()">Kirim ucapan</button><div id="ws">${kartu(wishes)}</div>`)}
 <p>${esc(v.penutup||"Terima kasih atas doa restunya.")}</p></div>
 ${lagu||/^drive:/.test(v.lagu)?`<audio id="au" loop ${lagu?`src="${lagu}"`:""}></audio>`:""}<button class="putar" aria-label="Putar atau jeda lagu" onclick="$('#au')?(au.paused?au.play():au.pause()):gam?henti():musik()">${ic("music")}</button>${menuBawah(key.demo)}</div>`;
 nada=v.nada||nada;
 const tick=()=>{const s=Math.max(0,(d-Date.now())/1000|0);$("#cd").textContent=s?`${s/86400|0} hari ${s/3600%24|0} jam ${s/60%60|0} menit lagi`:"Hari bahagia telah tiba"};
 tick();timer=setInterval(tick,1000);muatLagu(v);if(t==4)mulaiDesa(v);else hidupBaru(t);
}
// Partikel, ketikan dialog, dan bagian yang muncul saat digulir
function hidupBaru(t){
 const el=$(".inv");if(!el)return;
 el.insertAdjacentHTML("beforeend",`<div class="hujan p${t}" aria-hidden="true">${Array.from({length:t==4?10:18},()=>`<i style="left:${Math.random()*100}%;--d:${7+Math.random()*9}s;--w:-${Math.random()*14}s;--s:${.6+Math.random()*.8};--x:${Math.random()*120-60}px"></i>`).join("")}</div>`);
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("tampil");io.unobserve(e.target)}}),{threshold:.08});
 el.querySelectorAll(".w section,.w section>*").forEach((e,i)=>{e.classList.add("muncul");e.style.transitionDelay=i%5*.09+"s";io.observe(e)});
}
