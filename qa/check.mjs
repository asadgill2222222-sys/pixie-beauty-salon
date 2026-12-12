import { dependency } from './dependencies.mjs';
import { inspectContrast } from './contrast-render.mjs';
const { chromium } = (await dependency('playwright-core')).default;
import { pages, serve, mobile, executablePath } from './server.mjs';

const widths = [360,390,430];
const routes = [...pages, '404.html'];
const order = [
  '/index.html', '/services.html', '/services/hair-colour.html', '/services/toner.html',
  '/services/nail-extensions.html', '/services/lashes.html', '/how-a-visit-works.html',
  '/planning-your-look.html', '/style-inspiration.html', '/about.html', '/faq.html', '/contact.html'
];
const {server, origin} = await serve();
const issues = [];
let browser;

function inspectLayout() {
  const errors = [];
  if (document.documentElement.scrollWidth > document.documentElement.clientWidth) errors.push('Horizontal overflow');
  const scope = document.querySelector('dialog[open]') || document.body;
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  for (let node; (node = walker.nextNode());) {
    if (!node.textContent.trim() || node.parentElement.closest('script,style,svg')) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    if (range.getBoundingClientRect().height && node.parentElement.checkVisibility() &&
        parseFloat(getComputedStyle(node.parentElement).fontSize) < 16) {
      errors.push('Small text: ' + node.textContent.trim());
    }
  }
  for (const el of scope.querySelectorAll('a,button,summary,input,select,textarea')) {
    if (!el.checkVisibility({visibilityProperty:true})) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width < 44 || rect.height < 44) errors.push('Small target: ' + el.outerHTML.slice(0,120));
  }
  const footer = document.querySelector('footer');
  for (const summary of footer.querySelectorAll('summary')) {
    if (summary.getBoundingClientRect().height !== 56) errors.push('Small footer summary');
  }
  for (const link of footer.querySelectorAll('a')) {
    if (getComputedStyle(link).textDecorationLine.includes('underline')) errors.push('Footer underline at rest');
  }
  if (footer.querySelectorAll('details').length!==3) errors.push('Expected three footer columns');
  for(const link of footer.querySelectorAll('details a')){
    if(link.checkVisibility() && (link.offsetHeight>46 || link.offsetWidth>footer.clientWidth)) errors.push('Uneven footer link '+link.textContent);
  }
  if (footer.querySelector('.big').scrollWidth > footer.clientWidth) errors.push('Wordmark overflow');
  for(const el of scope.querySelectorAll('h1,h2,h3,dt')){
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let node; (node = walker.nextNode());) for (const word of node.textContent.matchAll(/[A-Za-z’]+/g)){
      const range=document.createRange();
      range.setStart(node,word.index);
      range.setEnd(node,word.index+word[0].length);
      if(range.getClientRects().length>1) errors.push('Split word '+word[0]);
    }
  }
  return errors;
}

