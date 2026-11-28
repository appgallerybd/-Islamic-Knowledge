(function(){
'use strict';
const MASALA=[
{id:'masala-demo-01',title:'অজুর ফরজ কয়টি?',category:'পবিত্রতা',question:'অজুর ফরজ কয়টি—এ বিষয়ে কীভাবে জানা উচিত?',answer:'অজুর ফরজের সংখ্যা মাযহাবভেদে আলোচিত। এই নমুনা এন্ট্রিতে কোনো নির্দিষ্ট সংখ্যা বা চূড়ান্ত ফতোয়া দেওয়া হচ্ছে না। নিজের অনুসৃত মাযহাবের নির্ভরযোগ্য ফিকহি গ্রন্থ ও যোগ্য আলেমের বক্তব্য অনুসরণ করুন।',evidence:'সূরা আল-মায়িদা, ৫:৬ — আয়াতের অনুবাদ ও ফিকহি প্রয়োগ নির্ভরযোগ্য তাফসির/ফিকহগ্রন্থ থেকে যাচাই করে সংযোজন করতে হবে।',references:'নির্দিষ্ট কিতাব, সংস্করণ ও পৃষ্ঠা সম্পাদকীয় যাচাইসাপেক্ষ।',school:'মাযহাবভিত্তিক যাচাই প্রয়োজন',status:'Reference Required'},
{id:'masala-demo-02',title:'সালাতের সময় হওয়ার আগে কি ফরজ নামাজ আদায় করা যায়?',category:'সালাত',question:'ওয়াক্ত শুরু হওয়ার আগে ফরজ সালাত আদায় করলে তা আদায় হবে কি?',answer:'সাধারণ নিয়মে ফরজ সালাত নির্ধারিত ওয়াক্তের মধ্যে আদায় করতে হয়। বিশেষ পরিস্থিতি ও ব্যতিক্রমের বিস্তারিত বিধান মাযহাব ও প্রেক্ষাপট অনুযায়ী যাচাই করতে হবে।',evidence:'সূরা আন-নিসা, ৪:১০৩ — সালাত নির্ধারিত সময়ে ফরজ হওয়ার মর্ম; ব্যাখ্যা সূত্রসহ যাচাইযোগ্য।',references:'বিশদ ফিকহি রেফারেন্স সংযোজন বাকি।',school:'সাধারণ শিক্ষামূলক সারাংশ; প্রয়োগে আলেমের পরামর্শ নিন',status:'Under Review'},
{id:'masala-demo-03',title:'রমজানে অসুস্থ ব্যক্তির রোজা',category:'সিয়াম',question:'অসুস্থতার কারণে রোজা রাখতে কষ্ট হলে কী করণীয়?',answer:'অসুস্থতার ধরন, ক্ষতির আশঙ্কা ও সুস্থ হওয়ার সম্ভাবনা অনুযায়ী বিধান ভিন্ন হতে পারে। ব্যক্তিগত চিকিৎসা-অবস্থা ও ফিকহি পরিস্থিতি জানিয়ে যোগ্য আলেমের কাছ থেকে নির্দেশনা নিন।',evidence:'সূরা আল-বাকারা, ২:১৮৪–১৮৫ — সংশ্লিষ্ট আয়াতের প্রামাণ্য অনুবাদ ও তাফসির যুক্ত করতে হবে।',references:'ব্যক্তিগত ফতোয়ার জন্য পূর্ণ তথ্য ও আলেমের পর্যালোচনা প্রয়োজন।',school:'মাযহাব ও পরিস্থিতি উল্লেখ আবশ্যক',status:'Reference Required'}
];
const DUAS=[
{id:'dua-demo-01',title:'জ্ঞান বৃদ্ধির দোয়া',category:'quran',arabic:'رَبِّ زِدْنِي عِلْمًا',pronunciation:'রব্বি যিদনী ইলমা',meaning:'হে আমার রব, আমার জ্ঞান বৃদ্ধি করুন।',source:'আল-কুরআন, সূরা ত্ব-হা, ২০:১১৪।',context:'জ্ঞান বৃদ্ধির জন্য কুরআনে বর্ণিত এই দোয়া পাঠ করা যায়।',status:'Verified'},
{id:'dua-demo-02',title:'দুনিয়া ও আখিরাতের কল্যাণের দোয়া',category:'quran',arabic:'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',pronunciation:'রব্বানা আতিনা ফিদ্দুনইয়া হাসানাতাও ওয়া ফিল আখিরাতি হাসানাতাও ওয়া কিনা আযাবান্নার',meaning:'হে আমাদের রব! আমাদের দুনিয়াতে কল্যাণ দিন এবং আখিরাতেও কল্যাণ দিন, আর আমাদের আগুনের শাস্তি থেকে রক্ষা করুন।',source:'আল-কুরআন, সূরা আল-বাকারা, ২:২০১।',context:'কুরআনে বর্ণিত ব্যাপক অর্থবোধক একটি দোয়া।',status:'Verified'},
{id:'dua-demo-03',title:'ঘুম থেকে জাগার দোয়া',category:'daily',arabic:'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',pronunciation:'আলহামদু লিল্লাহিল্লাযী আহইয়ানা বা‘দা মা আমাতানা ওয়া ইলাইহিন নুশূর',meaning:'সমস্ত প্রশংসা আল্লাহর, যিনি আমাদের মৃত্যুর (ঘুমের) পর জীবিত করেছেন; আর তাঁর কাছেই পুনরুত্থান।',source:'সহিহ আল-বুখারি; নির্দিষ্ট হাদিস নম্বর সংস্করণভেদে যাচাই করে সংযোজন করুন।',context:'ঘুম থেকে জাগ্রত হলে পাঠের দোয়া হিসেবে বর্ণিত।',status:'Under Review'}
];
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
renderDua();renderMasala();renderDetail();
})();