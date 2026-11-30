(()=>{
const seen=new Set(),images=new Set();let queued=false;
function preloadImage(src){if(images.has(src))return;images.add(src);const im=new Image();im.decoding='async';im.src=src}
async function warm(href){try{const url=new URL(href,location.href);if(url.origin!==location.origin||!url.pathname.endsWith('.html')||seen.has(url.href))return;seen.add(url.href);const link=document.createElement('link');link.rel='prefetch';link.href=url.href;document.head.append(link);if(!/^https?:$/.test(location.protocol))return;const response=await fetch(url.href,{cache:'force-cache'});if(!response.ok)return;const doc=new DOMParser().parseFromString(await response.text(),'text/html');[...doc.querySelectorAll('img[src]')].slice(0,4).forEach(img=>{const src=img.getAttribute('src');if(src&&!src.includes('${'))preloadImage(new URL(src,url).href)});doc.querySelectorAll('link[rel="stylesheet"],script[src]').forEach(e=>{const l=document.createElement('link');l.rel='prefetch';l.href=new URL(e.getAttribute('href')||e.getAttribute('src'),url).href;document.head.append(l)})}catch{}}
for(const event of ['pointerover','focusin','touchstart'])document.addEventListener(event,e=>{const a=e.target.closest('a[href]');if(a)warm(a.href)},{passive:true});
const paths={ 'index.html':['self.html','action.html'],'self.html':['test.html'],'test.html':['result.html'],'result.html':['career.html'],'action.html':['resume-editor.html']};
const current=location.pathname.split('/').pop()||'index.html';
const idle=window.requestIdleCallback||((fn)=>setTimeout(fn,300));idle(()=>{(paths[current]||[]).forEach(warm);document.querySelectorAll('a[href]').forEach(a=>warm(a.href))});
if(current==='self.html')preloadImage(new URL('assets/test/181.webp',location.href).href);
if(current==='test.html')preloadImage(new URL('assets/result/popup-layout.webp',location.href).href);
})();
