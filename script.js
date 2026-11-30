/* GANTI nomor WhatsApp di bawah dengan nomor admin, format internasional tanpa + atau spasi.
   Contoh Indonesia: 6281234567890 */
const WHATSAPP_NUMBER = '6283899539969';
const DEFAULT_MESSAGE = 'Halo ADVISTAMA PRINTING, saya ingin konsultasi dan bertanya tentang layanan percetakan.';
function waUrl(message=DEFAULT_MESSAGE){return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`}
document.querySelectorAll('.whatsapp-link').forEach(link=>{link.href=waUrl();link.target='_blank';link.rel='noopener noreferrer'});
document.querySelectorAll('[data-product]').forEach(link=>link.addEventListener('click',()=>{const msg=`Halo ADVISTAMA PRINTING, saya ingin bertanya tentang ${link.dataset.product}. Mohon informasi harga dan spesifikasinya.`;document.querySelectorAll('.whatsapp-link').forEach(a=>a.href=waUrl(msg))}));
const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.main-nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'}));
document.getElementById('year').textContent=new Date().getFullYear();
