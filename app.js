const T={id:{ahli:'Bidang Keahlian',porto:'Portofolio',kontak:'Hubungi Saya',peran:'Auditor, praktisi manajemen risiko, widyaiswara, trainer, dan fasilitator.',hubungi:'Hubungi Saya',bagikan:'Bagikan',bisnis:'Kunjungi Bisnis Saya',kirim:'Kirim Pesan',nama:'Nama lengkap',instansi:'Instansi',email:'Email',wa:'Nomor WhatsApp',pesan:'Pesan',ok:'Pesan terkirim. Terima kasih.',gagal:'Pesan belum terkirim. Coba lagi sebentar.',salin:'Tautan disalin',
Pengalaman:'Rekam Jejak',Portofolio:'Portofolio & Inovasi',Publikasi:'Tulisan & Publikasi',Kegiatan:'Kegiatan',Artikel:'Artikel',Sertifikat:'Galeri Sertifikat',cv:'Unduh CV',opsi:['Konsultasi','Pelatihan','Fasilitasi','Kolaborasi'],list:['Audit & Pengawasan Intern','Manajemen Risiko','Pelatihan & Fasilitasi']},
en:{ahli:'Expertise',porto:'Portfolio',kontak:'Contact Me',peran:'Auditor, risk management practitioner, civil service instructor, trainer and facilitator.',hubungi:'Contact Me',bagikan:'Share',bisnis:'Visit My Business',kirim:'Send Message',nama:'Full name',instansi:'Organization',email:'Email',wa:'WhatsApp number',pesan:'Message',ok:'Message sent. Thank you.',gagal:'Not sent. Please try again shortly.',salin:'Link copied',
Pengalaman:'Track Record',Portofolio:'Portfolio & Innovation',Publikasi:'Writing & Publications',Kegiatan:'Activities',Artikel:'Articles',Sertifikat:'Certificates',cv:'Download CV',opsi:['Consulting','Training','Facilitation','Collaboration'],list:['Internal Audit & Oversight','Risk Management','Training & Facilitation']}};
Object.assign(T.id,{beranda:'Beranda',tentang:'Tentang',kompetensi:'Kompetensi',publikasi:'Publikasi',galeri:'Galeri',kontaknav:'Kontak',pil:'Auditor • Manajemen Risiko • Widyaiswara & Fasilitator',tagline:'Membangun tata kelola yang akuntabel, pengawasan intern bernilai tambah, dan kapasitas aparatur melalui audit, manajemen risiko, pelatihan, serta fasilitasi.',karya:'Lihat Karya',butuh:'Jenis kebutuhan',ajakan:'Kirimkan kebutuhan pelatihan, audit, atau fasilitasi Anda.',siang:'Siang',malam:'Malam',desk:['Audit berbasis risiko dan evaluasi akuntabilitas instansi.','Penyusunan register risiko dan rencana mitigasi.','Pengajaran widyaiswara dan pemanduan lokakarya.']});
Object.assign(T.en,{beranda:'Home',tentang:'About',kompetensi:'Expertise',publikasi:'Publications',galeri:'Gallery',kontaknav:'Contact',pil:'Auditor • Risk Management • Instructor & Facilitator',tagline:'Building accountable governance, value-adding internal oversight and public-sector capability through audit, risk management, training and facilitation.',karya:'View Work',butuh:'Type of request',ajakan:'Tell us about your training, audit or facilitation needs.',siang:'Light',malam:'Dark',desk:['Risk-based audit and accountability review.','Risk registers and mitigation plans.','Instruction and workshop facilitation.']});
const labelTema=()=>$('#tema').textContent=root.dataset.tema==='siang'?'☾ '+T[L].malam:'☀ '+T[L].siang;
const $=s=>document.querySelector(s),root=document.documentElement;
const simpan=(k,v)=>{try{localStorage[k]=v}catch(e){}},ambil=k=>{try{return localStorage[k]}catch(e){}};
let L=ambil('bahasa')||'id',data={};try{data=JSON.parse(ambil('data')||'{}')}catch(e){}
const el=(tag,teks,induk)=>{const n=document.createElement(tag);n.textContent=teks||'';induk.append(n);return n};
const aman=u=>/^https:\/\//.test(u||'');
function render(){const t=T[L];root.lang=L;$('#bahasa').textContent=L==='id'?'EN':'ID';
 document.querySelectorAll('[data-t]').forEach(n=>n.textContent=t[n.dataset.t]);
 document.querySelectorAll('[data-p]').forEach(n=>n.placeholder=t[n.dataset.p]);
 const a=$('#daftarAhli');a.textContent='';t.list.forEach((x,i)=>{const k=el('div','',a);k.className='kartu';el('b','0'+(i+1),k).className='ikon';el('h3',x,k);el('p',t.desk[i],k)});
 const s=$('#kebutuhan');s.textContent='';t.opsi.forEach((x,i)=>el('option',x,s).value=T.id.opsi[i]);
 const K=$('#konten');K.textContent='';
 ['Pengalaman','Portofolio','Publikasi','Kegiatan','Artikel','Sertifikat'].forEach(nm=>{const rows=data[nm]||[];if(!rows.length)return;
  const sec=el('section','',K);sec.id=nm;el('h2',t[nm],sec);const g=el('div','',sec);g.className='grid';
  rows.forEach(r=>{const f=x=>r[x+'_'+L]||r[x+'_id']||'';const k=el('article','',g);k.className='kartu';
   if(r.kategori||r.jenis)el('span',r.kategori||r.jenis,k).className='chip';el('h3',f('judul')||f('peran'),k);el('small',[r.instansi,r.penerbit,r.tahun,r.mulai,r.selesai,r.tanggal].filter(Boolean).join(' · '),k);
   el('p',f('ringkasan')||f('uraian'),k);
   if(nm==='Artikel')el('a','→',k).href='baca.html?artikel='+encodeURIComponent(r.id);
   if(aman(r.berkas)){const m=r.berkas.match(/drive\.google\.com\/file\/d\/([\w-]+)/);if(m){const i=el('img','',k);i.loading='lazy';i.alt=f('judul');i.style.width='100%';i.src='https://drive.google.com/thumbnail?id='+m[1]+'&sz=w600'}el('a','↗',k).href=r.berkas}if(aman(r.tautan))el('a','↗ Link',k).href=r.tautan})});
 const p=data.pengaturan||{};
 document.querySelectorAll('#nav a[href^="#"]').forEach(n=>{const id=n.getAttribute('href').slice(1);n.hidden=!!id&&!document.getElementById(id)});
 const w=$('#chatwa');w.hidden=!p.whatsapp;if(p.whatsapp)w.href='https://wa.me/'+p.whatsapp.replace(/\D/g,'').replace(/^0/,'62');labelTema();$('#bisnis').hidden=!aman(p.tautan_bisnis);if(aman(p.tautan_bisnis))$('#bisnis a').href=p.tautan_bisnis;
 const so=$('#sosial');so.textContent='';['instagram','facebook','tiktok','linkedin','threads','telegram'].forEach(n=>{if(aman(p[n]))el('a',n,so).href=p[n]});
 if(p.whatsapp)el('a','WhatsApp',so).href='https://wa.me/'+p.whatsapp.replace(/\D/g,'').replace(/^0/,'62')}
