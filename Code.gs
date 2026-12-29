// Tempel di Google Sheet: Ekstensi > Apps Script
const ADMIN_USER='admin';
const sh=n=>{const s=SpreadsheetApp.getActive();return s.getSheetByName(n)||s.insertSheet(n)};
const rows=n=>sh(n).getLastRow()?sh(n).getDataRange().getValues():[];
const txt=v=>"'"+String(v==null?'':v).slice(0,45000); // cegah rumus disuntikkan
const add=(n,r)=>sh(n).appendRow(r.map(txt));
const hash=s=>Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,s));
const out=o=>ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
function del(n,col,val){const r=rows(n);for(let i=r.length-1;i>=0;i--)if(String(r[i][col])===val)sh(n).deleteRow(i+1)}

// Hanya perintah yang menulis data yang antre, supaya dasbor cepat dimuat
const BACA=['get','contoh','getLagu','list','members','login'];
function doPost(e){
  try{
    const q=JSON.parse(e.postData.contents);
    if(BACA.indexOf(q.a)>=0)return out(run(q));
    const lock=LockService.getScriptLock();lock.waitLock(20000);
    try{return out(run(q))}finally{lock.releaseLock()}
  }catch(x){return out({err:x.message})}
}
function run(q){
  const cache=CacheService.getScriptCache();
  if(q.a==='get'){
    const u=rows('Undangan').find(r=>r[0]===q.slug);
    if(!u)throw Error('Undangan tidak ditemukan.');
    return {d:JSON.parse(u[2]),wishes:rows('Ucapan').filter(r=>r[0]===q.slug).reverse().slice(0,100).map(r=>({id:String(r[1]),nama:r[2],hadir:r[3],teks:r[4]}))};
  }
  if(q.a==='contoh'){const r=rows('Contoh')[0]||[];return {g:r[0]?JSON.parse(r[0]):{},s:r[1]?JSON.parse(r[1]):{}}}
  if(q.a==='getLagu'){
    const f=DriveApp.getFileById(String(q.id).replace('drive:',''));
    if(f.getName()!=='akatinaja-lagu.mp3')throw Error('Lagu tidak ditemukan.');
    return {data:Utilities.base64Encode(f.getBlob().getBytes())};
  }
  if(q.a==='wish'){
    if(!rows('Undangan').some(r=>r[0]===q.slug))throw Error('Undangan tidak ditemukan.');
    add('Ucapan',[q.slug,new Date().toISOString(),q.nama,q.hadir,q.teks]);return {ok:1};
  }
  if(q.a==='login'){
    const pass=PropertiesService.getScriptProperties().getProperty('ADMIN_PASS');
    const admin=q.u===ADMIN_USER&&!!pass&&q.p===pass;
    if(!admin&&!rows('Member').some(r=>String(r[0])===q.u&&r[2]===hash(q.u+':'+q.p)))throw Error('Username atau kata sandi salah.');
    const t=Utilities.getUuid();cache.put(t,JSON.stringify({u:q.u,admin}),21600);return {t,admin};
  }
  const me=JSON.parse(cache.get(String(q.t))||'null');
  if(!me)throw Error('Sesi habis, silakan masuk lagi.');
  if(q.a==='lagu'){
    if(String(q.data).length>7000000)throw Error('Ukuran lagu maksimal 5 MB.');
    const f=DriveApp.createFile(Utilities.newBlob(Utilities.base64Decode(q.data),'audio/mpeg','akatinaja-lagu.mp3'));
    return {id:'drive:'+f.getId()};
  }
  if(q.a==='foto'){
    const f=DriveApp.createFile(Utilities.newBlob(Utilities.base64Decode(q.data),'image/jpeg','akatinaja.jpg'));
    f.setSharing(DriveApp.Access.ANYONE_WITH_LINK,DriveApp.Permission.VIEW);
    return {url:'https://drive.google.com/thumbnail?id='+f.getId()+'&sz=w1200'};
  }
  const semua=rows('Undangan');
  if(!me.admin&&!rows('Member').some(r=>String(r[0])===me.u))throw Error('Sesi habis, akun tidak aktif.');
  // admin boleh semua undangan, member hanya miliknya
  const punya=slug=>{const i=semua.findIndex(r=>r[0]===slug&&(me.admin||String(r[1])===me.u));if(i<0)throw Error('Undangan tidak ditemukan.');return i};
  // Slot: 1 slot = 1 undangan. Menghapus undangan tidak mengembalikan slot
  const angka=(x,d)=>x===''||x==null?d:Number(x);
  const kuota=u=>{const m=rows('Member'),i=m.findIndex(r=>String(r[0])===u),r=m[i]||[];return {i,slot:angka(r[3],1),pakai:Math.max(angka(r[4],0),semua.filter(x=>String(x[1])===u).length)}};
  if(q.a==='list')return {kuota:me.admin?null:kuota(me.u),list:semua.filter(r=>me.admin||String(r[1])===me.u).map(r=>Object.assign(JSON.parse(r[2]),{slug:r[0],owner:String(r[1])}))};
  if(q.a==='save'){
    let slug=q.slug;
    if(slug)sh('Undangan').getRange(punya(slug)+1,3).setValue(txt(JSON.stringify(q.d)));
    else{
      if(!me.admin){
        const k=kuota(me.u);
        if(k.pakai>=k.slot)throw Error('Slot undangan habis. Hubungi admin untuk menambah slot.');
        sh('Member').getRange(k.i+1,5).setValue(txt(k.pakai+1));
      }
      slug=(q.d.pria+'-'+q.d.wanita).toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,40)+'-'+Utilities.getUuid().slice(0,4);
      add('Undangan',[slug,me.u,JSON.stringify(q.d)]);
    }
    return {slug};
  }
  if(q.a==='delInv'){
    const pemilik=String(semua[punya(q.slug)][1]),k=kuota(pemilik);
    if(k.i>=0)sh('Member').getRange(k.i+1,5).setValue(txt(k.pakai));
    sh('Undangan').deleteRow(punya(q.slug)+1);del('Ucapan',0,q.slug);return {ok:1}}
  if(q.a==='delWish'){
    punya(q.slug);
    const i=rows('Ucapan').findIndex(r=>r[0]===q.slug&&String(r[1])===q.id);
    if(i>=0)sh('Ucapan').deleteRow(i+1);
    return {ok:1};
  }
  if(me.admin){
    if(q.a==='setContoh'){sh('Contoh').getRange(1,1).setValue(txt(JSON.stringify(q.g)));return {ok:1}}
    if(q.a==='setToko'){sh('Contoh').getRange(1,2).setValue(txt(JSON.stringify(q.s)));return {ok:1}}
    if(q.a==='members')return {members:rows('Member').map(r=>({u:String(r[0]),n:String(r[1]),slot:angka(r[3],1),pakai:Math.max(angka(r[4],0),semua.filter(x=>String(x[1])===String(r[0])).length)}))};
    if(q.a==='addMember'){
      if(!/^\w{3,20}$/.test(q.u)||!q.n||String(q.p).length<6)throw Error('Isi nama, username (3-20 huruf/angka), sandi min. 6.');
      if(q.u===ADMIN_USER||rows('Member').some(r=>String(r[0])===q.u))throw Error('Username sudah dipakai.');
      add('Member',[q.u,q.n,hash(q.u+':'+q.p),Math.max(0,parseInt(q.slot)||1),0]);return {ok:1};
    }
    if(q.a==='setSlot'){
      const k=kuota(String(q.u));
      if(k.i<0)throw Error('Member tidak ditemukan.');
      sh('Member').getRange(k.i+1,4).setValue(txt(Math.max(0,parseInt(q.slot)||0)));return {ok:1};
    }
    if(q.a==='resetPass'){
      const i=rows('Member').findIndex(r=>String(r[0])===q.u);
      if(i<0||String(q.p).length<6)throw Error('Sandi minimal 6 karakter.');
      sh('Member').getRange(i+1,3).setValue(txt(hash(q.u+':'+q.p)));return {ok:1};
    }
    if(q.a==='delMember'){
      semua.filter(r=>String(r[1])===q.u).forEach(r=>del('Ucapan',0,r[0]));
      del('Member',0,q.u);del('Undangan',1,q.u);return {ok:1};
    }
  }
  throw Error('Perintah tidak dikenal.');
}
