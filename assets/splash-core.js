(function(){try{if(sessionStorage.getItem('pp_splash'))return;sessionStorage.setItem('pp_splash','1')}catch(e){}
var s=document.currentScript||document.querySelector('script[src*="splash-core"]'),d=s?s.dataset:{};
var t=String(d.title||''),m=t.match(/^(.*)(픽)$/),th=m?m[1]+'<span style="color:#ffd9a8">'+m[2]+'</span>':t;
var el=document.createElement('div');el.id='ppsplash';
el.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#1b4fd8;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 24px;font-family:"Noto Sans KR","Pretendard Variable",Pretendard,sans-serif;transition:opacity .45s';
el.innerHTML='<div style="font-size:13.5px;font-weight:500;letter-spacing:.02em;opacity:.9">[ '+(d.slogan||'')+' ]</div>'
+'<div style="margin:16px 0 0;padding:14px 6px 12px;border-top:2px solid rgba(255,255,255,.85);border-bottom:2px solid rgba(255,255,255,.85);font-family:PPHead,\'Noto Sans KR\',sans-serif;font-size:46px;font-weight:400;line-height:1.1;letter-spacing:-.01em;min-width:200px">'+th+'</div>'
+'<div style="margin-top:16px;font-size:14.5px;font-weight:500;opacity:.9">'+(d.sub||'강의 · 학습 진단 · 진학 정보')+'</div>'
+(d.logo?'<img src="'+d.logo+'" alt="" style="position:absolute;bottom:44px;height:34px">':'');
function go(){document.body.appendChild(el);var done=false,out=function(){if(done)return;done=true;setTimeout(function(){el.style.opacity='0';setTimeout(function(){el.remove()},480)},1200)};
try{document.fonts.load('46px PPHead').then(out,out)}catch(e){out()}setTimeout(out,900)}
document.body?go():document.addEventListener('DOMContentLoaded',go)})();
