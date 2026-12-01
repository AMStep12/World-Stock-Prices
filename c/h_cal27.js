const KEY=window.__K;
const C={"kit": "h_cal27", "photos": ["f02.bin", "f03.bin", "f04.bin"], "files": ["f00.bin", "f01.bin"], "names": {"f00.bin": "00__Arizona_Desert_Calendar_2027_US_Letter.pdf", "f01.bin": "01__Arizona_Desert_Calendar_2027_A4.pdf", "f02.bin": "02__calendar_1.jpg", "f03.bin": "03__calendar_2.jpg", "f04.bin": "04__calendar_3.jpg"}, "title": "2027 Printable Wall Calendar, Arizona Desert Art, Mid Century Southwest Monthly Planner, Landscape Print", "desc": "Bring the desert home all year. This 2027 printable wall calendar has twelve original mid-century style Arizona landscapes, a different one every month: snowy White Mountains in January, saguaro forest in March, blooming ocotillo in April, Sedona-style red rocks in May, sunny dunes in July, canyon rim in October and a Joshua tree dusk to close out December.\n\nINCLUDED\n• Cover page\n• 12 monthly pages (Sunday start) with space to write in each day\n• US holidays marked (New Year's Day, MLK Day, Valentine's Day, Easter, Mother's and Father's Day, July 4th, Thanksgiving, Christmas and more)\n• 2027 year-at-a-glance page\n• Two files: US Letter (8.5 x 11 in) and A4\n\nTIP: hang it on the fridge or a clipboard, or frame your favorite months as desert wall art when the year is over.\n\nHOW IT WORKS\n• This is a DIGITAL DOWNLOAD. Nothing will be shipped.\n• After purchase, download the PDF from your Etsy Purchases page (or the email Etsy sends).\n• Print at home or at a print shop on US Letter or A4 (\"fit to page\").\n• Cardstock (65-110 lb) recommended.\n\nPERSONAL USE ONLY. Please don't resell or share the files. Colors may vary slightly by printer.\n\nMade with the help of AI tools and designed, checked and assembled by me.", "price": "7.99", "tags": ["2027 calendar", "printable calendar", "2027 wall calendar", "arizona calendar", "desert calendar", "southwest decor", "mid century art", "monthly planner", "2027 planner", "arizona gift", "desert wall art", "boho calendar", "calendar printable"], "section": "Planners & Journals"};
const KEY='sxOUE5Gnm0tY5M6dxasE3HtOye+swGpLiSpO5h/WhMY=';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const cg=async(path,name,type)=>{const kb=Uint8Array.from(atob(KEY),c=>c.charCodeAt(0));const key=await crypto.subtle.importKey('raw',kb,'AES-GCM',false,['decrypt']);
 const r=await fetch('https://raw.githubusercontent.com/AMStep12/World-Stock-Prices/etsy-courier-test/c/'+path,{cache:'no-store'});if(!r.ok)throw new Error('fetch '+r.status+' '+path);
 const b=new Uint8Array(await r.arrayBuffer());const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12));return new File([pt],name,{type});};
const put=(inp,files)=>{const dt=new DataTransfer();files.forEach(f=>dt.items.add(f));inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));};
const setv=(el,v)=>{const proto=el.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:el.tagName==='SELECT'?HTMLSelectElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value').set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));el.dispatchEvent(new FocusEvent('blur',{bubbles:true}));};
const mime=n=>/\.jpe?g$/i.test(n)?'image/jpeg':/\.png$/i.test(n)?'image/png':/\.pdf$/i.test(n)?'application/pdf':/\.zip$/i.test(n)?'application/zip':/\.xlsx$/i.test(n)?'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':'application/octet-stream';
const clean=n=>n.replace(/^\d\d__/,'');
const log=[];
const radioByLabel=(name,txt)=>{const r=[...document.querySelectorAll(`input[type=radio][name="${name}"]`)].find(r=>{const l=document.querySelector(`label[for="${r.id}"]`);return l&&l.textContent.trim().startsWith(txt)});if(r){r.click();return true}return false};
// photos
const ph=[];for(const f of C.photos)ph.push(await cg(C.kit+'/'+f,clean(C.names[f]),mime(C.names[f])));
const fis=[...document.querySelectorAll('input[type=file]')];const pt_=i=>(i.parentElement?.innerText||'');
const pin=fis.find(i=>/Add photos/.test(pt_(i)))||fis.find(i=>/^Upload/.test(pt_(i).trim()))||fis.filter(i=>/image/.test(i.accept)).pop();
put(pin,ph);log.push('photos '+ph.length);
// digital files
const df=[];for(const f of C.files)df.push(await cg(C.kit+'/'+f,clean(C.names[f]),mime(C.names[f])));
const din=[...document.querySelectorAll('input[type=file]')].find(i=>/Add file/.test(i.parentElement?.innerText||''));
if(din){put(din,df);log.push('files '+df.length)}else log.push('NO DIGITAL INPUT');
// text
setv(document.getElementById('listing-title-input'),C.title);
setv(document.getElementById('listing-description-textarea'),C.desc);
setv(document.getElementById('listing-price-input'),C.price);
setv(document.getElementById('listing-quantity-input'),'999');
// tags
const tin=document.getElementById('listing-tags-input');
for(const t of C.tags){setv(tin,t);await sleep(150);const add=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Add');add.click();await sleep(250);}
log.push('tags');
// how made
log.push('who '+radioByLabel('whoMade','I did'));
log.push('supply '+radioByLabel('isSupply','A finished product'));
await sleep(500);
const ai=[...document.querySelectorAll('input[type=radio]')].find(r=>r.value==='ai_gen');if(ai){ai.click();log.push('ai ok')}else log.push('NO AI RADIO');
const wm=document.getElementById('when-made-select');if(wm&&wm.offsetParent){const o=[...wm.options].find(o=>/2020/.test(o.textContent));if(o){setv(wm,o.value);log.push('when ok')}}
// section
const sec=document.getElementById('shop-section-select');const so=[...sec.options].find(o=>o.textContent.trim()===C.section);if(so){setv(sec,so.value);log.push('section ok')}else log.push('NO SECTION');
log.push('auto '+radioByLabel('shouldAutoRenew','Automatic'));
await sleep(6000+ph.length*800);
const txt=document.body.innerText;
log.push('photosLeft '+(txt.match(/(\d+) remaining/g)||[]).join('/'));
log.push('tagsLeft '+(txt.match(/(\d+) left/)||[''])[0]);
log.push('filesShown '+C.files.map(f=>txt.includes(clean(C.names[f]))).join(','));
log

