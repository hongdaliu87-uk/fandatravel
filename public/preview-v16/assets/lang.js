(function(){
var KEY='fanda-lang';
function stored(){try{return localStorage.getItem(KEY)}catch(e){return null}}
function save(l){try{localStorage.setItem(KEY,l)}catch(e){}}
function apply(l){
  if(l!=='en')l='zh';
  document.querySelectorAll('.lang button').forEach(function(b){
    var on=b.dataset.lang===l;
    b.classList.toggle('on',on);
    b.setAttribute('aria-pressed',on?'true':'false');
  });
  document.querySelectorAll('[data-lang-block]').forEach(function(el){
    el.hidden=el.dataset.langBlock!==l;
  });
  document.querySelectorAll('[data-zh]').forEach(function(el){
    el.textContent=l==='en'?(el.dataset.en||el.dataset.zh):el.dataset.zh;
  });
  var nav=document.querySelector('nav.main');
  if(nav)nav.setAttribute('aria-label',l==='en'?'Main navigation':'主导航');
  var t=document.documentElement.dataset[l==='en'?'titleEn':'titleZh'];
  if(t)document.title=t;
  document.documentElement.lang=l==='en'?'en':'zh-CN';
  save(l);
}
document.querySelectorAll('.lang button').forEach(function(b){
  b.addEventListener('click',function(){apply(b.dataset.lang)});
});
apply(stored()||'zh');
})();
