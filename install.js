(function(){
'use strict';
var bar=document.getElementById('awpwa'),txt=document.getElementById('awpwa_t'),btn=document.getElementById('awpwa_b'),x=document.getElementById('awpwa_x');
var standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.MSStream;
var deferred=null,KEY='awpwa_hide';
function hidden(){try{return localStorage.getItem(KEY)==='1'}catch(e){return false}}
function show(msg,withBtn){if(!bar||standalone||hidden()||!navigator.onLine)return;txt.textContent=msg;btn.hidden=!withBtn;bar.hidden=false}
if(x)x.onclick=function(){bar.hidden=true;try{localStorage.setItem(KEY,'1')}catch(e){}};
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;show('\u062b\u0628\u0651\u062a \u0623\u062f\u0648\u0627\u062a \u0623\u0648\u0644\u0627\u0645\u064a \u0639\u0644\u0649 \u062c\u0647\u0627\u0632\u0643. \u0627\u0644\u0623\u062f\u0648\u0627\u062a \u0627\u0644\u062a\u064a \u0641\u062a\u062d\u062a\u0647\u0627 \u0645\u0631\u0629 \u062a\u0639\u0645\u0644 \u0628\u0644\u0627 \u0625\u0646\u062a\u0631\u0646\u062a.',true)});
if(btn)btn.onclick=function(){if(!deferred)return;deferred.prompt();deferred.userChoice.then(function(){deferred=null;bar.hidden=true})};
window.addEventListener('appinstalled',function(){if(bar)bar.hidden=true;try{localStorage.setItem(KEY,'1')}catch(e){}});
if(ios&&!standalone)show('\u0644\u0644\u062a\u062b\u0628\u064a\u062a \u0639\u0644\u0649 \u0622\u064a\u0641\u0648\u0646: \u0627\u0636\u063a\u0637 \u0645\u0634\u0627\u0631\u0643\u0629 \u062b\u0645 \u00ab\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629\u00bb.',false);
function offline(){if(!navigator.onLine&&bar&&!standalone){txt.textContent='\u0623\u0646\u062a \u0628\u0644\u0627 \u0625\u0646\u062a\u0631\u0646\u062a. \u0627\u0644\u0623\u062f\u0648\u0627\u062a \u0627\u0644\u0645\u062d\u0641\u0648\u0638\u0629 \u062a\u0639\u0645\u0644.';btn.hidden=true;bar.hidden=false}}
window.addEventListener('offline',offline);offline();
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}
})();
