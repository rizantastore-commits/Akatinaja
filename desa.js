// Desa Piksel: peta yang bisa dijelajahi. Ukuran dunia 384 x 560 piksel
// Desa Piksel: peta yang bisa dijelajahi. Sprite disimpan 2x ukuran dunia (480 x 760)
const LW=480,LH=760,SUNGAI=[402,448],JEMBATAN=[210,270];
const GBR={};"rumah pelaminan pohon palem kolam pos papan semak gapura umbul lampu pagar pot bangku pria wanita".split(" ").forEach(n=>{GBR[n]=new Image();GBR[n].src=`${n}.webp`});
const TEMPAT=[
 {n:"Info Undangan",g:"pelaminan",x:240,y:158,px:240,py:178,s:["acara","susunan"],k:[84,56]},
 {n:"Profil & Cerita",g:"papan",x:110,y:292,px:110,py:308,s:["mempelai","cerita"],k:[30,12]},
 {n:"Buku Tamu",g:"umbul",x:372,y:292,px:372,py:308,s:["ucapan"],k:[10,8]},
 {n:"Galeri",g:"rumah",x:108,y:590,px:148,py:604,s:["galeri"],k:[70,54]},
 {n:"Hadiah",g:"pos",x:372,y:592,px:372,py:608,s:["amplop"],k:[12,10]}];
// [gambar, x, y alas, setengah lebar tapak, tinggi tapak]
const HIAS=[["pohon",40,110,12,10],["semak",96,82,8,8],["pohon",438,112,12,10],["palem",382,92,6,8],["pohon",36,230,12,10],["palem",448,232,6,8],["palem",40,372,6,8],["pohon",442,378,12,10],["semak",160,350,8,8],["semak",322,356,8,8],
 ["pagar",60,398,48,8],["pagar",156,398,48,8],["pagar",324,398,48,8],["pagar",420,398,48,8],["lampu",204,268,5,6],["lampu",276,268,5,6],["lampu",204,500,5,6],["lampu",276,500,5,6],["pot",190,196,16,10],["pot",290,196,16,10],["bangku",150,260,15,8],["bangku",330,564,15,8],
 ["palem",446,520,6,8],["pohon",40,700,12,10],["semak",108,716,8,8],["palem",172,724,6,8],["kolam",372,730,66,44],["pohon",446,640,12,10]];
