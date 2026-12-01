(() => {
const sleep = ms => new Promise(r => setTimeout(r, ms));
window.__sleep = sleep;
const BASE = 'https://raw.githubusercontent.com/AMStep12/World-Stock-Prices/etsy-courier-test/c/pf/';
window.__cg = async (bin, name) => {
  const kb = Uint8Array.from(atob(window.__K), c => c.charCodeAt(0));
  const key = await crypto.subtle.importKey('raw', kb, 'AES-GCM', false, ['decrypt']);
  const r = await fetch(BASE + bin, { cache: 'no-store' });
  if (!r.ok) throw new Error('fetch ' + r.status);
  const b = new Uint8Array(await r.arrayBuffer());
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, key, b.slice(12));
  return new File([pt], name, { type: 'image/png' });
};
window.__layers = () => (document.body.innerText.match(/AZ_[A-Z_]+_(day|dusk)\.png/g) || []);
window.__delLayer = (prefix) => {
  const el = [...document.querySelectorAll('*')].find(e => e.childElementCount === 0 && /^AZ_[A-Z_]+_(day|dusk)\.png$/.test(e.textContent.trim()) && (!prefix || e.textContent.trim().startsWith(prefix)));
  if (!el) return 'nolayer';
  let p = el;
  for (let i = 0; i < 6; i++) { p = p.parentElement; const b = [...p.querySelectorAll('button')].find(b => /delete/.test(b.textContent)); if (b) { b.click(); return 'deleted'; } }
  return 'nobtn';
};
window.__size = async () => {
  const w = [...document.querySelectorAll('*')].find(e => e.childElementCount === 0 && e.textContent.trim() === 'Width');
  const inp = w.parentElement.querySelector('input');
  inp.focus();
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(inp, '12');
  inp.dispatchEvent(new Event('input', { bubbles: true }));
  inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true }));
  inp.dispatchEvent(new Event('change', { bubbles: true }));
  inp.blur(); inp.dispatchEvent(new Event('blur', { bubbles: true }));
  await sleep(700);
  const al = [...document.querySelectorAll('button')].filter(b => /vertical_align/.test(b.textContent));
  al[1].click(); await sleep(400); al[3].click(); await sleep(500);
  return inp.value;
};
const setField = async (label, val) => {
  const w = [...document.querySelectorAll('*')].find(e => e.childElementCount === 0 && e.textContent.trim() === label);
  if (!w) return 'nolabel ' + label;
  const inp = w.parentElement.querySelector('input');
  inp.focus(); inp.select && inp.select();
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(inp, String(val));
  inp.dispatchEvent(new Event('input', { bubbles: true }));
  inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true }));
  inp.dispatchEvent(new Event('change', { bubbles: true }));
  inp.blur(); inp.dispatchEvent(new Event('blur', { bubbles: true }));
  await sleep(600);
  return inp.value;
};
window.__setField = setField;
// chest logo: width w inches, left/top in % of print area
window.__chest = async (bin, newName, w, left, top) => {
  for (let k = 0; k < 3; k++) { if (window.__delLayer('') !== 'deleted') break; await sleep(700); }
  const inp = document.querySelector('input[type=file]');
  if (!inp) return 'NO UPLOAD INPUT';
  const f = await window.__cg(bin, newName);
  const dt = new DataTransfer(); dt.items.add(f); inp.files = dt.files;
  inp.dispatchEvent(new Event('change', { bubbles: true }));
  for (let i = 0; i < 40; i++) { await sleep(500); if (window.__layers().includes(newName)) break; }
  await sleep(1500);
  const a = await setField('Width', w);
  const b = await setField('Position left', left);
  const c = await setField('Position top', top);
  return 'layers=' + window.__layers().join(',') + ' w=' + a + ' l=' + b + ' t=' + c;
};
// delete any existing AZ layer(s) in the current design, upload new one, size it
window.__swap = async (bin, newName) => {
  for (let k = 0; k < 3; k++) { if (window.__delLayer('') !== 'deleted') break; await sleep(700); }
  const inp = document.querySelector('input[type=file]');
  if (!inp) return 'NO UPLOAD INPUT';
  const f = await window.__cg(bin, newName);
  const dt = new DataTransfer(); dt.items.add(f); inp.files = dt.files;
  inp.dispatchEvent(new Event('change', { bubbles: true }));
  for (let i = 0; i < 40; i++) { await sleep(500); if (window.__layers().includes(newName)) break; }
  await sleep(1500);
  const w = await window.__size();
  return 'layers=' + window.__layers().join(',') + ' width=' + w;
};
window.__fill = async (county, kf) => {
  const kit = await fetch(BASE + (kf || 'kit.json'), { cache: 'no-store' }).then(r => r.json());
  const L = kit.find(e => e.county === county);
  if (!L) return 'no county';
  const setv = (el, v) => { const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); el.dispatchEvent(new Event('blur', { bubbles: true })); };
  const vis = [...document.querySelectorAll('input,textarea')].filter(e => e.offsetParent);
  const ti = vis.find(e => e.id === 'pfy-input-1') || vis.find(e => e.type === 'text');
  const ta = vis.find(e => e.tagName === 'TEXTAREA');
  const tg = vis.find(e => e.placeholder === 'Add tag');
  const ca = [...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Clear all');
  if (ca) { ca.click(); await sleep(1000); }
  setv(ti, L.title); setv(ta, L.description);
  for (const t of L.tags) {
    setv(tg, t); await sleep(120);
    tg.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true })); await sleep(120);
    const add = [...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Add' && b.offsetParent);
    if (tg.value && add) { add.click(); await sleep(150); }
  }
  await sleep(500);
  const chips = [...document.querySelectorAll('pfy-tag')].map(e => e.innerText.replace('close', '').trim());
  return 'title ' + (ti.value === L.title) + ' | desc ' + (ta.value === L.description) + ' | tags ' + chips.length + ' ok ' + chips.every(c => L.tags.includes(c));
};
window.__check = () => {
  const l = [...document.querySelectorAll('label')].find(l => /Enable free Standard shipping/.test(l.textContent));
  const cb = l.closest('div').parentElement.querySelector('input[type=checkbox]') || l.querySelector('input');
  const t = document.body.innerText;
  return { free: cb.checked, price: (t.match(/\$\d+\.\d\d\s*-\s*\$?\d+\.\d\d|\$\d+\.\d\d\s*\n\s*-\s*\d+\.\d\d/) || [''])[0].replace(/\s+/g, '') };
};
window.__publish = async () => {
  if (!window.__check().free) return 'FREE SHIPPING OFF';
  const b = [...document.querySelectorAll('button')].find(b => b.offsetParent && b.textContent.trim() === 'Publish');
  b.click(); await sleep(5000); return location.pathname;
};
window.__dupLatest = async (match) => {
  // duplicate the product row whose title contains `match`
  const a = [...document.querySelectorAll('a')].find(a => /product-details/.test(a.getAttribute('href') || '') && a.textContent.includes(match));
  if (!a) return 'no row';
  let p = a; let btn = null;
  for (let i = 0; i < 8 && !btn; i++) { p = p.parentElement; btn = [...p.querySelectorAll('button')].find(b => /content_copy|Duplicate/i.test(b.textContent + (b.getAttribute('aria-label') || '') + (b.getAttribute('mattooltip') || '') + (b.getAttribute('ng-reflect-message') || ''))); }
  if (!btn) return 'no dup btn';
  btn.click(); await sleep(4000);
  const c = [...document.querySelectorAll('a')].find(a => /product-details/.test(a.getAttribute('href') || '') && a.textContent.includes('Copy of ' + match));
  return c ? c.getAttribute('href').split('?')[0].split('/').pop() : 'dup made? no copy row';
};

