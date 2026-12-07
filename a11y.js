/* Accessibility helpers: skip link + keyboard focus ring. No visual change for mouse/touch users. */
(function(){
  try{
    var css='.vx-skip{position:fixed;left:12px;top:-60px;z-index:2147483647;background:#0F1B2D;color:#fff;padding:10px 16px;border-radius:6px;font:600 14px/1.2 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;text-decoration:none;transition:top .15s}'+
    '.vx-skip:focus{top:12px;outline:2px solid #fff;outline-offset:2px}'+
    'a:focus-visible,button:focus-visible,summary:focus-visible,select:focus-visible,[role=button]:focus-visible,[tabindex]:focus-visible,input[type=checkbox]:focus-visible,input[type=radio]:focus-visible,input[type=range]:focus-visible{outline:2px solid #3973B0;outline-offset:2px}';
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    function target(){
      var m=document.querySelector('main');if(m)return m;
      var hs=document.querySelectorAll('h1');
      for(var i=0;i<hs.length;i++){var h=hs[i];if(h.offsetParent!==null&&!h.closest('[class*="gate"],[role=dialog]'))return h;}
      return null;
    }
    function init(){
      if(document.querySelector('.vx-skip')||!target())return;
      var a=document.createElement('a');a.className='vx-skip';a.href='#vx-main';a.textContent='Skip to main content';
      a.addEventListener('click',function(e){
        var t=target();if(!t)return;e.preventDefault();
        if(!t.hasAttribute('tabindex'))t.setAttribute('tabindex','-1');
        t.focus();t.scrollIntoView();
      });
      document.body.insertBefore(a,document.body.firstChild);
    }
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  }catch(e){}
})();
