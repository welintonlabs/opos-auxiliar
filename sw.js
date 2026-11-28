// Con conexión, al abrir la app se pide la última versión publicada.
// La copia guardada solo se usa sin conexión o si la red tarda demasiado.
const C='opos-v3',F=['./','index.html','questions.js','lessons.js','ampliacion.js','manifest.webmanifest','icon-192.png','icon-512.png'];
const ESPERA=4000;

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));
  self.skipWaiting();
});

self.addEventListener('activate',e=>{
  // Solo se borran las cachés de esta app: el dominio github.io se comparte con otros repositorios.
  e.waitUntil(caches.keys()
    .then(k=>Promise.all(k.filter(x=>x.startsWith('opos-')&&x!==C).map(x=>caches.delete(x))))
    .then(()=>self.clients.claim()));
});

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.origin===location.origin)e.respondWith(primeroRed(e));
  else if(/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname))e.respondWith(primeroCache(e.request));
});

// Archivos de la app: primero la red.
async function primeroRed(e){
  const req=e.request,c=await caches.open(C);
  // no-cache obliga a preguntar al servidor aunque el navegador tenga una copia reciente.
  const red=fetch(req,{cache:'no-cache'}).then(async res=>{
    if(res.ok)await c.put(req,res.clone()).catch(()=>{});
    return res;
  });
  e.waitUntil(red.catch(()=>{}));
  const guardado=async()=>await c.match(req,{ignoreSearch:true})||(req.mode==='navigate'?c.match('index.html'):undefined);
  try{
    const res=await Promise.race([red,new Promise((_,no)=>setTimeout(no,ESPERA))]);
    return res.ok?res:await guardado()||res;
  }catch{
    return await guardado()||red;
  }
}

// Fuentes de Google: no cambian, se sirven desde la copia guardada.
async function primeroCache(req){
  const c=await caches.open(C),r=await c.match(req);
  if(r)return r;
  const res=await fetch(req);
  if(res.ok||res.type==='opaque')await c.put(req,res.clone()).catch(()=>{});
  return res;
}
