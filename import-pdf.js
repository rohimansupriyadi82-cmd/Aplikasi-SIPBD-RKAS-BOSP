/* ===== IMPOR PDF: Kertas Kerja RKAS per Triwulan (ARKAS) ===== */
let PDFHASIL=null;
const PDFSTD={'01':0,'02':1,'03':2,'04':7,'05':4,'06':6,'07':5,'08':3};
function pdfKom(kp){const s=kp.slice(0,2),u=kp.slice(0,5);
 const m={'03.01':KN,'05.02':KB,'05.08':KP,'05.09':KM,'07.12':KH,'08.04':KA,'06.07':KO,'04.06':KT,'07.11':KK,'02.03':KG,'03.02':KG,'03.03':KG};
 return m[u]||(s=='08'?KA:s=='04'?KT:s=='02'||s=='03'?KG:KD)}
const pdfNum=s=>/^-?\d{1,3}(\.\d{3})*(,\d+)?$|^-?\d+(,\d+)?$/.test(s)?+s.replace(/\./g,'').replace(',','.'):NaN;
/* halaman -> daftar baris teks (atas ke bawah) */
async function pdfBaca(data){
 if(!window.pdfjsLib)throw new Error('Pembaca PDF tidak termuat.');
 const doc=await pdfjsLib.getDocument({data,isEvalSupported:false}).promise,pages=[];
 for(let n=1;n<=doc.numPages;n++){const p=await doc.getPage(n),w=p.view[2]-p.view[0],k=935.25/w,t=await p.getTextContent();
  const it=t.items.filter(i=>i.str.trim()).map(i=>({s:i.str.trim(),x:i.transform[4]*k,c:(i.transform[4]+i.width/2)*k,y:i.transform[5]}));
  it.sort((a,b)=>b.y-a.y||a.x-b.x);const L=[];it.forEach(i=>{const l=L[L.length-1];if(l&&Math.abs(l.y-i.y)<3)l.it.push(i);else L.push({y:i.y,it:[i]})});
  L.forEach(l=>{l.it.sort((a,b)=>a.x-b.x);l.txt=l.it.map(i=>i.s).join(' ')});pages.push(L)}
 return pages}
function pdfUrai(pages){
 const all=pages.flat(),find=re=>{for(const l of all){const m=l.txt.match(re);if(m)return m}return null};
 if(!all.length)throw new Error('PDF tidak berisi teks (hasil scan/foto). Gunakan PDF asli hasil cetak dari ARKAS.');
 if(!find(/PER TRIWULAN/i))throw new Error('Bukan Kertas Kerja RKAS per Triwulan dari ARKAS.');
 const recs=[];let cur=null,on=false,jmlDok=null;
 for(const L of pages){cur=null;
  for(const l of L){
   if(!on){if(l.it.some(i=>i.x<400&&/BELANJA/.test(i.s)&&/^B\./.test(i.s)))on=true;continue}
   const first=l.it[0];
   if(first.x<62&&/^\d+\./.test(first.s)){cur={no:parseInt(first.s,10),it:[]};recs.push(cur);const r=first.s.replace(/^\d+\.\s*/,'');l.it.slice(1).forEach(i=>cur.it.push(i));if(r)cur.it.push({...first,s:r,x:152});continue}
   const j=l.it.find(i=>i.s=='Jumlah'&&i.x>200&&i.x<600);
   if(j){const a=l.it.filter(i=>i.c>596).map(i=>pdfNum(i.s));if(a.length==5&&a.every(v=>!isNaN(v))){jmlDok=a;on=false;cur=null;continue}}
   if(/^(NPSN\s*:|Kertas Kerja|No\.$|Urut\b|Kode\b|Rekening\b|Triwulan$)/.test(l.txt)||l.it.some(i=>/^(Rincian Perhitungan|Uraian|Tarif Harga)$/.test(i.s))){cur=null;continue}
   if(cur)l.it.forEach(i=>cur.it.push(i));
  }}
 if(!recs.length)throw new Error('Tabel belanja tidak ditemukan di PDF ini.');
 const rows=[],nama={},warn=[];let head=[];
 recs.forEach(r=>{const col=(a,b)=>r.it.filter(i=>i.x>=a&&i.x<b);
  const code=col(62,166),ur=col(166,462).map(i=>i.s).join(' ').replace(/\s+/g,' ').trim();
  const rk=code.filter(i=>i.x<118).map(i=>i.s).join(''),pg=code.filter(i=>i.x>=118).sort((a,b)=>a.x-b.x).map(i=>i.s).join('').replace(/\.$/,'');
  const num=(a,b)=>{const t=r.it.find(i=>i.c>=a&&i.c<b&&i.x>=540&&!isNaN(pdfNum(i.s)));return t?pdfNum(t.s):NaN};
  const jml=num(596,667),tw=[num(667,726),num(726,786),num(786,845),num(845,915)];
  if(isNaN(jml)||tw.some(isNaN)){warn.push(`No. ${r.no}: angka tidak terbaca (${ur.slice(0,60)}).`);return}
  if(Math.abs(tw.reduce((a,b)=>a+b,0)-jml)>=1)warn.push(`No. ${r.no}: jumlah triwulan tidak sama dengan jumlah baris.`);
  if(!/^5\./.test(rk)){if(pg)nama[pg]=ur;head.push({no:r.no,kp:pg,jml,nama:ur});return}
  const vol=pdfNum(col(462,505).map(i=>i.s).join('')),sat=col(505,543).map(i=>i.s).join(' ').replace(/\s*\/\s*/g,'/').replace(/(\/\w) (\w+)$/,'$1$2'),harga=pdfNum(r.it.filter(i=>i.x>=543&&i.c<596).map(i=>i.s).join(''));
  if(!/^\d\d\.\d\d\.\d\d$/.test(pg))warn.push(`No. ${r.no}: kode program tidak lengkap (${pg||'kosong'}).`);
  let v=vol,h=harga;if(!(v>0)||!(h>=0)||Math.abs(v*h-jml)>=1){warn.push(`No. ${r.no}: volume × tarif tidak sama dengan jumlah; dipakai 1 × jumlah.`);v=1;h=jml}
  rows.push({no:r.no,kr:rk,kp:pg,uraian:ur,vol:v,sat,harga:h,jml,tw})});
 const total=rows.reduce((a,x)=>a+x.jml,0),twT=[0,1,2,3].map(k=>rows.reduce((a,x)=>a+x.tw[k],0));
 head.forEach(h=>{const s=rows.filter(x=>x.kp==h.kp||x.kp.startsWith(h.kp+'.')).reduce((a,x)=>a+x.jml,0);if(Math.abs(s-h.jml)>=1)warn.push(`No. ${h.no} (${h.nama.slice(0,50)}): subtotal PDF ${twFmt(h.jml)}, hasil baca ${twFmt(s)}.`)});
 for(let i=1;i<recs.length;i++)if(recs[i].no!=recs[i-1].no+1)warn.push(`Nomor urut meloncat dari ${recs[i-1].no} ke ${recs[i].no}.`);
 if(!jmlDok)warn.push('Baris "Jumlah" di akhir tabel tidak ditemukan.');
 else if(Math.abs(jmlDok[0]-total)>=1||twT.some((v,k)=>Math.abs(v-jmlDok[k+1])>=1))warn.push(`Total hasil baca (${twFmt(total)}) berbeda dari total PDF (${twFmt(jmlDok[0])}).`);
 const pen=find(/Total Penerimaan\D*([\d.]+)/),ta=find(/TAHUN ANGGARAN\s*:\s*(\d{4})/),np=find(/NPSN\s*:\s*(\d{8})/),ns=find(/Nama Sekolah\s*:\s*(.+?)\s+Halaman/);
 return{rows,nama,warn,total,tw:twT,pagu:pen?pdfNum(pen[1]):0,ta:ta?ta[1]:'',npsn:np?np[1]:'',sekolah:ns?ns[1]:''}}