const RIMBUN=HIAS.filter(h=>h[0]=="pohon"||h[0]=="palem");
let G=null;
const acak=i=>(Math.sin(i*91.7)*43758.5)%1*.5+.5;
const R=(c,x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),w,h)};
function sprite(c,n,x,y,miring=0,balik=1,tinggi=1){
 const i=GBR[n];if(!i.naturalWidth)return;const w=i.naturalWidth/2,h=i.naturalHeight/2;
 c.save();c.translate(x,y);c.rotate(miring);c.scale(balik,tinggi);c.drawImage(i,-w/2,-h,w,h);c.restore();
}
function latar(){
 const k=document.createElement("canvas");k.width=LW;k.height=LH;const c=k.getContext("2d");
 R(c,0,0,LW,LH,"#86b83c");
 for(let i=0;i<260;i++){c.fillStyle=i%2?"#7cae35":"#93c446";c.beginPath();c.ellipse(acak(i)*LW,acak(i+500)*LH,8+i%14,5+i%8,0,0,7);c.fill()}
 for(let i=0;i<1400;i++)R(c,acak(i+9)*LW,acak(i+999)*LH,2,3,i%3?"#6a9a2c":"#aad65a");
 const jalur=[[214,160,52,600],[96,296,290,34],[96,596,290,34]];
 for(const[p,f]of[[4,"#8b6a3c"],[1,"#e2c489"]]){c.fillStyle=f;jalur.forEach(([x,y,w,h])=>{c.beginPath();c.roundRect(x-p,y-p,w+p*2,h+p*2,14);c.fill()})}
 for(let i=0;i<330;i++){const[x,y,w,h]=jalur[i%3];R(c,x+4+acak(i+7)*(w-18),y+4+acak(i+57)*(h-12),9,5,["#efd9a6","#d0ac70","#f6e6bd"][i%3])}
 R(c,0,SUNGAI[0]-7,LW,60,"#77684f");for(let x=0;x<LW;x+=17){R(c,x,SUNGAI[0]-7,15,7,"#b9ad94");R(c,x+8,SUNGAI[1],15,6,"#a3977e")}
 R(c,0,SUNGAI[0],LW,46,"#35a9c4");R(c,0,SUNGAI[0],LW,9,"#2b8aa6");
 R(c,JEMBATAN[0]-4,SUNGAI[0]-12,68,70,"#5a3217");
 for(let y=-10;y<56;y+=8)R(c,JEMBATAN[0],SUNGAI[0]+y,60,6,y%16?"#b97a3c":"#a96b30");
 for(const x of[-6,60])for(const y of[-14,20,54]){R(c,JEMBATAN[0]+x,SUNGAI[0]+y-10,7,16,"#6d3d1c");R(c,JEMBATAN[0]+x+1,SUNGAI[0]+y-10,5,3,"#d9a066")}
 for(let i=0;i<190;i++){const x=acak(i+31)*LW,y=acak(i+77)*LH;if((x>200&&x<280)||(y>SUNGAI[0]-16&&y<SUNGAI[1]+10))continue;R(c,x-1,y+1,6,2,"#5d8f28");R(c,x,y,4,4,["#fff6e6","#f58aa8","#ffd04a","#fff6e6"][i%4]);R(c,x+1,y+1,2,2,"#f2b01e")}
 return k;
}
const kena=(x,y,a,b,w,h)=>Math.abs(x-a)<w+6&&y>b-h&&y<b+4;
const tembok=(x,y)=>x<10||x>LW-10||y<70||y>LH-8
 ||(y>SUNGAI[0]-4&&y<SUNGAI[1]+6&&(x<JEMBATAN[0]+6||x>JEMBATAN[1]-6))
 ||HIAS.some(([n,a,b,w,h])=>n!="pagar"&&kena(x,y,a,b,w,h))
 ||TEMPAT.some(o=>kena(x,y,o.x,o.y,...o.k))
 ||[-36,36].some(d=>kena(x,y,240+d,364,7,8));
