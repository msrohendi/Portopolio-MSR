const T={id:{ahli:'Bidang Keahlian',porto:'Portofolio',kontak:'Hubungi Saya',peran:'Auditor, praktisi manajemen risiko, widyaiswara, trainer, dan fasilitator.',hubungi:'Hubungi Saya',bagikan:'Bagikan',bisnis:'Kunjungi Bisnis Saya',kirim:'Kirim Pesan',nama:'Nama lengkap',instansi:'Instansi',email:'Email',wa:'Nomor WhatsApp',pesan:'Pesan',ok:'Pesan terkirim. Terima kasih.',gagal:'Pesan belum terkirim. Coba lagi sebentar.',salin:'Tautan disalin',
Pengalaman:'Rekam Jejak',Portofolio:'Portofolio & Inovasi',Publikasi:'Tulisan & Publikasi',Kegiatan:'Kegiatan',Artikel:'Artikel',Sertifikat:'Galeri Sertifikat',cv:'Unduh CV',opsi:['Konsultasi','Pelatihan','Fasilitasi','Kolaborasi'],list:['Audit & Pengawasan Intern','Manajemen Risiko','Pelatihan & Fasilitasi']},
en:{ahli:'Expertise',porto:'Portfolio',kontak:'Contact Me',peran:'Auditor, risk management practitioner, civil service instructor, trainer and facilitator.',hubungi:'Contact Me',bagikan:'Share',bisnis:'Visit My Business',kirim:'Send Message',nama:'Full name',instansi:'Organization',email:'Email',wa:'WhatsApp number',pesan:'Message',ok:'Message sent. Thank you.',gagal:'Not sent. Please try again shortly.',salin:'Link copied',
Pengalaman:'Track Record',Portofolio:'Portfolio & Innovation',Publikasi:'Writing & Publications',Kegiatan:'Activities',Artikel:'Articles',Sertifikat:'Certificates',cv:'Download CV',opsi:['Consulting','Training','Facilitation','Collaboration'],list:['Internal Audit & Oversight','Risk Management','Training & Facilitation']}};
Object.assign(T.id,{beranda:'Beranda',tentang:'Tentang',kompetensi:'Kompetensi',publikasi:'Publikasi',galeri:'Galeri',kontaknav:'Kontak',pil:'Auditor • Manajemen Risiko • Widyaiswara & Fasilitator',tagline:'Membangun tata kelola yang akuntabel, pengawasan intern bernilai tambah, dan kapasitas aparatur melalui audit, manajemen risiko, pelatihan, serta fasilitasi.',karya:'Lihat Karya',butuh:'Jenis kebutuhan',ajakan:'Kirimkan kebutuhan pelatihan, audit, atau fasilitasi Anda.',siang:'Siang',malam:'Malam',desk:['Audit berbasis risiko dan evaluasi akuntabilitas instansi.','Penyusunan register risiko dan rencana mitigasi.','Pengajaran widyaiswara dan pemanduan lokakarya.']});
Object.assign(T.en,{beranda:'Home',tentang:'About',kompetensi:'Expertise',publikasi:'Publications',galeri:'Gallery',kontaknav:'Contact',pil:'Auditor • Risk Management • Instructor & Facilitator',tagline:'Building accountable governance, value-adding internal oversight and public-sector capability through audit, risk management, training and facilitation.',karya:'View Work',butuh:'Type of request',ajakan:'Tell us about your training, audit or facilitation needs.',siang:'Light',malam:'Dark',desk:['Risk-based audit and accountability review.','Risk registers and mitigation plans.','Instruction and workshop facilitation.']});
const labelTema=()=>{const n=$('#tema');if(n)n.textContent=root.dataset.tema==='siang'?'☾ '+T[L].malam:'☀ '+T[L].siang};
const $=s=>document.querySelector(s),root=document.documentElement;
const simpan=(k,v)=>{try{localStorage[k]=v}catch(e){}},ambil=k=>{try{return localStorage[k]}catch(e){}};
let L=ambil('bahasa')==='en'?'en':'id',data={};
try { const cached=JSON.parse(ambil('data')||'{}'); if(cached && typeof cached==='object' && !Array.isArray(cached)) data=cached; } catch(e) {}
const el=(tag,teks,induk)=>{const n=document.createElement(tag);n.textContent=teks||'';induk.append(n);return n};
const aman=u=>/^https:\/\//.test(u||'');
function render(){
 const t=T[L]||T.id;
 const bahasa=$('#bahasa'); if(bahasa)bahasa.textContent=L==='id'?'EN':'ID';
 root.lang=L;
 document.querySelectorAll('[data-t]').forEach(n=>n.textContent=t[n.dataset.t]);
 document.querySelectorAll('[data-p]').forEach(n=>n.placeholder=t[n.dataset.p]);
 const a=$('#daftarAhli');if(a){a.textContent='';(t.list||[]).forEach((x,i)=>{const k=el('div','',a);k.className='kartu';el('b','0'+(i+1),k).className='ikon';el('h3',x,k);el('p',(t.desk||[])[i]||'',k)})}
 const s=$('#kebutuhan');if(s){s.textContent='';(t.opsi||[]).forEach((x,i)=>el('option',x,s).value=T.id.opsi[i])}
 const K=$('#konten');if(!K)return;K.textContent='';
 ['Pengalaman','Portofolio','Publikasi','Kegiatan','Artikel','Sertifikat'].forEach(nm=>{const rows=Array.isArray(data[nm])?data[nm]:[];if(!rows.length)return;
  const sec=el('section','',K);sec.id=nm;el('h2',t[nm],sec);const g=el('div','',sec);g.className='grid';
  rows.forEach(r=>{const f=x=>r[x+'_'+L]||r[x+'_id']||'';const k=el('article','',g);k.className='kartu';
   if(r.kategori||r.jenis)el('span',r.kategori||r.jenis,k).className='chip';el('h3',f('judul')||f('peran'),k);el('small',[r.instansi,r.penerbit,r.tahun,r.mulai,r.selesai,r.tanggal].filter(Boolean).join(' · '),k);
   el('p',f('ringkasan')||f('uraian'),k);
   if(nm==='Artikel')el('a','→',k).href='baca.html?artikel='+encodeURIComponent(r.id);
   if(aman(r.berkas)){const m=r.berkas.match(/drive\.google\.com\/file\/d\/([\w-]+)/);if(m){const i=el('img','',k);i.loading='lazy';i.alt=f('judul');i.style.width='100%';i.src='https://drive.google.com/thumbnail?id='+m[1]+'&sz=w600'}const link=el('a','↗ Buka berkas',k);link.href=r.berkas;link.target='_blank';link.rel='noopener noreferrer'}if(aman(r.tautan)){const link=el('a','↗ Link',k);link.href=r.tautan;link.target='_blank';link.rel='noopener noreferrer'}})});
 const p=data.pengaturan||{};
 document.querySelectorAll('#nav a[href^="#"]').forEach(n=>{const id=n.getAttribute('href').slice(1);n.hidden=!!id&&!document.getElementById(id)});
 const w=$('#chatwa');if(w){w.hidden=!p.whatsapp;if(p.whatsapp)w.href='https://wa.me/'+String(p.whatsapp).replace(/\D/g,'').replace(/^0/,'62')}
 labelTema();
 const bisnis=$('#bisnis');if(bisnis){bisnis.hidden=!aman(p.tautan_bisnis);if(aman(p.tautan_bisnis)){const link=$('#bisnis a');if(link){link.href=p.tautan_bisnis;link.target='_blank';link.rel='noopener noreferrer'}}}
 const so=$('#sosial');if(so){so.textContent='';['instagram','facebook','tiktok','linkedin','threads','telegram'].forEach(n=>{if(aman(p[n])){const link=el('a',n,so);link.href=p[n];link.target='_blank';link.rel='noopener noreferrer'}});if(p.whatsapp){const link=el('a','WhatsApp',so);link.href='https://wa.me/'+String(p.whatsapp).replace(/\D/g,'').replace(/^0/,'62');link.target='_blank';link.rel='noopener noreferrer'}}}
