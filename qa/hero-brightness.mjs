import path from 'node:path';
import {chromium} from 'playwright-core';
import {writeFile} from 'node:fs/promises';
import {serve, pages, executablePath, root} from './server.mjs';

const {server, origin} = await serve();
const rows = [];
let browser;
try {
  browser = await chromium.launch({timeout:1800000,executablePath, args:['--no-sandbox']});
  for (const route of pages.filter(Boolean)) for (const width of [360,390,430,768,1280,1440,1920]) {
    const page = await browser.newPage({viewport:{width,height:({768:1024,1280:800,1440:900,1920:1080})[width] || 844}, reducedMotion:'reduce'});
    page.setDefaultTimeout(1800000);
    await page.goto(origin+'/'+route);
    const clip = await page.evaluate(async () => {
      await document.fonts.ready;
      await document.querySelector('.hero img').decode();
      for (const el of document.querySelectorAll('.hero,.hero picture,.hero img')) {
        const s=getComputedStyle(el);
        if (s.filter!=='none'||s.opacity!=='1'||s.mixBlendMode!=='normal') throw Error('Image compositing on '+el.tagName);
      }
      const y=Math.ceil(document.querySelector('header').getBoundingClientRect().bottom);
      return {x:0,y,width:innerWidth,height:Math.floor(document.querySelector('.hero-copy').getBoundingClientRect().top)-y};
    });
    if (clip.height < 120 || clip.y>80) throw Error('Insufficient clear area on '+route);
    const render = (await page.screenshot({clip})).toString('base64');
    // Render only the chosen WebP. Preserve the phone rotation and the wide crops.
    await page.evaluate(async () => {
      const hero = document.querySelector('.hero img');
      const src = new URL(hero.currentSrc);
      if (src.origin !== location.origin || !/^\/images\/[\w-]+\.webp$/.test(src.pathname)) throw Error('Expected a local WebP');
      const photo = new Image();
      photo.src = src.href;
      await photo.decode();
      const style = getComputedStyle(hero);
      photo.style.position = 'absolute';
      for (const key of ['width','height','left','top','objectFit','objectPosition']) {
        photo.style[key] = style[key];
      }
      // Keep percentage translations. Serialising a transform matrix rounds subpixels.
      photo.style.transform = hero.computedStyleMap().get('transform').toString();
      document.body.replaceChildren(photo);
    });
    const original = (await page.screenshot({clip})).toString('base64');
    const luminance = await page.evaluate(async ([render,original])=>{
      const canvas=document.createElement('canvas');
      async function pixels(png) {
        const img = new Image();
        img.src = 'data:image/png;base64,'+png;
        await img.decode();
        canvas.width=img.width;
        canvas.height=img.height;
        const ctx=canvas.getContext('2d',{willReadFrequently:true});
        ctx.drawImage(img,0,0);
        return ctx.getImageData(0,0,img.width,img.height).data;
      }
      const a=await pixels(render), b=await pixels(original);
      const linear=Array.from({length:256},(_,i)=>i<=10 ? i/3294.6 : ((i/255+.055)/1.055)**2.4);
      let left=0, right=0;
      for(let i=0;i<a.length;i+=4) {
        if (a[i]!==b[i] || a[i+1]!==b[i+1] || a[i+2]!==b[i+2]) throw Error('Pixel mismatch in clear band on '+location.pathname+' at '+innerWidth+'px');
        left+=.2126*linear[a[i]]+.7152*linear[a[i+1]]+.0722*linear[a[i+2]];
        right+=.2126*linear[b[i]]+.7152*linear[b[i+1]]+.0722*linear[b[i+2]];
      }
      return [4*left/a.length,4*right/b.length,100*Math.abs(left-right)/Math.max(right,Number.EPSILON)];
    },[render,original]);
    rows.push([route,width,clip.y,clip.y+clip.height,...luminance]);
    await page.close();
  }
} finally {await browser?.close();server.close();}
const worst=rows.reduce((a,b)=>a[6]>b[6]?a:b);
const summary='Maximum mean luminance difference '+worst[6].toFixed(3)+'% ('+worst[0]+', '+worst[1]+'px).';
await writeFile(path.join(root, 'hero-brightness.md'),['# Hero brightness','',summary,'','Full-width band from header bottom to copy top, excluding the navbar and lower copy gradient. Linear sRGB relative luminance. The reference renders the selected local WebP at the same size, position and rotation without overlays. Hero, picture and image computed styles verified at opacity 1, filter none and normal blending.','','| Page | Width | Start y | End y (exclusive) | Render | Reference | Difference % |','|---|---:|---:|---:|---:|---:|---:|',...rows.map(r=>'| '+r.map((v,i)=>i>=4?v.toFixed(5):v).join(' | ')+' |'),''].join('\n'));
console.log(summary);
if(worst[6]!==0) process.exitCode=1;