$('#bahasa').onclick=()=>{L=L==='id'?'en':'id';simpan('bahasa',L);render()};
root.dataset.tema=ambil('tema')||(matchMedia('(prefers-color-scheme: light)').matches?'siang':'malam');
$('#tema').onclick=()=>{root.dataset.tema=root.dataset.tema==='siang'?'malam':'siang';simpan('tema',root.dataset.tema);labelTema()};
const tutup=o=>{$('#nav').classList.toggle('buka',o);$('#menu').setAttribute('aria-expanded',o)};
$('#menu').onclick=()=>tutup(!$('#nav').classList.contains('buka'));$('#nav').onclick=()=>tutup(false);
$('#bagikan').onclick=()=>{const u=location.href.split('#')[0];if(navigator.share)navigator.share({title:document.title,url:u}).catch(()=>{});else navigator.clipboard.writeText(u).then(()=>alert(T[L].salin))};
$('form').onsubmit=async e=>{e.preventDefault();const f=e.target,b=f.querySelector('button');b.disabled=true;$('#status').textContent='…';
 try{const r=await(await fetch(GAS_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'kontak',data:Object.fromEntries(new FormData(f))})})).json();if(!r.ok)throw 0;f.reset();$('#status').textContent=T[L].ok}
 catch(x){$('#status').textContent=T[L].gagal}b.disabled=false};
render();
if(GAS_URL)fetch(GAS_URL).then(r=>r.json()).then(r=>{if(r.ok){const s=JSON.stringify(r.data);if(s!==JSON.stringify(data)){data=r.data;simpan('data',s);render()}}}).catch(()=>{});

if(GAS_URL&&!sessionStorage.hit){sessionStorage.hit=1;fetch(GAS_URL,{method:'POST',body:JSON.stringify({action:'hit',data:{halaman:'beranda'}})}).catch(()=>{})}
