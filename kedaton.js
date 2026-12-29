// Template 3: Taman Kedaton. Gapura candi bentar yang membelah, taman saat matahari terbit.
const teratai=`<svg class="sulur" viewBox="0 0 220 30" aria-hidden="true"><path pathLength="1" d="M94 22H60c-10 0-12-12-3-12 7 0 6 8 1 6M60 22H8M126 22h34c10 0 12-12 3-12-7 0-6 8-1 6M160 22h52"/><path class="hati" d="M110 2c7 7 7 15 0 22-7-7-7-15 0-22zM97 8c10 1 14 8 13 16-9-1-14-7-13-16zM123 8c-10 1-14 8-13 16 9-1 14-7 13-16zM90 18c8-3 16 0 20 6-9 4-16 2-20-6zM130 18c-8-3-16 0-20 6 9 4 16 2 20-6z"/></svg>`;
// Separuh gapura: undakan bata, pelipit batu, dan hiasan sudut. Sisi dalamnya rata di x=160
const belahan=(()=>{
 const t=[[150,372,48],[128,318,54],[140,304,14],[108,230,74],[122,214,16],[88,156,58],[102,142,14],[68,96,46],[80,84,12],[48,48,36],[58,38,10],[28,14,24]];
 return `<svg viewBox="0 0 160 420" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">${t.map(([w,y,h],i)=>{const x=160-w,batu=h<=16;
  let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${batu?"#d9b27c":"#b4623a"}"/><rect x="${x}" y="${y}" width="${w}" height="3" fill="${batu?"#f3d9a8":"#d98a5a"}"/><rect x="${x}" y="${y+h-3}" width="${w}" height="3" fill="#6e3520" opacity=".55"/>`;
  if(!batu){for(let b=y+12,n=0;b<y+h-4;b+=12,n++){s+=`<path d="M${x} ${b}H160" stroke="#8a4427" stroke-width="1.2"/>`;for(let c=x+(n%2?10:20);c<160;c+=22)s+=`<path d="M${c} ${b-12}v12" stroke="#8a4427" stroke-width="1.2"/>`}
   if(h>40){const cx=160-w/2,cy=y+h/2;s+=`<path d="M${cx} ${cy-15}l13 15-13 15-13-15z" fill="#d9b27c" stroke="#6e3520" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="4" fill="#6e3520"/>`}}
  else s+=`<path d="M${x} ${y}c-10 0-12-12-5-17 1 8 7 9 13 9l4 8z" fill="#d9b27c" stroke="#8a5a2b"/>`;
  return s}).join("")}<path d="M146 14c0-9 5-10 7-14 2 5 7 6 7 14z" fill="#e8b84e"/><rect y="414" width="160" height="6" fill="#6e3520"/></svg>`})();
const gerbang=`<div class="gerbang"><div class="daun-g">${belahan}</div><div class="daun-g">${belahan}</div></div>`;
const kupu=(x,y,d,c)=>`<i class="kupu" style="left:${x}%;top:${y}%;--w:-${d}s;--c:${c}"><b></b><b></b></i>`;
const lentera=p=>`<svg class="lentera ${p}" viewBox="0 0 40 130" aria-hidden="true"><path d="M20 130V44" stroke="#5a3217" stroke-width="4"/><circle class="nyala" cx="20" cy="30" r="19" fill="#ffd27a" opacity=".35"/><path d="M9 20h22l-4 24H13z" fill="#ffe2a0" stroke="#7a4a1d" stroke-width="3"/><path d="M5 20L20 8l15 12z" fill="#7a4a1d"/></svg>`;
const alam=`<div class="alam" aria-hidden="true"><i class="surya"></i><i class="mega m1"></i><i class="mega m2"></i>
 <svg class="burung" viewBox="0 0 90 40">${[[4,18],[34,6],[58,24]].map(([x,y])=>`<path d="M${x} ${y}q7-8 12 0q5-8 12 0"/>`).join("")}</svg>
 <svg class="bukit" viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice"><path fill="#b9a0b4" d="M0 140L90 40l60 70 80-90 90 110 40-40 40 40v70H0z"/><path fill="#8a9a6a" d="M0 150c60-40 110-10 170-10s130-50 230-5v65H0z"/><path fill="#5f7d48" d="M0 176c90-30 150 12 230 0s120-24 170-8v32H0z"/></svg></div>`;
