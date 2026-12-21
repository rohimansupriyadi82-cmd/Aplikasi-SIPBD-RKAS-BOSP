/* ===== ANALISIS RKAS x RAPOR PBD -> DRAF RKAS TAHUN BERIKUTNYA ===== */
(function(){
/* nama kegiatan ARKAS (kolom J rapor) -> kode kegiatan yang namanya sepadan */
const PETA=[[/penyusunan kurikulum/i,'02.03.01'],[/pengembangan kegiatan literasi dan numerasi/i,'03.03.02'],[/diluar kepramukaan/i,'03.03.07'],[/lomba/i,'03.03.19'],[/buku\/koleksi perpustakaan \(selain|buku nonteks/i,'05.02.02'],[/buku pengayaan dan referensi/i,'05.02.05'],[/memperkuat literasi/i,'04.06.14'],[/sekolah sehat/i,'03.05.02']];
/* kata pada uraian belanja yang menunjukkan belanja itu menyasar akar masalah */
const TOPIK={
 'D.1.5':{d:/bahasa sunda|basa sunda|bahasa daerah|aksara sunda/i,p:null},
 'D.2.2':{d:/refleksi|supervisi|kelompok belajar|kombel|komunitas belajar/i,p:/peningkatan kompetensi|narasumber|workshop|pelatihan/i},
 'A.3.13':{d:/\buks\b|p3k|obat|betadine|paracetamol|antangin|minyak angin|cuci tangan|kesehatan/i,p:/sabun|sampah|pembersih|sapu|kain pel|jasmani|olahraga|bola|raket/i},
 'A.1.2':{d:/sastra|cerita|dongeng|novel|puisi|fiksi|bacaan|nonteks|literasi/i,p:/bahasa indonesia|pengayaan|referensi/i},
 'A.2.2':{d:/aljabar|numerasi/i,p:/matematika|timbangan|alat ukur/i}};
/* usulan belanja; harga mengikuti daftar harga & SBU yang sudah ada di aplikasi */
const USUL=[
 {t:'D.1.5',id:'bd1',u:'Fotokopi bahan ajar muatan bahasa daerah (Basa Sunda)',kp:'02.03.01',kom:'G',kr:'5.1.02.01.01.0026',s:'Lembar',h:300,q:p=>p.murid*4,b:'Juli'},
 {t:'D.1.5',id:'bd2',u:'Piala lomba berbahasa Sunda (pasanggiri)',kp:'03.03.19',kom:'G',kr:'5.1.02.01.01.0035',s:'Set',h:150000,q:()=>3,b:'Oktober'},
 {t:'D.2.2',id:'rf1',u:'Konsumsi (snack) kelompok belajar dan refleksi pembelajaran guru',kp:'',kom:'T',kr:'5.1.02.01.01.0052',s:'Orang/Kali',h:15000,q:p=>p.guru*p.temu,b:'Per triwulan'},
 {t:'D.2.2',id:'rf2',u:'Fotokopi lembar refleksi dan instrumen supervisi pembelajaran',kp:'',kom:'T',kr:'5.1.02.01.01.0026',s:'Lembar',h:300,q:p=>p.guru*p.temu*5,b:'Per triwulan'},
 {t:'D.2.2',id:'rf3',u:'Honorarium narasumber pelatihan pembelajaran mendalam',kp:'',kom:'T',kr:'5.1.02.02.01.0003',s:'Orang/Jam',h:300000,q:()=>4,b:'Juli'},
 {t:'A.1.2',id:'lt1',u:'Buku cerita dan sastra anak untuk perpustakaan dan sudut baca',kp:'05.02.05',kom:'B',kr:'5.1.02.01.01.0024',s:'Pcs',h:65000,q:p=>p.buku,b:'April'},
 {t:'A.1.2',id:'lt2',u:'Fotokopi lembar kegiatan literasi teks sastra',kp:'03.03.02',kom:'G',kr:'5.1.02.01.01.0026',s:'Lembar',h:300,q:p=>p.murid*5,b:'Juli'},
 {t:'A.2.2',id:'nm1',u:'Karton manila untuk media ajar numerasi dan aljabar',kp:'03.03.02',kom:'G',kr:'5.1.02.01.01.0025',s:'Lembar',h:3000,q:()=>100,b:'Juli'},
 {t:'A.2.2',id:'nm2',u:'Fotokopi lembar kerja numerasi (pola dan aljabar)',kp:'03.03.02',kom:'G',kr:'5.1.02.01.01.0026',s:'Lembar',h:300,q:p=>p.murid*5,b:'Juli'},
 {t:'A.2.2',id:'nm3',u:'Honorarium narasumber peningkatan kompetensi guru bidang numerasi',kp:'',kom:'T',kr:'5.1.02.02.01.0003',s:'Orang/Jam',h:300000,q:()=>4,b:'April'}];
const komU=k=>({G:KG,T:KT,B:KB}[k]);
const topik=r=>(String(r.ak).match(/[A-E]\.\d+\.\d+/)||[''])[0];
const nil=x=>(+x.jml||0)*(+x.harga||0);
const cfg=()=>{S.anr=Object.assign({guru:10,temu:8,murid:0,buku:40,off:{},q:{},src:''},S.anr||{});if(!S.anr.murid)S.anr.murid=+S.sch.murid||200;return S.anr};
const taBaru=()=>(+S.sch.ta||+S.th||2026)+1;
const namaKode=c=>(S.prgNm||{})[c]||PKN[c]||c;
function arNames(r){return String(r.ar||'').split(/\r?\n/).filter(l=>/^\s*[-•]/.test(l)).map(l=>l.replace(/^\s*[-•]\s*/,'').trim())}
function analisis(){return (S.rekP||[]).map((r,no)=>{const t=topik(r),T0=TOPIK[t]||{},codes=new Set();
 arNames(r).forEach(n=>PETA.forEach(([re,c])=>{if(re.test(n))codes.add(c)}));
 const langsung=[],dukung=[];
 S.ark.forEach(x=>{if(!x.uraian)return;const c=progOf(x).kp,u=x.uraian,dk=T0.d&&T0.d.test(u),pk=T0.p&&T0.p.test(u);
  if(dk)langsung.push(x);else if(pk||codes.has(c))dukung.push(x)});
 const a=langsung.reduce((s,x)=>s+nil(x),0),b=dukung.reduce((s,x)=>s+nil(x),0);
 return{no:no+1,r,t,codes:[...codes],langsung,dukung,a,b,st:a>0?'Sudah didukung':b>0?'Baru sebagian':'Belum ada'}})}
/* usulan hanya untuk akar masalah yang ada di rapor */
function usulan(A){const c=cfg();return USUL.map(u=>{const rows=A.filter(a=>a.t==u.t);if(!rows.length)return null;
 const sudah=rows.every(a=>a.a>0),q=c.q[u.id]!=null?c.q[u.id]:Math.max(0,Math.round(u.q(c))),on=c.off[u.id]!=null?!c.off[u.id]:!sudah;
 return{...u,q,on,no:rows.map(a=>a.no),jml:q*u.h,sudah}}).filter(Boolean)}
const bolehSumber=(x,A)=>nil(x)>0&&x.kom!=KH&&x.kom!=KB&&x.kom!=KO&&!A.some(a=>a.langsung.includes(x)||a.dukung.includes(x));
function susun(){const c=cfg(),A=analisis(),U=usulan(A).filter(u=>u.on&&u.q>0),draf=S.ark.map(x=>({...x,tw:x.tw?x.tw.slice():undefined})),tambah=U.reduce((s,u)=>s+u.jml,0);
 const cand=S.ark.map((x,i)=>({x,i})).filter(o=>bolehSumber(o.x,A)).sort((p,q)=>nil(q.x)-nil(p.x));
 const pilih=cand.find(o=>String(o.i)===String(c.src));const urut=pilih?[pilih,...cand.filter(o=>o!==pilih)]:cand;
 /* geser: kurangi belanja sumber sampai cukup, total tidak boleh melebihi pagu */
 const P=+S.pagu||tot(),geser=[];let perlu=Math.max(0,tot()+tambah-P);
 for(const o of urut){if(perlu<=0)break;const d=draf[o.i],h=+d.harga,v=+d.jml,lama=v*h;
  if(v==1){const k=Math.min(perlu,h);d.harga=h-k}else d.jml=Math.max(0,v-Math.ceil(perlu/h));
  const k=lama-d.jml*d.harga;if(k>0){geser.push({u:d.uraian,lama,baru:lama-k});perlu-=k}}
 U.forEach(u=>{const x={std:STD[{'02':1,'03':2,'04':7,'05':4,'06':6,'07':5,'08':3}[u.kp.slice(0,2)]??7],kom:komU(u.kom),keg:u.kp?namaKode(u.kp):'Kelompok belajar, refleksi, dan pelatihan guru',uraian:u.u,nb:'',kr:u.kr,kp:u.kp,idb:'',ket:'Usulan dari Rapor PBD (prioritas '+u.no.join(', ')+')',batas:0,bulan:u.b,jml:u.q,sat:u.s,harga:u.h,sd:'BOS Reguler'};
  if(u.b=='Per triwulan'){const v=u.q*u.h,p=Math.floor(v/4);x.tw=[p,p,p,v-3*p]}draf.push(x)});
 const bersih=draf.filter(x=>nil(x)>0);
 return{A,U,draf:bersih,geser,tambah,kurang:perlu,cand,P,total:bersih.reduce((s,x)=>s+nil(x),0)}}
/* jalankan fungsi aplikasi terhadap draf tanpa mengubah data asli */
function denganDraf(d,fn){const a=S.ark,t=S.sch.ta;try{S.ark=d;S.sch.ta=String(taBaru());return fn()}finally{S.ark=a;S.sch.ta=t}}
const badge=s=>`<b style="color:${s=='Sudah didukung'?'#0a6b30':s=='Baru sebagian'?'#9a6700':'#b00'}">${s}</b>`;
const daftar=l=>l.length?l.slice(0,4).map(x=>e(x.uraian)).join(', ')+(l.length>4?` (+${l.length-4} lagi)`:''):'-';
R.anr=function(){const c=cfg(),siapR=(S.rekP||[]).length>0,siapK=S.ark.length>0;
 const atas=`<h2>Analisis RKAS × Rapor PBD</h2><div class="sub">Mencocokkan RKAS dengan rekomendasi prioritas rapor, lalu menyusun draf RKAS ${taBaru()}. Data RKAS asli tidak diubah.</div>
 <div class="card"><div class="ck ${siapR?'y':''}"><u>${siapR?'✓':'!'}</u>1. Rapor PBD ${siapR?`terbaca (${S.rekP.length} rekomendasi prioritas, tahun ${e(S.th)})`:'belum diunggah'}</div><div class="ck ${siapK?'y':''}"><u>${siapK?'✓':'!'}</u>2. RKAS ${siapK?`terbaca (${S.ark.length} baris, ${rp(tot())})`:'belum diimpor'}</div>
 <button class="p" data-a="anrrap">📊 ${siapR?'Ganti':'Unggah'} file Rapor (.xlsx)</button> <button class="g" data-a="impdf">📄 Import PDF RKAS</button>${S.arkAsli?' <button class="g" data-a="anrbalik">↩ Kembalikan RKAS sebelumnya</button>':''}</div>`;
 if(!siapR||!siapK)return atas;
 const h=susun(),A=h.A,U=usulan(A),n=s=>A.filter(a=>a.st==s).length,cek=denganDraf(h.draf,()=>cekRkas().filter(x=>!x[1]).map(x=>x[0]));
 const inp=(k,l)=>`<label>${l}<input type="number" min="0" data-anr="${k}" value="${c[k]}"></label>`;
 return atas+`<div class="g3"><div class="card"><small>Sudah didukung</small><h2>${n('Sudah didukung')}</h2></div><div class="card"><small>Baru sebagian</small><h2>${n('Baru sebagian')}</h2></div><div class="card"><small>Belum ada</small><h2>${n('Belum ada')}</h2></div></div>
 <div class="card"><b>A. Kesesuaian RKAS dengan prioritas rapor</b>${tb(['No','Indikator','Akar masalah','Status','Belanja langsung','Belanja pendukung'],A.map(a=>`<tr><td>${a.no}</td><td>${e(a.r.in)}<br><small>${e(a.r.c.split(' (')[0])} · skor ${a.r.s??'-'}</small></td><td>${e(a.r.ak)}</td><td>${badge(a.st)}</td><td>${rp(a.a)}<br><small>${daftar(a.langsung)}</small></td><td>${rp(a.b)}<br><small>${daftar(a.dukung)}</small></td></tr>`))}<p class="sub">Satu belanja dapat mendukung beberapa prioritas, jadi kolom rupiah tidak untuk dijumlahkan.</p></div>
 <div class="card"><b>B. Usulan tambahan (centang dan ubah volume sesuai kebutuhan)</b><div class="g3">${inp('guru','Jumlah guru')}${inp('murid','Jumlah murid')}${inp('temu','Pertemuan refleksi per tahun')}${inp('buku','Jumlah buku sastra/cerita')}</div>${tb(['Pakai','Untuk prioritas','Uraian','Volume','Satuan','Tarif','Jumlah'],U.map(u=>`<tr><td><input type="checkbox" data-anron="${u.id}" ${u.on?'checked':''}></td><td>${u.no.join(', ')}</td><td>${e(u.u)}${u.kp?`<br><small>${u.kp} ${e(namaKode(u.kp))}</small>`:'<br><small>Kode kegiatan: tentukan di ARKAS</small>'}</td><td><input type="number" min="0" style="width:90px" data-anrq="${u.id}" value="${u.q}"></td><td>${e(u.s)}</td><td>${rp(u.h)}</td><td>${rp(u.jml)}</td></tr>`))}</div>
 <div class="card"><b>C. Sumber pergeseran dana</b><p class="sub">Tambahan ${rp(h.tambah)} diambil dari belanja yang tidak terkait prioritas (di luar honor, buku, serta daya dan jasa) agar total tidak melebihi pagu ${rp(h.P)}.</p><label>Kurangi lebih dulu dari<select data-anr="src">${h.cand.map(o=>`<option value="${o.i}" ${String(o.i)===String(c.src)?'selected':''}>${e(o.x.uraian)} (${rp(nil(o.x))})</option>`).join('')}</select></label>
 ${h.geser.length?tb(['Belanja dikurangi','Semula','Menjadi'],h.geser.map(g=>`<tr><td>${e(g.u)}</td><td>${rp(g.lama)}</td><td>${rp(g.baru)}</td></tr>`)):'<p>Tidak ada belanja yang perlu dikurangi.</p>'}</div>
 <div class="card"><b>D. Draf RKAS ${taBaru()}</b><p>${h.draf.length} baris · total <b>${rp(h.total)}</b> · pagu sementara ${rp(h.P)} · sisa ${rp(h.P-h.total)}</p>${h.kurang>0?`<div class="msg">Dana sumber tidak cukup, kurang ${rp(h.kurang)}. Kurangi usulan.</div>`:''}${cek.length?`<div class="msg">Perlu diperiksa:<br>${cek.map(e).join('<br>')}</div>`:'<div class="msg ok">✓ Lolos pemeriksaan kepatuhan aplikasi.</div>'}
 <button class="p" data-a="anrxls">📥 Unduh draf + analisis (Excel)</button> <button class="g" data-a="anrpakai">Pakai draf sebagai data ARKAS</button> <button class="g" data-a="anrrkt">Isi Benahi, RKJM, RKT dari rapor</button></div>`};
async function excel(){const h=susun(),wb=new ExcelJS.Workbook();wb.creator='SIPBD';
 const w=wb.addWorksheet('Analisis Rapor',{pageSetup:{paperSize:14,orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0}}),bd={top:{style:'thin'},left:{style:'thin'},right:{style:'thin'},bottom:{style:'thin'}};
 [6,30,38,16,16,44,16,44].forEach((v,i)=>w.getColumn(i+1).width=v);let r=1;
 const judul=t=>{const c=w.getCell(r++,1);c.value=t;c.font={bold:true,size:12}},baris=(v,head)=>{v.forEach((x,i)=>{const c=w.getCell(r,i+1);c.value=x;c.border=bd;c.alignment={wrapText:true,vertical:'top'};c.font={bold:!!head,size:10};if(typeof x=='number'&&x>999)c.numFmt='#,##0'});r++};
 judul('ANALISIS RKAS × RAPOR PBD '+(S.sch.nama||'')+' – dasar penyusunan RKAS '+taBaru());r++;
 baris(['No','Indikator','Akar masalah','Status','Belanja langsung','Uraian langsung','Belanja pendukung','Uraian pendukung'],1);
 h.A.forEach(a=>baris([a.no,a.r.in,a.r.ak,a.st,a.a,a.langsung.map(x=>x.uraian).join('; '),a.b,a.dukung.map(x=>x.uraian).join('; ')]));r++;
 judul('USULAN TAMBAHAN');baris(['No','Uraian','Untuk prioritas','Volume','Satuan','Tarif','Jumlah'],1);h.U.forEach((u,i)=>baris([i+1,u.u,u.no.join(', '),u.q,u.s,u.h,u.jml]));baris(['','Total tambahan','','','','',h.tambah],1);r++;
 judul('PERGESERAN DANA');baris(['No','Belanja dikurangi','Semula','Menjadi'],1);h.geser.forEach((g,i)=>baris([i+1,g.u,g.lama,g.baru]));
 const T=taBaru();denganDraf(h.draf,()=>{const P=+S.pagu||0;twSheet(wb,'Draf RKAS '+T,twDoc(0),0,P);[1,2,3,4].forEach(q=>twSheet(wb,'Triwulan '+TWR[q-1],twDoc(q),q,P))});
 return wb.xlsx.writeBuffer()}
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-a^="anr"]');if(!t)return;const a=t.dataset.a;
 if(a=='anrrap'){const i=document.createElement('input');i.type='file';i.accept='.xlsx,.xls';i.onchange=async()=>{const x=i.files[0];if(!x)return;try{const d=parse(XLSX.read(await x.arrayBuffer()),x.name);if(!d.rekP.length)throw Error('Sheet "2.2 REKOM. PRIORITAS" kosong atau tidak ada.');
   Object.assign(S,{ind:d.ind,rek:d.rek,rekP:d.rekP,th:d.th||S.th});S.sch.nama=S.sch.nama||d.nama;S.sch.npsn=S.sch.npsn||d.npsn;S.pri=[...new Set(d.rekP.map(r=>r.ik))];cfg().off={};S.anr.q={};save();go();toast(`Rapor terbaca: ${d.rekP.length} rekomendasi prioritas.`)}catch(x){toast('Gagal membaca rapor: '+x.message)}};i.click()}
 else if(a=='anrxls')excel().then(b=>dl('Draf-RKAS-'+taBaru()+'-dan-Analisis-Rapor.xlsx',new Blob([b]))).catch(x=>toast('Gagal: '+x.message));
 else if(a=='anrpakai'){const h=susun();if(h.kurang>0)return toast('Total draf melebihi pagu. Kurangi usulan dulu.');if(!confirm(`Ganti data ARKAS dengan draf ${taBaru()} (${h.draf.length} baris)? RKAS sekarang disimpan dan bisa dikembalikan.`))return;
  S.arkAsli={ark:S.ark,ta:S.sch.ta||''};S.ark=h.draf;S.sch.ta=String(taBaru());S.anr.off=Object.fromEntries(USUL.map(u=>[u.id,true]));save();go();toast('Draf dipakai sebagai data ARKAS.')}
 else if(a=='anrbalik'){if(!S.arkAsli||!confirm('Kembalikan RKAS sebelumnya? Perubahan pada draf yang dipakai akan hilang.'))return;S.ark=S.arkAsli.ark;S.sch.ta=S.arkAsli.ta;delete S.arkAsli;S.anr.off={};save();go()}
 else if(a=='anrrkt'){const b=autoBen();autoJm();const k=autoRkt();save();go();toast(b||k?`Ditambahkan: ${b} benahi, ${k} kegiatan RKT.`:'Benahi dan RKT sudah terisi.')}});
document.addEventListener('change',ev=>{const d=ev.target.dataset;if(!d||!(d.anr||d.anron||d.anrq))return;const c=cfg();
 if(d.anr){c[d.anr]=d.anr=='src'?ev.target.value:Math.max(0,Math.round(+ev.target.value||0));if(d.anr!='src')c.q={}}
 else if(d.anron)c.off[d.anron]=!ev.target.checked;else c.q[d.anrq]=Math.max(0,Math.round(+ev.target.value||0));
 const y=scrollY;save();go();setTimeout(()=>scrollTo(0,y),0)});
NAV[2][1].splice(4,0,['anr','🧭','Analisis RKAS × Rapor']);go();
})();