window.__dlg=()=>[...document.querySelectorAll('*')].find(e=>e.childElementCount>2&&/This will update price for/.test(e.innerText)&&e.querySelector('input')&&e.innerText.length<600);
window.__prep=async(grp)=>{
 if(!/Selected \d+ of|All selected/.test(document.body.innerText)){const tab=[...document.querySelectorAll('*')].find(e=>e.childElementCount===0&&e.textContent.trim()==='Detailed table view');tab.click();await sleep(1200);}
 const rowCb=(size)=>{const cell=[...document.querySelectorAll('*')].find(e=>e.childElementCount===0&&e.textContent.trim()===size);if(!cell)return null;let p=cell;for(let i=0;i<5;i++){p=p.parentElement;const c=p.querySelector('input[type=checkbox]');if(c)return c;}return null};
 for(const s of ['XS','S','M','L','XL','2XL','3XL','4XL','5XL']){const c=rowCb(s);if(c&&c.checked!==grp.includes(s)){c.click();await sleep(250);}}
 await sleep(300);const ep=[...document.querySelectorAll('button')].find(b=>b.offsetParent&&b.textContent.trim()==='Edit price');ep.click();await sleep(1200);
 const d=window.__dlg();const inp=d.querySelector('input');inp.focus();inp.select();return (d.innerText.match(/update price for \d+ variants/)||['?'])[0];};
window.__apply=async()=>{const d=window.__dlg();const v=d.querySelector('input').value;[...d.querySelectorAll('button')].find(b=>b.textContent.trim()==='Apply').click();await sleep(1500);return 'applied '+v;};
window.__prices=()=>[...document.querySelectorAll('*')].filter(e=>e.childElementCount===0&&/^USD \d+\.\d\d$/.test(e.textContent.trim())).map(e=>e.textContent.trim()).slice(0,6).join(',');
window.__freeOn=async()=>{const l=[...document.querySelectorAll('label')].find(l=>/Enable free Standard shipping/.test(l.textContent));const cb=l.closest('div').parentElement.querySelector('input[type=checkbox]')||l.querySelector('input');if(!cb.checked){cb.click();await sleep(1500);const x=[...document.querySelectorAll('button')].find(b=>b.offsetParent&&b.textContent.trim()==='close'&&b.closest('[role=dialog],pfy-dialog,.cdk-overlay-container'));if(x)x.click();await sleep(800);}return cb.checked;};
return 'helpers ok';
})();
