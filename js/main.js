const bg=document.getElementById('bg'), rand=(a,b)=>Math.random()*(b-a)+a;
function hias(kelas,css,teks=''){const e=document.createElement('span');e.className=kelas;e.textContent=teks;e.style.cssText=css;bg.appendChild(e)}
for(let i=0;i<14;i++){const u=rand(18,70);hias('bubble',`width:${u}px;height:${u}px;left:${rand(0,100)}%;--drift:${rand(-60,60)}px;animation-duration:${rand(10,20)}s;animation-delay:${-rand(0,20)}s`)}
for(let i=0;i<12;i++)hias('sparkle',`left:${rand(3,95)}%;top:${rand(5,92)}%;font-size:${rand(14,30)}px;animation-duration:${rand(2,4.5)}s;animation-delay:${-rand(0,4)}s`,'✦');
function isi(id,data){
  document.getElementById(id).innerHTML=data.map(d=>`<article class="kartu">${d.foto?`<div class="foto" style="background-image:url('${d.foto}')"></div>`:''}<h4>${d.judul}</h4><p>${d.isi}</p></article>`).join('');
}

function ke(id){document.getElementById(id).scrollIntoView({behavior:'smooth'})}

// flashbackpage
const $=id=>document.getElementById(id);
$('nama').textContent=NAMA+'.';$('periode').textContent=PERIODE;$('proker').textContent=JUMLAH_PROKER+' Proker';
document.querySelectorAll('.judulLagu').forEach(e=>e.textContent=JUDUL_LAGU);
$('hari').textContent=Math.max(0,Math.floor((Date.now()-new Date(TANGGAL_DEMIS+'T00:00'))/864e5))+' hari 🕰️';
const lagu=$('lagu'),play=$('play'),geser=$('geser');
play.onclick=()=>{if(lagu.paused)lagu.play().catch(()=>alert('Lagu belum ada. Taruh di assets/audio/lagu.mp3'));else lagu.pause()};
lagu.onplay=()=>{play.textContent='⏸';play.closest('.player').classList.add('putar')};
lagu.onpause=()=>{play.textContent='▶';play.closest('.player').classList.remove('putar')};
lagu.ontimeupdate=()=>{const t=Math.floor(lagu.currentTime);geser.value=t/lagu.duration*100||0;$('waktu').textContent=String(t/60|0).padStart(2,'0')+':'+String(t%60).padStart(2,'0')};
geser.oninput=()=>{if(lagu.duration)lagu.currentTime=geser.value/100*lagu.duration};
addEventListener('hashchange',()=>{if(location.hash!=='#flashback')lagu.pause()});

$('bareng').textContent=HARI_BARENG+' Hari';
const pemutar=document.querySelector('.player');
$('tutup').onclick=()=>{lagu.pause();pemutar.classList.add('sembunyi')};
$('buka').onclick=()=>pemutar.classList.remove('sembunyi');

document.querySelector('#home a[href="#flashback"]').addEventListener('click', () => {
  lagu.play().catch(err => console.log('Lagu gagal diputar:', err.name));
});

document.querySelector('#home a[href="#flashback"]').addEventListener('click', () => {
  lagu.currentTime = 0;
  lagu.play().catch(err => console.log('Lagu gagal diputar:', err.name));
});

// people
document.getElementById('orang').innerHTML=ORANG.map((o,i)=>`<article class="ultah">
  <div class="muka" style="background-image:url('${o.foto}')"><span class="stiker kiri">${i===1||i===4?'⭐':'🎬'}</span>${i%2===0||i===4?'<span class="stiker kanan">✨</span>':''}</div>
  <h4>${o.nama}</h4><b>as ${o.as}</b><p>${o.ultah}</p>
  <footer><span>CAST NO. ${String(i+1).padStart(2,'0')}</span><span>HUMASIAN</span></footer></article>`).join('');
document.querySelectorAll('.thn').forEach(e=>e.textContent=PERIODE);
$('lama').textContent=HARI_BARENG;
const menu=[...document.querySelectorAll('header nav button')], bagian=['profil','kegiatan','pesan'];
const pantau=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  menu.forEach((b,i)=>b.classList.toggle('aktif',bagian[i]===e.target.id));
  $('flashback').classList.toggle('ringkas',e.target.id!=='beranda');
}),{rootMargin:'-45% 0px -50% 0px'});
['beranda',...bagian].forEach(id=>pantau.observe($(id)));