// Ranting piksel di sudut layar: dahan bertangga, rumpun daun, dan melati
const kt=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const rumpun=(x,y,i)=>`<g class="goyang" style="animation-delay:-${i*.43}s">${kt(x+4,y,12,4,"#2c5e1e")+kt(x,y+4,22,8,"#3f8a2a")+kt(x+4,y+12,16,4,"#2c5e1e")+kt(x+4,y+4,8,4,"#8fd14a")+kt(x+14,y+8,4,4,"#6fb537")}${i%3==1?kt(x+12,y+8,12,4,"#fff6e6")+kt(x+16,y+4,4,12,"#fff6e6")+kt(x+16,y+8,4,4,"#f5b73a"):""}</g>`;
const rantingPx=`<svg viewBox="0 0 128 128" shape-rendering="crispEdges">${Array.from({length:14},(_,i)=>kt(i*7,4+Math.round(i*i*.4/4)*4,11,8,"#6b3f1d")+kt(i*7,4+Math.round(i*i*.4/4)*4,11,2,"#a86b35")).join("")}${[8,12,16,20,24,28].map((x,i)=>kt(x+8,10+i*11,6,12,"#6b3f1d")).join("")}${[[0,0],[20,8],[44,4],[58,22],[76,40],[92,62],[10,30],[26,48],[20,68],[36,76],[48,30]].map(([x,y],i)=>rumpun(x,y,i)).join("")}</svg>`;
function mulaiDesa(v){
 const k=$("#gc"),c=k.getContext("2d"),bg=latar();
 G={x:240,y:386,balik:1,arah:"bawah",jx:0,jy:0,tuju:null,dekat:null,tombol:{},teks:`Sugeng rawuh! Jalan-jalanlah di desa ${String(v.pria).split(" ")[0]} & ${String(v.wanita).split(" ")[0]}. Dekati tempat bertuliskan nama untuk membuka undangan.`,n:0};
 const g=G;let lalu=0;
 const gambar=t=>{
  if(!k.isConnected)return;requestAnimationFrame(gambar);
  segarTombol();
  const dt=Math.min(40,t-lalu)/16;lalu=t;
  const W=330,H=Math.round(W*k.clientHeight/Math.max(1,k.clientWidth));
  if(k.height!=H*2){k.width=W*2;k.height=H*2}
  const mulai=$("#cv").classList.contains("go"),sibuk=!mulai||$(".t4 .w.pop")||g.n<g.teks.length;
  if(mulai&&g.n<g.teks.length){g.n+=.6*dt;$("#bicara p").textContent=g.teks.slice(0,g.n|0)}
  let dx=g.jx+(g.tombol.ArrowRight||g.tombol.d?1:0)-(g.tombol.ArrowLeft||g.tombol.a?1:0),dy=g.jy+(g.tombol.ArrowDown||g.tombol.s?1:0)-(g.tombol.ArrowUp||g.tombol.w?1:0);
  if(!dx&&!dy&&g.tuju){dx=g.tuju[0]-g.x;dy=g.tuju[1]-g.y;if(Math.hypot(dx,dy)<3)g.tuju=null,dx=dy=0}
  const j=Math.hypot(dx,dy),gerak=!sibuk&&j>.15;
  if(gerak){const s=1.6*dt/Math.max(1,j),nx=g.x+dx*s,ny=g.y+dy*s;if(!tembok(nx,g.y))g.x=nx;if(!tembok(g.x,ny))g.y=ny;
   if(Math.abs(dx)>.1)g.balik=dx>0?1:-1}
  const d=TEMPAT.find(o=>Math.hypot(o.px-g.x,o.py-g.y)<30)||null;
  if(d!==g.dekat){g.dekat=d;const b=$("#aksi");b.hidden=!d;if(d){b.textContent="✦ Buka "+d.n+" ✦";}}
  const cx=Math.round(Math.max(0,Math.min(LW-W,g.x-W/2))),cy=Math.round(Math.max(0,Math.min(LH-H,g.y-H/2)));
  c.setTransform(2,0,0,2,-cx*2,-cy*2);c.imageSmoothingEnabled=false;c.drawImage(bg,0,0);
  for(let i=0;i<34;i++){const x=(i*53+t/40)%LW;if(x<JEMBATAN[0]-16||x>JEMBATAN[1]+8)R(c,x,SUNGAI[0]+11+i*17%31,10,1.5,"#bdeef5")}
  const bx=90+Math.sin(t/2600)*60,by=SUNGAI[0]+26+Math.sin(t/400)*2;R(c,bx,by,13,7,"#fff");R(c,bx+10,by-6,6,7,"#fff");R(c,bx+16,by-3,4,2,"#f2a02a");R(c,bx+13,by-4,1,1,"#222");
  const angin=(x,a)=>Math.sin(t/900+x)*a;
  const lapis=HIAS.map(([n,x,y])=>[y,()=>sprite(c,n,x,y,/pohon|palem|semak/.test(n)?angin(x,.025):0)]);
  TEMPAT.forEach(o=>lapis.push([o.y,()=>sprite(c,o.g,o.x,o.y)]));
  lapis.push([364,()=>sprite(c,"gapura",240,366)]);
  const langkah=gerak?Math.abs(Math.sin(t/95)):0;
  lapis.push([g.y,()=>{c.fillStyle="#0004";c.beginPath();c.ellipse(g.x,g.y,11-langkah*2,4,0,0,7);c.fill();
   sprite(c,g.p?"wanita":"pria",g.x,g.y-langkah*4,gerak?Math.sin(t/95)*.07:0,g.p?g.balik*-1:g.balik,gerak?1:1+Math.sin(t/420)*.015)}]);
  lapis.sort((a,b)=>a[0]-b[0]).forEach(l=>l[1]());
  // Penanda tiap tempat, selalu di atas
  for(const o of TEMPAT){const d=GBR[o.g],y=Math.max(14,o.y-d.naturalHeight/2-8)+Math.sin(t/260+o.x)*3;c.font="bold 10px sans-serif";c.textAlign="center";const w=c.measureText(o.n).width+16;
   c.fillStyle="#5a3217";c.beginPath();c.roundRect(o.x-w/2,y-11,w,17,8);c.fill();c.fillStyle="#fff1cf";c.beginPath();c.roundRect(o.x-w/2+2,y-9,w-4,13,6);c.fill();c.fillStyle="#4a2a10";c.fillText(o.n,o.x,y+1);R(c,o.x-2,y+6,4,4,"#5a3217")}
  if(g.tuju){c.strokeStyle="#fff";c.lineWidth=2;c.beginPath();c.ellipse(g.tuju[0],g.tuju[1],6+Math.sin(t/120)*2,3,0,0,7);c.stroke()}
  for(let i=0;i<9;i++){const x=(i*61+t/(45+i*3))%LW,y=(i*97+t/90+Math.sin(t/500+i)*14)%LH;R(c,x,y,4,3,i%2?"#ffc4d6":"#fff")}
  // daun gugur, asap rumah, dan cahaya lampu
  for(let i=0;i<34;i++){const p=(t/(22+i%7)+i*71)%170,[,x,y]=RIMBUN[i%RIMBUN.length];const dx=x+Math.sin(t/420+i)*16+p*.25,dy=y-70+p*.6;c.globalAlpha=1-p/190;R(c,dx,dy,5,3,["#5fa52f","#9fcf3f","#e8a93a","#ffd0dc"][i%4]);R(c,dx+2,dy+3,3,2,"#3f7d22")}
  for(let i=0;i<4;i++){const p=(t/45+i*14)%56;c.globalAlpha=.6-p/100;R(c,74+Math.sin(p/9)*5,590-112-p,6+p/8,6+p/8,"#fff")}
  c.globalCompositeOperation="lighter";for(const[n,x,y]of HIAS)if(n=="lampu"){c.globalAlpha=.16+Math.sin(t/260+x+y)*.06;c.fillStyle="#ffc94a";for(const r of[20,12]){c.beginPath();c.arc(x,y-33,r,0,7);c.fill()}}
  c.globalCompositeOperation="source-over";c.globalAlpha=1;
 };
 const gm=$(".game");
 gm.insertAdjacentHTML("beforeend",["ki","ka"].map(n=>`<div class="ranting r-${n} rpx">${rantingPx}</div>`).join("")+`<div class="gugur-px" aria-hidden="true">${Array.from({length:22},(_,i)=>`<i class="d${i%3}" style="left:${acak(i+3)*100}%;--d:${6+acak(i+40)*7}s;--w:-${acak(i+80)*12}s;--x:${acak(i+120)*140-70}px"></i>`).join("")}</div>`);
 g.p=window.peran||0;tombolDesa();requestAnimationFrame(gambar);
 k.onpointerdown=e=>{const r=k.getBoundingClientRect(),s=k.width/r.width,m=c.getTransform();g.tuju=[((e.clientX-r.left)*s-m.e)/m.a,((e.clientY-r.top)*s-m.f)/m.a]};
 const stik=$("#stik"),bola=stik.firstElementChild;
 const geser=e=>{const r=stik.getBoundingClientRect();let x=(e.clientX-r.left)/r.width*2-1,y=(e.clientY-r.top)/r.height*2-1;const n=Math.max(1,Math.hypot(x,y));g.jx=x/n;g.jy=y/n;g.tuju=null;bola.style.translate=`${g.jx*28}px ${g.jy*28}px`};
 const lepas=()=>{g.jx=g.jy=0;bola.style.translate=""};
 stik.onpointerdown=e=>{stik.setPointerCapture(e.pointerId);geser(e)};
 stik.onpointermove=e=>stik.hasPointerCapture(e.pointerId)&&geser(e);
 stik.onpointerup=stik.onpointercancel=lepas;
}
// Tombol suara dan pesan di kiri atas
function tombolDesa(){
 const s=$(".t4 .putar");
 s.classList.add("tbl-px");s.innerHTML=`<img src="suara-mati.webp" alt="">`;
 $(".inv").insertAdjacentHTML("beforeend",`<button class="tbl-px tbl-pesan" aria-label="Baca pesan tamu" onclick="bukaPesan()"><img src="pesan.webp" alt=""><b hidden></b></button>`);
 ["suara-nyala","pesan-baru"].forEach(n=>new Image().src=`${n}.webp`);
}
function bukaPesan(){
 bukaTempat(TEMPAT.findIndex(o=>o.s.includes("ucapan")),true);
}
// Ikon mengikuti keadaan lagu; angka merah = ucapan yang belum dibuka
function segarTombol(){
 const a=$("#au"),s=$(".t4 .putar img"),p=$(".tbl-pesan");if(!s||!p)return;
 const suara=`suara-${(a?!a.paused:gam)?"nyala":"mati"}.webp`;
 if(s.getAttribute("src")!=suara)s.setAttribute("src",suara);
 const kunci="baca-"+(cur.key.slug||cur.key.demo),total=cur.wishes.length;
 if($(".t4 .w.pop #ucapan:not([hidden])")&&G.baca!==total){G.baca=total;ls(kunci,total)}
 const lama=G.baca??ls(kunci),baru=lama==null?total||1:Math.max(0,total-lama);
 const ikon=`pesan${baru?"-baru":""}.webp`,img=p.firstElementChild,angka=p.lastElementChild;
 if(img.getAttribute("src")!=ikon)img.setAttribute("src",ikon);
 angka.hidden=!baru;const t=baru>9?"9+":String(baru);if(angka.textContent!=t)angka.textContent=t;
}
// baca = hanya daftar pesan; form kirim cuma muncul kalau karakter datang ke Buku Tamu
function bukaTempat(i,baca){
 const o=TEMPAT[i],w=$(".t4 .w");if(!w)return;
 w.querySelectorAll("section").forEach(s=>s.hidden=!o.s.includes(s.id));
 if(!o.s.some(id=>w.querySelector("#"+id)))return;
 let j=w.querySelector(".judul");if(!j){w.insertAdjacentHTML("afterbegin",`<div class="judul"><b></b><button onclick="tutupPop()" aria-label="Tutup">✕</button></div><div class="isi-pop"></div>`);j=w.querySelector(".judul");w.querySelector(".isi-pop").append(...w.querySelectorAll("section"))}
 j.querySelector("b").textContent=baca?"Pesan Tamu":o.n;w.classList.toggle("baca",!!baca);w.classList.remove("keluar");w.classList.add("pop");w.querySelector(".isi-pop").scrollTop=0;G.tuju=null;G.jx=G.jy=0;
}
function tutupPop(){const w=$(".t4 .w.pop");if(!w)return;w.classList.add("keluar");setTimeout(()=>w.classList.contains("keluar")&&w.classList.remove("pop","keluar"),220)}
const lewati=()=>{if(G.n<G.teks.length){G.n=G.teks.length;$("#bicara p").textContent=G.teks}else $("#bicara").hidden=true};
["keydown","keyup"].forEach(n=>addEventListener(n,e=>{if(!G||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;G.tombol[e.key]=n=="keydown";if(e.key=="Escape")tutupPop();if($("#gc")&&e.key.startsWith("Arrow"))e.preventDefault()}));