async function inspectReferences({servicePage,order}) {
  const errors = [];
  const urls = new Set();
  const published = new URL(document.querySelector('link[rel=canonical]').getAttribute('href'));
  const canonicalPath = location.pathname === '/index.html' ? '/' : location.pathname;
  if (published.href !== published.origin + canonicalPath ||
      document.querySelector('meta[property="og:url"]')?.content !== published.href) {
    errors.push('Canonical or social URL mismatch');
  }
  const missing = location.pathname === '/404.html';
  if (missing && (!document.querySelector('meta[name=robots][content=noindex]') ||
      document.querySelector('.hero img') ||
      [...document.querySelectorAll('.hero a')].map(a => a.pathname).join() !== '/index.html,/services.html,/contact.html')) {
    errors.push('Invalid 404 navigation or metadata');
  }
  const expected = new URL('https://wa.me/971542001556');
  function checkReference(value, base, isLink = false) {
    let url;
    try {
      url = new URL(value, base);
    } catch {
      errors.push('Invalid URL ' + value);
      return;
    }
    if (isLink && /wa\.me/i.test(value)) {
      if (url.origin !== expected.origin || url.pathname !== expected.pathname ||
          url.username || url.password || url.hash || /%(?![0-9a-f]{2})/i.test(value) ||
          [...url.searchParams.keys()].some(key => key !== 'text') ||
          (url.search && (url.searchParams.getAll('text').length !== 1 || !url.searchParams.get('text')?.trim()))) {
        errors.push('Invalid WhatsApp link ' + value);
      }
    }
    if (isLink && url.hostname === 'wa.me' && !url.searchParams.get('text')?.startsWith("Hello PIXIE, ")) errors.push('Incorrect prefill');
    if (url.protocol === 'tel:' && url.href !== 'tel:+971542001556') errors.push('Incorrect phone');
    if (url.hostname.endsWith('google.com') && url.href !== 'https://www.google.com/maps/search/?api=1&query=PIXIE%20Beauty%20Salon&query_place_id=ChIJ8V5c69FbXz4RvM7kYM7eoXQ') errors.push('Incorrect Maps link');
    if (url.origin === published.origin) url = new URL(url.pathname + url.search + url.hash, location.origin);
    if (url.origin === location.origin) urls.add(url.href);
    else if (!isLink && !['data:', 'blob:'].includes(url.protocol)) errors.push('Remote asset ' + value);
  }
  for (const el of document.querySelectorAll('[src],[href],[srcset],[imagesrcset],meta[property="og:image"],meta[property="og:url"],meta[name="twitter:image"]')) {
    for (const key of ['src','href','srcset','imagesrcset','content']) {
      const value = el.getAttribute(key);
      if (!value) continue;
      const items = key.endsWith('srcset') ? value.split(',').map(item => item.trim().split(/\s+/)[0]) : [value];
      for (const item of items) checkReference(item, document.baseURI, el.tagName === 'A');
    }
  }
  const visitedSheets = new Set();
  function inspectSheet(sheet) {
    if (visitedSheets.has(sheet)) return;
    visitedSheets.add(sheet);
    const base = sheet.href || document.baseURI;
    for (const rule of sheet.cssRules) {
      for (const match of rule.cssText.matchAll(/url\(\s*["']?([^"')]+?)["']?\s*\)/gi)) checkReference(match[1], base);
      if (rule.styleSheet) inspectSheet(rule.styleSheet);
    }
  }
  for (const sheet of document.styleSheets) inspectSheet(sheet);
  for(const el of document.querySelectorAll('.hero-copy,.hero-copy *,header .word,header button')){
    const style=getComputedStyle(el);
    if(style.backgroundColor!=='rgba(0, 0, 0, 0)' || style.backgroundImage!=='none') errors.push('Box behind '+el.tagName);
  }
  const floating = document.querySelector('a.float');
  if (!floating || floating.href !== document.querySelector('.closing .primary').href ||
      floating.getAttribute('aria-label') !== 'Chat with PIXIE Beauty Salon on WhatsApp') errors.push('Incorrect floating WhatsApp link');
  const heading=document.querySelector('h1').textContent.trim();
  const messages = {
    'index': "I'd like to book a visit.",
    'services': "I'd like some help choosing from your Services.",
    'how-a-visit-works': "I read How a visit works and would like to arrange mine.",
    'planning-your-look': "I read Planning your look and would like advice.",
    'style-inspiration': "I saved a look from Style inspiration. Can we discuss it?",
    'about': "I read the About page and would like to visit the salon.",
    'faq': "I have a question about FAQ & booking.",
    'contact': "I'm writing from the Contact page to plan a visit."
  };
  const route = location.pathname.slice(1).replace(/\.html$/, '') || 'index';
  const msg = servicePage ? "I'd like to ask about " + heading + "." : messages[missing ? 'index' : route];
  const allowed = ['www.google.com','wa.me','www.fresha.com','www.instagram.com'];
  for (const link of document.links) {
    const url = new URL(link.href);
    if (url.hostname==='wa.me' && url.searchParams.get('text')!=='Hello PIXIE, '+msg) errors.push('Incorrect page prefill');
    if (url.hostname==='www.fresha.com' && (url.href!=='https://www.fresha.com/a/pixie-beauty-salon-sharjah-taryam-tower-n81fi2sb' ||
        link.target!=='_blank' || !link.relList.contains('noopener') || link.textContent!=='See the full menu and book on Fresha')) errors.push('Incorrect online menu');
    if (url.hostname==='www.instagram.com' && (url.href!=='https://www.instagram.com/pixiebeauty.uae/' ||
        (!link.closest('footer') && route!=='contact'))) errors.push('Incorrect social link');
    if(url.origin!==location.origin && url.protocol!=='tel:' && !allowed.includes(url.hostname)) errors.push('Unexpected destination '+url.href);
  }
  if(!document.querySelector('.closing a[href*="fresha.com"]')||!document.querySelector('footer a[href*="instagram.com"]')) errors.push('Missing external link');
  const ratings = [...document.body.innerText.matchAll(/\d\.\d on Google/g)];
  if (ratings.length!==1 || ratings[0][0] !== '4.9 on Google' ||
      !document.querySelector('.closing').innerText.includes(ratings[0][0]) ||
      /\d[\d,]*\s+(?:Google )?reviews?\b/i.test(document.body.innerText)) errors.push('Rating or review count');
  if (document.querySelector('.hero .primary,.hero [href*="wa.me"],.hero button,.hero .reviews')) errors.push('Unexpected hero action');
  if (!missing && !document.querySelector('.hero.home') && document.querySelector('.hero a')) errors.push('Link on inner hero');
  if (!document.querySelector('button.toggle[aria-controls="menu"][aria-label="Open menu"][aria-expanded="false"]') ||
      !document.querySelector('dialog#menu')) errors.push('Menu contract');
  if (route==='how-a-visit-works' && document.querySelectorAll('li.step').length!==8) errors.push('Visit steps');
  if (route==='faq' && ![8,9,10].includes(document.querySelectorAll('.faq-section details').length)) errors.push('Booking answers');
  const preloads = [...document.querySelectorAll('link[rel=preload][as=image]')];
  if (!missing && (!document.querySelector('.hero img') || !preloads.length)) errors.push('Hero or preload missing');
  const fonts = [...document.querySelectorAll('link[rel=preload][as=font][type="font/woff2"][crossorigin]')];
  if (fonts.length !== 2 || !['display','body'].every(name =>
    fonts.some(font => font.href === location.origin + '/fonts/' + name + '.woff2'))) errors.push('Font preload mismatch');
  const tel = document.querySelector('.closing a[href="tel:+971542001556"]');
  const mapLinks = [...document.querySelectorAll('.closing a')].filter(link => link.hostname === 'www.google.com');
  if (!tel || !['Open in Google Maps','Read our reviews on Google'].every(label => mapLinks.some(link => link.textContent === label))) errors.push('Missing contact details');

  for(const el of document.querySelectorAll('footer summary')) if(el.getBoundingClientRect().height<44) errors.push('Small footer summary');
  for(const el of document.querySelectorAll('footer a')) if(getComputedStyle(el).textDecorationLine.includes('underline')) errors.push('Footer underline at rest');
  if(!document.querySelector('footer .big[aria-hidden="true"]')) errors.push('Missing decorative wordmark');
  const menuRoutes = [...document.querySelectorAll('#menu nav a')].map(a=>a.pathname);

  if(menuRoutes.join()!==order.join()) errors.push('Menu routes');
  for(const image of document.images){
    const hero=!!image.closest('.hero');
    if(!image.closest('picture') || !image.srcset || !image.sizes || !image.alt || !image.hasAttribute('width') || !image.hasAttribute('height')) errors.push('Incomplete image metadata');
    if(hero ? image.loading==='lazy'||image.fetchPriority!=='high' : image.loading!=='lazy'||image.decoding!=='async') errors.push('Image loading');
    if (hero) {
      const sources = [...image.closest('picture').querySelectorAll('source,img')];
      if (preloads.length !== sources.length || sources.some(source =>
        !preloads.some(link => link.imageSrcset === source.srcset && link.imageSizes === source.sizes &&
          link.fetchPriority === 'high' && (!source.media || link.media === source.media)))) {
        errors.push('Mismatched hero preload');
      }
      if (preloads.filter(link => matchMedia(link.media || 'all').matches).length !== 1) errors.push('Expected one active hero preload');
    }
  }
  for(const el of document.querySelectorAll('.step picture')) {
    const r=el.getBoundingClientRect();
    if (el.getBoundingClientRect().bottom>el.nextElementSibling.getBoundingClientRect().top+1) errors.push('Phone step order');
    if(Math.abs(r.width/r.height-.8)>.015) errors.push('Step image aspect ratio');
  }
  if (servicePage) {
    for (const selector of ['.spread','.included','.journey','.finishing','.audience','.faq-section','.enquiry','.closing']) {
      if (!document.querySelector(selector)) errors.push('Missing ' + selector);
    }
    if (![3,4].includes(document.querySelectorAll('.step').length) || ![5,6].includes(document.querySelectorAll('.faq-section details').length)) errors.push('Incomplete service sections');
    if (![...document.querySelectorAll('h2')].some(h => h.textContent === 'Who it’s for')) errors.push('Missing audience');
    const name = document.querySelector('h1')?.textContent.trim();
    const prefill = "Hello PIXIE, I'd like to ask about " + name + ".";
    if (![...document.querySelectorAll('a[href^="https://wa.me/"]')].some(link =>
      new URL(link.href).searchParams.get('text') === prefill)) errors.push('Missing exact service enquiry');
  }
  await Promise.all([...urls].map(async href => {
    const url = new URL(href);
    try {
      const response = await fetch(url, {method:url.hash ? 'GET' : 'HEAD'});
      if (!response.ok) {
        errors.push('Missing ' + href);
      } else if (url.hash) {
        const html = new DOMParser().parseFromString(await response.text(), 'text/html');
        if (!html.getElementById(decodeURIComponent(url.hash.slice(1)))) errors.push('Missing fragment ' + href);
      }
    } catch (error) {
      errors.push('Cannot check ' + href + ' (' + error.message + ')');
    }
  }));
  return errors;
}

