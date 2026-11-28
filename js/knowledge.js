(function(){
'use strict';
const MASALA=window.TAZKIYAH_MASALA||[];
const DUAS=window.TAZKIYAH_DUAS||[];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeGet=(key,fallback)=>{try{const x=JSON.parse(localStorage.getItem(key));return x??fallback}catch(_){return fallback}};
const safeSet=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true}catch(_){return false}};
const getSaved=()=>safeGet('tazkiyah-saved',[]);
const setSaved=(type,id)=>{const key='tazkiyah-saved-'+type;let a=safeGet(key,[]);if(!Array.isArray(a))a=[];a=a.includes(id)?a.filter(x=>x!==id):[...a,id];safeSet(key,a)};
const status=s=>'<span class="status-label">'+esc(s)+'</span>';
function renderMasala(){
 const root=document.getElementById('masalaDirectory');if(!root)return;
 const q=(document.getElementById('masalaSearch')?.value||'').trim().toLowerCase(),cat=document.getElementById('masalaCategory')?.value||'all';
 const rows=MASALA.filter(x=>(cat==='all'||x.category===cat)&&(x.title+' '+x.question+' '+x.answer+' '+x.category).toLowerCase().includes(q));
 root.innerHTML=rows.length?rows.map(x=>'<article class="knowledge-card"><span class="article-tag">'+esc(x.category)+'</span>'+status(x.status)+'<h2>'+esc(x.title)+'</h2><p>'+esc(x.answer)+'</p><p class="source-line">'+esc(x.references)+'</p><div class="knowledge-actions"><a href="./masala-details.html?id='+encodeURIComponent(x.id)+'">বিস্তারিত ও দলিল</a><button type="button" data-kbookmark="masala" data-id="'+esc(x.id)+'">সংরক্ষণ</button></div></article>').join(''):'<div class="knowledge-empty">কোনো মাসআলা পাওয়া যায়নি। অন্য শব্দ দিয়ে খুঁজুন।</div>';
}
function renderDua(){
 const root=document.getElementById('duaDirectory');if(!root)return;
 const q=(document.getElementById('duaSearch')?.value||'').trim().toLowerCase(),cat=document.getElementById('duaCategory')?.value||'all';
 const rows=DUAS.filter(x=>(cat==='all'||x.category===cat)&&(x.title+' '+x.arabic+' '+x.pronunciation+' '+x.meaning).toLowerCase().includes(q));
 root.innerHTML=rows.length?rows.map(x=>'<article class="knowledge-card"><span class="article-tag">'+(x.category==='quran'?'কুরআনি দোয়া':'দৈনন্দিন দোয়া')+'</span>'+status(x.status)+'<h2>'+esc(x.title)+'</h2><p class="arabic" lang="ar" dir="rtl">'+esc(x.arabic)+'</p><p class="pronunciation"><b>উচ্চারণ:</b> '+esc(x.pronunciation)+'</p><p><b>অর্থ:</b> '+esc(x.meaning)+'</p><p class="source-line"><b>সূত্র:</b> '+esc(x.source)+'</p><div class="knowledge-actions"><button type="button" data-copy="'+esc(x.arabic)+'">আরবি কপি</button><button type="button" data-copy="'+esc(x.meaning)+'">অর্থ কপি</button><a href="./dua-details.html?id='+encodeURIComponent(x.id)+'">বিস্তারিত</a><button type="button" data-kbookmark="dua" data-id="'+esc(x.id)+'">সংরক্ষণ</button></div></article>').join(''):'<div class="knowledge-empty">কোনো দোয়া পাওয়া যায়নি। অন্য শব্দ দিয়ে খুঁজুন।</div>';
}
function renderHomeKnowledge(){
 const mr=document.getElementById('homeMasalaFeature');if(mr)mr.innerHTML=MASALA.slice(0,2).map(x=>'<article class="knowledge-card"><span class="article-tag">'+esc(x.category)+'</span>'+status(x.status)+'<h3>'+esc(x.title)+'</h3><p>'+esc(x.answer)+'</p><p class="source-line">'+esc(x.references)+'</p><div class="knowledge-actions"><a href="./masala-details.html?id='+encodeURIComponent(x.id)+'">বিস্তারিত পড়ুন</a></div></article>').join('');
 const dr=document.getElementById('homeDuaFeature');if(dr)dr.innerHTML=DUAS.slice(0,2).map(x=>'<article class="knowledge-card"><span class="article-tag">কুরআনি দোয়া</span>'+status(x.status)+'<h3>'+esc(x.title)+'</h3><p class="arabic" lang="ar" dir="rtl">'+esc(x.arabic)+'</p><p><b>উচ্চারণ:</b> '+esc(x.pronunciation)+'</p><p><b>অর্থ:</b> '+esc(x.meaning)+'</p><p class="source-line">'+esc(x.source)+'</p><div class="knowledge-actions"><button type="button" data-copy="'+esc(x.arabic)+'">আরবি কপি</button><a href="./dua-details.html?id='+encodeURIComponent(x.id)+'">বিস্তারিত</a></div></article>').join('');
}
function renderDetail(){
 const p=new URLSearchParams(location.search),id=p.get('id');
 const duaRoot=document.getElementById('duaDetail'),masalaRoot=document.getElementById('masalaDetail');
 if(duaRoot){const x=DUAS.find(y=>y.id===id)||DUAS[0];duaRoot.innerHTML='<span class="eyebrow">দোয়া পাঠাগার</span><h1>'+esc(x.title)+'</h1>'+status(x.status)+'<div class="detail-section"><div class="arabic" lang="ar" dir="rtl">'+esc(x.arabic)+'</div></div><div class="detail-section"><h2>বাংলা উচ্চারণ</h2><p>'+esc(x.pronunciation)+'</p></div><div class="detail-section"><h2>অর্থ</h2><p>'+esc(x.meaning)+'</p></div><div class="detail-section"><h2>পাঠের প্রেক্ষাপট</h2><p>'+esc(x.context)+'</p></div><div class="detail-section"><h2>সূত্র</h2><p>'+esc(x.source)+'</p></div><div class="knowledge-actions"><button type="button" data-copy="'+esc(x.arabic)+'">আরবি কপি</button><button type="button" data-copy="'+esc(x.meaning)+'">অর্থ কপি</button><button type="button" data-kbookmark="dua" data-id="'+esc(x.id)+'">সংরক্ষণ</button></div>';document.title=x.title+' | তাযকিয়াহ';}
 if(masalaRoot){const x=MASALA.find(y=>y.id===id)||MASALA[0];masalaRoot.innerHTML='<span class="eyebrow">'+esc(x.category)+'</span><h1>'+esc(x.title)+'</h1>'+status(x.status)+'<div class="detail-section"><h2>প্রশ্ন</h2><p>'+esc(x.question)+'</p></div><div class="detail-section"><h2>উত্তর / সম্পাদকীয় সারাংশ</h2><p>'+esc(x.answer)+'</p></div><div class="detail-section"><h2>প্রাসঙ্গিক দলিল</h2><p>'+esc(x.evidence)+'</p></div><div class="detail-section"><h2>ফিকহি সূত্র</h2><p>'+esc(x.references)+'</p></div><div class="detail-section"><h2>মাযহাব ও প্রয়োগ</h2><p>'+esc(x.school)+'</p></div><p class="editorial-note">এটি নমুনা শিক্ষামূলক কনটেন্ট; যাচাইকৃত ফতোয়া নয়। প্রকাশের আগে যোগ্য মুফতির লিখিত পর্যালোচনা আবশ্যক।</p><div class="knowledge-actions"><button type="button" data-kbookmark="masala" data-id="'+esc(x.id)+'">সংরক্ষণ</button></div>';document.title=x.title+' | তাযকিয়াহ';}
}
async function copyText(t){try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(t);return true}}catch(_){}const ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();let ok=false;try{ok=document.execCommand('copy')}catch(_){}ta.remove();return ok}
document.addEventListener('click',async e=>{
 const cp=e.target.closest('[data-copy]');if(cp){const ok=await copyText(cp.dataset.copy);cp.textContent=ok?'কপি হয়েছে':'কপি করা যায়নি';}
 const bm=e.target.closest('[data-kbookmark]');if(bm){setSaved(bm.dataset.kbookmark,bm.dataset.id);bm.textContent='সংরক্ষণ আপডেট হয়েছে';}
});
document.getElementById('duaSearch')?.addEventListener('input',renderDua);
document.getElementById('duaCategory')?.addEventListener('change',renderDua);
document.getElementById('masalaSearch')?.addEventListener('input',renderMasala);
document.getElementById('masalaCategory')?.addEventListener('change',renderMasala);
const newsletter=document.getElementById('newsletterForm');newsletter?.addEventListener('submit',e=>{e.preventDefault();const feedback=document.getElementById('newsletterFeedback');if(feedback)feedback.textContent='ধন্যবাদ। এটি শুধু ডেমো—আপনার ইমেইল সাবস্ক্রাইব বা কোথাও সংরক্ষণ করা হয়নি। বাস্তব সাবস্ক্রিপশনের জন্য backend integration প্রয়োজন।';newsletter.reset();});
renderDua();renderMasala();renderDetail();renderHomeKnowledge();
})();