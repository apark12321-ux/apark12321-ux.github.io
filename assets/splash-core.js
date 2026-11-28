(function(){try{if(sessionStorage.getItem('pp_splash'))return;sessionStorage.setItem('pp_splash','1')}catch(e){}
var s=document.currentScript||document.querySelector('script[src*="splash-core"]'),d=s?s.dataset:{};
var el=document.createElement('div');el.id='ppsplash';
el.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#1b4fd8;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:"Noto Sans KR","Pretendard Variable",Pretendard,sans-serif;transition:opacity .45s';
el.innerHTML='<div style="font-size:38px;font-weight:800;letter-spacing:-.04em">'+(d.title||'')+'</div><div style="margin-top:12px;font-size:15px;font-weight:500;opacity:.85">'+(d.slogan||'')+'</div>'+(d.logo?'<img src="'+d.logo+'" alt="" style="position:absolute;bottom:44px;height:34px">':'');
function go(){document.body.appendChild(el);setTimeout(function(){el.style.opacity='0';setTimeout(function(){el.remove()},480)},1100)}
document.body?go():document.addEventListener('DOMContentLoaded',go)})();