async function inspectDetails(page, report, servicePage) {
  const details = await page.locator('details').all();
  if (servicePage && !details.length) report('Missing service FAQs');
  for (const item of details) {
    const summary = item.locator(':scope > summary');
    const name = await summary.textContent();
    const wasOpen = await item.evaluate(el => el.open);
    await summary.focus();
    await page.keyboard.press('Enter');
    if (await item.evaluate(el => el.open) === wasOpen) report('Enter failed on ' + name);
    await page.keyboard.press('Space');
    if (await item.evaluate(el => el.open) !== wasOpen) report('Space failed on ' + name);
  }
}

try {
  // The local server allowlists the public pages and their assets.
  browser = await chromium.launch({timeout:1800000,executablePath,args:['--no-sandbox']});
  for (const file of routes) {
    const route = '/' + file;
    const servicePage = file.startsWith('services/');
    for (const width of widths) {
      const page = await browser.newPage({...mobile(width),reducedMotion:'reduce'});
      const report = message => issues.push(route + ' ' + width + ': ' + message);
      page.on('pageerror', error => report(error.message));
      page.on('response', response => { if (response.status() >= 400) report(response.status() + ' ' + response.url()); });
      page.on('request', request => { if (new URL(request.url()).origin !== origin) report('Remote request ' + request.url()); });
      await page.goto(origin + route);
      await page.evaluate(() => document.fonts.ready);
      (await page.evaluate(inspectLayout)).forEach(report);
      if (width === widths[0]) (await page.evaluate(inspectReferences,{servicePage,order})).forEach(report);
      (await page.evaluate(inspectContrast)).forEach(report);
      for(const disclosure of await page.locator('details').all()) {
        await disclosure.evaluate(el=>el.open=true);
        (await page.evaluate(inspectContrast)).forEach(report);
        (await page.evaluate(inspectLayout)).forEach(report);
        await disclosure.evaluate(el=>el.open=false);
      }
      const floating = page.locator('.float');
      if (await floating.isVisible() || !await floating.evaluate(el => el.inert)) report('Floating link active at the hero');
      await page.evaluate(() => scrollTo(0, document.querySelector('.hero').getBoundingClientRect().bottom + 10));
      await floating.waitFor({state:'visible'});
      if (await floating.evaluate(el => el.inert)) report('Floating link inert after hero');
      await page.locator('.closing .primary').evaluate(el => el.scrollIntoView({block:'start',behavior:'instant'}));
      await floating.waitFor({state:'visible'});
      if(!await page.locator('header.past-hero').count()) report('Missing solid header');
      if(await floating.evaluate(a => a.tagName!=='A'||a.offsetWidth<54||a.offsetHeight<54||a.getBoundingClientRect().bottom>innerHeight-12)) report('Floating target');
      await inspectDetails(page, report, servicePage);
      const toggle = page.getByRole('button',{name:'Open menu'});
      await toggle.click();
      if (!await page.getByRole('dialog').isVisible() || await toggle.getAttribute('aria-expanded') !== 'true') report('Menu failed to open');
      (await page.evaluate(inspectLayout)).forEach(report);
      (await page.evaluate(inspectContrast)).forEach(report);
      const menuItems=page.locator('#menu a,#menu button');
      await menuItems.last().focus();
      await page.keyboard.press('Tab');
      if(!await menuItems.first().evaluate(el=>el===document.activeElement)) report('Tab escaped menu');
      await page.keyboard.press('Shift+Tab');
      if(!await menuItems.last().evaluate(el=>el===document.activeElement)) report('Shift+Tab escaped menu');
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.querySelector('dialog[open]') && document.activeElement === document.querySelector('.toggle'));
      await page.evaluate(()=>scrollTo(0,0));
      await floating.waitFor({state:'hidden'});
      if (!await floating.evaluate(a=>a.inert)) report('Floating link active on return');
      if (width===390 && await page.locator('.film').count()){
        const next=page.getByRole('button',{name:'Next detail'});
        const prev=page.getByRole('button',{name:'Previous detail'});
        await next.click();
        await page.waitForFunction(()=>document.querySelector('.rail').scrollLeft>10);
        await prev.click();
        await page.waitForFunction(()=>document.querySelector('.rail').scrollLeft<1);
      }
      await page.close();
    }
    if (servicePage) {
      const page = await browser.newPage({...mobile(390), javaScriptEnabled:false});
      await page.goto(origin + route);
      await inspectDetails(page, message => issues.push(route + ' without JavaScript: ' + message), true);
      await page.close();
    }
    const page=await browser.newPage({reducedMotion:'reduce'});
    page.setDefaultTimeout(1800000);
    await page.goto(origin+route);
    await page.evaluate(()=>document.fonts.ready);
    for(const width of [768,1024,1280,1440,1920]) {
      await page.setViewportSize({width,height:900});
      await page.waitForFunction(()=>document.querySelectorAll('footer details[open]').length===3);
      const problems=await page.evaluate(()=>{
        const errors=[];
        if(document.documentElement.scrollWidth>innerWidth) errors.push('Overflow');
        for(const el of document.querySelectorAll('footer summary')){
          const css=getComputedStyle(el);
          if(css.textTransform!=='uppercase'||css.letterSpacing!=='normal'||parseFloat(css.fontSize)<16) errors.push('Footer labels');
        }
        for(const a of document.querySelectorAll('footer a')){
          if(a.offsetHeight<44||a.offsetWidth<44||getComputedStyle(a).textDecorationLine!=='none') errors.push('Footer links');
        }
        for(const [i,step] of [...document.querySelectorAll('.step')].entries()){
          const a=step.querySelector('picture').getBoundingClientRect(), b=step.querySelector('.step-copy').getBoundingClientRect();
          if((i%2===0 ? a.right>b.left+1 : b.right>a.left+1)||Math.abs(a.width/a.height-.8)>.015) errors.push('Step geometry '+i);
        }
        for(const el of document.querySelectorAll('h1,h2,h3,dt')){
          const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
          for (let node; (node = walk.nextNode());) for (const word of node.textContent.matchAll(/[A-Za-z’]+/g)){
            const range=document.createRange();
            range.setStart(node,word.index);
            range.setEnd(node,word.index+word[0].length);
            if(range.getClientRects().length>1) errors.push('Split word '+word[0]);
          }
        }
        return errors;
      });
      for(const error of problems)issues.push(route+' '+width+': '+error);
    }
    await page.close();
    console.log(route, widths.join('/'), 'float <a>, menu, footer, links and desktop layout');
  }
} finally {
  await browser?.close();
  server.close();
}
console.log(issues.length ? issues.join('\n') : 'ALL OK at 360/390/430 on all ' + routes.length + ' URLs, including /, /index.html, /404.html, rendered contrast, floating <a>, menu and footer');
process.exitCode = issues.length ? 1 : 0;
