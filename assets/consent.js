/* Lateral Consultants: cookie notice and Google Analytics. Nothing loads until the visitor accepts. */
(function(){
  var st=document.createElement('style');st.textContent="#cc{position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;background:#282828;color:#F5F5ED;border:1px solid #282828;box-shadow:6px 6px 0 #BBA6FF;display:flex;flex-wrap:wrap;align-items:center;gap:16px 24px;padding:18px 22px;font-family:'Hanken Grotesk',sans-serif;max-width:880px;margin:0 auto;box-sizing:border-box}\n#cc[hidden]{display:none}\n#cc .cct{flex:1 1 360px;font-size:15px;line-height:1.5;color:#E4E4DD}\n#cc .ccl{display:block;font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:0.1em;text-transform:uppercase;color:#CDBDFF;font-weight:500;margin-bottom:4px}\n#cc .ccb{display:flex;gap:10px;flex-wrap:wrap}\n#cc button{cursor:pointer;font-family:'JetBrains Mono',monospace;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;padding:12px 20px;border-radius:0}\n#cc .cca{background:#BBA6FF;color:#282828;border:1px solid #BBA6FF;font-weight:500}\n#cc .cca:hover{background:#F5F5ED;border-color:#F5F5ED}\n#cc .ccd{background:transparent;color:#F5F5ED;border:1px solid #6E6E6A}\n#cc .ccd:hover{border-color:#F5F5ED}\n#cc button:focus-visible{outline:2px solid #BBA6FF;outline-offset:2px}\n@media (max-width: 720px){#cc{left:8px;right:8px;bottom:8px;padding:16px}#cc .ccb{width:100%}#cc button{flex:1 1 0}}\n#cc .cct a{color:#CDBDFF;text-underline-offset:3px}\n";document.head.appendChild(st);
  var box=document.createElement('div');box.id='cc';box.setAttribute('role','region');box.setAttribute('aria-label','Cookie notice');box.hidden=true;
  box.innerHTML='<div class="cct"><span class="ccl">Cookies</span>We use Google Analytics to count visits and see which parts of this page are useful. It only runs if you accept. No ads, and nothing is sold. <a href="privacy.html">Privacy policy</a></div><div class="ccb"><button type="button" class="ccd" id="ccNo">Decline</button><button type="button" class="cca" id="ccYes">Accept</button></div>';
  document.body.appendChild(box);
})();
(function(){
  var GA_ID='G-2Z5X1JBYFC'; /* Google Analytics measurement ID */
  var KEY='lc_consent',box=document.getElementById('cc'),loaded=false,on=false;
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){dataLayer.push(arguments);};
  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function load(){
    if(loaded||!/^G-[A-Z0-9]{6,}$/.test(GA_ID)||GA_ID==='G-XXXXXXXXXX')return;
    loaded=true;
    gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
    gtag('js',new Date());
    gtag('config',GA_ID);
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.appendChild(s);
  }
  function track(name,params){if(loaded&&on)gtag('event',name,params||{});}
  window.lcTrack=track;
  function choose(v){set(v);box.hidden=true;if(v==='granted'){on=true;if(loaded)gtag('consent','update',{analytics_storage:'granted'});else load();}else{on=false;if(loaded)gtag('consent','update',{analytics_storage:'denied'});}}
  document.getElementById('ccYes').addEventListener('click',function(){choose('granted')});
  document.getElementById('ccNo').addEventListener('click',function(){choose('denied')});
  var c=get();
  if(c==='granted'){on=true;load();}else if(c!=='denied')box.hidden=false;
  var reopen=document.getElementById('ccSettings');
  if(reopen)reopen.addEventListener('click',function(){
    box.hidden=false;
    document.getElementById('ccYes').focus();
  });

  /* Events */
  function where(a){
    if(a.classList.contains('navbook'))return 'nav';
    if(a.classList.contains('badge'))return 'badge';
    if(a.id==='bookbtn')return 'contact';
    var sec=a.closest('[id]');
    return sec&&sec.id!=='book'?sec.id:'hero';
  }
  var books=document.querySelectorAll('a[href="#book"], #bookbtn');
  for(var i=0;i<books.length;i++){books[i].addEventListener('click',function(){track('book_call_click',{button_location:where(this)})});}
  var demos=document.querySelectorAll('a.demolink');
  for(var j=0;j<demos.length;j++){demos[j].addEventListener('click',function(){var s=this.closest('[id]');track('demo_link_click',{link_location:s&&s.id?s.id:'hero'})});}
  var mail=document.querySelector('a[href^="mailto:"]');
  if(mail)mail.addEventListener('click',function(){track('email_click',{link_location:'contact'})});
  var n=document.getElementById('estDeals'),r=document.getElementById('estRange'),tm=null,sent=0,first=false;
  function calc(){
    if(!first){first=true;track('calculator_start');}
    clearTimeout(tm);
    tm=setTimeout(function(){
      if(sent>=5)return;sent++;
      var d=parseInt(n.value,10);if(isNaN(d)||d<1)return;
      track('calculator_use',{deals_per_month:d,hours_saved:d*6});
    },1500);
  }
  if(n&&r){n.addEventListener('input',calc);r.addEventListener('input',calc);}
})();