function kedaton(v,to,wishes,key,m){
 const lagu=safe(v.lagu),d=new Date(v.akad),titik=[d.getDate(),d.getMonth()+1,d.getFullYear()].map(n=>String(n).padStart(2,"0")).join(" . ");
 const nama=`<span>${nm(v.pria)}</span><small>&amp;</small><span>${nm(v.wanita)}</span>`;
 app.innerHTML=`<div class="themed inv baru t3">
 <div class="cover ck" id="cv"><div class="panorama">${alam}${gerbang}${semak}${lentera("l1")}${lentera("l2")}${kupu(16,48,0,"#e8912d")}${kupu(76,40,3,"#9c2f63")}${kupu(66,66,6,"#a98fd6")}</div>
  <div class="prasasti"><p>The wedding of</p><h1>${nm(v.pria)} <small>&amp;</small> ${nm(v.wanita)}</h1><p class="tanggal">${titik}</p></div>
  <div class="sambut"><p>Kepada Yth.<b>${esc(to||"Tamu Undangan")}</b></p><button onclick="bukaGerbang()">${ic("mail")}Buka undangan</button></div>
  <i class="silau"></i></div>
 <div class="garis-baca" aria-hidden="true"></div>
 <header class="kop-surat kop-kedaton">${alam}
  <p class="kecil">The wedding of</p><h1 class="tinta">${nama}</h1>${teratai}
  ${img(v.sampul)?`<figure class="lengkung"><img src="${img(v.sampul)}" alt="Foto mempelai"></figure>`:""}
  <p class="waktu">${tgl(v.akad)}</p>
  <a class="gulir" href="javascript:void 0" onclick="$('#mempelai').scrollIntoView({behavior:'smooth'})">Masuk ke taman<span></span></a>${semak}
 </header>
 <div class="w">${lembaran(v,to,wishes,m,teratai,["Mempelai","Hari Bahagia","Susunan Acara","Cerita Kami","Galeri","Tanda Kasih","Ucapan dan Doa"])}
 <footer class="tutupan"><p>${esc(v.penutup||"Terima kasih atas doa restunya.")}</p><small>Kami yang berbahagia,</small><h2>${nm(v.pria)} &amp; ${nm(v.wanita)}</h2><div class="pamit">${gerbang}${semak}</div></footer></div>
 ${lagu||/^drive:/.test(v.lagu)?`<audio id="au" loop ${lagu?`src="${lagu}"`:""}></audio>`:""}<button class="putar" aria-label="Putar atau jeda lagu" onclick="$('#au')?(au.paused?au.play():au.pause()):gam?henti():musik()">${ic("music")}</button>${menuBawah(key.demo)}
 <div class="kamboja" aria-hidden="true">${Array.from({length:11},()=>`<i style="left:${Math.random()*100}%;--d:${10+Math.random()*9}s;--w:-${Math.random()*19}s;--s:${.6+Math.random()*.6};--x:${Math.random()*140-70}px"></i>`).join("")}${Array.from({length:12},()=>`<b style="left:${Math.random()*100}%;top:${Math.random()*100}%;--w:-${Math.random()*5}s"></b>`).join("")}</div></div>`;
 nada=v.nada||nada;muatLagu(v);hidupSurat(d);
}
function bukaGerbang(){
 const cv=$("#cv");if(!cv||cv.classList.contains("belah"))return;
 musik();cv.classList.add("belah");percik(cv.querySelector(".sambut button"),22);
 setTimeout(()=>{cv.classList.add("go");$(".t3")?.classList.add("dibuka")},2300);
}