if($('#bahasa'))$('#bahasa').onclick=()=>{L=L==='id'?'en':'id';simpan('bahasa',L);render()};
root.dataset.tema=ambil('tema')||(matchMedia('(prefers-color-scheme: light)').matches?'siang':'malam');
if($('#tema'))$('#tema').onclick=()=>{root.dataset.tema=root.dataset.tema==='siang'?'malam':'siang';simpan('tema',root.dataset.tema);labelTema()};
const tutup=o=>{const nav=$('#nav'),menu=$('#menu');if(nav)nav.classList.toggle('buka',o);if(menu)menu.setAttribute('aria-expanded',String(o))};
if($('#menu')&&$('#nav')){$('#menu').onclick=()=>tutup(!$('#nav').classList.contains('buka'));$('#nav').onclick=()=>tutup(false)}
if($('#bagikan'))$('#bagikan').onclick=async()=>{const u=location.href.split('#')[0];try{if(navigator.share)await navigator.share({title:document.title,url:u});else if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(u);alert((T[L]||T.id).salin)}else{window.prompt('Salin tautan ini:',u)}}catch(e){if(e.name!=='AbortError')window.prompt('Salin tautan ini:',u)}};
const contactForm=$('#contactForm')||$('form');
if(contactForm)contactForm.addEventListener('submit',async e=>{
 e.preventDefault();
 const f=e.currentTarget,b=f.querySelector('button[type="submit"],button:not([type])');
 if(b)b.disabled=true;
 const status=$('#status');if(status)status.textContent='Mengirim…';
 try{
  if(typeof GAS_URL==='undefined'||!GAS_URL)throw new Error('URL layanan belum dikonfigurasi.');
  const payload={action:'kontak',data:Object.fromEntries(new FormData(f))};
  const response=await fetch(GAS_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),cache:'no-store'});
  if(!response.ok)throw new Error('Server tidak dapat dihubungi.');
  const result=await response.json();
  if(!result||!result.ok)throw new Error(result&&result.message||'Pesan belum terkirim.');
  f.reset();if(status)status.textContent=(T[L]||T.id).ok;
 }catch(error){if(status)status.textContent=(T[L]||T.id).gagal+(error&&error.message?' ('+error.message+')':'')}
 finally{if(b)b.disabled=false}
});
render();
if(typeof GAS_URL!=='undefined'&&GAS_URL)fetch(GAS_URL,{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(r=>{if(r&&r.ok&&r.data&&typeof r.data==='object'){const next=JSON.stringify(r.data);if(next!==JSON.stringify(data)){data=r.data;simpan('data',next);render()}}}).catch(()=>{});

try{if(typeof GAS_URL!=='undefined'&&GAS_URL&&!sessionStorage.getItem('msr_hit_home')){sessionStorage.setItem('msr_hit_home','1');fetch(GAS_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'hit',data:{halaman:'beranda'}})}).catch(()=>{})}}catch(e){}
