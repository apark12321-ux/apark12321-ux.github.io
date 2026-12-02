(function(){
var H=location.pathname==='/'||location.pathname==='/index.html';
var GC=function(g){return g<=2?'#6fa8c7':g<=4?'#3d7ea6':g<=6?'#2a5d82':g<=9?'#f0883a':'#23294d'};
var GK=function(g){return g<=6?'초'+g:g<=9?'중'+(g-6):'고1'};
var I={home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'};
var sv=function(k){return '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+I[k]+'</svg>'};
var css='.mtab,.msheet,.mdim{display:none}'+
'@media(max-width:760px){body{padding-bottom:calc(64px + env(safe-area-inset-bottom))!important}.fbar{display:none!important}'+
'.mtab{display:grid;height:calc(62px + env(safe-area-inset-bottom));box-sizing:border-box;grid-template-columns:repeat(5,1fr);position:fixed;left:0;right:0;bottom:0;z-index:2147482000;background:rgba(255,255,255,.97);backdrop-filter:blur(10px);border-top:1px solid #e6e8eb;padding:6px 4px calc(6px + env(safe-area-inset-bottom));font-family:"Noto Sans KR","Pretendard Variable",Pretendard,sans-serif}'+
'.mtab a,.mtab button{display:flex;flex-direction:column;align-items:center;gap:3px;padding:5px 0;border:0;background:none;color:#8a9099;font-weight:600;font-size:11px;line-height:1.2;white-space:nowrap;font-family:inherit;text-decoration:none;letter-spacing:-.02em;cursor:pointer}'+
'.mtab .on{color:#3d7ea6}.mtab .mc{margin-top:-20px}.mtab .mc span{display:grid;place-items:center;width:50px;height:50px;border-radius:50%;background:#3d7ea6;color:#fff;box-shadow:0 8px 18px -6px rgba(61,126,166,.7)}.mtab .mc{color:#3d7ea6}'+
'.mdim{position:fixed;inset:0;background:rgba(15,20,30,.45);z-index:2147482500}.mdim.on{display:block}'+
'.msheet{display:block;position:fixed;left:0;right:0;bottom:0;z-index:2147482600;background:#fff;border-radius:22px 22px 0 0;padding:10px 18px calc(22px + env(safe-area-inset-bottom));transform:translateY(105%);transition:transform .28s cubic-bezier(.3,.8,.3,1);font-family:"Noto Sans KR","Pretendard Variable",Pretendard,sans-serif}'+
'.msheet.on{transform:none}.msheet i{display:block;width:40px;height:4px;border-radius:4px;background:#dfe2e6;margin:0 auto 14px}'+
'.msheet h4{margin:0 0 4px;font-size:19px;font-weight:800;letter-spacing:-.03em;color:#1f2329}.msheet p{margin:0 0 16px;font-size:13.5px;color:#8a9099;font-weight:500}'+
'.msheet div{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}.msheet div a{display:flex;flex-direction:column;align-items:center;justify-content:center;height:62px;border-radius:14px;background:#f3f3f5;text-decoration:none;font-weight:800;font-size:17px;color:var(--c)}.msheet div a small{font-size:11px;color:#9aa0a6;font-weight:600}'+
'.totop{bottom:calc(78px + env(safe-area-inset-bottom))!important;right:auto!important;left:14px!important}#nl-badge-frame{bottom:calc(74px + env(safe-area-inset-bottom))!important}.msopen #nl-badge-frame{visibility:hidden!important}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var gs='';for(var g=1;g<=10;g++)gs+='<a href="/#g='+g+'" style="--c:'+GC(g)+'">'+GK(g)+'<small>'+(g<=6?'초등':g<=9?'중학':'고등')+'</small></a>';
var w=document.createElement('div');
w.innerHTML='<div class="mdim" id="mdim"></div><div class="msheet" id="msheet"><i></i><h4>학년 선택</h4><p>학년 선택 시 과목별 단원 강의로 이동</p><div>'+gs+'</div></div>'+
'<nav class="mtab" id="mtab"><a href="/" data-k="home">'+sv('home')+'홈</a><button data-k="search">'+sv('search')+'검색</button><button class="mc" data-k="grade"><span>'+sv('cap')+'</span>학년별 강의</button><a href="/pick/mamssam/" data-k="diag">'+sv('star')+'학습 진단</a><a href="/#my" data-k="my">'+sv('user')+'내 학습</a></nav>';
while(w.firstChild)document.body.appendChild(w.firstChild);
var $=function(i){return document.getElementById(i)},sh=$('msheet'),dim=$('mdim'),tab=$('mtab');
function sheet(o){sh.classList.toggle('on',o);dim.classList.toggle('on',o);document.documentElement.classList.toggle('msopen',o)}
dim.onclick=function(){sheet(false)};sh.addEventListener('click',function(e){if(e.target.closest('a'))sheet(false)});
tab.querySelector('[data-k=grade]').onclick=function(){sheet(!sh.classList.contains('on'))};
function openSearch(){var nh=$('nh'),q=$('q');if(!nh||!q){try{sessionStorage.setItem('pp_s','1')}catch(e){}location.href='/';return}nh.classList.add('sopen');window.scrollTo({top:0});setTimeout(function(){q.focus()},60)}
tab.querySelector('[data-k=search]').onclick=openSearch;
function mark(){var h=location.hash,k=/^\/pick\/(mamssam|ssaem)/.test(location.pathname)?'diag':location.pathname.indexOf('/pick/')===0?'':H?(h==='#my'?'my':/^#(g|s)=/.test(h)?'grade':/^#q=/.test(h)?'search':'home'):/^\/(lecture|unit)/.test(location.pathname)?'grade':'';
[].forEach.call(tab.children,function(e){e.classList.toggle('on',e.dataset.k===k)})}
mark();window.addEventListener('hashchange',function(){mark();sheet(false)});
if(H){
 var nut=document.querySelector('.nut');if(nut){var b=document.createElement('button');b.className='nmy msb';b.type='button';b.innerHTML=sv('search')+'<span>검색</span>';b.onclick=function(){var nh=$('nh');if(nh.classList.toggle('sopen'))setTimeout(function(){$('q').focus()},60)};nut.insertBefore(b,nut.firstChild)}
 if(location.hash==='#search'){history.replaceState(null,'','/');openSearch()}
 [].forEach.call(document.querySelectorAll('.smg'),function(g,i){var t=g.querySelector('.smt');if(t)t.onclick=function(){if(window.innerWidth<=760)g.classList.toggle('open')}});

 (function(){var nh=$('nh'),na=$('nall'),mg=$('mega'),n1=document.querySelector('.nh1'),box=document.querySelector('.nh2>.in');if(!nh||!na||!mg)return;
 function place(){var m=window.innerWidth<=760;if(m&&na.parentNode!==n1)n1.insertBefore(na,n1.firstChild);else if(!m&&na.parentNode===n1)box.insertBefore(na,box.firstChild)}
 place();window.addEventListener('resize',place);
 new MutationObserver(function(){document.documentElement.classList.toggle('mgopen',mg.classList.contains('on')&&window.innerWidth<=760)}).observe(mg,{attributes:true,attributeFilter:['class']});
 var ly=window.scrollY;window.addEventListener('scroll',function(){if(window.innerWidth>760)return;var y=window.scrollY;if(mg.classList.contains('on')||nh.classList.contains('sopen')){nh.classList.remove('nhide');ly=y;return}
  if(y>ly+6&&y>120)nh.classList.add('nhide');else if(y<ly-6||y<60)nh.classList.remove('nhide');ly=y},{passive:true});
 window.addEventListener('hashchange',function(){nh.classList.remove('nhide','sopen')});
 })();

 (function(){var hg=document.querySelector('.hga'),hh=document.querySelector('.hgh');if(hh)hh.onclick=function(){hg.classList.toggle('open')};
 [].forEach.call(document.querySelectorAll('#mega .mgc h4'),function(h){h.onclick=function(){if(window.innerWidth>760)return;var c=h.parentNode,o=c.classList.contains('open');[].forEach.call(document.querySelectorAll('#mega .mgc'),function(x){x.classList.remove('open')});if(!o)c.classList.add('open')}});
 var room=document.getElementById('room');if(!room)return;
 function sel(lab,links){var l=document.createElement('label'),sm=document.createElement('small'),se=document.createElement('select');sm.textContent=lab;se.setAttribute('aria-label',lab+' 선택');
  [].forEach.call(links,function(a){var o=document.createElement('option');o.value=a.getAttribute('href');o.textContent=a.textContent;if(a.classList.contains('on'))o.selected=true;se.appendChild(o)});
  se.onchange=function(){location.hash=se.value};l.appendChild(sm);l.appendChild(se);return l}
 function build(){var gs=room.querySelector('.ttl .gs'),st=room.querySelector('.stab');if(!gs||!st||room.querySelector('.msel'))return;
  var d=document.createElement('div');d.className='msel';d.appendChild(sel('학년',gs.querySelectorAll('a')));d.appendChild(sel('과목',st.querySelectorAll('a')));
  var t=room.querySelector('.ttl');t.appendChild(d)}
 new MutationObserver(build).observe(room,{childList:true,subtree:true});build();
 })();
 try{if(!JSON.parse(localStorage.getItem('pp_recent')||'[]')[0])document.documentElement.classList.add('norecent')}catch(e){}
}

(function(){
var P=location.pathname.replace(/\/$/,''),hd=document.querySelector('body>header .in'),D=document.documentElement;
var PK=/^\/pick\//.test(P);
var c='.mmore,.msrch{display:none}@media(max-width:760px){'+
'html,body{overflow-x:clip;max-width:100%}'+
'.totop{right:14px!important;left:auto!important;opacity:0;pointer-events:none;transition:opacity .2s}html.mscr .totop{opacity:1;pointer-events:auto}'+
(PK?'body>nav.tabs{bottom:calc(70px + env(safe-area-inset-bottom))!important}#toast{bottom:156px!important}body:has(>nav.tabs){padding-bottom:140px!important}':
'body>header .in{height:52px!important;padding:0 16px!important;justify-content:space-between}body>header .lg{font-size:21px!important}body>header nav{display:none!important}'+
'.msrch{display:grid;place-items:center;width:40px;height:40px;color:#1f2329;margin-right:-8px}'+
'.hero{padding:16px 0!important}.hero .in,main .in{padding:0 16px!important}.bc{font-size:12px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hero h1{font-size:21px!important;margin:4px 0 6px!important}.lead{font-size:14px!important;line-height:1.55!important}.hero .btn{padding:8px 16px!important;font-size:14px;margin-top:10px!important}'+
'body>main{padding:6px 0 30px!important}body>main h2{font-size:17.5px!important;margin:24px 0 10px!important;padding-left:10px!important;border-left-width:4px!important}body>main p,body>main li{font-size:15px!important}.box{padding:14px 16px!important}'+
'.grid{grid-template-columns:minmax(0,1fr)!important;gap:8px!important}.grid li{min-width:0;margin:0!important}.grid .card{min-width:0;overflow:hidden;padding:12px 14px!important;border-radius:12px!important}.grid .card b{font-size:16px!important}.grid .card small{font-size:12px!important}.grid .card span{font-size:13px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px!important}'+
'.vids{grid-template-columns:minmax(0,1fr)!important;gap:8px!important}.vids li{display:grid;grid-template-columns:132px 1fr;align-items:center;border-radius:10px!important;margin:0!important}.vids li.play{grid-template-columns:1fr}.vids p{font-size:13.5px!important;padding:6px 10px!important}.vids p small{font-size:12px;margin-top:2px}.yt i{width:34px!important;height:34px!important;font-size:12px}.vids li.play .yt i{display:none}'+
'.vids.mcut li:nth-child(n+7){display:none}.mmore{display:block;width:100%;margin:10px 0 0;padding:12px;border:1px solid #dfe2e6;border-radius:12px;background:#fff;font-weight:700;font-size:14.5px;font-family:inherit;color:#1f2329}'+
'h2.macc{display:flex;justify-content:space-between;align-items:center;margin:8px 0 0!important;padding:14px!important;border:1px solid #e6e8eb!important;border-radius:12px;background:#fff;font-size:16px!important}h2.macc:after{content:"";width:8px;height:8px;border-right:2px solid #8a9099;border-bottom:2px solid #8a9099;transform:rotate(45deg);transition:transform .2s;margin-right:4px}h2.macc.open{border-color:#3d7ea6!important;color:#3d7ea6}h2.macc.open:after{transform:rotate(-135deg);border-color:#3d7ea6}h2.macc+ul{display:none!important;margin:8px 0 4px!important}h2.macc.open+ul{display:grid!important}'+
'body>footer{padding-bottom:96px!important}')+
'}';
var st=document.createElement('style');st.textContent=c;document.head.appendChild(st);
window.addEventListener('scroll',function(){D.classList.toggle('mscr',window.scrollY>500)},{passive:true});
if(hd&&!H&&hd.querySelector('.lg')&&!hd.querySelector('.msrch')){var a=document.createElement('a');a.className='msrch';a.href='/';a.onclick=function(){try{sessionStorage.setItem('pp_s','1')}catch(e){}};a.setAttribute('aria-label','검색');a.innerHTML=sv('search');hd.appendChild(a)}
if(H){try{if(sessionStorage.getItem('pp_s')){sessionStorage.removeItem('pp_s');setTimeout(openSearch,200)}}catch(e){}}
if(P==='/lecture'||P==='/lecture.html'){[].forEach.call(document.querySelectorAll('main h2'),function(h){var u=h.nextElementSibling;if(!u||!u.classList.contains('grid'))return;h.classList.add('macc');h.setAttribute('role','button');h.tabIndex=0;h.onclick=function(){var o=h.classList.contains('open');[].forEach.call(document.querySelectorAll('h2.macc.open'),function(x){x.classList.remove('open')});if(!o){h.classList.add('open');if(window.innerWidth<=760)setTimeout(function(){window.scrollTo({top:h.getBoundingClientRect().top+window.scrollY-60,behavior:'smooth'})},30)}}})}
var vd=document.querySelector('ul.vids');
if(vd){var n=vd.children.length;if(n>6){vd.classList.add('mcut');var b=document.createElement('button');b.type='button';b.className='mmore';b.textContent='단원 강의 '+n+'편 전체 보기';b.onclick=function(){vd.classList.remove('mcut');b.remove()};vd.parentNode.insertBefore(b,vd.nextSibling)}
 document.addEventListener('click',function(e){var y=e.target.closest('.yt');if(y&&y.parentNode.tagName==='LI')y.parentNode.classList.add('play')})}
var on=document.querySelector('#ppbar .pt a.on');if(on){var pt=on.parentNode;pt.scrollLeft=on.offsetLeft-(pt.clientWidth-on.offsetWidth)/2}
})();
})();