function pdfKeArk(o){return o.rows.map(r=>{const q=r.tw.map((v,k)=>v>0?k:-1).filter(k=>k>=0),kom=pdfKom(r.kp),multi=q.length>1;
 const x={std:STD[PDFSTD[r.kp.slice(0,2)]??6],kom,keg:o.nama[r.kp]||'',uraian:r.uraian,nb:'',kr:r.kr,kp:r.kp,idb:'',ket:'Impor PDF ARKAS',batas:0,bulan:multi?'Per triwulan':BL[(q[0]||0)*3],jml:r.vol,sat:r.sat,harga:r.harga,sd:'BOS Reguler'};
 if(multi)x.tw=r.tw.slice();return x})}
function pdfTerapkan(ganti){const o=PDFHASIL;if(!o)return;
 if(ganti&&S.ark.length&&!confirm(`Ganti ${S.ark.length} baris ARKAS yang ada dengan ${o.rows.length} baris dari PDF? Data lama terhapus.`))return;
 const baru=pdfKeArk(o);S.ark=ganti?baru:S.ark.concat(baru);
 S.prgNm=Object.assign(ganti?{}:S.prgNm||{},o.nama);
 if(ganti&&o.pagu>0){norm();S.rk.pagMan=o.pagu;syncPagu()}
 if(o.ta)S.sch.ta=o.ta;if(!S.sch.npsn&&o.npsn)S.sch.npsn=o.npsn;if(!S.sch.nama&&o.sekolah)S.sch.nama=o.sekolah;
 PDFHASIL=null;save();$('#m').hidden=true;go();toast(`${baru.length} baris RKAS berhasil diimpor, total ${rp(o.total)}.`)}
function pdfRingkas(o,file){const m=$('#m'),w=o.warn;
 m.innerHTML=`<div class="card"><h3>Hasil baca PDF</h3><p class="sub">${e(file)}${o.ta?' · TA '+e(o.ta):''}</p>${tb(['Uraian','Nilai'],[['Baris belanja',o.rows.length],['Total belanja',rp(o.total)],['Total penerimaan',rp(o.pagu)],...o.tw.map((v,k)=>['Triwulan '+TWR[k],rp(v)])].map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`))}
 ${w.length?`<div class="msg">⚠️ ${w.length} hal perlu diperiksa:<br>${w.slice(0,12).map(e).join('<br>')}${w.length>12?'<br>…':''}</div>`:'<div class="msg ok">✓ Total, subtotal, dan triwulan cocok dengan PDF.</div>'}
 <div class="r"><button type="button" class="g" data-a="x">Batal</button><button type="button" class="g" data-a="pdfadd">Tambahkan ke data lama</button><button type="button" class="p" data-a="pdfrep">Ganti data ARKAS</button></div></div>`;m.hidden=false}
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-a="impdf"],[data-a="pdfadd"],[data-a="pdfrep"]');if(!t)return;const a=t.dataset.a;
 if(a!='impdf')return pdfTerapkan(a=='pdfrep');
 const i=document.createElement('input');i.type='file';i.accept='.pdf,application/pdf';i.onchange=async()=>{const f=i.files[0];if(!f)return;toast('Membaca PDF…');
  try{PDFHASIL=pdfUrai(await pdfBaca(new Uint8Array(await f.arrayBuffer())));pdfRingkas(PDFHASIL,f.name)}catch(x){toast('Gagal membaca PDF: '+(x&&x.message||x))}};i.click()});
