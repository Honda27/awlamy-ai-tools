'use strict';
var VERSION='awlamy-ai-c7f2a91d04';
var CORE=["./", "about.html", "agent.html", "audiotrim.html", "bgremove.html", "compress.html", "contact.html", "cropimg.html", "cv.html", "free-ai-plan-limits.html", "gif.html", "imgconv.html", "index.html", "jsontool.html", "ocr.html", "palette.html", "pdf.html", "privacy.html", "qrmaker.html", "recorder.html", "study.html", "texttools.html", "transcribe.html", "tts.html", "units.html", "upscale.html", "video.html", "watermark.html", "manifest.webmanifest", "install.js", "offline.html", "fonts/cairo.css", "fonts/cairo-0.woff2", "fonts/cairo-1.woff2", "fonts/cairo-2.woff2", "icons/apple-touch-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/icon.svg"];
var EXTERNAL=["https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js", "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js", "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js", "https://cdn.jsdelivr.net/npm/tesseract.js@7/dist/tesseract.min.js", "https://www.gstatic.com/external_hosted/clipboardjs/clipboard.min.js"];
var RUNTIME=VERSION+'-runtime';
var SKIP=/(^|\.)(huggingface\.co|hf\.co)$/;
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(VERSION).then(function(c){
    return Promise.all([c.addAll(CORE)].concat(EXTERNAL.map(function(u){return c.add(new Request(u,{mode:'cors'})).catch(function(){})})));
  }).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('awlamy-ai-')===0&&k!==VERSION&&k!==RUNTIME}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
function put(name,req,res){if(res&&res.status===200&&(res.type==='basic'||res.type==='cors')){var cp=res.clone();caches.open(name).then(function(c){c.put(req,cp)})}return res}
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET'||req.headers.has('range'))return;
  var u=new URL(req.url);
  if(u.origin===location.origin){
    if(req.mode==='navigate'){
      e.respondWith(caches.match(req,{ignoreSearch:true}).then(function(hit){
        var net=fetch(req).then(function(r){return put(VERSION,new Request(u.origin+u.pathname),r)}).catch(function(){return null});
        if(hit){e.waitUntil(net);return hit}
        return net.then(function(r){return r||caches.match('offline.html')});
      }));
      return;
    }
    e.respondWith(caches.match(req).then(function(hit){return hit||fetch(req).then(function(r){return put(VERSION,req,r)})}));
    return;
  }
  if(SKIP.test(u.hostname))return;
  if(/(^|\.)(jsdelivr\.net|gstatic\.com|projectnaptha\.com|unpkg\.com)$/.test(u.hostname)){
    e.respondWith(caches.match(req).then(function(hit){return hit||fetch(req).then(function(r){return put(RUNTIME,req,r)})}));
  }
});
