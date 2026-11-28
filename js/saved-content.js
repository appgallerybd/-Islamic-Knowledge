(function(){
'use strict';
const records={
 dua:{
  'dua-demo-01':{title:'জ্ঞান বৃদ্ধির দোয়া',href:'./dua-details.html?id=dua-demo-01',type:'দোয়া'},
  'dua-demo-02':{title:'দুনিয়া ও আখিরাতের কল্যাণের দোয়া',href:'./dua-details.html?id=dua-demo-02',type:'দোয়া'},
  'dua-demo-03':{title:'ঘুম থেকে জাগার দোয়া',href:'./dua-details.html?id=dua-demo-03',type:'দোয়া'}
 },
 masala:{
  'masala-demo-01':{title:'অজুর ফরজ কয়টি?',href:'./masala-details.html?id=masala-demo-01',type:'মাসআলা'},
  'masala-demo-02':{title:'সালাতের সময় হওয়ার আগে কি ফরজ নামাজ আদায় করা যায়?',href:'./masala-details.html?id=masala-demo-02',type:'মাসআলা'},
  'masala-demo-03':{title:'রমজানে অসুস্থ ব্যক্তির রোজা',href:'./masala-details.html?id=masala-demo-03',type:'মাসআলা'}
 }
};
function read(key){try{const a=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(a)?a:[]}catch(_){return[]}}
function write(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch(_){return false}}
function render(){
 const root=document.getElementById('savedKnowledge');if(!root)return;
 const items=[];
 Object.entries(records).forEach(([kind,map])=>read('tazkiyah-saved-'+kind).forEach(id=>{if(map[id])items.push({...map[id],id,kind})}));
 root.innerHTML='<div class="section-heading section-heading-spaced"><div><span class="eyebrow">দোয়া ও মাসআলা</span><h2>সংরক্ষিত অন্যান্য পাঠ</h2><p>দোয়া ও মাসআলার বুকমার্ক এই ব্রাউজারে থাকে।</p></div></div>'+
 (items.length?'<div class="knowledge-grid">'+items.map(x=>'<article class="knowledge-card"><span class="article-tag">'+x.type+'</span><h3>'+x.title+'</h3><div class="knowledge-actions"><a href="'+x.href+'">বিস্তারিত পড়ুন</a><button type="button" data-remove-kind="'+x.kind+'" data-remove-id="'+x.id+'">সংরক্ষণ বাতিল</button></div></article>').join('')+'</div>':'<p class="knowledge-empty">এখনো কোনো দোয়া বা মাসআলা সংরক্ষণ করা হয়নি।</p>');
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-remove-kind]');if(!b)return;const key='tazkiyah-saved-'+b.dataset.removeKind;write(key,read(key).filter(x=>x!==b.dataset.removeId));render()});
render();
})();