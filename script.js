const CATEGORY_ICONS={
 quran:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20M9 7h6"/></svg>',
 hadith:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M8 7h8M8 11h8M8 15h5"/></svg>',
 aqidah:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg>',
 fiqh:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M5 7h14M7 7l-4 8h8L7 7Zm10 0-4 8h8l-4-8ZM8 21h8"/></svg>',
 seerah:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21c4-3 7-7 7-11a4 4 0 0 0-7-2 4 4 0 0 0-7 2c0 4 3 8 7 11Z"/><path d="M12 8v8m-3-4h6"/></svg>',
 history:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21h18M5 21V8h14v13M3 8l9-5 9 5M9 11v6m6-6v6"/></svg>',
 tazkiyah:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>',
 students:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c3 3 9 3 12 0v-5M22 9v6"/></svg>'
};
function categoryIcon(id){return CATEGORY_ICONS[id]||'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/></svg>';}
const CATEGORIES=window.TAZKIYAH_SITE_DATA.CATEGORIES||[];
const ARTICLES=window.TAZKIYAH_SITE_DATA.ARTICLES||[];
const QUESTIONS=window.TAZKIYAH_QUESTIONS||[];
const AUTHORS=window.TAZKIYAH_SITE_DATA.AUTHORS||[];
const ISSUES=window.TAZKIYAH_SITE_DATA.ISSUES||[];
const $=s=>document.querySelector(s);
function storageGet(key,fallback){try{const value=JSON.parse(localStorage.getItem(key)??'null');return value??fallback;}catch(_){return fallback;}}
function storageSet(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch(_){return false;}}
let activeCategory=new URLSearchParams(location.search).get('cat')||'all';
let searchTerm='';
let saved=storageGet('tazkiyah-saved',[]);if(!Array.isArray(saved))saved=[];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function articleCard(a,i,variant='feature'){
 return '<article class="'+(variant==='feature'?'feature-card':'library-card')+'"><div class="card-topline"><span class="article-tag">'+esc(a.category)+'</span><span class="status-label">'+esc(a.status||"Draft")+'</span><button class="save-button '+(saved.includes(a.id)?'saved':'')+'" data-save="'+esc(a.id)+'" aria-label="সংরক্ষণ">'+(saved.includes(a.id)?'▣':'▢')+'</button></div><span class="card-index">'+String(i+1).padStart(2,'0')+'</span><h3><a href="./article.html?id='+encodeURIComponent(a.id)+'">'+esc(a.title)+'</a></h3><p>'+esc(a.excerpt)+'</p><div class="card-meta"><span>'+esc(a.reading)+' পাঠ</span><a href="./article.html?id='+encodeURIComponent(a.id)+'">বিস্তারিত পড়ুন ←</a></div></article>';
}
function renderCategoryLinks(target,compact=false){
 const el=$(target);if(!el)return;
 el.innerHTML=CATEGORIES.map(c=>'<a class="'+(compact?'side-category':'category-link')+'" href="./library.html?cat='+c.id+'"><span class="'+(compact?'category-symbol':'category-symbol')+'">'+categoryIcon(c.id)+'</span><span class="'+(compact?'side-category-text':'category-copy')+'"><b>'+c.name+'</b><small>'+c.desc+'</small></span><i class="'+(compact?'side-category-arrow':'category-arrow')+'">↗</i></a>').join('');
}
function renderHome(){
 const featured=$('#featuredArticles');if(featured)featured.innerHTML=ARTICLES.filter(a=>a.featured).slice(0,4).map((a,i)=>articleCard(a,i,'feature')).join('');
 const latest=$('#latestArticles');if(latest)latest.innerHTML=ARTICLES.slice(0,8).map((a,i)=>'<article class="latest-row"><span class="latest-number">'+String(i+1).padStart(2,'0')+'</span><div class="latest-content"><span class="article-tag">'+esc(a.category)+'</span><span class="status-label">'+esc(a.status||"Draft")+'</span><h3><a href="./article.html?id='+a.id+'">'+a.title+'</a></h3><p>'+a.excerpt+'</p><small>'+a.author+' · '+a.reading+' পাঠ</small></div><a class="latest-read" href="./article.html?id='+a.id+'">পড়ুন ←</a></article>').join('');
 const q=$('#homeQuestions');if(q)q.innerHTML=QUESTIONS.slice(0,2).map(x=>'<article class="question-preview-card"><b>'+x.q+'</b><p>'+x.a+'</p></article>').join('');
 renderCategoryLinks('#homeCategories',true);
 const topics=$('#topicGrid');if(topics)topics.innerHTML=CATEGORIES.slice(0,8).map(c=>'<a class="topic-card" href="./library.html?cat='+c.id+'"><span class="category-symbol">'+categoryIcon(c.id)+'</span><b>'+c.name+'</b><small>'+c.desc+'</small></a>').join('');
 const shelf=$('#homeIssues');if(shelf)shelf.innerHTML=ISSUES.slice(0,4).map((v,i)=>'<a class="issue-tile" href="./issues.html"><div class="issue-mini-cover"><span>'+v.mark+'</span><b>'+v.title+'</b><small>تَزْكِيَة</small></div><h3>'+v.label+'</h3><p>'+v.desc+'</p></a>').join('');
}
function renderCategoriesPage(){const el=$('#categoryDirectory');if(!el)return;el.innerHTML=CATEGORIES.map(c=>'<a class="category-link" href="./library.html?cat='+c.id+'"><span class="category-symbol">'+categoryIcon(c.id)+'</span><span class="category-copy"><b>'+c.name+'</b><small>'+c.desc+'</small></span><i>↗</i></a>').join('');}
function renderLibrary(){
 const list=ARTICLES.map((a,i)=>({a,i})).filter(({a})=>(activeCategory==='all'||a.cat===activeCategory)&&(a.title+' '+a.excerpt+' '+a.category+' '+a.author).toLowerCase().includes(searchTerm.toLowerCase()));
 const el=$('#libraryArticles');if(el)el.innerHTML=list.map(({a,i})=>articleCard(a,i,'library')).join('');
 const empty=$('#libraryEmpty');if(empty)empty.hidden=list.length>0;
 const f=$('#libraryFilters');if(f)f.innerHTML='<button class="filter-chip '+(activeCategory==='all'?'active':'')+'" data-category="all">সব প্রবন্ধ</button>'+CATEGORIES.map(c=>'<button class="filter-chip '+(activeCategory===c.id?'active':'')+'" data-category="'+c.id+'">'+c.name+'</button>').join('');
}
function renderIssues(){const el=$('#issueDirectory');if(!el)return;el.innerHTML=ISSUES.map((v,i)=>'<article class="issue-tile"><div class="issue-mini-cover"><span>'+v.mark+'</span><b>'+v.title+'</b><small>تَزْكِيَة</small></div><h3>'+v.label+'</h3><p>'+v.desc+'</p></article>').join('');}
function renderAuthors(){const el=$('#authorDirectory');if(!el)return;el.innerHTML=AUTHORS.map(a=>'<article class="author-card"><span class="author-mark">'+a.mark+'</span><h3>'+a.name+'</h3><p>'+a.desc+'</p></article>').join('');}
function renderQuestions(){const el=$('#questionDirectory');if(!el)return;el.innerHTML=QUESTIONS.map((q,i)=>'<article class="question-item"><span class="article-tag">প্রশ্ন '+String(i+1).padStart(2,'0')+'</span><h3>'+q.q+'</h3><p>'+q.a+'</p></article>').join('');}
function renderArticleDetail(){
 if(!$('#detailTitle'))return;
 const id=new URLSearchParams(location.search).get('id')||ARTICLES[0].id;
 const a=ARTICLES.find(x=>x.id===id)||ARTICLES[0];
 const cat=$('#detailCategory'),title=$('#detailTitle'),excerpt=$('#detailExcerpt'),meta=$('#detailMeta'),body=$('#detailBody');
 if(cat)cat.textContent=a.category;if(title)title.textContent=a.title;if(excerpt)excerpt.textContent=a.excerpt;
 if(meta)meta.textContent=a.author+'　 ·　 '+a.date+'　 ·　 পাঠ সময় '+a.reading+'　 ·　 অবস্থা: '+(a.status||'Draft');
 if(body)body.innerHTML=a.body.map((p,i)=>'<p>'+esc(p)+'</p>').join('')+(a.source?'<blockquote>সূত্র/সম্পর্কিত দলিল: '+esc(a.source)+'</blockquote>':'');
 const related=$('#relatedArticles');if(related)related.innerHTML=ARTICLES.filter(x=>x.id!==a.id).slice(0,5).map(x=>'<a class="related-link" href="./article.html?id='+x.id+'">'+esc(x.title)+'</a>').join('');
 const detailSave=$('#detailSave');if(detailSave){detailSave.dataset.save=a.id;detailSave.classList.toggle('saved',saved.includes(a.id));detailSave.textContent=saved.includes(a.id)?'সংরক্ষিত হয়েছে':'প্রবন্ধ সংরক্ষণ';}
 document.title=a.title+' | তাযকিয়াহ';
}
document.addEventListener('click',e=>{
 const c=e.target.closest('[data-category]'),s=e.target.closest('[data-save]'),modalClose=e.target.closest('[data-modal-close]');
 if(c){activeCategory=c.dataset.category;renderLibrary();}
 if(s){const id=s.dataset.save;saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];storageSet('tazkiyah-saved',saved);renderHome();renderLibrary();renderSavedPage();renderArticleDetail();}
 if(modalClose)closeArticleModal();
 const clearSaved=e.target.closest('[data-clear-saved]');if(clearSaved){saved=[];storageSet('tazkiyah-saved',[]);renderSavedPage();renderHome();renderLibrary();renderArticleDetail();}
});
function openArticleModal(id){
 const a=ARTICLES.find(x=>x.id===id),m=$('#articleModal');if(!a||!m)return;
 $('#modalCategory').textContent=a.category;$('#modalTitle').textContent=a.title;$('#modalMeta').textContent=a.author+' · '+a.reading+' পাঠ';
 $('#modalBody').innerHTML=a.body.map(p=>'<p>'+esc(p)+'</p>').join('');
 m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');
}
function closeArticleModal(){const m=$('#articleModal');if(m){m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');}}
const themeToggle=$('#themeToggle');
if(themeToggle){
 const paint=()=>{const dark=document.body.classList.contains('dark');themeToggle.innerHTML=dark?'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4"></path></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"></path></svg>';};
 themeToggle.addEventListener('click',()=>{document.body.classList.toggle('dark');storageSet('tazkiyah-theme',document.body.classList.contains('dark')?'dark':'light');paint();});
 if(storageGet('tazkiyah-theme','light')==='dark')document.body.classList.add('dark');paint();
}
const menuToggle=$('#menuToggle'),primaryNav=$('#primaryNav');
if(menuToggle&&primaryNav){menuToggle.addEventListener('click',()=>{primaryNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',primaryNav.classList.contains('open')?'true':'false');});primaryNav.addEventListener('click',e=>{if(e.target.closest('a')){primaryNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}});const pageKey=({library:'articles',article:'articles'})[document.body.dataset.page]||document.body.dataset.page;const current=primaryNav.querySelector('[data-page="'+pageKey+'"]');if(current){current.classList.add('current');current.setAttribute('aria-current','page');}const savedLink=document.querySelector('.header-saved');if(savedLink&&document.body.dataset.page==='saved')savedLink.setAttribute('aria-current','page');}
const articleSearch=$('#articleSearch');if(articleSearch)articleSearch.addEventListener('input',e=>{searchTerm=e.target.value;renderLibrary();});
const modalClose=$('#modalClose');if(modalClose)modalClose.addEventListener('click',closeArticleModal);
const printArticle=$('#printArticle');if(printArticle)printArticle.addEventListener('click',()=>window.print());
async function copyCurrentUrl(){const value=location.href;try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(value);return true;}}catch(_){}const field=document.createElement('textarea');field.value=value;field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();let ok=false;try{ok=document.execCommand('copy');}catch(_){}field.remove();return ok;}
const copyArticleLink=$('#copyArticleLink');if(copyArticleLink)copyArticleLink.addEventListener('click',async()=>{const ok=await copyCurrentUrl();copyArticleLink.textContent=ok?'লিংক কপি হয়েছে':'কপি করা যায়নি';});
const shareArticle=$('#shareArticle');if(shareArticle)shareArticle.addEventListener('click',async()=>{const title=$('#detailTitle')?.textContent||document.title;try{if(navigator.share){await navigator.share({title,text:title,url:location.href});return;}}catch(error){if(error?.name==='AbortError')return;}const ok=await copyCurrentUrl();shareArticle.textContent=ok?'লিংক কপি হয়েছে':'শেয়ার করা যায়নি';});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeArticleModal();if(primaryNav?.classList.contains('open')){primaryNav.classList.remove('open');menuToggle?.setAttribute('aria-expanded','false');menuToggle?.focus();}}});
const questionSearch=$('#questionSearch');if(questionSearch)questionSearch.addEventListener('input',renderQuestions);
const questionForm=$('#questionForm');if(questionForm)questionForm.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(questionForm);const feedback=$('#questionFeedback');const title=String(d.get('title')||'').trim(),details=String(d.get('details')||'').trim(),category=String(d.get('category')||'').trim();if(!category||title.length<5||details.length<20||details.length>3000||!d.get('consent')){if(feedback)feedback.textContent='অনুগ্রহ করে বিভাগ, কমপক্ষে ৫ অক্ষরের শিরোনাম, কমপক্ষে ২০ অক্ষরের বিস্তারিত এবং সম্মতি পূরণ করুন।';return;}if(feedback)feedback.textContent='ফর্মের তথ্য যাচাই হয়েছে। এটি ডেমো মাত্র—আপনার প্রশ্ন সার্ভারে পাঠানো বা সংরক্ষণ করা হয়নি। ব্যাকএন্ড সংযোগের পর জমা দেওয়া চালু হবে।';questionForm.reset();});
const contactForm=$('#contactForm');if(contactForm)contactForm.addEventListener('submit',e=>{e.preventDefault();$('#formFeedback').textContent='এটি প্রদর্শনী ফর্ম—বার্তা পাঠানো হয়নি। বাস্তব ইমেইল/সার্ভার সংযোগ প্রয়োজন।';});
const year=$('#currentYear');if(year)year.textContent=new Date().getFullYear();
function renderSavedPage(){const el=$('#savedArticles');if(!el)return;const items=ARTICLES.filter(a=>saved.includes(a.id));const count=$('#savedCount');if(count)count.textContent=String(items.length).padStart(2,'0');const clear=$('#clearSaved');if(clear)clear.hidden=items.length===0;el.innerHTML=items.length?items.map((a,i)=>articleCard(a,i,'library')).join():'<div class="saved-empty"><span class="saved-empty-mark">ت</span><h3>এখনো কোনো প্রবন্ধ সংরক্ষণ করা হয়নি</h3><p>পরে পড়ার জন্য পছন্দের প্রবন্ধের বুকমার্ক চিহ্নে চাপ দিন।</p><a class="btn btn-dark" href="./library.html">প্রবন্ধ খুঁজুন</a></div>';}
renderHome();renderCategoriesPage();renderLibrary();renderIssues();renderAuthors();renderQuestions();renderArticleDetail();renderSavedPage();
