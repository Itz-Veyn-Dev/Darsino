/* ---------- helpers ---------- */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const pad=n=>String(n).padStart(2,'0');
const dayIdx=t=>{const d=new Date(t);return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const fmtDur=sec=>{sec=Math.round(sec)||0;let h=Math.floor(sec/3600),m=Math.round((sec%3600)/60);if(m===60){h++;m=0}return h?(m?`${fa(h)}س ${fa(m)}د`:`${fa(h)}س`):`${fa(m)}د`};
const fmtTime=t=>new Intl.DateTimeFormat('fa-IR',{hour:'2-digit',minute:'2-digit',hour12:false}).format(t);
const fmtDate=t=>{try{return new Intl.DateTimeFormat('fa-IR',{weekday:'long',year:'numeric',month:'long',day:'numeric'}).format(new Date(t))}catch(e){return '—'}};
const dayLabel=i=>{const t=dayIdx(Date.now());if(i===t)return'امروز';if(i===t-1)return'دیروز';return new Intl.DateTimeFormat('fa-IR',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(i*864e5))};
const wdLetter=i=>new Intl.DateTimeFormat('fa-IR',{weekday:'narrow',timeZone:'UTC'}).format(new Date(i*864e5));
const todayKey=()=>{const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
const COLORS=['#8fc1a4','#7db3d8','#d6a863','#d28f96','#a79bc9','#6fb7b0','#b5bd7a','#c49bb5'];
const MOODN=['ضعیف','کم','معمولی','خوب','عالی'];
const QUOTES=['قطره قطره جمع گردد، وانگهی دریا شود.','امروز یه قدم کوچیک، فردا یه تفاوت بزرگ.','تمرکز یعنی گفتن «نه» به هزار چیز دیگه.','سخت‌ترین قسمت، شروع کردنه. شروع کن.','پیوستگی از شدت مهم‌تره.','استراحت هم بخشی از مطالعه‌ست.','هر جلسه، یه درخت تازه توی باغته.'];

/* ---------- icons (SVG only) ---------- */
const ICO={
 flame:'<path d="M12 3c1 3.200 5 5.200 5 10a5 5 0 0 1-10 0c0-2 1-3.200 2-4.200 0 2 1 3 2 3 0-3-1-5.600 1-8.800z"/>',
 tree:'<path d="M12 3a5 5 0 0 0-4 8 4.500 4.500 0 0 0 1 8.500h6A4.500 4.500 0 0 0 16 11a5 5 0 0 0-4-8z"/><path d="M12 21v-8"/>',
 headphones:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.500"/><rect x="17" y="14" width="4" height="6" rx="1.500"/>',
 check:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',
 bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
 sprout:'<path d="M12 21v-9"/><path d="M12 12c0-4-3-6-7-6 0 4 3 6 7 6zM12 14c0-3 2.500-5 6-5 0 3.500-2.500 5-6 5z"/>',
 leaf:'<path d="M5 19C5 11 10 5 20 5c0 10-6 15-14 15"/><path d="M5 19c3-4 6-7 9-9"/>',
 bolt:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.200"/>',
 book:'<path d="M4 4.500A1.500 1.500 0 0 1 5.500 3H19v15H5.500A1.500 1.500 0 0 0 4 19.500z"/><path d="M4 19.500A1.500 1.500 0 0 0 5.500 21H19v-3"/>',
 cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.500 3 3 6 3s6-1.500 6-3v-5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 medal:'<circle cx="12" cy="14" r="6"/><path d="M8 3l2.500 5M16 3l-2.500 5"/>',
 crown:'<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
 flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
 sunrise:'<path d="M3 19h18M7 19a5 5 0 0 1 10 0M12 5v3M4.500 10.500l1.500 1.500M19.500 10.500L18 12"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/>',
 sunset:'<path d="M3 19h18M7 19a5 5 0 0 1 10 0M12 4v4M9.500 6.500L12 9l2.500-2.500"/>',
 moon:'<path d="M20 14.500A8 8 0 1 1 9.500 4a6.500 6.500 0 0 0 10.500 10.500z"/>',
 layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
 cup:'<path d="M5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"/><path d="M17 11h1.500a2.500 2.500 0 0 1 0 5H17M9 3v3M13 3v3"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
 calendar:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
 up:'<path d="M4 16l6-6 4 4 6-7M15 7h5v5"/>',
 down:'<path d="M4 8l6 6 4-4 6 7M15 17h5v-5"/>',
 expand:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
 reset:'<path d="M3 12a9 9 0 1 0 3-6.700M3 4v5h5"/>',
 play:'<path d="M8 5v14l11-7z" fill="currentColor"/>',
 pause:'<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/>',
 timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
 tasks:'<path d="M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 history:'<path d="M3 12a9 9 0 1 0 3-6.700M3 4v5h5"/><path d="M12 8v4l3 2"/>',
 sliders:'<path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
 note:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
 m1:'<circle cx="12" cy="12" r="9"/><path d="M8 17c1-2.500 7-2.500 8 0"/><circle cx="9" cy="10" r=".9" fill="currentColor"/><circle cx="15" cy="10" r=".9" fill="currentColor"/>',
 m2:'<circle cx="12" cy="12" r="9"/><path d="M9 16c1-1 5-1 6 0"/><circle cx="9" cy="10" r=".9" fill="currentColor"/><circle cx="15" cy="10" r=".9" fill="currentColor"/>',
 m3:'<circle cx="12" cy="12" r="9"/><path d="M9 15.500h6"/><circle cx="9" cy="10" r=".9" fill="currentColor"/><circle cx="15" cy="10" r=".9" fill="currentColor"/>',
 m4:'<circle cx="12" cy="12" r="9"/><path d="M9 14c1 1.500 5 1.500 6 0"/><circle cx="9" cy="10" r=".9" fill="currentColor"/><circle cx="15" cy="10" r=".9" fill="currentColor"/>',
 m5:'<circle cx="12" cy="12" r="9"/><path d="M8 13.500c1 3.500 7 3.500 8 0z"/><circle cx="9" cy="10" r=".9" fill="currentColor"/><circle cx="15" cy="10" r=".9" fill="currentColor"/>'
};
const ic=(n,s=20)=>`<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[n]||''}</svg>`;
function hydrate(){$$('[data-i]').forEach(e=>{e.outerHTML=ic(e.dataset.i,+e.dataset.s||20)})}

/* ---------- native bridge (Capacitor) ---------- */
const NATIVE=!!(window.Capacitor&&((Capacitor.isNativePlatform&&Capacitor.isNativePlatform())||(Capacitor.getPlatform&&Capacitor.getPlatform()!=='web')));
const PLG=n=>(NATIVE&&Capacitor.Plugins&&Capacitor.Plugins[n])||null;
const LN=PLG('LocalNotifications'),SB=PLG('StatusBar'),APP=PLG('App');


let customMin=null;
/* ---------- extra icons ---------- */
Object.assign(ICO,{
 cards:'<rect x="3" y="6" width="14" height="14" rx="2.500"/><path d="M7 6V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
 wand:'<path d="M5 19L17 7M14 4l1.500 3L19 8.500 15.500 10 14 13l-1.500-3L9 8.500 12.500 7z"/>',
 brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3 3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3 3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z"/>',
 share:'<circle cx="6" cy="12" r="2.500"/><circle cx="18" cy="6" r="2.500"/><circle cx="18" cy="18" r="2.500"/><path d="M8.300 10.800l7.400-3.600M8.300 13.200l7.400 3.600"/>',
 download:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
 file:'<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.800"/><path d="M21 16l-5-5-8 9"/>',
 edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.500 6.500l4 4"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.400-1 .9-1 1.700M12 17h.01"/>',
 gift:'<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M12 9v12M3 13h18M12 9c-2-4-6-3-5 0 .5 1.500 3 1 5 0zM12 9c2-4 6-3 5 0-.5 1.500-3 1-5 0z"/>',
 palette:'<path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.500-2s0-2 1.500-2h2a3 3 0 0 0 3-3c0-6-4-11-8-11z"/><circle cx="8" cy="11" r="1.100"/><circle cx="12" cy="7.500" r="1.100"/><circle cx="16" cy="11" r="1.100"/>',
 type:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.500h.01"/>',
 zap:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
 star:'<path d="M12 3l2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z"/>',
 swap:'<path d="M7 7h12l-3-3M17 17H5l3 3"/>',
 search:'<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4 4"/>',
 chevl:'<path d="M15 5l-7 7 7 7"/>',
 chevd:'<path d="M5 9l7 7 7-7"/>',
 grid:'<rect x="4" y="4" width="7" height="7" rx="1.500"/><rect x="13" y="4" width="7" height="7" rx="1.500"/><rect x="4" y="13" width="7" height="7" rx="1.500"/><rect x="13" y="13" width="7" height="7" rx="1.500"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/>',
 rain:'<path d="M7 16a4 4 0 0 1-.5-8 5.500 5.500 0 0 1 10.500 1.500A3.500 3.500 0 0 1 17 16zM8 19l-1 2M12 19l-1 2M16 19l-1 2"/>',
 stars:'<path d="M12 3l1.500 4.500L18 9l-4.500 1.500L12 15l-1.500-4.500L6 9l4.500-1.500zM18 15l.8 2.200L21 18l-2.200.8L18 21l-.8-2.200L15 18l2.200-.8z"/>'
});

/* ---------- storage ---------- */
const KEY='dorsino-v1';let mem=null;
const store={get(){try{const r=localStorage.getItem(KEY);return r?JSON.parse(r):mem}catch(e){return mem}},set(v){mem=v;try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}};
const THEMES=[{id:'night',n:'شب',c:['#0e1116','#1e232c','#8fc1a4']},{id:'day',n:'روز',c:['#eef0f3','#ffffff','#2f6f57']},{id:'ocean',n:'اقیانوس',c:['#0b141d','#192838','#7db3d8']},{id:'amber',n:'کهربا',c:['#121110','#24221f','#d6a863']},{id:'forest',n:'جنگل',c:['#0d1410','#1b271f','#9cc58a']},{id:'sunset',n:'غروب',c:['#17111a','#281f2d','#d79aa0']},{id:'ruby',n:'یاقوت',c:['#150a0e','#2d1620','#ff6f8e'],lock:1},{id:'aurora',n:'شفق قطبی',c:['#070d1c','#162345','#5ef0cf'],lock:1},{id:'goldnight',n:'نیمه‌شب طلایی',c:['#0b0a07','#211c10','#ffcb52'],lock:1}];
const FONTS=[{id:'IRANSansX',n:'ایران‌سنس ایکس',local:1,t:'IRANSansX'},{id:'Peyda',n:'پیدا',local:1,t:'Peyda'},{id:'Doran',n:'دوران',local:1,t:'Doran'},{id:'Plasma',n:'پلاسما (تزئینی)',local:1,t:'Plasma'},{id:'Vazirmatn',n:'وزیرمتن',g:'Vazirmatn:wght@400;500;700;800'},{id:'Tajawal',n:'تجوال',g:'Tajawal:wght@400;500;700;800'},{id:'Noto Sans Arabic',n:'نوتو سنس',g:'Noto+Sans+Arabic:wght@400;500;700;800'},{id:'IBM Plex Sans Arabic',n:'آی‌بی‌ام پلکس',g:'IBM+Plex+Sans+Arabic:wght@400;500;700'},{id:'Noto Naskh Arabic',n:'نوتو نسخ',g:'Noto+Naskh+Arabic:wght@400;500;700'},{id:'system-ui',n:'فونت سیستم'}];
const DEF={name:'',subjects:['ریاضی','فیزیک','زبان انگلیسی','برنامه‌نویسی'],logs:[],tests:[],tasks:[],exams:[],notes:[],flashcards:[],reviews:[],flowers:[],rare:[],wilted:[],sheets:[],jozve:[],rw:{coins:0,box:{wood:0,silver:0,gold:0,legend:0},pity:0,opened:0,quotes:[],decos:[],themes:[],titles:[],title:'',boost:0,shield:0,sd:{},day:{},sm:{},hist:[],welcomed:false},weekly:{},missions:{},mseen:{},species:{},upd:null,xp:0,goal:120,theme:'night',font:'IRANSansX',lastBackup:0,nagUntil:0,ach:{},cycle:0,onboarded:false,tour:false,timer:null,curTask:null,asked:false,scene:'plain',
  reminder:{on:false,time:'19:00',last:''},
  set:{focus:25,short:5,long:15,every:4,autoBreak:true,sound:true,vibrate:true,awake:true,amb:'off',notify:true,strict:false,autoUpdate:true,widgets:true,motion:true,intro:true,liveNotif:true}};
let S=(()=>{
  let r=null;try{r=store.get()}catch(e){}
  const d=JSON.parse(JSON.stringify(DEF));if(!r||typeof r!=='object')return d;
  const s=Object.assign(d,r);
  s.set=Object.assign({},DEF.set,r.set||{});
  const rem=(r.set&&r.set.remind)||null;
  s.reminder=Object.assign({},DEF.reminder,r.reminder||{});
  if(rem&&!r.reminder){s.reminder={on:!!rem.on,time:pad2(rem.h)+':'+pad2(rem.m),last:''}}
  const arr=k=>Array.isArray(s[k])?s[k]:[];
  s.logs=arr('logs').filter(l=>l&&Number.isFinite(+l.ts)&&Number.isFinite(+l.sec)).map(l=>Object.assign({},l,{ts:+l.ts,sec:+l.sec,subj:l.subj||'بدون درس'}));
  s.tests=arr('tests').filter(x=>x&&Number.isFinite(+x.ts)).map(x=>Object.assign({subj:'',count:0,correct:0,wrong:0,blank:0,minutes:0},x,{ts:+x.ts,count:+x.count||0,correct:+x.correct||0,wrong:+x.wrong||0,blank:+x.blank||0,minutes:+x.minutes||0}));
  s.tasks=arr('tasks').filter(x=>x&&x.title);s.notes=arr('notes').filter(x=>x&&x.title);s.exams=arr('exams').filter(x=>x&&x.date&&x.title);
  s.flashcards=arr('flashcards').filter(x=>x&&x.front&&x.back).map(x=>Object.assign({due:Date.now(),interval:0,ease:2.5,reps:0,lapses:0},x));
  s.reviews=arr('reviews').filter(x=>x&&Number.isFinite(+x.ts));s.flowers=arr('flowers');s.rare=arr('rare');s.wilted=arr('wilted');
  if(!s.weekly||typeof s.weekly!=='object')s.weekly={};if(!s.species||typeof s.species!=='object')s.species={};if(!s.missions||typeof s.missions!=='object')s.missions={};if(!s.mseen||typeof s.mseen!=='object')s.mseen={};
  if(!Array.isArray(s.subjects)||!s.subjects.length)s.subjects=DEF.subjects.slice();
  s.theme=({light:'day'})[s.theme]||s.theme;if(!THEMES.some(t=>t.id===s.theme))s.theme='night';
  if(!FONTS.some(f=>f.id===s.font))s.font='IRANSansX';
  s.rw=Object.assign(JSON.parse(JSON.stringify(DEF.rw)),(r.rw&&typeof r.rw==='object')?r.rw:{});
  ['quotes','decos','themes','titles','hist'].forEach(k=>{if(!Array.isArray(s.rw[k]))s.rw[k]=[]});
  ['sd','sm','day'].forEach(k=>{if(!s.rw[k]||typeof s.rw[k]!=='object')s.rw[k]={}});
  if(!s.rw.box||typeof s.rw.box!=='object')s.rw.box={};['wood','silver','gold','legend'].forEach(k=>s.rw.box[k]=+s.rw.box[k]||0);
  ['coins','pity','opened','boost','shield'].forEach(k=>s.rw[k]=Math.max(0,+s.rw[k]||0));
  s.sheets=Array.isArray(s.sheets)?s.sheets:[];s.jozve=Array.isArray(s.jozve)?s.jozve:[];
  if(!s.ach||typeof s.ach!=='object')s.ach={};s.xp=+s.xp||0;
  return s})();
function pad2(n){return String(n).padStart(2,'0')}
const save=()=>{if(!window.__restoring)store.set(S)};
const col=s=>COLORS[Math.max(0,S.subjects.indexOf(s))%COLORS.length];

/* ---------- week helpers ---------- */
const WD=['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'];
const weekStart=()=>{const d=new Date(),n=(d.getDay()+1)%7;d.setDate(d.getDate()-n);d.setHours(0,0,0,0);return d};
const isoDay=d=>{const x=new Date(d);return `${x.getFullYear()}-${pad2(x.getMonth()+1)}-${pad2(x.getDate())}`};
const weekKey=()=>isoDay(weekStart());
const todayIdx=()=>(new Date().getDay()+1)%7;
const dateOfDay=i=>{const d=weekStart();d.setDate(d.getDate()+i);return d};
const faDay=i=>new Intl.DateTimeFormat('fa-IR',{day:'numeric'}).format(dateOfDay(i));
const faDate=(d)=>new Intl.DateTimeFormat('fa-IR',{day:'numeric',month:'long'}).format(d);
const daysUntil=ds=>Math.ceil((new Date(ds+'T00:00:00')-new Date(todayKey()+'T00:00:00'))/864e5);
function seedRand(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return()=>{h+=0x6D2B79F5;let t=Math.imul(h^h>>>15,1|h);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296}}
function seededPick(arr,n,seed){const r=seedRand(seed),a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)}

/* ---------- ui helpers: actions, confirm, errors, empty ---------- */
const ACT={};
document.addEventListener('click',e=>{const a=e.target.closest('[data-act]');if(!a)return;const f=ACT[a.dataset.act];if(!f)return;try{f(a,e)}catch(err){console.error(err);toast('یه مشکلی پیش اومد. دوباره امتحان کن')}});
let cfFn=null;
function confirmSheet(title,text,okLabel,fn,danger){cfFn=fn;sheet(`<h2>${title}</h2><p class="s">${text}</p><div class="row"><button class="btn ghost" data-act="cf-no">انصراف</button><button class="btn ${danger?'danger':''}" data-act="cf-ok">${okLabel}</button></div>`)}
ACT['cf-no']=()=>closeSheet();
ACT['cf-ok']=()=>{const f=cfFn;cfFn=null;closeSheet();f&&f()};
function ferr(id,msg){const el=$('#'+id);if(!el){toast(msg);return}el.textContent=msg;el.classList.add('on')}
function clearErr(){$$('.ferr').forEach(e=>e.classList.remove('on'))}
const empty=(icon,title,text,btn)=>`<div class="empty"><div class="eic">${ic(icon,26)}</div><b>${title}</b><p>${text}</p>${btn?`<button class="btn" data-act="${btn[1]}">${btn[0]}</button>`:''}</div>`;
const subjOpts=(sel)=>S.subjects.map(x=>`<option ${x===sel?'selected':''}>${esc(x)}</option>`).join('');
const seg=(items,active,act)=>`<div class="seg">${items.map(([k,l])=>`<button data-act="${act}" data-k="${k}" class="${k===active?'on':''}">${l}</button>`).join('')}</div>`;

/* ---------- theme / font ---------- */
function applyTheme(){
  if(document.documentElement.dataset.theme&&document.documentElement.dataset.theme!==S.theme)moThemeFade();
  document.documentElement.dataset.theme=S.theme;
  setTimeout(()=>{const bg=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();$('#meta-theme').content=bg;
    if(SB){try{SB.setBackgroundColor({color:bg});SB.setStyle({style:S.theme==='day'?'LIGHT':'DARK'})}catch(e){}}},30)}
function loadFont(id){const f=FONTS.find(x=>x.id===id);if(!f||!f.g)return;const lid='f-'+f.g.split(':')[0];if(document.getElementById(lid))return;const l=document.createElement('link');l.id=lid;l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+f.g+'&display=swap';document.head.appendChild(l)}
function applyFont(){const f=FONTS.find(x=>x.id===S.font)||FONTS[0];loadFont(f.id);document.documentElement.style.setProperty('--font',f.id==='system-ui'?'system-ui,Tahoma,sans-serif':`"${f.id}","IRANSansX",Tahoma,system-ui,sans-serif`)}

/* ---------- toasts / sheet / confetti / sounds ---------- */
function toast(msg,act,fn){const e=document.createElement('div');e.className='toast';e.innerHTML=`<span style="display:flex;align-items:center;gap:8px">${msg}</span>`;if(act){const b=document.createElement('button');b.textContent=act;b.onclick=()=>{fn&&fn();e.remove()};e.appendChild(b)}$('#toasts').appendChild(e);setTimeout(()=>{e.classList.add('out');setTimeout(()=>e.remove(),260)},act?5000:2800)}
let tq=[],tbusy=false;
function toastQ(m){tq.push(m);if(!tbusy)(function n(){const m=tq.shift();if(!m){tbusy=false;return}tbusy=true;if(typeof m==='object')toast(m.m,m.act,m.fn);else toast(m);setTimeout(n,m&&m.act?2600:1700)})()}
let sheetDismiss=true;
let sheetT=0;
function sheet(html,dismiss=true){clearTimeout(sheetT);$('#sheet').classList.remove('out');$('#sheet-body').innerHTML=html;$('#sheet').classList.add('on');sheetDismiss=dismiss}
function closeSheet(){const s=$('#sheet');if(!s.classList.contains('on')||s.classList.contains('out'))return;if(!moOn()){s.classList.remove('on');return}s.classList.add('out');clearTimeout(sheetT);sheetT=setTimeout(()=>s.classList.remove('on','out'),240)}
$('#sheet-bd').onclick=()=>{if(sheetDismiss)closeSheet()};
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const cs=['var(--a)','var(--text)','var(--mute)'];for(let i=0;i<36;i++){const d=document.createElement('i');d.className='cf';d.style.left=Math.random()*100+'vw';d.style.background=cs[i%3];d.style.opacity=.85;d.style.animationDuration=(1.6+Math.random()*1.4)+'s';d.style.animationDelay=Math.random()*.4+'s';document.body.appendChild(d);setTimeout(()=>d.remove(),3600)}}
let ac=null;
function beep(){if(!S.set.sound)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();[660,880,1100].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;o.connect(g);g.connect(ac.destination);const t=ac.currentTime+i*.2;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.22,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+.18);o.start(t);o.stop(t+.2)})}catch(e){}}
const buzz=()=>{if(S.set.vibrate&&navigator.vibrate)navigator.vibrate([180,90,180])};

/* ---------- notifications ---------- */
async function notifPerm(){
  if(!LN){if(!('Notification' in window))return false;if(Notification.permission==='default'){try{await Notification.requestPermission()}catch(e){}}return Notification.permission==='granted'}
  try{let p=await LN.checkPermissions();if(p.display!=='granted')p=await LN.requestPermissions();return p.display==='granted'}catch(e){return false}}
async function ensureChannels(){if(!LN)return;try{await LN.createChannel({id:'timer',name:'پایان تایمر',description:'اعلان پایان جلسه و استراحت',importance:5,visibility:1,vibration:true});await LN.createChannel({id:'reminder',name:'یادآور روزانه',description:'یادآور مطالعه',importance:3,visibility:1,vibration:true})}catch(e){}}
async function cancelEnd(){if(LN)try{await LN.cancel({notifications:[{id:1001}]})}catch(e){}}
async function schedEnd(){
  await cancelEnd();if(!S.set.notify||!LN||!run)return;const T=tgt();if(!T)return;const rem=T-elapsed();if(rem<2)return;
  const m=phase==='focus'?['جلسه تمرکز تموم شد',`آفرین! ${fa(Math.round(tgt()/60))} دقیقه تمرکز کردی. وقت استراحته.`]:['استراحت تموم شد','وقت برگشتن سر درسه.'];
  try{await LN.schedule({notifications:[{id:1001,title:m[0],body:m[1],channelId:'timer',schedule:{at:new Date(Date.now()+rem*1000),allowWhileIdle:true}}]})}catch(e){}}

function webNotify(t,b){if(!LN&&document.hidden&&S.set.notify&&'Notification' in window&&Notification.permission==='granted'){try{new Notification(t,{body:b})}catch(e){}}}


/* ---------- plant svg (continuous growth) ---------- */
/* ---------- plant svg v2 (detailed, continuous growth) ---------- */
const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
const pgGr=x=>{x=Math.max(0,Math.min(1,x));return .35*ease(x)+.65*x};
let pgN=0;
const q1=n=>Math.round(n*10)/10;
function pgCols(c,wilt){return wilt?{mid:'#8a7348',dk:'#6b5a3a',lt:'#a89060',dd:'#54462c',hi:'#c4ab72',trunk:'#7a6445',tk2:'#5a4730'}:
  {mid:c,dk:`color-mix(in srgb,${c} 62%,#06240f)`,lt:`color-mix(in srgb,${c} 66%,#ffffff)`,dd:`color-mix(in srgb,${c} 36%,#031208)`,hi:`color-mix(in srgb,${c} 38%,#ffffff)`,trunk:'#a37d58',tk2:'#6e4e33'}}
const pgSway=o=>o.sway?` style="animation-delay:-${((Date.now()/1000)%3.6).toFixed(2)}s"`:'';
const pgWrap=(o,b)=>`<svg viewBox="0 0 100 100" class="tree${o.sway?' sw':''}${o.paused?' ps':''}">${b}</svg>`;
const pgHill=x=>92-16*(1-Math.pow((x-50)/38,2));
function pgScene(p,o,C,desert,id){
  const lite=!!o.lite,R=seedRand('scene'+(desert?'d':'g'));let defs='',back='',front='';
  const gr=desert?'#c9a96a':`color-mix(in srgb,${o.wilt?'#8a7348':(o.gc||'#6fae72')} 60%,#1f3d24)`,gr2=desert?'#e2c98d':`color-mix(in srgb,${o.wilt?'#a89060':(o.gc||'#6fae72')} 75%,#ffffff)`;
  defs+=`<radialGradient id="${id}s"><stop offset="0" style="stop-color:var(--a)" stop-opacity=".55"/><stop offset=".5" style="stop-color:var(--a)" stop-opacity=".16"/><stop offset="1" style="stop-color:var(--a)" stop-opacity="0"/></radialGradient>
<linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${desert?'#b98f55':'#6b5440'}"/><stop offset="1" stop-color="${desert?'#8f6b3c':'#3f3126'}"/></linearGradient>`;
  if(o.sun!==false){const sy=70-ease(p)*44;back+=`<circle cx="83" cy="${q1(sy)}" r="17" fill="url(#${id}s)"/><circle cx="83" cy="${q1(sy)}" r="6.4" style="fill:var(--a)" opacity=".9"/><circle cx="81.2" cy="${q1(sy-1.8)}" r="2.2" fill="#fff" opacity=".35"/>`}
  back+=`<ellipse cx="50" cy="93" rx="${q1(30+ease(p)*10)}" ry="4.6" fill="rgba(0,0,0,.16)"/><path d="M12 93Q50 73 88 93Z" fill="url(#${id}g)"/>`;
  back+=`<path d="M14 92.4Q50 74.4 86 92.4" fill="none" stroke="${gr}" stroke-width="3.4" stroke-linecap="round"/><path d="M18 91Q50 73.6 82 91" fill="none" stroke="${gr2}" stroke-width=".8" stroke-linecap="round" opacity=".55"/>`;
  if(!desert&&p>.04){const n=lite?8:20;for(let i=0;i<n;i++){const x=19+R()*62,h=(2.4+R()*4.6)*Math.min(1,.4+p*1.4),l=(R()-.5)*3.2,yy=pgHill(x)+.6;front+=`<path d="M${q1(x)} ${q1(yy)}q${q1(l*.3)} ${q1(-h*.6)} ${q1(l)} ${q1(-h)}" stroke="${i%3?gr2:gr}" stroke-width=".95" fill="none" stroke-linecap="round"/>`}}
  if(desert){[[22,89,1.8],[78,88.5,2.4],[66,91,1.4],[30,91,1.2]].forEach(r=>{front+=`<ellipse cx="${r[0]}" cy="${r[1]}" rx="${r[2]}" ry="${q1(r[2]*.62)}" fill="#a98655"/><ellipse cx="${r[0]-.4}" cy="${q1(r[1]-.4)}" rx="${q1(r[2]*.6)}" ry="${q1(r[2]*.3)}" fill="#cdae7a"/>`});
    for(let i=0;i<(lite?2:5);i++){const x=20+R()*60,yy=pgHill(x)+.5;front+=`<path d="M${q1(x)} ${q1(yy)}l-1-3M${q1(x)} ${q1(yy)}l.4-3.4M${q1(x)} ${q1(yy)}l1.6-2.6" stroke="#a8884f" stroke-width=".7" stroke-linecap="round"/>`}}
  else if(p>.5){const k=ease((p-.5)/.25),fl=[[24,'#f4a6c0'],[75,'#ffe08a'],[33,'#ffffff'],[69,'#c8a6ff']];fl.slice(0,lite?2:4).forEach(([x,fc])=>{const y=pgHill(x)+.6,h=4.2*k;front+=`<path d="M${x} ${q1(y)}v${q1(-h)}" stroke="${gr}" stroke-width=".8"/><circle cx="${x}" cy="${q1(y-h)}" r="${q1(1.5*k)}" fill="${fc}"/><circle cx="${x}" cy="${q1(y-h)}" r="${q1(.55*k)}" fill="#f2c94c"/>`})}
  if(!lite&&p>.2&&!desert)front+=`<ellipse cx="62" cy="${q1(pgHill(62)+.4)}" rx="2.2" ry="1.3" fill="#8e8a82"/><ellipse cx="61.5" cy="${q1(pgHill(62)-.1)}" rx="1.2" ry=".6" fill="#b8b4ac"/>`;
  return{defs,back,front}}
function pgSeed(p,id){return `<defs><radialGradient id="${id}d" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#e6c08a"/><stop offset="1" stop-color="#9a6f3c"/></radialGradient></defs><ellipse cx="50" cy="84.5" rx="7" ry="2.4" fill="#4a3a2e" opacity=".6"/><path d="M45.500 84.200Q50 79 54.500 84.200Q50 88 45.500 84.200Z" fill="url(#${id}d)"/><path d="M48 82.600q2-1.400 4 0" stroke="#fff" stroke-opacity=".5" stroke-width=".8" fill="none" stroke-linecap="round"/><path d="M50 80.200v2.600M50 83.800v2.500" stroke="#6b4a24" stroke-width=".7" stroke-linecap="round"/><path d="M42 86l-3 1M58 86l3 1M44 87.400l-2 1.600" stroke="#6b5440" stroke-width=".8" stroke-linecap="round"/><g class="tw" style="stroke:var(--a)" stroke-width="1" stroke-linecap="round"><path d="M50 74v4M48 76h4"/></g>`}
function pgLeaf(x,y,L,ang,fill,vein){return `<g transform="translate(${q1(x)} ${q1(y)}) rotate(${q1(ang)})"><path d="M0 0C${q1(L*.25)} ${q1(-L*.32)} ${q1(L*.75)} ${q1(-L*.3)} ${q1(L)} 0C${q1(L*.75)} ${q1(L*.3)} ${q1(L*.25)} ${q1(L*.32)} 0 0Z" fill="${fill}"/>${vein?`<path d="M0 0L${q1(L*.9)} 0" stroke="${vein}" stroke-width=".35" opacity=".55"/>`:''}</g>`}
const PGB=[
 [[-.82,.55,.62,0],[.82,.55,.62,.05],[0,.66,.7,.1],[-.5,.1,.7,.1],[.5,.1,.7,.15]],
 [[-.58,.34,.7,.1],[.58,.34,.7,.1],[0,0,.98,0],[-.4,-.42,.62,.25],[.4,-.46,.6,.3],[0,-.8,.55,.42],[-.88,.02,.5,.35],[.88,.02,.5,.4]],
 [[-.32,-.36,.5,.38],[.36,-.22,.38,.48],[0,-.62,.34,.58],[-.64,.1,.3,.52],[.14,.16,.28,.62]]];
function plantOak(p,color,o={}){
  p=Math.max(0,Math.min(1,+p||0));const wilt=!!o.wilt,C=pgCols(color||'var(--a)',wilt),id='pg'+(++pgN),sak=o.kind==='sakura',lite=!!o.lite,by=85;
  const sc=pgScene(p,Object.assign({gc:sak?'#7fbf86':null},o),C,false,id);
  if(p<.06)return pgWrap(o,`<defs>${sc.defs}</defs>${sc.back}${pgSeed(p,id)}${sc.front}`);
  let defs=sc.defs,g='';
  const g_=pgGr((p-.2)/.8),H=14+g_*40,top=by-H,wb=.9+g_*3.9,wt=.35+g_*1.15,lean=2*(1-g_*.6);
  const tk=sak?'#7c5a4a':C.trunk,tk2=sak?'#4f3529':C.tk2;
  defs+=`<linearGradient id="${id}t" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${tk}"/><stop offset=".55" stop-color="${tk}"/><stop offset="1" stop-color="${tk2}"/></linearGradient><radialGradient id="${id}c" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="${C.lt}"/><stop offset=".5" stop-color="${C.mid}"/><stop offset="1" stop-color="${C.dk}"/></radialGradient>`;
  /* sprout stage */
  if(p<.2){const t=ease((p-.05)/.15),h=3+t*13,tx=50+1.4*t;
    g+=`<path d="M50 ${by} Q${q1(50-1.6)} ${q1(by-h*.55)} ${q1(tx)} ${q1(by-h)}" fill="none" stroke="${C.lt}" stroke-width="${q1(1+t*.8)}" stroke-linecap="round"/>`;
    const L=2.6+t*6.5;g+=pgLeaf(tx,by-h,L,-148+t*20,C.mid,C.dd)+pgLeaf(tx,by-h,L,-32-t*20,C.lt,C.dd);
    if(t>.55){const k=ease((t-.55)/.45);g+=pgLeaf(50,by-h*.55,3.4*k,-62,C.dk,C.dd)+pgLeaf(50,by-h*.55,3.4*k,-118,C.mid,C.dd)}
    const dl=pgSway(o);return pgWrap(o,`<defs>${defs}</defs>${sc.back}<g class="swg"${dl}>${g}</g>${sc.front}`)}
  /* roots + trunk */
  if(g_>.12)g+=`<path d="M${q1(50-wb)} ${by-.5}q${q1(-wb*1.2)} 1.200 ${q1(-wb*2.6)} 3M${q1(50+wb)} ${by-.5}q${q1(wb*1.2)} 1.200 ${q1(wb*2.6)} 3M${q1(50-wb*.4)} ${by}q${q1(-wb*.4)} 2.600 ${q1(-wb*1.1)} 3.600" fill="none" stroke="${tk2}" stroke-width="${q1(.9+g_*.8)}" stroke-linecap="round"/>`;
  g+=`<path d="M${q1(50-wb)} ${by}C${q1(50-wb*.85+lean)} ${q1(by-H*.4)} ${q1(50-wt+lean*.6)} ${q1(by-H*.75)} ${q1(50-wt)} ${q1(top)}L${q1(50+wt)} ${q1(top)}C${q1(50+wt+lean*.6)} ${q1(by-H*.75)} ${q1(50+wb*.85+lean)} ${q1(by-H*.4)} ${q1(50+wb)} ${by}Z" fill="url(#${id}t)"/>`;
  if(g_>.22){const n=Math.floor(g_*(lite?3:8));for(let i=0;i<n;i++){const y=by-2-i*(H-6)/8,x=50+((i%3)-1)*wb*.42+lean*(1-(y-top)/H)*.4;g+=`<path d="M${q1(x)} ${q1(y)}q.8 -1.400 0 -3" fill="none" stroke="${tk2}" stroke-width=".55" stroke-linecap="round" opacity=".6"/>`}
    g+=`<path d="M${q1(50-wb*.45)} ${by-1}Q${q1(50-wt*.6+lean*.5)} ${q1(by-H*.5)} ${q1(50-wt*.4)} ${q1(top+2)}" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="${q1(.6+g_*.6)}" stroke-linecap="round"/>`}
  if(g_>.55)g+=`<ellipse cx="${q1(50+wb*.1+lean*.2)}" cy="${q1(by-H*.3)}" rx="${q1(wb*.3)}" ry="${q1(wb*.5)}" fill="${tk2}" opacity=".7"/>`;
  /* sapling leaves along stem */
  const ck=ease((g_-.06)/.94);
  if(ck<.7){const fade=1-ck/.7,n=7;for(let i=0;i<n;i++){const k=ease((g_-(.04+i*.045))/.16);if(k<=0)continue;const side=i%2?1:-1,y=by-H*(.18+i*.11),L=(i<3?8.5:6.5)*k*fade;if(L<.6)continue;g+=pgLeaf(50+lean*.25,y,L,side>0?-28:-152,i%2?C.mid:C.lt,C.dd)}}
  /* branches */
  if(g_>.14){const Rr0=3+ck*22*(wilt?.78:1),cyc0=top+Rr0*.08;[[-1,.34,-.7,.3],[1,.3,.75,.38],[-1,.55,-.35,.5],[1,.58,.4,.55]].forEach(b=>{const k=ease((g_-b[3]+.2)/.4);if(k<=0)return;const sy=by-H*b[1],ex=50+b[2]*Rr0*k,ey=cyc0+Rr0*.25;g+=`<path d="M50 ${q1(sy)}Q${q1(50+b[0]*Rr0*.2)} ${q1((sy+ey)/2+2)} ${q1(ex)} ${q1(ey)}" fill="none" stroke="${tk}" stroke-width="${q1(.8+g_*1.1)}" stroke-linecap="round"/>`})}
  /* canopy */
  if(ck>0){
    const Rr=(3+ck*22)*(wilt?.78:1),cyc=top+Rr*.08+(wilt?2:0),rn=seedRand('cn'+(sak?'s':'o'));
    PGB.forEach((L,li)=>{L.forEach((b,bi)=>{const s=ease((ck-b[3])/.3);if(s<=0)return;const r=Rr*b[2]*s,x=50+Rr*b[0],y=cyc+Rr*b[1];
      g+=`<circle cx="${q1(x)}" cy="${q1(y)}" r="${q1(r)}" fill="${li===0?C.dd:li===1?`url(#${id}c)`:C.hi}"${li===0?' opacity=".92"':li===2?' opacity=".5"':''}/>`})});
    const nl=Math.floor(ck*(lite?8:26));for(let i=0;i<nl;i++){const b=PGB[1][Math.floor(rn()*8)],a=rn()*6.283,x=50+Rr*b[0]+Math.cos(a)*Rr*b[2]*.9,y=cyc+Rr*b[1]+Math.sin(a)*Rr*b[2]*.85;g+=pgLeaf(x,y,2.4+ck*1.6,a*57.3,i%3?C.lt:C.mid,null)}
    if(!lite&&ck>.4)g+=`<path d="M${q1(50-Rr*.62)} ${q1(cyc-Rr*.1)}A${q1(Rr*.7)} ${q1(Rr*.7)} 0 0 1 ${q1(50-Rr*.05)} ${q1(cyc-Rr*.78)}" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.2" stroke-linecap="round"/>`;
    /* decorations */
    const dec=(o.bloom||o.fruit||sak)&&p>=.97&&!wilt;
    if(dec){const pts=[[-.55,-.5],[.5,-.4],[0,.12],[-.82,.45],[.82,.5],[.2,-.82],[-.25,.72],[-.2,-.15],[.55,.2]];
      pts.forEach((q,i)=>{const x=50+q[0]*Rr,y=cyc+q[1]*Rr;
        if(o.fruit)g+=`<circle cx="${q1(x)}" cy="${q1(y)}" r="2.6" fill="${i%2?'#e0a24a':'#cf5a4a'}"/><circle cx="${q1(x-.8)}" cy="${q1(y-.9)}" r=".8" fill="#fff" opacity=".6"/><path d="M${q1(x)} ${q1(y-2.4)}q.6-1 1.400-1.200" stroke="#5a7a3a" stroke-width=".6" fill="none"/>`;
        else{const pc=sak?(i%2?'#ffe3ec':'#ffc2d6'):(i%2?'#fff3c4':'#f4b6c8');for(let k=0;k<5;k++)g+=`<ellipse cx="${q1(x+Math.cos(k*1.2566)*1.5)}" cy="${q1(y+Math.sin(k*1.2566)*1.5)}" rx="1.3" ry="1" transform="rotate(${k*72} ${q1(x+Math.cos(k*1.2566)*1.5)} ${q1(y+Math.sin(k*1.2566)*1.5)})" fill="${pc}"/>`;g+=`<circle cx="${q1(x)}" cy="${q1(y)}" r=".8" fill="#e8b84a"/>`}});
      const pt=sak?'#ffd0de':'#ffffff';for(let i=0;i<5;i++){const dur=4+i*.7;g+=`<ellipse class="lg-fall" style="animation-delay:-${((Date.now()/1000+i*.9)%dur).toFixed(2)}s;animation-duration:${dur}s" cx="${q1(30+i*10)}" cy="${q1(cyc+Rr*.5)}" rx="1.3" ry=".8" fill="${pt}"/>`}
}
  }
  const sp=(p>=.97&&!wilt)?`<g class="tw" style="stroke:var(--a)" stroke-width="1.2" stroke-linecap="round"><path d="M14 24v7M10.500 27.500h7"/><path d="M87 8v6M84 11h6"/><path d="M8 58v5M5.500 60.500h5"/></g>`:'';
  return pgWrap(o,`<defs>${defs}</defs>${sc.back}<g class="swg"${pgSway(o)}>${g}</g>${sc.front}${sp}`)}

function pgFlame(cx,top,bot,w){const h=bot-top;return `M${q1(cx)} ${q1(top)}C${q1(cx+w*.9)} ${q1(top+h*.32)} ${q1(cx+w)} ${q1(top+h*.78)} ${q1(cx+w*.6)} ${q1(bot)}L${q1(cx-w*.6)} ${q1(bot)}C${q1(cx-w)} ${q1(top+h*.78)} ${q1(cx-w*.9)} ${q1(top+h*.32)} ${q1(cx)} ${q1(top)}Z`}
function plantSp(sp,p,color,o={}){
  p=Math.max(0,Math.min(1,+p||0));const wilt=!!o.wilt,C=pgCols(color||'var(--a)',wilt),id='pg'+(++pgN),lite=!!o.lite,by=85,desert=sp==='cactus';
  const sc=pgScene(p,o,C,desert,id),dec=(o.bloom||o.fruit)&&p>=.97&&!wilt,f1=o.fruit?'#e0a24a':'#f4b6c8',f2=o.fruit?'#cf5a4a':'#fff3c4';
  if(p<.06)return pgWrap(o,`<defs>${sc.defs}</defs>${sc.back}${pgSeed(p,id)}${sc.front}`);
  const t=pgGr((p-.2)/.8);let defs=sc.defs,g='';
  defs+=`<linearGradient id="${id}t" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.trunk}"/><stop offset=".55" stop-color="${C.trunk}"/><stop offset="1" stop-color="${C.tk2}"/></linearGradient><linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.lt}"/><stop offset=".45" stop-color="${C.mid}"/><stop offset="1" stop-color="${C.dk}"/></linearGradient>`;
  if(p<.2&&sp!=='cactus'&&sp!=='bamboo')return plantOak(p,color,o);
  if(p<.2){const u=ease((p-.05)/.15);
    if(sp==='cactus'){const h=3+u*9,w=3.4+u*2.4;g=`<rect x="${q1(50-w/2)}" y="${q1(by-h)}" width="${q1(w)}" height="${q1(h)}" rx="${q1(w/2)}" fill="url(#${id}b)"/><path d="M50 ${q1(by-h+2)}v${q1(h-3)}" stroke="${C.dd}" stroke-width=".5" opacity=".4"/>`}
    else{g=[-2.5,0,2.5].map((dx,i)=>{const h=(4+u*11)*(i===1?1:.7);return `<path d="M${50+dx} ${by}Q${50+dx+.8} ${q1(by-h*.5)} ${50+dx} ${q1(by-h)}" fill="none" stroke="url(#${id}b)" stroke-width="${q1(1.5+u*.7)}" stroke-linecap="round"/>`}).join('')+pgLeaf(50,by-4-u*8,3+u*4,-35,C.lt,null)+pgLeaf(50,by-4-u*8,3+u*4,-145,C.mid,null)}
    return pgWrap(o,`<defs>${defs}</defs>${sc.back}<g class="swg"${pgSway(o)}>${g}</g>${sc.front}`)}
  if(sp==='pine'){
    const th=8+t*4,L=1+Math.floor(t*5.99),tr=`<rect x="48.4" y="${q1(by-th-2)}" width="3.2" height="${q1(th+2)}" rx="1.2" fill="url(#${id}t)"/>`;
    g+=tr+`<path d="M44 ${by}q3-1.400 6-1.400t6 1.400" stroke="${C.tk2}" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
    for(let i=0;i<L;i++){const k=ease((t*6-i)/1.3),w=(25-i*3.6)*Math.min(1,.3+k*.7),h=(17-i*1.6)*Math.min(1,.3+k*.7),yb=by-th-1-i*9.6,ap=yb-h,m=6;
      let zz='';for(let j=1;j<m;j++)zz+=`L${q1(50+w-2*w*j/m)} ${q1(yb-(j%2?2.8:0))}`;
      const path=`M50 ${q1(ap)}L${q1(50+w)} ${q1(yb)}${zz}L${q1(50-w)} ${q1(yb)}Z`;
      g+=`<path d="${path}" fill="${i%2?C.mid:C.dk}"/><path d="M50 ${q1(ap)}L${q1(50-w)} ${q1(yb)}L50 ${q1(yb-1)}Z" fill="${C.lt}" opacity=".34"/><path d="M50 ${q1(ap)}L${q1(50+w)} ${q1(yb)}L50 ${q1(yb-1)}Z" fill="${C.dd}" opacity=".3"/>`;
      if(!lite)g+=`<path d="M${q1(50-w*.55)} ${q1(yb-h*.35)}l-2.4 2.200M${q1(50+w*.4)} ${q1(yb-h*.5)}l2.400 2.200M${q1(50-w*.2)} ${q1(yb-h*.7)}l-1.600 1.800" stroke="${C.dd}" stroke-width=".6" stroke-linecap="round" opacity=".45"/>`;
      if(dec){g+=`<circle cx="${q1(50-w*.58)}" cy="${q1(yb-2.4)}" r="2" fill="${i%2?f1:f2}"/><circle cx="${q1(50-w*.58-.6)}" cy="${q1(yb-3)}" r=".6" fill="#fff" opacity=".7"/><circle cx="${q1(50+w*.52)}" cy="${q1(yb-3)}" r="2" fill="${i%2?f2:f1}"/>`}
      if(i===L-1&&L>=6&&!wilt)g+=`<path d="M50 ${q1(ap-4.4)}l1.400 2.800 3 .4-2.200 2 .6 3-2.800-1.500-2.800 1.500.6-3-2.200-2 3-.4z" fill="#ffd45e"/>`}
  }else if(sp==='palm'){
    const H=14+t*42,lean=7+t*5,tx=50+lean,ty=by-H,cx1=50+lean*.1,cy1=by-H*.55,B=u=>[(1-u)*(1-u)*50+2*(1-u)*u*cx1+u*u*tx,(1-u)*(1-u)*by+2*(1-u)*u*cy1+u*u*ty],tw=2.8+t*2.4;
    g+=`<path d="M50 ${by}Q${q1(cx1)} ${q1(cy1)} ${q1(tx)} ${q1(ty)}" fill="none" stroke="${C.tk2}" stroke-width="${q1(tw+1)}" stroke-linecap="round"/><path d="M50 ${by}Q${q1(cx1)} ${q1(cy1)} ${q1(tx)} ${q1(ty)}" fill="none" stroke="${C.trunk}" stroke-width="${q1(tw)}" stroke-linecap="round"/><path d="M${q1(49.200)} ${by}Q${q1(cx1-.8)} ${q1(cy1)} ${q1(tx-.8)} ${q1(ty)}" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="${q1(tw*.3)}" stroke-linecap="round"/>`;
    for(let u=.07;u<.98;u+=.07){const a=B(u),b=B(u+.01),dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy)||1,nx=-dy/n,ny=dx/n,w=tw*.55;g+=`<path d="M${q1(a[0]-nx*w)} ${q1(a[1]-ny*w)}q${q1(dx*.2)} 1 ${q1(nx*w*2)} ${q1(ny*w*2)}" fill="none" stroke="${C.tk2}" stroke-width=".7" opacity=".7"/>`}
    const n=Math.min(8,3+Math.floor(t*6.5));
    for(let i=0;i<n;i++){const ang=(-172+(164/Math.max(1,n-1))*i)*Math.PI/180,len=(9+t*20)*(wilt?.75:1),ex=tx+Math.cos(ang)*len,ey=ty+Math.sin(ang)*len*.55+len*.3+(Math.abs(Math.cos(ang))>.5?len*.18:0),c1x=tx+Math.cos(ang)*len*.55,c1y=ty+Math.sin(ang)*len*.95-4;
      g+=`<path d="M${q1(tx)} ${q1(ty)}Q${q1(c1x)} ${q1(c1y)} ${q1(ex)} ${q1(ey)}" fill="none" stroke="${i%2?C.mid:C.dk}" stroke-width="${q1(1.5+t*.7)}" stroke-linecap="round"/>`;
      if(!lite||i%2===0)for(let u=.28;u<.99;u+=lite?.2:.11){const sx=(1-u)*(1-u)*tx+2*(1-u)*u*c1x+u*u*ex,sy=(1-u)*(1-u)*ty+2*(1-u)*u*c1y+u*u*ey,ll=(1-u*.45)*(2.2+t*3.2),d=Math.sign(Math.cos(ang))||1;
        g+=`<path d="M${q1(sx)} ${q1(sy)}l${q1(-d*ll*.35)} ${q1(ll)}M${q1(sx)} ${q1(sy)}l${q1(d*ll*.55)} ${q1(ll*.75)}" stroke="${i%2?C.lt:C.mid}" stroke-width=".85" stroke-linecap="round"/>`}}
    if(t>.4){g+=`<circle cx="${q1(tx)}" cy="${q1(ty+1.2)}" r="2.2" fill="${C.dd}"/>`}
    if(o.fruit&&p>=.97)g+=[[-2.6,3.6],[2.4,3.8],[0,5.6]].map((q,i)=>`<circle cx="${q1(tx+q[0])}" cy="${q1(ty+q[1])}" r="2.5" fill="${i%2?'#8a6a3c':'#a07a4a'}"/><circle cx="${q1(tx+q[0]-.7)}" cy="${q1(ty+q[1]-.8)}" r=".7" fill="#fff" opacity=".4"/>`).join('');
    if(o.bloom&&p>=.97)g+=`<circle cx="${q1(tx)}" cy="${q1(ty-3)}" r="2.2" fill="${f1}"/><circle cx="${q1(tx+1.6)}" cy="${q1(ty-4.4)}" r="1.4" fill="${f2}"/>`;
  }else if(sp==='cypress'){
    const hh=14+t*46,w=4+t*7.6,bot=by-2,top=bot-hh;
    g+=`<rect x="48.8" y="${by-6}" width="2.4" height="7" fill="url(#${id}t)"/><path d="${pgFlame(50,top,bot,w)}" fill="${C.dd}"/><path d="${pgFlame(50.6,top+hh*.06,bot-1,w*.86)}" fill="${C.dk}"/><path d="${pgFlame(49,top+hh*.12,bot-3,w*.62)}" fill="${C.mid}"/><path d="${pgFlame(47.4,top+hh*.2,bot-6,w*.34)}" fill="${C.lt}" opacity=".55"/>`;
    if(!lite)for(let r=0;r<Math.floor(t*9);r++){const y=bot-6-r*(hh-10)/9,ww=w*(.35+.75*Math.sin((1-(y-top)/hh)*3.14*.82));for(let k=-1;k<=1;k++)g+=`<path d="M${q1(50+k*ww*.55)} ${q1(y)}q1 1.300 2 0" stroke="${C.dd}" stroke-width=".55" fill="none" opacity=".45"/>`}
    if(dec)[[-.3,-.55],[.38,-.15],[-.2,.3],[.26,.58]].forEach((q,i)=>{g+=`<circle cx="${q1(50+q[0]*w*1.4)}" cy="${q1(top+hh*(.5+q[1]*.5))}" r="1.9" fill="${i%2?f1:f2}"/>`});
  }else if(sp==='willow'){
    const H=14+t*27,ty=by-H,R=6+t*14,rn=seedRand('wl');
    g+=`<path d="M${q1(50-wbW(t))} ${by}C${q1(50-wbW(t)*.7+2.4)} ${q1(by-H*.4)} ${q1(49)} ${q1(by-H*.75)} ${q1(49.2)} ${q1(ty)}L${q1(51.4)} ${q1(ty)}C${q1(52.6)} ${q1(by-H*.75)} ${q1(50+wbW(t)*.9+2.4)} ${q1(by-H*.4)} ${q1(50+wbW(t))} ${by}Z" fill="url(#${id}t)"/>`;
    [[-.9,.15,.7],[.9,.15,.7],[0,-.05,1],[-.45,-.35,.7],[.45,-.35,.7],[0,-.55,.6]].forEach((b,i)=>{const s=ease((t-.05*i+.1)/.4);if(s<=0)return;g+=`<ellipse cx="${q1(50+R*b[0]*1.2)}" cy="${q1(ty+R*b[1])}" rx="${q1(R*b[2]*s)}" ry="${q1(R*b[2]*.78*s)}" fill="${i===2?`url(#${id}b)`:i<2?C.dd:i%2?C.mid:C.lt}"/>`});
    const n=lite?7:13;for(let i=0;i<n;i++){const u=i/(n-1),x=50-R*1.25+u*R*2.5,y0=ty+R*.42*(1-Math.pow(2*u-1,2)*.45)+R*.12,ls=(R*.95+(i%3)*3.4)*(.35+t*.65),sd=i%2?1:-1,dur=3.4+(i%4)*.5;
      let leaves='';if(!lite)for(let k=1;k<ls/3;k++){const yy=y0+k*3.1,xx=x+sd*1.6*Math.sin(k*.9)*.5;leaves+=`<ellipse cx="${q1(xx+1.4)}" cy="${q1(yy)}" rx="1.4" ry=".6" transform="rotate(${sd*60} ${q1(xx+1.4)} ${q1(yy)})" fill="${k%2?C.lt:C.mid}"/>`}
      g+=`<g class="wl" style="transform-origin:${q1(x)}px ${q1(y0)}px;animation-delay:-${((Date.now()/1000+i*.5)%dur).toFixed(2)}s;animation-duration:${dur}s"><path d="M${q1(x)} ${q1(y0)}C${q1(x+sd*1.8)} ${q1(y0+ls*.35)} ${q1(x-sd*.8)} ${q1(y0+ls*.7)} ${q1(x+sd*.4)} ${q1(y0+ls)}" fill="none" stroke="${i%2?C.mid:C.dk}" stroke-width="1.3" stroke-linecap="round"/>${leaves}</g>`}
    if(dec)[[-.7,-.1],[.5,-.3],[.05,.3]].forEach((q,i)=>{g+=`<circle cx="${q1(50+q[0]*R*1.2)}" cy="${q1(ty+q[1]*R)}" r="2" fill="${i%2?f1:f2}"/>`});
  }else if(sp==='bamboo'){
    const xs=[[41,.82],[50,1],[59,.68],[46,.52],[55,.58]].slice(0,Math.min(5,3+Math.floor(t*3)));
    xs.forEach(([x,k],i)=>{const H=(8+t*52)*k,w=3.1-i*.12;
      g+=`<rect x="${q1(x-w/2)}" y="${q1(by-H)}" width="${w}" height="${q1(H)}" rx="1.4" fill="url(#${id}b)"/>`;
      for(let y=by-9;y>by-H+3;y-=9.2)g+=`<rect x="${q1(x-w/2-.5)}" y="${q1(y)}" width="${q1(w+1)}" height="1.4" rx=".7" fill="${C.lt}"/><rect x="${q1(x-w/2-.5)}" y="${q1(y+1)}" width="${q1(w+1)}" height=".5" fill="${C.dd}" opacity=".5"/>`;
      if(t>.2){const a=Math.min(1,(t-.2)/.4);for(let y=by-H+3,j=0;y<by-H+23&&y<by-12;y+=7,j++){const L=(6.5-j*.6)*a,s=j%2?1:-1;g+=pgLeaf(x,y,L,s>0?-24:-156,j%2?C.lt:C.mid,C.dd)+pgLeaf(x,y+1.6,L*.8,s>0?-62:-118,j%2?C.mid:C.dk,null)}}});
    if(dec)g+=`<circle cx="50" cy="${q1(by-8-t*52-2)}" r="2.2" fill="${f1}"/>`;
  }else if(sp==='cactus'){
    const W=8+t*4.4,Hc=12+t*38,x0=50-W/2,top=by-Hc;
    g+=`<rect x="${q1(x0)}" y="${q1(top)}" width="${q1(W)}" height="${q1(Hc)}" rx="${q1(W/2)}" fill="url(#${id}b)"/>`;
    [-.26,0,.26].forEach(r=>{g+=`<path d="M${q1(50+r*W)} ${q1(top+2.6)}Q${q1(50+r*W*1.15)} ${q1(top+Hc/2)} ${q1(50+r*W)} ${q1(by-1)}" fill="none" stroke="${C.dd}" stroke-width=".55" opacity=".4"/>`});
    g+=`<path d="M${q1(x0+1.4)} ${q1(top+3)}Q${q1(x0+.8)} ${q1(top+Hc/2)} ${q1(x0+1.4)} ${q1(by-3)}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.1" stroke-linecap="round"/>`;
    if(!lite)for(let r=0;r<Math.floor(Hc/6);r++){const y=top+4+r*6;[-.26,0,.26].forEach((rr,i)=>{g+=`<path d="M${q1(50+rr*W)} ${q1(y+(i%2)*2)}l-.9-1M${q1(50+rr*W)} ${q1(y+(i%2)*2)}l.9-1" stroke="#f3ecd2" stroke-width=".45" stroke-linecap="round"/>`})}
    if(t>.32){const k=ease((t-.32)/.4),yl=by-Hc*.46,yr=by-Hc*.62;
      g+=`<path d="M${q1(x0+1)} ${q1(yl)}h${q1(-7*k)}v${q1(-12*k)}" fill="none" stroke="${C.dk}" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M${q1(x0+1)} ${q1(yl)}h${q1(-7*k)}v${q1(-12*k)}" fill="none" stroke="${C.mid}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M${q1(50+W/2-1)} ${q1(yr)}h${q1(7*k)}v${q1(-10*k)}" fill="none" stroke="${C.dk}" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M${q1(50+W/2-1)} ${q1(yr)}h${q1(7*k)}v${q1(-10*k)}" fill="none" stroke="${C.mid}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`}
    if(p>.8&&!lite)g+=`<rect x="69" y="${by-9}" width="5" height="9" rx="2.5" fill="url(#${id}b)"/>`;
    if(dec){g+=[0,72,144,216,288].map(a=>`<ellipse cx="50" cy="${q1(top-3.4)}" rx="1.8" ry="3" transform="rotate(${a} 50 ${q1(top-.4)})" fill="${f1}"/>`).join('')+`<circle cx="50" cy="${q1(top-.4)}" r="1.4" fill="#f2c94c"/>`}
  }
  const sp_=(p>=.97&&!wilt)?`<g class="tw" style="stroke:var(--a)" stroke-width="1.2" stroke-linecap="round"><path d="M14 24v7M10.500 27.500h7"/><path d="M87 8v6M84 11h6"/><path d="M8 58v5M5.500 60.500h5"/></g>`:'';
  return pgWrap(o,`<defs>${defs}</defs>${sc.back}<g class="swg"${pgSway(o)}>${g}</g>${sc.front}${sp_}`)}
const wbW=t=>1.2+t*3.4;
const CUP=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" style="color:var(--a);padding:16px;width:100%;height:100%">${ICO.cup}</svg>`;

/* ---------- aggregates / levels / achievements ---------- */
const LV=['تازه‌کار','کنجکاو','پیگیر','متمرکز','حرفه‌ای','استاد','افسانه'];
const lvlOf=min=>Math.floor(Math.sqrt(Math.max(0,min)/20))+1;
const ACH=[
 {id:'first',i:'sprout',t:'اولین قدم',d:'اولین جلسه',f:a=>a.n>=1},
 {id:'s3',i:'flame',t:'گرم شدی',d:'۳ روز پیاپی',f:a=>a.best>=3},
 {id:'s7',i:'medal',t:'هفته طلایی',d:'۷ روز پیاپی',f:a=>a.best>=7},
 {id:'s30',i:'crown',t:'پایدار',d:'۳۰ روز پیاپی',f:a=>a.best>=30},
 {id:'h10',i:'clock',t:'ده ساعته',d:'۱۰ ساعت مطالعه',f:a=>a.total>=36000},
 {id:'h50',i:'book',t:'کتاب‌خور',d:'۵۰ ساعت مطالعه',f:a=>a.total>=180000},
 {id:'h100',i:'cap',t:'صد ساعتی',d:'۱۰۰ ساعت مطالعه',f:a=>a.total>=360000},
 {id:'mar',i:'flag',t:'ماراتن',d:'جلسه ۹۰ دقیقه‌ای',f:a=>a.maxSes>=5400},
 {id:'early',i:'sunrise',t:'سحرخیز',d:'مطالعه قبل ۷ صبح',f:a=>a.early},
 {id:'owl',i:'moon',t:'شب‌زنده‌دار',d:'مطالعه بعد ۱۱ شب',f:a=>a.owl},
 {id:'goal',i:'target',t:'هدف‌گیر',d:'رسیدن به هدف روزانه',f:a=>a.goalDays>=1},
 {id:'tree',i:'tree',t:'باغبان',d:'۱۰ درخت در باغ',f:a=>a.trees>=10},
 {id:'sub',i:'layers',t:'همه‌فن‌حریف',d:'۳ درس مختلف',f:a=>a.subjN>=3},
 {id:'box10',i:'gift',t:'جعبه‌باز',d:'۱۰ جعبه باز کن',f:a=>S.rw.opened>=10},
 {id:'sheet1',i:'target',t:'پاسخ‌برگ‌باز',d:'یه پاسخ‌برگ کامل بزن',f:a=>S.sheets.some(x=>(x.attempts||[]).some(y=>y.st==='done'))},
 {id:'note10',i:'note',t:'نکته‌نویس',d:'۱۰ نکته بنویس',f:a=>S.notes.length>=10},
 {id:'legend',i:'crown',t:'اسطوره‌ی باغ',d:'یک درخت افسانه‌ای',f:a=>S.rare.some(r=>String(r.kind).startsWith('leg_'))}
];
function agg(){
  const byDay={},bySub={},parts=[0,0,0,0];let total=0,maxSes=0,early=false,owl=false,trees=0,moodS=0,moodN=0;
  for(const l of S.logs){const d=dayIdx(l.ts);byDay[d]=(byDay[d]||0)+l.sec;bySub[l.subj]=(bySub[l.subj]||0)+l.sec;total+=l.sec;if(l.sec>maxSes)maxSes=l.sec;if(l.sec>=1200)trees++;if(l.mood){moodS+=l.mood;moodN++}
    if(l.kind!=='manual'){const h=new Date(l.ts-l.sec*1000).getHours();parts[h>=5&&h<12?0:h>=12&&h<17?1:h>=17&&h<21?2:3]+=l.sec;if(h>=4&&h<7)early=true;if(h>=23||h<3)owl=true}}
  const today=dayIdx(Date.now()),sh=(S.rw&&S.rw.sd)||{};let streak=0,d=today;if(!byDay[d]&&!sh[d])d--;while(byDay[d]||sh[d]){streak++;d--}
  const keys=[...new Set(Object.keys(byDay).concat(Object.keys(sh)).map(Number))].sort((a,b)=>a-b);let best=0,rn=0,prev=null;
  for(const k of keys){rn=(prev!==null&&k===prev+1)?rn+1:1;if(rn>best)best=rn;prev=k}
  const goalDays=keys.filter(k=>byDay[k]>=S.goal*60).length;
  return{byDay,bySub,parts,total,maxSes,early,owl,trees,n:S.logs.length,today,todaySec:byDay[today]||0,streak,best,goalDays,subjN:Object.keys(bySub).length,mood:moodN?moodS/moodN:0}}
let A=agg();


/* ====================== tree species ====================== */
const SPECIES=[['oak','بلوط'],['pine','کاج'],['palm','نخل'],['cypress','سرو'],['willow','بید'],['bamboo','بامبو'],['cactus','کاکتوس'],['sakura','گیلاس']];
const SPN=Object.fromEntries(SPECIES);
function spOf(s){const m=(S.species||{})[s];if(m&&SPN[m])return m;const i=S.subjects.indexOf(s);return SPECIES[(i<0?0:i)%SPECIES.length][0]}
function plant(p,color,o={}){
  const sp=o.sp||'oak';
  if(sp==='oak')return plantOak(p,color,o);
  if(sp==='sakura')return plantOak(p,o.wilt?color:'#e6b3c4',Object.assign({},o,{kind:'sakura',bloom:o.bloom||p>=.97}));
  return plantSp(sp,p,color,o);
}
/* flowers: three styles */
function flowerSvg(c,v){
  v=(+v||0)%3;let bloom='';
  if(v===0){bloom=[0,60,120,180,240,300].map(a=>`<ellipse cx="50" cy="35" rx="6.500" ry="10" transform="rotate(${a} 50 44)" fill="${c}" opacity=".92"/>`).join('')+`<circle cx="50" cy="44" r="6" fill="#e9d9a0"/>`}
  else if(v===1){bloom=`<path d="M38 46c-2-12 4-20 12-24 8 4 14 12 12 24-4 5-20 5-24 0z" fill="${c}"/><path d="M50 22c-4 8-4 16-2 24h4c2-8 2-16-2-24z" fill="#fff" opacity=".25"/>`}
  else{bloom=[-36,0,36].map(a=>`<ellipse cx="50" cy="36" rx="7.500" ry="11" transform="rotate(${a} 50 46)" fill="${c}" opacity=".9"/>`).join('')+[-70,-35,35,70].map(a=>`<ellipse cx="50" cy="40" rx="6" ry="8" transform="rotate(${a} 50 47)" fill="${c}" opacity=".75"/>`).join('')+`<circle cx="50" cy="44" r="3.500" fill="#e9d9a0"/>`}
  return `<svg viewBox="0 0 100 100" class="tree"><ellipse cx="50" cy="92" rx="26" ry="4.500" fill="rgba(128,128,128,.14)"/><path d="M26 91Q50 80 74 91Z" fill="#5a4636"/><path d="M50 86V47" stroke="#7fae78" stroke-width="3" stroke-linecap="round"/><path d="M50 72c-10-2-14-8-14-12 8 0 14 4 14 12zM50 66c8-2 12-7 12-11-7 0-12 4-12 11z" fill="#7fae78"/>${bloom}</svg>`;
}
ACT['sp-pick']=a=>{const s=a.dataset.s,cur=spOf(s);
  sheet(`<h2>نوع درخت «${esc(s)}»</h2><p class="s">جلسه‌های این درس با همین درخت توی باغ کاشته می‌شن</p><div class="legend-g" style="grid-template-columns:1fr 1fr">${SPECIES.map(([id,n])=>`<button class="thm ${cur===id?'on':''}" data-act="sp-set" data-s="${esc(s)}" data-id="${id}" style="flex-direction:row;align-items:center;gap:10px"><span style="width:46px;height:46px;flex:none">${plant(1,col(s),{sun:false,bloom:true,sp:id,lite:true})}</span><b style="font-size:13.5px">${n}</b></button>`).join('')}</div>`)};
ACT['sp-set']=a=>{S.species=S.species||{};S.species[a.dataset.s]=a.dataset.id;save();closeSheet();renderAll();toast(`${ic('check',18)} ${SPN[a.dataset.id]} برای «${esc(a.dataset.s)}» انتخاب شد`)};

/* ---------- timer engine ---------- */
let phase='focus',run=false,startTs=0,acc=0,subj=S.subjects[0],tick=null,wl=null;
if(S.timer){phase=S.timer.phase||'focus';run=!!S.timer.run;startTs=S.timer.startTs||0;acc=S.timer.acc||0;if(S.subjects.includes(S.timer.subj))subj=S.timer.subj}
const pt=()=>{S.timer={phase,run,startTs,acc,subj};save();try{liveSync(true)}catch(e){}};
const tgt=()=>phase==='free'?0:(phase==='focus'?(customMin||S.set.focus):phase==='short'?S.set.short:S.set.long)*60;
const elapsed=()=>acc+(run?(Date.now()-startTs)/1000:0);
const isBrk=()=>phase==='short'||phase==='long';
const OC=2*Math.PI*141,IC=2*Math.PI*122;
$('#arc-out').style.strokeDasharray=OC;$('#arc-in').style.strokeDasharray=IC;$('#r-arc').style.strokeDasharray=OC;
const PLB={focus:['آماده تمرکز','در حال تمرکز…','تمرکز متوقف شد'],short:['وقت یه نفس تازه','استراحت کن…','استراحت متوقف شد'],long:['استراحت بلند','در حال استراحت…','استراحت متوقف شد'],free:['کرنومتر آزاد','در حال مطالعه…','متوقف شد']};
const PHN={focus:'تمرکز',short:'استراحت کوتاه',long:'استراحت بلند',free:'مطالعه آزاد'};
const STAGES=[[0,'دانه کاشته شد'],[.08,'جوانه زد'],[.22,'نهال کوچولو'],[.4,'نهال قوی شد'],[.6,'درخت جوان'],[.82,'تاج پرپشت شد'],[.97,'درخت کامل شد']];
const stageOf=p=>{let i=0;STAGES.forEach((s,k)=>{if(p>=s[0])i=k});return i};
let lastKey='',lastStage=-1,wiltUntil=0,rKey='';
function drawPlant(e,T){
  const el=$('#plant');if(Date.now()<wiltUntil)return;
  if(isBrk()){if(lastKey!=='cup'){el.innerHTML=CUP;lastKey='cup'}return}
  const p=T?Math.min(1,e/T):Math.min(1,(e%3600)/3600);
  const key=Math.round(p*300)+'|'+subj+'|'+run+'|'+(e>0)+'|'+phase+'|'+S.theme+'|'+spOf(subj);
  if(key===lastKey)return;lastKey=key;
  el.innerHTML=plant(p,col(subj),{sp:spOf(subj),sway:run,paused:!run&&e>0});
  const st=stageOf(p);
  if(run&&lastStage>=0&&st>lastStage){el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');if(S.set.vibrate&&navigator.vibrate)navigator.vibrate(35)}
  lastStage=st;
}
function clockText(e,T){const shown=T?Math.max(0,T-e):e;const m=Math.floor(shown/60),s=Math.floor(shown%60),h=Math.floor(m/60);return h?`${pad(h)}:${pad(m%60)}:${pad(s)}`:`${pad(m)}:${pad(s)}`}
function drawClock(){
  try{liveTick()}catch(e){}
  const e=elapsed(),T=tgt();
  if(run&&T&&e>=T){finish(true);return}
  const txt=clockText(e,T);
  $('#clock').textContent=txt;
  const p=T?Math.min(1,e/T):(e%3600)/3600;
  $('#arc-in').style.strokeDashoffset=IC*(1-p);
  const live=(phase==='focus'||phase==='free')?e:0;
  const gp=Math.min(1,(A.todaySec+live)/(S.goal*60));
  $('#arc-out').style.strokeDashoffset=OC*(1-gp);
  $('#goal-l').textContent=`هدف امروز ${fa(Math.round(gp*100))}٪`;
  const lab=(run&&(phase==='focus'||phase==='free'))?STAGES[stageOf(p)][1]:PLB[phase][run?1:(e>0?2:0)];
  $('#clock-l').textContent=lab;
  drawPlant(e,T);
  document.title=run?`${txt} • درسینو`:'درسینو';
  if(roomOn)drawRoom(e,T,p,txt,lab);
}
function setMain(){
  const e=elapsed(),brk=isBrk();
  $('#ic-main').innerHTML=ic(run?'pause':'play',30);
  const tm=run?'توقف':(e>0?'ادامه':(brk?'شروع استراحت':'شروع'));
  $('#t-main').textContent=tm;
  $('#b-stop').classList.toggle('hide',!(e>0||brk));
  $('#t-stop').textContent=brk?'رد کردن':'ثبت';
  $('#b-reset').classList.toggle('hide',!(e>0)||brk);
  $$('#phases button').forEach(b=>b.classList.toggle('on',b.dataset.p===phase));
  $('#app').dataset.phase=phase;
  $('#presets').innerHTML=(phase==='focus'&&e===0&&!run)?[15,25,45,60,90].map(m=>`<button class="chip ${m===S.set.focus?'on':''}" data-m="${m}">${fa(m)} دقیقه</button>`).join(''):'';
  const ev=S.set.every,filled=S.cycle>0?((S.cycle-1)%ev)+1:0;
  $('#dots').innerHTML=Array.from({length:ev},(_,i)=>`<i class="${i<filled?'f':''}"></i>`).join('');
  // room controls
  $('#r-ic').innerHTML=ic(run?'pause':'play',30);$('#r-tm').textContent=tm;
  $('#r-stop').classList.toggle('hide',!(e>0||brk));$('#r-ts').textContent=brk?'رد کردن':'ثبت';
  $('#r-reset').classList.toggle('hide',!(e>0)||brk);
}
async function lock(){if(!S.set.awake||!('wakeLock' in navigator))return;try{wl=await navigator.wakeLock.request('screen')}catch(e){}}
function unlock(){try{wl&&wl.release()}catch(e){}wl=null}
const AMBN={off:'خاموش',rain:'باران',wind:'باد',brown:'نویز'};
let amb=null,ambTO=null;
function ambStop(){clearTimeout(ambTO);if(amb){try{amb.src.stop();amb.g.disconnect()}catch(e){}amb=null}}
function ambStart(preview){
  ambStop();const k=S.set.amb;if(!k||k==='off')return;
  if(!preview&&!(run&&(phase==='focus'||phase==='free')))return;
  try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
    const len=ac.sampleRate*3,buf=ac.createBuffer(1,len,ac.sampleRate),d=buf.getChannelData(0);
    if(k==='brown'){let l=0;for(let i=0;i<len;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5}}else for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
    const src=ac.createBufferSource();src.buffer=buf;src.loop=true;
    const f=ac.createBiquadFilter(),g=ac.createGain();
    if(k==='rain'){f.type='highpass';f.frequency.value=1100;g.gain.value=.10}
    else if(k==='wind'){f.type='lowpass';f.frequency.value=380;g.gain.value=.28}
    else{f.type='lowpass';f.frequency.value=1000;g.gain.value=.4}
    src.connect(f);f.connect(g);g.connect(ac.destination);src.start();amb={src,g};
    if(preview&&!run)ambTO=setTimeout(ambStop,2500);
  }catch(e){}
}
function startRun(){if(run)return;run=true;startTs=Date.now();clearInterval(tick);tick=setInterval(drawClock,250);lock();ambStart();schedEnd();pt();drawClock();setMain();roomQuietSoon()}
function stopRun(){if(run){acc+=(Date.now()-startTs)/1000}run=false;clearInterval(tick);unlock();ambStop();cancelEnd()}
async function toggleRun(){
  try{ac=ac||new(window.AudioContext||window.webkitAudioContext)()}catch(e){}
  if(run){stopRun();pt();drawClock();setMain();roomWake();return}
  if(S.set.notify&&!S.asked){S.asked=true;save();await ensureChannels();await notifPerm()}
  startRun();
}
function resetRun(){confirmSheet('جلسه دور ریخته بشه؟','این جلسه ثبت نمی‌شه و اگه بیشتر از یک دقیقه گذشته باشه نهال پژمرده می‌شه.','دور بریز',doReset,true)}
function doReset(){
  const e0=elapsed();stopRun();acc=0;customMin=null;if(e0>=60&&phase==='focus'){S.wilted.push({id:Date.now(),ts:Date.now(),subj,min:Math.round(e0/60)});save()}
  if(e0>=60&&phase==='focus'){$('#plant').innerHTML=plant(Math.min(.9,e0/(tgt()||3600)),col(subj),{sp:spOf(subj),wilt:true});lastKey='wilt';wiltUntil=Date.now()+2200;rKey='';toast(`${ic('leaf',18)} نهال پژمرد. دفعه بعد تا آخر برو`)}
  pt();drawClock();setMain()}
$('#b-main').onclick=toggleRun;$('#b-reset').onclick=resetRun;$('#b-stop').onclick=()=>finish(false);
$('#r-main').onclick=toggleRun;$('#r-reset').onclick=resetRun;$('#r-stop').onclick=()=>finish(false);
$('#phases').onclick=e=>{const b=e.target.closest('button');if(!b||b.dataset.p===phase)return;const sw=()=>{stopRun();acc=0;customMin=null;phase=b.dataset.p;pt();drawClock();setMain()};if(elapsed()>0)confirmSheet('تایمر در جریان است','با عوض کردن مرحله، زمان فعلی ریست می‌شه.','ریست و تغییر',sw,true);else sw()};
$('#presets').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;S.set.focus=+b.dataset.m;save();drawClock();setMain()};

function finish(auto){
  const T=tgt();let e=elapsed();const late=(auto&&T)?Math.max(0,e-T):0;if(auto&&T)e=T;
  stopRun();acc=0;customMin=null;
  if(isBrk()){if(auto){beep();buzz();webNotify('استراحت تموم شد','وقت برگشتن سر درسه.');toast(`${ic('bolt',18)} استراحت تموم شد؛ وقت تمرکزه`)}phase='focus';pt();drawClock();setMain();if(auto&&S.set.autoBreak)startRun();return}
  const sec=Math.round(e);
  if(auto){beep();buzz();webNotify('جلسه تمرکز تموم شد','آفرین! وقت استراحته.')}
  if(sec<60){toast('جلسه کمتر از ۱ دقیقه ثبت نمی‌شود');pt();drawClock();setMain();return}
  const pend={sec,subj,kind:phase,full:!!auto,end:Date.now()-late*1000,task:S.curTask};
  if(phase==='focus'&&auto){S.cycle++;phase=(S.cycle%S.set.every===0)?'long':'short'}
  pt();drawClock();setMain();showComplete(pend);
}
let pendMood=0;
function showComplete(p){
  pendMood=0;
  const tk=S.tasks.find(t=>t.id===p.task&&!t.done);
  sheet(`<div class="bigplant">${plant(p.full?1:Math.max(.3,Math.min(.95,p.sec/(S.set.focus*60))),col(p.subj),{sp:spOf(p.subj),bloom:p.full,sway:true})}</div>
  <h2>${p.full?'آفرین! یه درخت تازه کاشتی':'جلسه ثبت شد'}</h2><p class="s">${fmtDur(p.sec)} مطالعه</p>
  <label class="lb">درس</label><select class="tx" id="c-subj">${S.subjects.map(s=>`<option ${s===p.subj?'selected':''}>${esc(s)}</option>`).join('')}</select>
  ${tk?`<label class="chk"><input type="checkbox" id="c-task"> کار «${esc(tk.title)}» انجام شد</label>`:''}
  <label class="lb">تمرکزت چطور بود؟</label>
  <div class="moods" id="moods">${[1,2,3,4,5].map(i=>`<button data-m="${i}" aria-label="${MOODN[i-1]}">${ic('m'+i,26)}</button>`).join('')}</div>
  <label class="lb">یادداشت (اختیاری)</label><textarea class="tx" id="c-note" placeholder="چی خوندی؟ چی موند؟"></textarea>
  <div class="row"><button class="btn ghost" id="c-drop">دور بینداز</button><button class="btn" id="c-save" style="flex:2">ثبت جلسه</button></div>`,false);
  $('#moods').onclick=e=>{const b=e.target.closest('button');if(!b)return;pendMood=+b.dataset.m;$$('#moods button').forEach(x=>x.classList.toggle('on',x===b))};
  const after=()=>{closeSheet();if(p.full&&S.set.autoBreak&&isBrk())startRun()};
  $('#c-drop').onclick=after;
  $('#c-save').onclick=()=>{
    const done=$('#c-task')&&$('#c-task').checked;
    if(done&&tk){tk.done=true;S.curTask=null}
    addLog({subj:$('#c-subj').value,sec:p.sec,ts:p.end,kind:p.kind,mood:pendMood||0,note:$('#c-note').value.trim(),task:tk?tk.title:''});after()};
}


/* ---------- focus room ---------- */
let roomOn=false,quietT=null;
function roomQuietSoon(){clearTimeout(quietT);$('#room').classList.remove('quiet');if(roomOn&&run)quietT=setTimeout(()=>{if(run)$('#room').classList.add('quiet')},6000)}
function roomWake(){clearTimeout(quietT);$('#room').classList.remove('quiet');if(run)roomQuietSoon()}
function openRoom(){roomOn=true;$('#room').classList.add('on');$('#room').setAttribute('aria-hidden','false');document.body.classList.add('noscroll');rKey='';renderRoomTasks();drawClock();setMain();roomQuietSoon();lock()}
function closeRoom(){roomOn=false;clearTimeout(quietT);$('#room').classList.remove('on','quiet');$('#room').setAttribute('aria-hidden','true');document.body.classList.remove('noscroll')}
function renderRoomTasks(){
  const ts=S.tasks.filter(t=>t.date===todayKey()&&!t.done).slice(0,5);
  $('#r-tasks').innerHTML=ts.length?`<button class="chip ${S.curTask?'':'on'}" data-t="">بدون کار</button>`+ts.map(t=>`<button class="chip ${S.curTask===t.id?'on':''}" data-t="${t.id}">${esc(t.title)}</button>`).join(''):'';
}
$('#r-tasks').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;S.curTask=b.dataset.t?+b.dataset.t:null;save();renderRoomTasks();rKey='';drawClock();roomWake()};
function drawRoom(e,T,p,txt,lab){
  const room=$('#room'),brk=isBrk();
  room.classList.toggle('brk',brk);
  $('#r-clock').textContent=txt;
  $('#r-arc').style.strokeDashoffset=OC*(1-p);
  $('#r-phase').innerHTML=`${ic(brk?'cup':'tree',16)}${PHN[phase]}`;
  $('#r-subj').textContent=brk?'یه نفس عمیق بکش':subj;
  const tk=S.tasks.find(t=>t.id===S.curTask&&!t.done);
  $('#r-task').textContent=(!brk&&tk)?tk.title:'';
  $('#r-stage').textContent=brk?'':lab;
  $('#r-amb-t').textContent=AMBN[S.set.amb||'off'];
  if(brk){const ph=(e%8)<4;$('#r-breath').textContent=run?(ph?'نفس بکش':'بیرون بده'):'آماده';return}
  const key=Math.round(p*300)+'|'+subj+'|'+run+'|'+(e>0)+'|'+S.theme+'|'+spOf(subj);
  if(key!==rKey){rKey=key;$('#r-plant').innerHTML=plant(p,col(subj),{sp:spOf(subj),sway:run,paused:!run&&e>0})}
}
$('#room-open').onclick=openRoom;$('#r-close').onclick=closeRoom;
$('#room').addEventListener('pointerdown',()=>{if(roomOn)roomWake()});
$('#r-amb').onclick=()=>{cycleAmb();roomWake()};


/* ---------- test math ---------- */
const testPct=t=>t.count?Math.max(0,(3*t.correct-t.wrong)/(3*t.count)*100):0;   // درصد با نمره منفی
const testAcc=t=>t.count?t.correct/t.count*100:0;
function slope(a){const n=a.length;if(n<2)return 0;const mx=(n-1)/2,my=a.reduce((x,y)=>x+y,0)/n;let nu=0,de=0;a.forEach((y,i)=>{nu+=(i-mx)*(y-my);de+=(i-mx)**2});return de?nu/de:0}
const topicsOf=ex=>String(ex.topics||'').split(/[\n,،;؛]+/).map(x=>x.trim()).filter(Boolean);
function examReady(ex){const t=topicsOf(ex);if(!t.length)return +ex.ready||0;const d=(ex.td||[]).filter(i=>i<t.length).length;return Math.round(d/t.length*100)}

/* ---------- coach: the built-in "AI" (statistical, offline) ---------- */
function coachModel(){
  const now=Date.now(),wk=weekStart().getTime();
  const subs=S.subjects.map(subj=>{
    const tests=S.tests.filter(t=>t.subj===subj).sort((a,b)=>a.ts-b.ts);
    const last5=tests.slice(-5),pcts=last5.map(testPct);
    let ws=0,wt=0;pcts.forEach((p,i)=>{ws+=p*(i+1);wt+=i+1});
    const pct=pcts.length?ws/wt:null,tr=slope(pcts);
    const qs=last5.reduce((n,t)=>n+t.count,0);
    const blank=qs?last5.reduce((n,t)=>n+t.blank,0)/qs*100:null,wrong=qs?last5.reduce((n,t)=>n+t.wrong,0)/qs*100:null;
    const secQ=qs?last5.reduce((n,t)=>n+t.minutes,0)*60/qs:null;
    const logs=S.logs.filter(l=>l.subj===subj),secWeek=logs.filter(l=>l.ts>=wk).reduce((n,l)=>n+l.sec,0);
    const lastTs=logs.reduce((m,l)=>Math.max(m,l.ts),0),since=lastTs?Math.floor((now-lastTs)/864e5):null;
    const cards=S.flashcards.filter(c=>c.subj===subj),due=cards.filter(c=>c.due<=now).length;
    const ex=S.exams.filter(e=>e.subj===subj&&daysUntil(e.date)>=0).sort((a,b)=>a.date.localeCompare(b.date))[0]||null;
    const exDays=ex?daysUntil(ex.date):null,exReady=ex?examReady(ex):null;
    const weak=pct===null?52:100-pct,trendPen=tr<-4?14:tr<-1?7:0,neglect=since===null?26:Math.min(30,since*4);
    const exam=ex?(exDays<=3?48:exDays<=7?38:exDays<=14?24:exDays<=30?12:0)*(1-Math.min(.8,exReady/140)):0;
    const priority=weak*.5+trendPen+neglect*.7+exam+Math.min(14,due*1.4)+(secWeek<2700?10:secWeek<5400?5:0);
    const reasons=[];
    reasons.push(pct!==null?`درصد آزمون‌ها ${fa(Math.round(pct))}٪`:'هنوز آزمونی ثبت نشده');
    if(tr<-1&&pcts.length>=3)reasons.push('روند آزمون‌ها نزولی است');
    if(tr>2&&pcts.length>=3)reasons.push('روند آزمون‌ها صعودی است');
    if(since===null)reasons.push('هنوز بهش سر نزدی');else if(since>=3)reasons.push(`${fa(since)} روزه که نخوندی`);
    if(ex)reasons.push(`امتحان ${fa(exDays)} روز دیگه`);
    if(due>=3)reasons.push(`${fa(due)} کارت برای مرور`);
    if(secWeek<2700)reasons.push('این هفته کم خوندی');
    return{subj,pct,tr,nTests:tests.length,blank,wrong,secQ,secWeek,since,cards:cards.length,due,ex,exDays,exReady,priority,
      level:pct===null?'نامشخص':pct>=70?'قوی':pct>=45?'متوسط':'ضعیف',reasons,pcts:tests.map(t=>({v:testPct(t),ts:t.ts})),color:col(subj)}
  }).sort((a,b)=>b.priority-a.priority);
  return{subs,by:Object.fromEntries(subs.map(s=>[s.subj,s]))};
}
function blockType(s){
  if(s.ex&&s.exDays<=7)return['مرور و تست زمان‌دار','exam'];
  if(s.pct!==null&&s.pct<45)return['رفع اشکال و یادگیری مجدد','fix'];
  if(s.pct===null)return['شروع و تعیین سطح','start'];
  if(s.due>=6)return['مرور فلش‌کارت و تثبیت','cards'];
  if(s.since!==null&&s.since>=4)return['بازگشت به درس','back'];
  if(s.pct>=70)return['تست سطح بالا','hard'];
  return['تمرین و تثبیت','practice'];
}
function coachToday(){
  const m=coachModel(),h=new Date().getHours();
  const done=S.logs.filter(l=>dayIdx(l.ts)===dayIdx(Date.now())).reduce((n,l)=>n+l.sec,0)/60,left=Math.max(0,S.goal-done);
  const top=m.subs.slice(0,3);let primary=top[0]||null;
  const last=S.logs[0];if(last&&Date.now()-last.ts<35*60000&&top.length>1&&top[0].subj===last.subj)primary=top[1];
  const bt=primary?blockType(primary):['',''];
  const mins=!primary?S.set.focus:Math.max(20,Math.min(60,(bt[1]==='fix'||bt[1]==='exam')?Math.max(S.set.focus,40):S.set.focus));
  const late=h>=23||h<5;
  return{m,primary,type:bt[0],kind:bt[1],mins,left,done,late,list:top.map(s=>({s,t:blockType(s)}))};
}
function dueCards(subj){const n=Date.now();return S.flashcards.filter(c=>c.due<=n&&(!subj||c.subj===subj))}

/* ---------- weekly planner (AI) ---------- */
const PERIODS={morning:['صبح',8*60],afternoon:['بعدازظهر',15*60],evening:['شب',19.5*60],flex:['منعطف',9*60]};
const defaultCfg=()=>({daily:[120,120,120,120,120,120,60],session:45,period:'afternoon',off:-1,strategy:'balanced',maxPer:2,cards:true});
const curWeek=()=>S.weekly[weekKey()]||null;
const todayBlocks=()=>{const w=curWeek();return w&&w.days&&w.days[todayIdx()]?w.days[todayIdx()]:[]};
const hhmm=m=>`${pad2(Math.floor(m/60)%24)}:${pad2(Math.round(m%60))}`;
function buildWeek(cfgIn){
  const m=coachModel(),key=weekKey(),old=S.weekly[key]||{},tIdx=todayIdx();
  const cfg=Object.assign(defaultCfg(),old.config||{},cfgIn||{});
  const w={days:{},config:cfg,selected:old.selected!=null?old.selected:tIdx,built:Date.now(),plan:[],tips:[]};
  for(let d=0;d<7;d++){const prev=(old.days&&old.days[d])||[];w.days[d]=d<tIdx?prev:prev.filter(b=>b.done||b.manual)}
  const subs=m.subs;
  if(!subs.length){S.weekly[key]=w;save();return w}
  const avg=subs.reduce((a,b)=>a+b.priority,0)/subs.length;
  const wts=subs.map(s=>{let p=Math.max(8,s.priority);if(cfg.strategy==='weak')p=Math.pow(p,1.35);else if(cfg.strategy==='exam')p*=(s.ex&&s.exDays<=21?2.6:.8);else p=p*.6+avg*.4;return p});
  const wt=wts.reduce((a,b)=>a+b,0);
  const free=[];let B=0;
  for(let d=tIdx;d<7;d++){let b=d===cfg.off?0:Math.max(0,+cfg.daily[d]||0);
    if(S.exams.some(e=>daysUntil(e.date)===d-tIdx))b=Math.round(b*.4);
    const used=w.days[d].reduce((n,x)=>n+(+x.minutes||0),0);b=Math.max(0,b-used);free.push({d,b});B+=b}
  const target=subs.map((s,i)=>B*wts[i]/wt),placed=subs.map(()=>0),sess=Math.max(20,+cfg.session||45);
  const totalDue=S.flashcards.filter(c=>c.due<=Date.now()+864e5).length;
  free.forEach(({d,b})=>{
    let budget=b;const dd=d-tIdx;if(budget<15)return;
    const cardSlot=cfg.cards&&totalDue>=6&&budget>=60;if(cardSlot)budget-=15;
    const prevSubs=new Set((w.days[d-1]||[]).map(x=>x.subj)),perDay={},list=[];
    while(budget>=15){
      let bi=-1,bs=-1e9;
      subs.forEach((s,i)=>{
        let sc=target[i]-placed[i];
        const left=s.ex?s.exDays-dd:null;
        if((perDay[s.subj]||0)>=cfg.maxPer)sc-=1e6;
        if(prevSubs.has(s.subj)&&!(s.ex&&s.exDays<=7))sc-=12;
        if(list.length&&list[list.length-1].subj===s.subj)sc-=40;
        if(left!==null){if(left===1)sc+=35;if(left<=0)sc-=1e6}
        if(!list.length)sc+=s.priority*.25;
        if(sc>bs){bs=sc;bi=i}
      });
      if(bi<0||bs<-5e5)break;
      const s=subs[bi],mins=Math.min(sess,budget);if(mins<15)break;
      let [title,kind]=blockType(s);const left=s.ex?s.exDays-dd:null;
      if(left===1){title='مرور نهایی قبل از امتحان';kind='exam'}
      else if(list.length&&list.length===Math.floor(b/sess)-1&&kind==='practice')title='مرور سبک و جمع‌بندی';
      list.push({id:Date.now()+Math.random(),subj:s.subj,title,kind,minutes:mins,why:s.reasons.slice(0,2).join(' • '),done:false,spent:0});
      budget-=mins;perDay[s.subj]=(perDay[s.subj]||0)+1;placed[bi]+=mins;
    }
    if(cardSlot){const top=subs.slice().sort((a,b)=>b.due-a.due)[0];list.push({id:Date.now()+Math.random(),subj:top.subj,title:'مرور فلش‌کارت‌ها',kind:'cards',minutes:15,why:`${fa(totalDue)} کارت منتظر مرور است`,done:false,spent:0})}
    // times
    const per=PERIODS[cfg.period]||PERIODS.flex;let span=list.reduce((n,x)=>n+x.minutes+10,0),start=per[1];
    if(start+span>23*60)start=Math.max(6.5*60,23*60-span);
    let cur=start;list.forEach(x=>{x.at=hhmm(cur);x.period=cfg.period;cur+=x.minutes+10});
    w.days[d]=w.days[d].concat(list);
  });
  // explanation
  w.plan=subs.map((s,i)=>({subj:s.subj,min:Math.round(placed[i]),color:s.color,why:s.reasons.slice(0,3).join(' • '),level:s.level})).filter(x=>x.min>0).sort((a,b)=>b.min-a.min);
  w.budget=B;w.placedTotal=Math.round(placed.reduce((a,b)=>a+b,0));
  if(!B)w.tips.push('زمان آزاد این هفته صفره؛ از «تنظیم زمان‌ها» بودجه روزها رو مشخص کن.');
  const exs=subs.filter(s=>s.ex&&s.exDays<=14);if(exs.length)w.tips.push(`برای ${exs.map(s=>s.ex.title).join(' و ')} روزهای نزدیک امتحان رو سبک‌تر و مرورمحور چیدم.`);
  if(cfg.strategy==='weak')w.tips.push('سهم درس‌های ضعیف‌تر رو بیشتر کردم.');
  if(cfg.off>=0)w.tips.push(`${WD[cfg.off]} رو روز استراحت گذاشتم.`);
  w.tips.push('درس‌های پشت سر هم تکراری نمی‌شن تا مغزت خسته نشه و تثبیت بهتر بشه.');
  S.weekly[key]=w;save();return w;
}
function autoCredit(log){
  const w=curWeek();if(!w)return;const bl=(w.days[todayIdx()]||[]).filter(b=>!b.done&&b.subj===log.subj);let rem=log.sec/60;
  for(const b of bl){if(rem<=0)break;const need=Math.max(0,b.minutes-(b.spent||0)),take=Math.min(need,rem);b.spent=(b.spent||0)+take;rem-=take;if(b.spent>=b.minutes*.8)b.done=true}
}

/* ---------- metrics + missions ---------- */
function metrics(){
  const now=Date.now(),ti=dayIdx(now),ws=weekStart().getTime(),tk=todayKey(),wk=weekKey();
  const inD=t=>dayIdx(t)===ti,inW=t=>t>=ws;
  const L=S.logs,dl=L.filter(x=>inD(x.ts)),wl=L.filter(x=>inW(x.ts)),sum=a=>a.reduce((n,x)=>n+x.sec,0);
  const hr=x=>new Date(x.ts-x.sec*1000).getHours(),real=a=>a.filter(x=>x.kind!=='manual');
  const wBlocks=Object.values((S.weekly[wk]||{}).days||{}),allB=[].concat(...wBlocks);
  const tb=todayBlocks();
  const top=S.subjects.length?coachModel().subs[0]:null;
  const wTests=S.tests.filter(x=>inW(x.ts)),wQ=wTests.reduce((n,x)=>n+x.count,0);
  const wRev=S.reviews.filter(x=>inW(x.ts));
  const examSubs=new Set(S.exams.filter(e=>{const d=daysUntil(e.date);return d>=0&&d<=30}).map(e=>e.subj));
  const byDay={};L.forEach(x=>{const d=dayIdx(x.ts);byDay[d]=(byDay[d]||0)+x.sec});
  const goalDaysAll=Object.values(byDay).filter(v=>v>=S.goal*60).length;
  const wd=new Set(wl.map(x=>dayIdx(x.ts)));
  const wGoal=[...wd].filter(d=>byDay[d]>=S.goal*60).length;
  const A_=agg();
  return{
    d:{sec:sum(dl),min:sum(dl)/60,n:dl.length,longest:dl.reduce((m,x)=>Math.max(m,x.sec),0),subjects:new Set(dl.map(x=>x.subj)).size,
      tests:S.tests.filter(x=>inD(x.ts)).length,reviews:S.reviews.filter(x=>inD(x.ts)).length,tasksDone:S.tasks.filter(t=>t.done&&t.date===tk).length,
      blocksDone:tb.filter(b=>b.done).length,notes:S.notes.filter(x=>inD(x.ts)).length,early:real(dl).filter(x=>hr(x)<9).length,morning:real(dl).filter(x=>hr(x)<12).length,
      evening:real(dl).filter(x=>{const h=hr(x);return h>=17&&h<21}).length,mood4:dl.filter(x=>x.mood>=4).length,free:dl.filter(x=>x.kind==='free').length,
      ySec:sum(L.filter(x=>dayIdx(x.ts)===ti-1)),wilted:S.wilted.filter(x=>inD(x.ts)).length,
      coachMin:top?dl.filter(x=>x.subj===top.subj).reduce((n,x)=>n+x.sec,0)/60:0},
    w:{min:sum(wl)/60,n:wl.length,days:wd.size,longest:wl.reduce((m,x)=>Math.max(m,x.sec),0),subjects:new Set(wl.map(x=>x.subj)).size,
      tests:wTests.length,testAcc:wQ?wTests.reduce((n,x)=>n+x.correct,0)/wQ*100:0,reviews:wRev.length,reviewDays:new Set(wRev.map(x=>dayIdx(x.ts))).size,
      tasksDone:S.tasks.filter(t=>t.done&&t.date>=wk).length,blocksDone:allB.filter(b=>b.done).length,notes:S.notes.filter(x=>inW(x.ts)).length,
      goalDays:wGoal,early:real(wl).filter(x=>hr(x)<9).length,planDays:wBlocks.filter(a=>a.length).length,
      examMin:wl.filter(x=>examSubs.has(x.subj)).reduce((n,x)=>n+x.sec,0)/60},
    a:{hours:A_.total/3600,n:S.logs.length,trees:A_.trees,best:A_.best,reviews:S.reviews.length,cards:S.flashcards.length,
      mastered:S.flashcards.filter(c=>(c.interval||0)>=21).length,tests:S.tests.length,notes:S.notes.length,
      exams:S.exams.filter(e=>daysUntil(e.date)<0).length,goalDays:goalDaysAll}
  };
}
const MD=[
 ['d_start','شروع آرام','یک جلسه مطالعه ثبت کن',m=>m.d.n,1,10,'sprout'],
 ['d_30','سی دقیقه','امروز ۳۰ دقیقه مطالعه کن',m=>m.d.min,30,15,'clock'],
 ['d_60','یک ساعت ناب','امروز ۶۰ دقیقه مطالعه کن',m=>m.d.min,60,25,'clock'],
 ['d_90','نود دقیقه','امروز ۹۰ دقیقه مطالعه کن',m=>m.d.min,90,40,'flame'],
 ['d_goal','هدف روزانه','به هدف روزانه‌ات برس',m=>m.d.min,'goal',45,'target'],
 ['d_deep','تمرکز عمیق','یک جلسه ۴۵ دقیقه‌ای پشت سر هم',m=>m.d.longest/60,45,30,'bolt'],
 ['d_2s','دو جلسه','دو جلسه جدا ثبت کن',m=>m.d.n,2,15,'layers'],
 ['d_3s','سه جلسه','سه جلسه ثبت کن',m=>m.d.n,3,25,'layers'],
 ['d_2sub','دو درس','امروز دو درس مختلف بخون',m=>m.d.subjects,2,20,'book'],
 ['d_rev10','مرور ده کارت','۱۰ فلش‌کارت مرور کن',m=>m.d.reviews,10,20,'cards'],
 ['d_rev25','مرور جدی','۲۵ فلش‌کارت مرور کن',m=>m.d.reviews,25,40,'cards'],
 ['d_test','آزمون روز','یک آزمون تستی ثبت کن',m=>m.d.tests,1,25,'tasks'],
 ['d_tasks2','کارها رو بزن','دو کار از فهرست رو انجام بده',m=>m.d.tasksDone,2,15,'check'],
 ['d_blocks2','طبق برنامه','دو بلوک برنامه امروز رو کامل کن',m=>m.d.blocksDone,2,25,'calendar'],
 ['d_note','یادداشت','یک یادداشت مطالعه بنویس',m=>m.d.notes,1,10,'note'],
 ['d_early','سحرخیز','یک جلسه قبل از ساعت ۹ صبح',m=>m.d.early,1,20,'sunrise'],
 ['d_morning','صبح فعال','یک جلسه قبل از ظهر',m=>m.d.morning,1,15,'sun'],
 ['d_eve','عصر پربار','یک جلسه بین ۱۷ تا ۲۱',m=>m.d.evening,1,10,'sunset'],
 ['d_good','تمرکز خوب','یک جلسه با کیفیت «خوب» یا بهتر',m=>m.d.mood4,1,15,'m4'],
 ['d_good2','کیفیت بالا','دو جلسه با کیفیت «خوب» یا بهتر',m=>m.d.mood4,2,25,'m5'],
 ['d_more','بهتر از دیروز','امروز بیشتر از دیروز بخون',m=>(m.d.sec>m.d.ySec&&m.d.sec>0)?1:0,1,20,'up'],
 ['d_free','مطالعه آزاد','یک جلسه در حالت آزاد',m=>m.d.free,1,10,'timer'],
 ['d_top','پیشنهاد مربی','۲۵ دقیقه روی درس پیشنهادی مربی',m=>m.d.coachMin,25,30,'wand'],
 ['d_nowilt','بدون رها کردن','یک جلسه بدون پژمرده شدن درخت',m=>(m.d.n&&!m.d.wilted)?1:0,1,15,'tree']
];
const MW=[
 ['w_3h','سه ساعت','این هفته ۳ ساعت مطالعه کن',m=>m.w.min,180,40,'clock'],['w_5h','پنج ساعت','این هفته ۵ ساعت مطالعه کن',m=>m.w.min,300,60,'clock'],
 ['w_8h','هشت ساعت','این هفته ۸ ساعت مطالعه کن',m=>m.w.min,480,90,'flame'],['w_12h','دوازده ساعت','این هفته ۱۲ ساعت مطالعه کن',m=>m.w.min,720,140,'flame'],
 ['w_g3','سه روز با هدف','در ۳ روز به هدف روزانه برس',m=>m.w.goalDays,3,60,'target'],['w_g5','پنج روز با هدف','در ۵ روز به هدف روزانه برس',m=>m.w.goalDays,5,120,'target'],
 ['w_d3','سه روز حاضر','در ۳ روز مختلف مطالعه کن',m=>m.w.days,3,40,'calendar'],['w_d5','پنج روز حاضر','در ۵ روز مختلف مطالعه کن',m=>m.w.days,5,80,'calendar'],['w_d7','هفت روز کامل','هر ۷ روز هفته مطالعه کن',m=>m.w.days,7,170,'crown'],
 ['w_s5','پنج جلسه','۵ جلسه مطالعه ثبت کن',m=>m.w.n,5,35,'layers'],['w_s10','ده جلسه','۱۰ جلسه مطالعه ثبت کن',m=>m.w.n,10,70,'layers'],['w_s15','پانزده جلسه','۱۵ جلسه مطالعه ثبت کن',m=>m.w.n,15,110,'layers'],
 ['w_sub3','سه درس','در ۳ درس مختلف مطالعه کن',m=>m.w.subjects,3,40,'book'],['w_sub4','چهار درس','در ۴ درس مختلف مطالعه کن',m=>m.w.subjects,4,70,'book'],
 ['w_t2','دو آزمون','۲ آزمون تستی ثبت کن',m=>m.w.tests,2,50,'tasks'],['w_t4','چهار آزمون','۴ آزمون تستی ثبت کن',m=>m.w.tests,4,100,'tasks'],
 ['w_acc','دقت بالا','میانگین دقت آزمون‌های هفته ۷۰٪ باشه',m=>m.w.tests?m.w.testAcc:0,70,80,'target'],
 ['w_r30','سی مرور','۳۰ فلش‌کارت مرور کن',m=>m.w.reviews,30,40,'cards'],['w_r80','هشتاد مرور','۸۰ فلش‌کارت مرور کن',m=>m.w.reviews,80,90,'cards'],['w_rd5','مرور روزانه','در ۵ روز مختلف مرور کن',m=>m.w.reviewDays,5,70,'cards'],
 ['w_k5','پنج کار','۵ کار از فهرست رو انجام بده',m=>m.w.tasksDone,5,40,'check'],['w_k10','ده کار','۱۰ کار از فهرست رو انجام بده',m=>m.w.tasksDone,10,80,'check'],
 ['w_b6','شش بلوک برنامه','۶ بلوک برنامه هفتگی رو کامل کن',m=>m.w.blocksDone,6,70,'calendar'],['w_b12','دوازده بلوک','۱۲ بلوک برنامه هفتگی رو کامل کن',m=>m.w.blocksDone,12,130,'calendar'],
 ['w_n3','سه یادداشت','۳ یادداشت مطالعه بنویس',m=>m.w.notes,3,40,'note'],['w_p4','برنامه‌ریز','برای ۴ روز هفته برنامه داشته باش',m=>m.w.planDays,4,50,'wand'],
 ['w_l60','جلسه یک‌ساعته','یک جلسه ۶۰ دقیقه‌ای پشت سر هم',m=>m.w.longest/60,60,60,'bolt'],['w_e3','سه سحرخیزی','۳ جلسه قبل از ساعت ۹',m=>m.w.early,3,70,'sunrise'],
 ['w_ex','آمادگی امتحان','۱۲۰ دقیقه روی درس‌های امتحان‌دار',m=>m.w.examMin,120,80,'flag']
];
const ML=[
 ['hours','ساعت‌های مطالعه','sun',m=>m.a.hours,[[5,'اولین پنج ساعت',50],[10,'ده ساعت',80],[25,'بیست‌وپنج ساعت',150],[50,'پنجاه ساعت',250],[100,'صد ساعت',500,'gold'],[250,'دویست‌وپنجاه ساعت',900,'crystal'],[500,'پانصد ساعت',1500,'gold']],'ساعت'],
 ['streak','پیوستگی','flame',m=>m.a.best,[[3,'سه روز پیاپی',40],[7,'یک هفته پیاپی',100],[14,'دو هفته پیاپی',200],[30,'یک ماه پیاپی',500,'sakura'],[60,'دو ماه پیاپی',900],[100,'صد روز پیاپی',1500,'gold']],'روز'],
 ['trees','باغ',  'tree',m=>m.a.trees,[[10,'ده درخت',60],[25,'بیست‌وپنج درخت',150],[50,'پنجاه درخت',300,'silver'],[100,'صد درخت',600,'sakura'],[250,'جنگل کوچک',1200,'crystal']],'درخت'],
 ['sessions','جلسه‌ها','layers',m=>m.a.n,[[25,'۲۵ جلسه',60],[100,'۱۰۰ جلسه',200],[300,'۳۰۰ جلسه',600]],'جلسه'],
 ['cards','ساخت کارت','cards',m=>m.a.cards,[[10,'۱۰ کارت',30],[50,'۵۰ کارت',100],[100,'۱۰۰ کارت',200],[250,'۲۵۰ کارت',500]],'کارت'],
 ['reviews','مرورها','brain',m=>m.a.reviews,[[100,'۱۰۰ مرور',60],[500,'۵۰۰ مرور',200],[1500,'۱۵۰۰ مرور',600,'silver']],'مرور'],
 ['mastered','کارت‌های تثبیت‌شده','star',m=>m.a.mastered,[[20,'۲۰ کارت یادگرفته',100],[100,'۱۰۰ کارت یادگرفته',400,'crystal']],'کارت'],
 ['tests','آزمون‌ها','tasks',m=>m.a.tests,[[5,'۵ آزمون',50],[20,'۲۰ آزمون',200],[50,'۵۰ آزمون',500,'silver']],'آزمون'],
 ['notes','یادداشت‌ها','note',m=>m.a.notes,[[10,'۱۰ یادداشت',50],[30,'۳۰ یادداشت',150]],'یادداشت'],
 ['exams','امتحان‌های گذشته','flag',m=>m.a.exams,[[3,'۳ امتحان',80],[10,'۱۰ امتحان',300]],'امتحان'],
 ['goals','روزهای هدف','target',m=>m.a.goalDays,[[10,'۱۰ روز با هدف',100],[30,'۳۰ روز با هدف',350,'sakura']],'روز']
];
const RARE={gold:['درخت طلایی','#e0b85a'],silver:['درخت نقره‌ای','#b9c4cc'],crystal:['درخت کریستالی','#8fd0e0'],sakura:['درخت شکوفه‌ی گیلاس','#e8b4c6']};
function missionList(kind){
  const M=metrics(),tk=todayKey(),wk=weekKey();
  const mk=(row,pk)=>{const max=row[4]==='goal'?S.goal:row[4],cur=Math.max(0,+row[3](M)||0),claimed=((S.missions[pk]||{}).claimed||[]).includes(row[0]);
    return{id:row[0],pk,t:row[1],d:row[2],icon:row[6],cur:Math.min(cur,max),max,done:cur>=max,claimed,xp:row[5]}};
  if(kind==='d')return seededPick(MD,5,'d'+tk).map(r=>mk(r,'d'+tk));
  if(kind==='w')return seededPick(MW,8,'w'+wk).map(r=>mk(r,'w'+wk));
  return ML.map(c=>{const cl=((S.missions.L||{}).claimed||[]);const tiers=c[4];let i=tiers.findIndex(t=>!cl.includes(c[0]+'_'+t[0]));
    const all=i<0,t=tiers[all?tiers.length-1:i],cur=Math.max(0,+c[3](M)||0);
    return{id:c[0]+'_'+t[0],pk:'L',cat:c[1],t:`${c[1]}: ${t[1]}`,d:`به ${fa(t[0])} ${c[5]} برس`,icon:c[2],cur:Math.min(cur,t[0]),max:t[0],done:cur>=t[0],claimed:all,xp:t[2],rare:t[3]||null,tier:`${tiers.filter(x=>cl.includes(c[0]+'_'+x[0])).length}/${tiers.length}`}});
}
function claimMission(pk,id){
  const m=[].concat(missionList('d'),missionList('w'),missionList('L')).find(x=>x.id===id&&x.pk===pk);if(!m||!m.done||m.claimed)return null;
  S.missions[pk]=S.missions[pk]||{claimed:[]};S.missions[pk].claimed.push(id);S.xp=(S.xp||0)+m.xp;rwOnMission(pk,m);
  let rare=null;if(m.rare){rare={id:Date.now(),ts:Date.now(),kind:m.rare,name:RARE[m.rare][0]};S.rare.push(rare)}
  save();return{m,rare};
}
function missionNotices(){
  const out=[];[].concat(missionList('d'),missionList('w'),missionList('L')).forEach(m=>{const k=m.pk+':'+m.id;if(m.done&&!m.claimed&&!S.mseen[k]){S.mseen[k]=1;out.push(`${ic('gift',18)} ماموریت کامل شد: ${m.t}`)}});
  if(out.length)save();return out.slice(0,3);
}
const xpTotal=()=>agg().total/60+(S.xp||0);

/* ====================== views: shared ====================== */
let curView='home',planTab='week',learnTab='cards',progTab='stats',missTab='d',range=7,hfilter='all',cfilter='all',selTree=-1,gardenItems=[],cardBrowse=false;

function go(v){const _o=curView;curView=v;$$('#nav button').forEach(x=>x.classList.toggle('on',x.dataset.v===v));$$('.view').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));scrollTo(0,0);renderAll();if(_o!==v)moView(_o,v)}
$('#nav').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.v===curView)scrollTo({top:0,behavior:moOn()?'smooth':'auto'});else go(b.dataset.v)};
function setSeg(id,k){$$('#'+id+' button').forEach(b=>b.classList.toggle('on',b.dataset.t===k))}
$('#plan-seg').onclick=e=>{const b=e.target.closest('button');if(!b)return;planTab=b.dataset.t;renderPlan()};
$('#learn-seg').onclick=e=>{const b=e.target.closest('button');if(!b)return;learnTab=b.dataset.t;renderLearn()};
$('#prog-seg').onclick=e=>{const b=e.target.closest('button');if(!b)return;progTab=b.dataset.t;selTree=-1;renderProg()};
function renderAll(){
  A=agg();renderHome();
  if(curView==='plan')renderPlan();else if(curView==='learn')renderLearn();else if(curView==='prog')renderProg();else if(curView==='set')renderSet();
  $('#learn-dot').classList.toggle('on',dueCards().length>0);
  $('#prog-dot').classList.toggle('on',[].concat(missionList('d'),missionList('w'),missionList('L')).some(m=>m.done&&!m.claimed)||rwBoxCount()>0);
  if(roomOn)renderRoomTasks();
}
function startSession(sName,mins,taskId){
  const go_=()=>{stopRun();acc=0;phase='focus';customMin=mins||null;if(S.subjects.includes(sName))subj=sName;S.curTask=taskId||null;save();pt();if(curView!=='home')go('home');else renderAll();startRun();toast(`${ic('target',18)} شروع شد: ${esc(subj)}${mins?' • '+fa(mins)+' دقیقه':''}`)};
  if(run&&!isBrk()){toast('یه جلسه در جریانه؛ اول اون رو ثبت کن');return}
  if(elapsed()>0&&!isBrk()){confirmSheet('جلسه نیمه‌کاره داری','با شروع این مورد، جلسه‌ی قبلی دور ریخته می‌شه.','شروع','' ,true);cfFn=go_;return}
  go_();
}

/* ====================== HOME ====================== */
function todayItems(){
  const out=[];
  todayBlocks().forEach((b,i)=>out.push({k:'b',i,id:b.id,subj:b.subj,title:b.title,min:b.minutes,at:b.at||'',done:!!b.done,why:b.why}));
  S.tasks.filter(t=>t.date===todayKey()).forEach(t=>out.push({k:'t',id:t.id,subj:t.subj,title:t.title,min:t.minutes||0,at:'',done:!!t.done}));
  return out;
}
function coachCardHtml(){
  const c=coachToday();
  if(c.late)return `<div class="card tint"><div class="coach"><div class="cic">${ic('moon',22)}</div><div class="grow"><h4>پیشنهاد مربی</h4><p class="main">دیروقته. بهتره کم‌فشار مرور کنی و زود بخوابی.</p><div class="why"><span>خواب کافی تثبیت حافظه رو بیشتر می‌کنه</span></div>${dueCards().length?`<button class="btn small" data-act="rv-start">مرور ${fa(Math.min(10,dueCards().length))} کارت</button>`:''}</div></div></div>`;
  if(!c.primary)return '';
  const p=c.primary,fresh=!S.tests.length&&!S.logs.length;
  return `<div class="card tint"><div class="coach"><div class="cic">${ic('wand',22)}</div><div class="grow">
    <h4>پیشنهاد مربی</h4>
    <p class="main">${fresh?'برای شروع، یک جلسه کوتاه':'الان'} ${fa(c.mins)} دقیقه ${esc(p.subj)} بخون${c.type?' • '+c.type:''}</p>
    <div class="why">${p.reasons.slice(0,3).map(r=>`<span>${r}</span>`).join('')}</div>
    <div class="acts"><button class="btn" data-act="coach-go" data-subj="${esc(p.subj)}" data-min="${c.mins}">شروع ${fa(c.mins)} دقیقه</button><button class="btn ghost" data-act="coach-why" style="width:auto">چرا؟</button></div>
  </div></div></div>`;
}
ACT['coach-go']=a=>startSession(a.dataset.subj,+a.dataset.min);
ACT['coach-why']=()=>{
  const c=coachToday(),m=c.m;
  sheet(`<h2>مربی چطور فکر می‌کنه؟</h2><p class="s">اولویت هر درس از ترکیب این‌ها محاسبه می‌شه: درصد آزمون‌ها، روند، فاصله از آخرین مطالعه، امتحان نزدیک و کارت‌های مرور.</p>
  ${m.subs.slice(0,4).map((s,i)=>{const[t]=blockType(s);return `<div class="subc"><div class="h"><b><span class="dot" style="background:${s.color}"></span>${esc(s.subj)}</b><span class="pill ${s.level==='ضعیف'?'bad':s.level==='متوسط'?'warn':s.level==='نامشخص'?'mute':''}">${s.level}</span></div><div class="pbar" style="margin-bottom:8px"><i style="width:${Math.min(100,s.priority)}%"></i></div><p>${s.reasons.join(' • ')}<br><b style="color:var(--text)">پیشنهاد:</b> ${t}</p></div>`}).join('')}
  <button class="btn ghost" style="margin-top:14px" data-act="sheet-close">باشه</button>`)};
ACT['sheet-close']=()=>closeSheet();
function itemRow(it,home){
  const meta=`<span class="dot" style="background:${col(it.subj)}"></span>${esc(it.subj||'بدون درس')}${it.min?' • '+fa(it.min)+' دقیقه':''}${it.at?' • '+fa(it.at):''}`;
  return `<div class="task ${it.done?'d':''}"><button class="ck" data-act="item-check" data-k="${it.k}" data-id="${it.id}" aria-label="انجام شد">${it.done?ic('check',15):''}</button><div class="tt"><b>${esc(it.title)}</b><small>${meta}</small></div>${!it.done?`<button class="x go" data-act="item-go" data-k="${it.k}" data-id="${it.id}" aria-label="شروع">${ic('play',18)}</button>`:''}${home?'':`<button class="x" data-act="item-del" data-k="${it.k}" data-id="${it.id}" aria-label="حذف">${ic('trash',17)}</button>`}</div>`;
}
function findItem(a){return a.dataset.k==='b'?todayBlocks().find(b=>String(b.id)===a.dataset.id):S.tasks.find(t=>String(t.id)===a.dataset.id)}
ACT['item-check']=a=>{const it=findItem(a);if(!it)return;it.done=!it.done;if(a.dataset.k==='t'&&it.done&&S.curTask===it.id)S.curTask=null;save();renderAll();if(it.done)toast(`${ic('check',18)} آفرین، یکی دیگه انجام شد`)};
ACT['item-go']=a=>{const it=findItem(a);if(!it)return;if(a.dataset.k==='b')startSession(it.subj,Math.min(it.minutes,120),null);else startSession(it.subj,it.minutes?Math.min(it.minutes,120):null,it.id)};
ACT['item-del']=a=>{if(a.dataset.k==='b'){const w=curWeek();if(w){const d=w.days[todayIdx()];const i=d.findIndex(b=>String(b.id)===a.dataset.id);if(i>=0)d.splice(i,1)}}else S.tasks=S.tasks.filter(t=>String(t.id)!==a.dataset.id);save();renderAll()};
function renderHome(){
  const h=new Date().getHours();
  $('#hello-s').textContent=h<5?'شب بخیر':h<12?'صبح بخیر':h<17?'روز بخیر':h<21?'عصر بخیر':'شب بخیر';
  $('#hello-n').textContent=S.name||'خوش اومدی';
  {const t=rwTitleName();if(t)$('#hello-s').textContent+=' • '+t}
  const L=lvlOf(xpTotal()),ex=nearestExam(),due=dueCards().length;
  $('#chips').innerHTML=`<span class="c2">${ic('flame',16)}<b>${fa(A.streak)}</b> روز پیاپی</span><span class="c2">${ic('bolt',16)}سطح <b>${fa(L)}</b></span>`+(due?`<button class="c2" data-act="rv-start" style="cursor:pointer">${ic('cards',16)}<b>${fa(due)}</b> کارت برای مرور</button>`:'')+(ex?`<span class="c2">${ic('flag',16)}${ex.d===0?'<b>امروز</b> '+esc(ex.x.title):`<b>${fa(ex.d)}</b> روز تا ${esc(ex.x.title)}`}</span>`:'');
  $('#chips').insertAdjacentHTML('beforeend',rwChips());
  $('#subj-pick').innerHTML=S.subjects.map(s=>`<button class="chip ${s===subj?'on':''}" data-act="pick-subj" data-s="${esc(s)}"><span class="dot" style="background:${col(s)}"></span>${esc(s)}</button>`).join('')+`<button class="chip add" data-act="add-subj-sheet">${ic('plus',14)} درس</button>`;
  const items=todayItems(),done=items.filter(i=>i.done).length,pct=Math.min(100,A.todaySec/(S.goal*60)*100);
  const ms=missionList('d'),md=ms.filter(m=>m.done).length;
  let wsum=0;const week=Array.from({length:7},(_,i)=>{const d=A.today-6+i,v=A.byDay[d]||0;wsum+=v;const c=v>=S.goal*60?'g':v>0?'d':'';return`<div class="wd ${c} ${i===6?'t':''}"><div class="c">${c==='g'?ic('check',16):(v>0?fa(Math.round(v/60)):'')}</div>${wdLetter(d)}</div>`}).join('');
  $('#home-more').innerHTML=`
   <div class="sec"><span>پیشنهاد</span></div>${coachCardHtml()}
   <div class="card"><h3><span>برنامه امروز</span><span class="row" style="gap:10px;flex:none"><small>${items.length?`${fa(done)} از ${fa(items.length)}`:''}</small><button class="lnk" data-act="goto" data-v="plan">برنامه کامل</button></span></h3>
    ${items.length?items.slice(0,5).map(i=>itemRow(i,true)).join('')+(items.length>5?`<div class="sm muted" style="text-align:center;padding-top:8px">و ${fa(items.length-5)} مورد دیگه</div>`:''):`<div class="empty sm" style="padding:6px 0"><p>برای امروز چیزی نچیدی. بذار مربی هفته‌ت رو بچینه یا خودت یه کار اضافه کن.</p><div class="row" style="width:100%"><button class="btn small" data-act="plan-ai">چیدن هوشمند</button><button class="btn small ghost" data-act="task-add">کار جدید</button></div></div>`}</div>
   <div class="card today"><div class="th"><b>هدف امروز</b><span>${fmtDur(A.todaySec)} از ${fmtDur(S.goal*60)}</span></div><div class="pbar"><i style="width:${pct}%"></i></div>
    <div class="tmeta"><span><b>${fa(S.logs.filter(l=>dayIdx(l.ts)===A.today).length)}</b> جلسه</span><span>${A.todaySec>=S.goal*60?'هدف کامل شد':`<b>${fmtDur(Math.max(0,S.goal*60-A.todaySec))}</b> مونده`}</span></div></div>
   <button class="card" data-act="goto" data-v="prog" data-t="missions" style="width:100%;text-align:right;display:block"><div class="sumbar"><div class="ring-s"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" fill="none" stroke="var(--s2)" stroke-width="4"/><circle cx="18" cy="18" r="15" fill="none" stroke="var(--a)" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(md/ms.length*94.2).toFixed(1)} 94.2"/></svg><b>${fa(md)}/${fa(ms.length)}</b></div><div class="grow"><b style="font-size:14.5px">ماموریت‌های امروز</b><div class="sm muted" style="margin-top:3px">${md===ms.length?'همه کامل شد؛ جایزه‌ها رو بگیر':'کامل کن و امتیاز و درخت نادر بگیر'}</div></div>${ic('chevl',18)}</div></button>
   <div class="card"><h3>این هفته <small>${fmtDur(wsum)}</small></h3><div class="week">${week}</div></div>`;
  setMain();drawClock();
}
function nearestExam(){return S.exams.map(x=>({x,d:daysUntil(x.date)})).filter(o=>o.d>=0).sort((a,b)=>a.d-b.d)[0]||null}
ACT['goto']=a=>{if(a.dataset.v==='prog'&&a.dataset.t){progTab=a.dataset.t}if(a.dataset.v==='plan'&&a.dataset.t)planTab=a.dataset.t;go(a.dataset.v)};
ACT['pick-subj']=a=>{subj=a.dataset.s;pt();renderHome()};
ACT['add-subj-sheet']=()=>{sheet(`<h2>درس جدید</h2><p class="s">اسم درس یا موضوع رو بنویس</p><input class="tx" id="ns" placeholder="مثلاً شیمی"><div class="ferr" id="e-ns"></div><button class="btn" data-act="add-subj-ok">افزودن</button>`)};
ACT['add-subj-ok']=()=>{clearErr();const v=$('#ns').value.trim();if(!v)return ferr('e-ns','اسم درس رو بنویس');if(S.subjects.includes(v))return ferr('e-ns','این درس از قبل هست');S.subjects.push(v);subj=v;save();closeSheet();renderAll()};
$('#subj-pick').addEventListener('click',()=>{});

/* ====================== PLAN ====================== */
function planActs(){
  const a=$('#plan-act');
  a.innerHTML=planTab==='week'?`<button class="ib" data-act="plan-cfg" aria-label="تنظیم زمان‌ها">${ic('sliders',19)}</button><button class="ib on" data-act="block-add" aria-label="بلوک جدید">${ic('plus',20)}</button>`:planTab==='tasks'?`<button class="ib on" data-act="task-add" aria-label="کار جدید">${ic('plus',20)}</button>`:`<button class="ib on" data-act="exam-add" aria-label="امتحان جدید">${ic('plus',20)}</button>`;
}
function renderPlan(){
  setSeg('plan-seg',planTab);planActs();
  $('#plan-body').innerHTML=planTab==='week'?weekHtml():planTab==='tasks'?tasksHtml():examsHtml();
}
function weekHtml(){
  const w=curWeek(),tIdx=todayIdx();
  const has=w&&Object.values(w.days||{}).some(a=>a.length);
  if(!has)return `<div class="card tint">${empty('wand','هفته‌ات هنوز چیده نشده','مربی بر اساس آزمون‌ها، امتحان‌ها، کارت‌های مرور و زمان آزادت یه برنامه‌ی هفتگی می‌چینه و دلیل هر انتخاب رو هم می‌گه.',['چیدن هوشمند هفته','plan-ai'])}<div style="text-align:center"><button class="lnk" data-act="plan-cfg">اول زمان‌های آزادم رو تنظیم کنم</button></div></div>`;
  const sel=w.selected!=null?w.selected:tIdx,blocks=w.days[sel]||[];
  const all=[].concat(...Object.values(w.days)),planned=all.reduce((n,b)=>n+b.minutes,0),doneM=all.filter(b=>b.done).reduce((n,b)=>n+b.minutes,0);
  const strip=`<div class="dstrip">${Array.from({length:7},(_,i)=>{const bl=w.days[i]||[],full=bl.length&&bl.every(b=>b.done);return `<button data-act="day-sel" data-i="${i}" class="${i===sel?'on':''} ${i===tIdx?'today':''} ${bl.length?'has':''} ${full?'full':''} ${(w.config&&w.config.off===i)?'off':''}"><small>${WD[i].slice(0,3)}</small><b>${faDay(i)}</b><span class="dd"></span></button>`}).join('')}</div>`;
  const dayTotal=blocks.reduce((n,b)=>n+b.minutes,0);
  const by={};all.forEach(b=>{by[b.subj]=by[b.subj]||{p:0,d:0};by[b.subj].p+=b.minutes;if(b.done)by[b.subj].d+=b.minutes});
  const bar=Object.entries(by).map(([s,v])=>`<i style="width:${v.p/planned*100}%;background:${col(s)}"></i>`).join('');
  return `<div class="card"><h3><span>خلاصه هفته</span><span class="pill">${w.config?({balanced:'متعادل',weak:'تقویت ضعف‌ها',exam:'آمادگی امتحان'})[w.config.strategy]||'':''}</span></h3>
   <div class="row" style="align-items:flex-end"><div class="bigstat"><b>${fa(Math.round(planned/60*10)/10)}</b><span>ساعت برنامه</span></div><div class="bigstat" style="justify-content:flex-end"><b style="font-size:24px">${fa(Math.round(doneM/Math.max(1,planned)*100))}٪</b><span>انجام شده</span></div></div>
   <div class="bar-pl">${bar}</div>
   <div class="lg">${Object.entries(by).map(([s,v])=>`<span><span class="dot" style="background:${col(s)}"></span>${esc(s)} ${fmtDur(v.p*60)}</span>`).join('')}</div>
   <div class="row" style="margin-top:14px"><button class="btn small" data-act="plan-ai" style="width:100%">${ic('wand',17)}چیدن دوباره از امروز</button></div></div>
  ${strip}
  <div class="card"><h3><span>${WD[sel]} • ${faDate(dateOfDay(sel))}</span><small>${blocks.length?fmtDur(dayTotal*60):''}</small></h3>
   ${blocks.length?blocks.map((b,i)=>blockRow(b,sel,i)).join(''):`<div class="empty sm"><p>${w.config&&w.config.off===sel?'امروز روز استراحته. به خودت استراحت بده.':'برای این روز بلوکی نیست.'}</p><button class="btn small ghost" data-act="block-add">افزودن بلوک</button></div>`}</div>
  ${w.plan&&w.plan.length?`<div class="card"><h3>چرا این برنامه؟</h3>${w.plan.map(p=>`<div class="subc"><div class="h"><b><span class="dot" style="background:${p.color}"></span>${esc(p.subj)}</b><span class="pill mute">${fmtDur(p.min*60)}</span></div><p>${p.why}</p></div>`).join('')}<div class="hr"></div>${(w.tips||[]).map(t=>`<p class="p" style="margin:6px 0">${ic('info',14)} ${t}</p>`).join('')}</div>`:''}`;
}
function blockRow(b,d,i){
  const isT=d===todayIdx();
  return `<div class="blk ${b.done?'done':''}"><div class="tm"><b>${b.at?fa(b.at):'—'}</b>${fa(b.minutes)}د</div><div class="bd2"><b><span class="dot" style="background:${col(b.subj)}"></span>${esc(b.subj)}</b><small>${esc(b.title)}${b.why?`<br>${esc(b.why)}`:''}${b.spent&&!b.done?`<br>${fa(Math.round(b.spent))} از ${fa(b.minutes)} دقیقه انجام شده`:''}</small></div><div class="ba"><button class="icon-btn" data-act="blk-check" data-d="${d}" data-i="${i}" aria-label="انجام شد">${ic('check',18)}</button>${isT&&!b.done?`<button class="icon-btn" data-act="blk-go" data-d="${d}" data-i="${i}" aria-label="شروع" style="color:var(--a)">${ic('play',17)}</button>`:''}<button class="icon-btn danger" data-act="blk-del" data-d="${d}" data-i="${i}" aria-label="حذف">${ic('trash',17)}</button></div></div>`;
}
ACT['day-sel']=a=>{const w=curWeek();if(!w)return;w.selected=+a.dataset.i;save();renderPlan()};
ACT['blk-check']=a=>{const b=curWeek().days[a.dataset.d][a.dataset.i];b.done=!b.done;save();renderAll()};
ACT['blk-go']=a=>{const b=curWeek().days[a.dataset.d][a.dataset.i];startSession(b.subj,Math.min(b.minutes,120),null)};
ACT['blk-del']=a=>{curWeek().days[a.dataset.d].splice(+a.dataset.i,1);save();renderAll()};
ACT['plan-ai']=()=>{
  const w=buildWeek();renderAll();
  const top=(w.plan||[]).slice(0,3);
  sheet(`<div class="tour-ic">${ic('wand',34)}</div><h2>هفته‌ات چیده شد</h2><p class="s">${w.budget?`${fmtDur(w.placedTotal*60)} مطالعه روی روزهای باقی‌مونده پخش شد.`:'زمان آزاد ثبت نشده؛ اول بودجه روزها رو تنظیم کن.'}</p>
   ${top.map(p=>`<div class="subc"><div class="h"><b><span class="dot" style="background:${p.color}"></span>${esc(p.subj)}</b><span class="pill mute">${fmtDur(p.min*60)}</span></div><p>${p.why}</p></div>`).join('')}
   <div class="row" style="margin-top:14px"><button class="btn ghost" data-act="plan-cfg">تنظیم زمان‌ها</button><button class="btn" data-act="plan-view">دیدن برنامه</button></div>`)};
ACT['plan-view']=()=>{closeSheet();planTab='week';go('plan')};
ACT['plan-cfg']=()=>{
  const w=curWeek(),c=Object.assign(defaultCfg(),(w&&w.config)||{});
  sheet(`<h2>زمان‌های آزاد و سبک برنامه</h2><p class="s">هر روز چند دقیقه می‌تونی مطالعه کنی؟</p>
  <div class="row" style="flex-wrap:wrap">${WD.map((n,i)=>`<div style="flex:1 1 44%"><label class="lb">${n}</label><input class="tx" id="cf-d${i}" type="number" inputmode="numeric" min="0" max="600" step="15" value="${c.daily[i]}"></div>`).join('')}</div>
  <label class="lb">طول هر بلوک (دقیقه)</label><div class="seg">${[30,45,60,90].map(v=>`<button data-act="cfg-pick" data-k="session" data-v="${v}" class="${+c.session===v?'on':''}">${fa(v)}</button>`).join('')}</div>
  <label class="lb">زمان ترجیحی مطالعه</label><div class="seg">${[['morning','صبح'],['afternoon','بعدازظهر'],['evening','شب'],['flex','فرقی نداره']].map(([k,l])=>`<button data-act="cfg-pick" data-k="period" data-v="${k}" class="${c.period===k?'on':''}">${l}</button>`).join('')}</div>
  <label class="lb">استراتژی مربی</label><div class="seg">${[['balanced','متعادل'],['weak','تقویت ضعف‌ها'],['exam','آمادگی امتحان']].map(([k,l])=>`<button data-act="cfg-pick" data-k="strategy" data-v="${k}" class="${c.strategy===k?'on':''}">${l}</button>`).join('')}</div>
  <label class="lb">حداکثر بلوک از یک درس در روز</label><div class="seg">${[1,2,3].map(v=>`<button data-act="cfg-pick" data-k="maxPer" data-v="${v}" class="${+c.maxPer===v?'on':''}">${fa(v)}</button>`).join('')}</div>
  <label class="lb">روز استراحت</label><select class="tx" id="cf-off"><option value="-1">بدون روز استراحت</option>${WD.map((n,i)=>`<option value="${i}" ${c.off===i?'selected':''}>${n}</option>`).join('')}</select>
  <label class="chk"><input type="checkbox" id="cf-cards" ${c.cards?'checked':''}> هر روز یک بلوک مرور فلش‌کارت اضافه کن</label>
  <button class="btn" data-act="cfg-save">ذخیره و چیدن برنامه</button>`);
  window.__cfg=c;
};
ACT['cfg-pick']=a=>{const k=a.dataset.k;window.__cfg[k]=isNaN(+a.dataset.v)?a.dataset.v:+a.dataset.v;a.parentElement.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===a))};
ACT['cfg-save']=()=>{const c=window.__cfg;c.daily=WD.map((_,i)=>Math.max(0,Math.min(600,+$('#cf-d'+i).value||0)));c.off=+$('#cf-off').value;c.cards=$('#cf-cards').checked;closeSheet();const w=buildWeek(c);renderAll();toast(`${ic('wand',18)} برنامه با زمان‌های تازه چیده شد`)};
ACT['block-add']=()=>{
  const w=curWeek(),d=w&&w.selected!=null?w.selected:todayIdx();
  sheet(`<h2>بلوک جدید • ${WD[d]}</h2><p class="s"></p><label class="lb">درس</label><select class="tx" id="bk-s">${subjOpts(subj)}</select><label class="lb">عنوان</label><input class="tx" id="bk-t" placeholder="مثلاً حل تست فصل ۳"><div class="ferr" id="e-bk"></div>
  <div class="row"><div><label class="lb">مدت (دقیقه)</label><input class="tx" id="bk-m" type="number" inputmode="numeric" value="45" min="10" max="240"></div><div><label class="lb">ساعت شروع</label><input class="tx" id="bk-a" type="time" value="16:00"></div></div>
  <button class="btn" data-act="block-save" data-d="${d}">افزودن</button>`)};
ACT['block-save']=a=>{clearErr();const t=$('#bk-t').value.trim(),m=+$('#bk-m').value;if(!t)return ferr('e-bk','عنوان رو بنویس');if(!(m>=10))return ferr('e-bk','مدت حداقل ۱۰ دقیقه باشه');
  let w=curWeek();if(!w){w={days:{0:[],1:[],2:[],3:[],4:[],5:[],6:[]},config:defaultCfg(),selected:+a.dataset.d,plan:[],tips:[]};S.weekly[weekKey()]=w}
  const d=+a.dataset.d;w.days[d]=w.days[d]||[];w.days[d].push({id:Date.now(),subj:$('#bk-s').value,title:t,kind:'manual',minutes:m,at:$('#bk-a').value,why:'',done:false,spent:0,manual:true});w.days[d].sort((x,y)=>(x.at||'').localeCompare(y.at||''));w.selected=d;save();closeSheet();renderAll()};

/* tasks */
function tasksHtml(){
  const tk=todayKey(),T=S.tasks,today=T.filter(t=>t.date===tk),late=T.filter(t=>t.date<tk&&!t.done),future=T.filter(t=>t.date>tk);
  if(!T.length)return `<div class="card">${empty('tasks','هنوز کاری ننوشتی','کارهای کوچیک و مشخص مثل «حل ۱۰ تست فصل ۲» رو بنویس تا یکی‌یکی انجامشون بدی.',['افزودن کار','task-add'])}</div>`;
  const grp=(t,a,tag)=>a.length?`<div class="card"><h3><span>${t}</span><small>${fa(a.filter(x=>x.done).length)} از ${fa(a.length)}</small></h3>${a.map(x=>itemRow({k:'t',id:x.id,subj:x.subj,title:x.title,min:x.minutes,done:x.done,at:tag?faDate(new Date(x.date+'T00:00:00')):''},false)).join('')}</div>`:'';
  return grp('امروز',today)+grp('عقب‌افتاده',late,true)+grp('بعداً',future,true)+(T.some(t=>t.done)?`<div style="text-align:center"><button class="lnk" data-act="task-clear">پاک کردن کارهای انجام‌شده</button></div>`:'');
}
ACT['task-clear']=()=>{S.tasks=S.tasks.filter(t=>!t.done);save();renderAll()};
ACT['task-add']=()=>{
  sheet(`<h2>کار جدید</h2><p class="s">یه کار مشخص و کوچیک بنویس</p><label class="lb">عنوان</label><input class="tx" id="tk-t" placeholder="مثلاً حل ۱۰ تست فصل ۳"><div class="ferr" id="e-tk"></div>
  <label class="lb">درس</label><select class="tx" id="tk-s">${subjOpts(subj)}</select>
  <div class="row"><div><label class="lb">زمان تخمینی (دقیقه)</label><input class="tx" id="tk-m" type="number" inputmode="numeric" value="30" min="5"></div><div><label class="lb">برای</label><select class="tx" id="tk-d"><option value="0">امروز</option><option value="1">فردا</option><option value="2">پس‌فردا</option></select></div></div>
  <button class="btn" data-act="task-save">افزودن</button>`)};
ACT['task-save']=()=>{clearErr();const t=$('#tk-t').value.trim();if(!t)return ferr('e-tk','عنوان کار رو بنویس');const d=new Date();d.setDate(d.getDate()+(+$('#tk-d').value));S.tasks.push({id:Date.now(),title:t,subj:$('#tk-s').value,minutes:+$('#tk-m').value||0,date:isoDay(d),done:false});save();closeSheet();renderAll()};

/* exams */
function examAdvice(ex){
  const d=daysUntil(ex.date),t=topicsOf(ex),rem=t.length?t.length-(ex.td||[]).filter(i=>i<t.length).length:null,ready=examReady(ex);
  if(d<0)return 'این امتحان گذشته.';
  if(ready>=100)return 'همه‌ی مباحث رو پوشش دادی. حالا فقط مرور و تست زمان‌دار.';
  const need=rem!==null?rem*45:Math.round((100-ready)*3),per=d>0?Math.ceil(need/d):need;
  const over=per>S.goal?` این از هدف روزانه‌ات (${fmtDur(S.goal*60)}) بیشتره؛ یا زمان بیشتری بذار یا مباحث کم‌اهمیت رو کنار بذار.`:'';
  return `${rem!==null?`${fa(rem)} مبحث باقی مونده. `:''}برای رسیدن به آمادگی کامل حدود ${fmtDur(need*60)} مطالعه لازمه؛ یعنی روزی ${fmtDur(per*60)}.${over}`;
}
function examsHtml(){
  const a=S.exams.slice().sort((x,y)=>x.date.localeCompare(y.date));
  if(!a.length)return `<div class="card">${empty('flag','امتحانی ثبت نشده','تاریخ و مباحث امتحان‌هات رو بنویس تا مربی برنامه‌ی هفته رو بر اساس نزدیکی امتحان بچینه.',['افزودن امتحان','exam-add'])}</div>`;
  return a.map(x=>{const d=daysUntil(x.date),t=topicsOf(x),ready=examReady(x);
    return `<div class="card"><div class="item" style="padding-top:0;border:0"><div class="tt"><b>${esc(x.title)}</b><small>${esc(x.subj||'')} • ${new Date(x.date+'T00:00:00').toLocaleDateString('fa-IR')}</small></div><span class="pill ${d<0?'mute':d<=7?'warn':''}">${d<0?'گذشته':d===0?'امروز':`${fa(d)} روز مانده`}</span></div>
    <div class="r1 row" style="justify-content:space-between;font-size:12.5px;margin:8px 0 7px"><span class="muted">آمادگی</span><b>${fa(ready)}٪</b></div><div class="pbar"><i style="width:${ready}%"></i></div>
    ${t.length?`<div style="margin-top:12px">${t.map((tp,i)=>`<label class="chk" style="margin-bottom:6px;padding:9px 12px"><input type="checkbox" data-act="topic-tg" data-id="${x.id}" data-i="${i}" ${(x.td||[]).includes(i)?'checked':''}> ${esc(tp)}</label>`).join('')}</div>`:`<div class="row" style="margin-top:12px;align-items:center;justify-content:space-between"><span class="sm muted">میزان آمادگی رو خودت تنظیم کن</span><div class="step"><button data-act="ready-step" data-id="${x.id}" data-d="-10">−</button><b>${fa(x.ready||0)}٪</b><button data-act="ready-step" data-id="${x.id}" data-d="10">+</button></div></div>`}
    <p class="p">${examAdvice(x)}</p>
    <div class="row" style="margin-top:12px"><button class="btn small ghost" data-act="exam-plan" data-subj="${esc(x.subj||'')}">${ic('wand',16)}برنامه برای این امتحان</button><button class="icon-btn danger" style="flex:none" data-act="exam-del" data-id="${x.id}" aria-label="حذف">${ic('trash',17)}</button></div></div>`}).join('');
}
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.act==='topic-tg'){const x=S.exams.find(q=>String(q.id)===t.dataset.id);if(!x)return;x.td=x.td||[];const i=+t.dataset.i;x.td=t.checked?[...new Set([...x.td,i])]:x.td.filter(v=>v!==i);save();renderAll()}});
ACT['ready-step']=a=>{const x=S.exams.find(q=>String(q.id)===a.dataset.id);x.ready=Math.max(0,Math.min(100,(+x.ready||0)+(+a.dataset.d)));save();renderAll()};
ACT['exam-del']=a=>{const x=S.exams.find(q=>String(q.id)===a.dataset.id);confirmSheet('حذف امتحان',`«${esc(x.title)}» حذف بشه؟`,'حذف',()=>{S.exams=S.exams.filter(q=>q!==x);save();renderAll()},true)};
ACT['exam-plan']=a=>{const w=buildWeek({strategy:'exam'});renderAll();toast(`${ic('wand',18)} برنامه با تمرکز روی امتحان‌ها چیده شد`)};
ACT['exam-add']=()=>{
  sheet(`<h2>امتحان جدید</h2><p class="s">مباحث رو با کاما یا خط جدید جدا کن تا بشه تیک زد</p><label class="lb">نام امتحان</label><input class="tx" id="ex-t" placeholder="مثلاً امتحان فیزیک ۲"><label class="lb">درس</label><select class="tx" id="ex-s">${subjOpts(subj)}</select>
  <label class="lb">تاریخ</label><input class="tx" id="ex-d" type="date" min="${todayKey()}"><label class="lb">مباحث (اختیاری)</label><textarea class="tx" id="ex-p" placeholder="مثلاً حرکت‌شناسی، دینامیک، کار و انرژی"></textarea><div class="ferr" id="e-ex"></div>
  <button class="btn" data-act="exam-save">ثبت امتحان</button>`)};
ACT['exam-save']=()=>{clearErr();const t=$('#ex-t').value.trim(),d=$('#ex-d').value;if(!t)return ferr('e-ex','نام امتحان رو بنویس');if(!d)return ferr('e-ex','تاریخ امتحان رو انتخاب کن');S.exams.push({id:Date.now(),title:t,subj:$('#ex-s').value,date:d,ready:0,topics:$('#ex-p').value,td:[]});save();closeSheet();renderAll()};

/* ====================== LEARN ====================== */
function learnActs(){
  $('#learn-act').innerHTML=learnTab==='cards'?`<button class="ib" data-act="card-bulk" aria-label="افزودن دسته‌ای">${ic('layers',19)}</button><button class="ib on" data-act="card-add" aria-label="کارت جدید">${ic('plus',20)}</button>`:learnTab==='tests'?`<button class="ib on" data-act="test-add" aria-label="آزمون جدید">${ic('plus',20)}</button>`:learnTab==='sheets'?`<button class="ib on" data-act="sh-new" aria-label="پاسخ‌برگ جدید">${ic('plus',20)}</button>`:learnTab==='jozve'?`<button class="ib on" data-act="jz-new" aria-label="جزوه جدید">${ic('plus',20)}</button>`:`<button class="ib on" data-act="note-add" aria-label="یادداشت جدید">${ic('plus',20)}</button>`;
}
function renderLearn(){setSeg('learn-seg',learnTab);learnActs();$('#learn-body').innerHTML=learnTab==='cards'?cardsHtml():learnTab==='tests'?testsHtml():learnTab==='sheets'?sheetsHtml():learnTab==='jozve'?jozveHtml():notesHtml()}
const faRel=ts=>{const d=ts-Date.now();if(d<=0)return'الان';const m=Math.round(d/60000);if(m<60)return`${fa(m)} دقیقه دیگه`;const h=Math.round(m/60);if(h<24)return`${fa(h)} ساعت دیگه`;return`${fa(Math.round(h/24))} روز دیگه`};

/* --- flashcards (spaced repetition) --- */
function nextIv(c,q){const e=c.ease||2.5,r=c.reps||0,i=c.interval||0;
  if(q===1)return r===0?1:Math.max(1,Math.round(i*1.2));
  if(q===2)return r===0?1:r===1?3:Math.max(2,Math.round(i*e));
  return r===0?3:r===1?5:Math.max(3,Math.round(i*e*1.3))}
const ivLabel=(c,q)=>q===0?'۱۰ دقیقه':fa(nextIv(c,q))+' روز';
function gradeCard(c,q){
  if(q===0){c.reps=0;c.lapses=(c.lapses||0)+1;c.ease=Math.max(1.3,(c.ease||2.5)-.2);c.interval=0;c.due=Date.now()+10*60000}
  else{const i=nextIv(c,q);c.reps=(c.reps||0)+1;c.ease=Math.max(1.3,(c.ease||2.5)+(q===3?.1:q===1?-.15:0));c.interval=i;c.due=Date.now()+i*864e5}
  S.reviews.push({ts:Date.now(),subj:c.subj,q,id:c.id});if(S.reviews.length>3000)S.reviews=S.reviews.slice(-3000)}
function cardsHtml(){
  const C=S.flashcards,due=dueCards(),mastered=C.filter(c=>(c.interval||0)>=21).length;
  if(!C.length)return `<div class="card tint">${empty('cards','هنوز کارتی نداری','سؤال و جواب‌های مهم رو بنویس؛ درسینو زمان درست مرور هر کارت رو خودش حساب می‌کنه تا فراموش نکنی.',['ساخت اولین کارت','card-add'])}<div style="text-align:center"><button class="lnk" data-act="card-bulk">یا چندتا کارت رو یک‌جا اضافه کن</button></div></div>`;
  const next=C.filter(c=>c.due>Date.now()).sort((a,b)=>a.due-b.due)[0];
  const decks=S.subjects.map(s=>{const a=C.filter(c=>c.subj===s);return{s,n:a.length,d:a.filter(c=>c.due<=Date.now()).length}}).filter(x=>x.n);
  const m=coachModel(),firstDeck=m.subs.find(s=>s.due>0);
  const list=C.filter(c=>cfilter==='all'||c.subj===cfilter).sort((a,b)=>a.due-b.due);
  return `<div class="card ${due.length?'tint':''}">
    <div class="bigstat"><b>${fa(due.length)}</b><span>${due.length?'کارت برای مرور امروز':'کارتی برای مرور نیست'}</span></div>
    <p class="p">${due.length?(firstDeck?`پیشنهاد مربی: اول ${esc(firstDeck.subj)} رو مرور کن (${fa(firstDeck.due)} کارت منتظره${firstDeck.ex?'، امتحانش '+fa(firstDeck.exDays)+' روز دیگه‌ست':''}).`:'مرور روزانه چند دقیقه بیشتر طول نمی‌کشه و حافظه‌ی بلندمدت می‌سازه.'):(next?`کارت بعدی ${faRel(next.due)} آماده‌ی مروره.`:'')}</p>
    ${due.length?`<button class="btn" style="margin-top:14px" data-act="rv-start">${ic('play',18)}شروع مرور</button>`:''}</div>
  <div class="kpis"><div class="kpi"><span>کل کارت‌ها</span><b>${fa(C.length)}</b></div><div class="kpi"><span>تثبیت‌شده</span><b>${fa(mastered)}</b></div></div>
  <div class="card"><h3>دسته‌ها</h3>${decks.map(d=>`<div class="deck"><div class="tt"><b><span class="dot" style="background:${col(d.s)}"></span>${esc(d.s)}</b><small>${fa(d.n)} کارت • ${d.d?fa(d.d)+' برای مرور':'همه مرور شده'}</small></div>${d.d?`<button class="btn small" data-act="rv-start" data-subj="${esc(d.s)}">مرور</button>`:''}</div>`).join('')}</div>
  <div class="sec"><span>همه‌ی کارت‌ها</span><button class="lnk" data-act="card-browse">${cardBrowse?'بستن':'نمایش'}</button></div>
  ${cardBrowse?`<div class="fbar">${['all',...S.subjects].map(s=>`<button class="chip ${cfilter===s?'on':''}" data-act="card-filter" data-s="${esc(s)}">${s==='all'?'همه':esc(s)}</button>`).join('')}</div><div class="card">${list.slice(0,40).map(c=>`<div class="cardrow"><div class="tt"><b>${esc(c.front)}</b><small>${esc(c.back)}</small><small>${c.due<=Date.now()?'آماده‌ی مرور':'مرور بعدی: '+faRel(c.due)} • ${esc(c.subj)}</small></div><button class="icon-btn" data-act="card-edit" data-id="${c.id}" aria-label="ویرایش">${ic('edit',16)}</button><button class="icon-btn danger" data-act="card-del" data-id="${c.id}" aria-label="حذف">${ic('trash',16)}</button></div>`).join('')}${list.length>40?`<div class="sm muted" style="text-align:center;padding-top:10px">${fa(list.length-40)} کارت دیگه هم هست</div>`:''}</div>`:''}`;
}
ACT['card-browse']=()=>{cardBrowse=!cardBrowse;renderLearn()};
ACT['card-filter']=a=>{cfilter=a.dataset.s;renderLearn()};
function cardForm(c){
  sheet(`<h2>${c?'ویرایش کارت':'کارت جدید'}</h2><p class="s">کوتاه و مشخص بنویس؛ هر کارت یک نکته</p><label class="lb">روی کارت (سؤال یا لغت)</label><textarea class="tx" id="fc-f" maxlength="300" placeholder="مثلاً قانون دوم نیوتن چیست؟">${c?esc(c.front):''}</textarea>
  <label class="lb">پشت کارت (پاسخ)</label><textarea class="tx" id="fc-b" maxlength="400" placeholder="مثلاً برآیند نیرو برابر جرم ضرب‌در شتاب است.">${c?esc(c.back):''}</textarea><label class="lb">درس</label><select class="tx" id="fc-s">${subjOpts(c?c.subj:subj)}</select><div class="ferr" id="e-fc"></div>
  <button class="btn" data-act="card-save" data-id="${c?c.id:''}">${c?'ذخیره':'افزودن کارت'}</button>`)}
ACT['card-add']=()=>cardForm(null);
ACT['card-edit']=a=>cardForm(S.flashcards.find(c=>String(c.id)===a.dataset.id));
ACT['card-save']=a=>{clearErr();const f=$('#fc-f').value.trim(),b=$('#fc-b').value.trim();if(!f||!b)return ferr('e-fc','هر دو سمت کارت رو پر کن');
  if(a.dataset.id){const c=S.flashcards.find(x=>String(x.id)===a.dataset.id);Object.assign(c,{front:f,back:b,subj:$('#fc-s').value})}else S.flashcards.push({id:Date.now(),front:f,back:b,subj:$('#fc-s').value,due:Date.now(),interval:0,ease:2.5,reps:0,lapses:0,created:Date.now()});
  save();closeSheet();renderAll();toast(`${ic('check',18)} ذخیره شد`)};
ACT['card-del']=a=>{const i=S.flashcards.findIndex(c=>String(c.id)===a.dataset.id);if(i<0)return;const [rm]=S.flashcards.splice(i,1);save();renderAll();toast('کارت حذف شد','بازگردانی',()=>{S.flashcards.push(rm);save();renderAll()})};
ACT['card-bulk']=()=>{
  sheet(`<h2>افزودن دسته‌ای</h2><p class="s">هر خط یک کارت: <b>سؤال :: پاسخ</b></p><textarea class="tx" id="bk-x" style="height:160px" placeholder="abandon :: رها کردن&#10;فرمول سرعت :: v = d / t"></textarea><label class="lb">درس</label><select class="tx" id="bk-s">${subjOpts(subj)}</select><div class="ferr" id="e-bk"></div><button class="btn" data-act="card-bulk-save">افزودن کارت‌ها</button>`)};
ACT['card-bulk-save']=()=>{clearErr();const rows=$('#bk-x').value.split('\n').map(l=>l.split(/\s*(?:::|\||\t)\s*/)).filter(p=>p.length>=2&&p[0].trim()&&p[1].trim());
  if(!rows.length)return ferr('e-bk','هیچ خط معتبری پیدا نشد. از «::» بین سؤال و پاسخ استفاده کن');
  rows.forEach((p,i)=>S.flashcards.push({id:Date.now()+i,front:p[0].trim(),back:p.slice(1).join(' :: ').trim(),subj:$('#bk-s').value,due:Date.now(),interval:0,ease:2.5,reps:0,lapses:0,created:Date.now()}));
  save();closeSheet();renderAll();toast(`${ic('check',18)} ${fa(rows.length)} کارت اضافه شد`)};
let rv=null;
ACT['rv-start']=a=>{
  const q=dueCards(a&&a.dataset?a.dataset.subj:null).sort(()=>Math.random()-.5).slice(0,40);
  if(!q.length){toast('فعلاً کارتی برای مرور نیست');return}
  rv={q,i:0,flip:false,n:0,good:0,t0:Date.now(),total:q.length,subj:a&&a.dataset?a.dataset.subj||'':''};
  $('#review').classList.add('on');$('#review').setAttribute('aria-hidden','false');document.body.classList.add('noscroll');drawReview()};
function drawReview(){
  const el=$('#review');
  if(!rv)return;
  if(rv.i>=rv.q.length){
    const acc=rv.n?Math.round(rv.good/rv.n*100):0,mins=Math.max(1,Math.round((Date.now()-rv.t0)/60000));let flower='';
    if(rv.n>=5){S.flowers.push({id:Date.now(),ts:Date.now(),count:rv.n,acc,subj:rv.subj||S.flashcards.find(c=>c.id===(rv.q[0]||{}).id)?.subj||''});flower=`<p class="p" style="text-align:center">${ic('sprout',15)} یک گل تازه توی باغت کاشته شد</p>`;if(acc>=80)confetti()}
    if(rv.n>=5){rwOnReview(rv.n);setTimeout(rwFlush,900)}
    save();
    el.innerHTML=`<div class="rv-top"><button class="ib" data-act="rv-close" aria-label="بستن">${ic('x',20)}</button></div><div style="flex:1;display:flex;flex-direction:column;justify-content:center;text-align:center"><div class="tour-ic">${ic('check',34)}</div><h2 style="margin:0 0 6px">مرور تموم شد</h2><p class="muted" style="margin:0 0 18px">آفرین؛ همین ثبات حافظه‌ی بلندمدت می‌سازه</p>
    <div class="kpis" style="text-align:right"><div class="kpi"><span>کارت مرور شده</span><b>${fa(rv.n)}</b></div><div class="kpi"><span>پاسخ درست</span><b>${fa(acc)}٪</b></div></div>${flower}</div>
    <div class="row">${dueCards().length?'<button class="btn ghost" data-act="rv-start">مرور بیشتر</button>':''}<button class="btn" data-act="rv-close">بستن</button></div>`;
    rv.done=true;return}
  const c=rv.q[rv.i];
  el.innerHTML=`<div class="rv-top"><button class="ib" data-act="rv-close" aria-label="بستن">${ic('x',20)}</button><div class="pbar"><i style="width:${rv.i/rv.total*100}%"></i></div><span class="sm muted">${fa(rv.i+1)}/${fa(rv.q.length)}</span></div>
  <div class="rv-meta"><span><span class="dot" style="background:${col(c.subj)};margin-left:6px"></span>${esc(c.subj)}</span><span>${c.lapses?`${fa(c.lapses)} بار فراموش شده`:c.reps?'کارت تکراری':'کارت تازه'}</span></div>
  <div class="fc" data-act="rv-flip"><div class="fc-in"><div class="fc-f"><small>سؤال</small><div class="fc-t">${esc(c.front)}</div><span class="fc-hint">برای دیدن پاسخ بزن</span></div><div class="fc-b"><small>پاسخ</small><div class="fc-t">${esc(c.back)}</div></div></div></div>
  <div class="rates" id="rates" style="visibility:hidden"><button class="r0" data-act="rv-rate" data-q="0">بلد نبودم<small>${ivLabel(c,0)}</small></button><button data-act="rv-rate" data-q="1">سخت<small>${ivLabel(c,1)}</small></button><button data-act="rv-rate" data-q="2">خوب<small>${ivLabel(c,2)}</small></button><button class="r3" data-act="rv-rate" data-q="3">آسون<small>${ivLabel(c,3)}</small></button></div>`;
  rv.flip=false;
}
ACT['rv-flip']=()=>{if(!rv||rv.done)return;rv.flip=true;const f=$('#review .fc');f&&f.classList.add('on');const r=$('#rates');if(r)r.style.visibility='visible'};
ACT['rv-rate']=a=>{if(!rv||rv.done)return;const q=+a.dataset.q,c=rv.q[rv.i];gradeCard(c,q);rv.n++;if(q>=2)rv.good++;if(q===0)rv.q.push(c);rv.i++;rv.total=rv.q.length;save();drawReview()};
ACT['rv-close']=()=>{rv=null;$('#review').classList.remove('on');$('#review').setAttribute('aria-hidden','true');document.body.classList.remove('noscroll');renderAll()};

/* --- tests + analysis --- */
function lineChart(series){
  const w=320,h=176,pl=28,pr=10,pt=10,pb=22,all=series.flatMap(s=>s.pts);
  if(!all.length)return '';
  const t0=Math.min(...all.map(p=>p.ts)),t1=Math.max(...all.map(p=>p.ts));
  const X=ts=>pl+(t1===t0?(w-pl-pr)/2:(ts-t0)/(t1-t0)*(w-pl-pr)),Y=v=>pt+(1-Math.max(0,Math.min(100,v))/100)*(h-pt-pb);
  let g='';[0,25,50,75,100].forEach(v=>{g+=`<line class="gl" x1="${pl}" x2="${w-pr}" y1="${Y(v)}" y2="${Y(v)}"/><text class="axt" x="${pl-5}" y="${Y(v)+3}" text-anchor="end">${v}</text>`});
  g+=`<line class="tg" x1="${pl}" x2="${w-pr}" y1="${Y(70)}" y2="${Y(70)}"/>`;
  const d=x=>new Intl.DateTimeFormat('fa-IR',{month:'numeric',day:'numeric'}).format(new Date(x));
  g+=`<text class="axt" x="${pl}" y="${h-6}" text-anchor="start">${d(t0)}</text>`+(t1!==t0?`<text class="axt" x="${w-pr}" y="${h-6}" text-anchor="end">${d(t1)}</text>`:'');
  series.forEach(s=>{const pts=s.pts.map(p=>[X(p.ts),Y(p.v)]);if(pts.length>1)g+=`<polyline class="ln" style="stroke:${s.color}" points="${pts.map(p=>p.join(',')).join(' ')}"/>`;pts.forEach(p=>g+=`<circle class="pt" cx="${p[0]}" cy="${p[1]}" r="3.6" fill="${s.color}"/>`)});
  return `<svg class="lc" viewBox="0 0 ${w} ${h}" role="img" aria-label="روند درصد آزمون‌ها">${g}</svg>`;
}
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
function errAdvice(s){
  const out=[];
  if(s.pct===null)return 'هنوز آزمونی از این درس ثبت نشده.';
  if(s.wrong!==null&&s.wrong>(s.blank||0)*1.5&&s.wrong>15)out.push('غلط‌هات از نزده‌هات بیشتره و نمره منفی نمره‌ات رو می‌خوره؛ روی تست‌های مطمئن بزن و حدسی‌ها رو بذار آخر.');
  else if(s.blank>25)out.push('تعداد نزده‌هات زیاده؛ احتمالاً مفاهیم پایه کامل نیست. اول رفع اشکال و بعد تست زمان‌دار.');
  else if(s.pct>=70)out.push('عملکرد خوبیه؛ برای حفظ سطح، تست‌های سخت‌تر و مرور فاصله‌دار کافیه.');
  else out.push('سطح متوسطه؛ تحلیل غلط‌ها بعد از هر آزمون بیشترین بهبود رو می‌ده.');
  if(s.secQ!==null){if(s.secQ>110)out.push(`سرعتت کمه (${fa(Math.round(s.secQ))} ثانیه برای هر تست)؛ تست‌های زمان‌دار کوتاه تمرین کن.`);else if(s.secQ<40&&s.pct<60)out.push('خیلی سریع می‌زنی و دقتت پایینه؛ یه کم آروم‌تر.')}
  if(s.tr<-3&&s.pcts.length>=3)out.push('روند آزمون‌های اخیر نزولیه؛ سراغ مباحث جدید نرو و اول مرور کن.');
  return out.join(' ');
}
function testInsights(){
  const T=S.tests.slice().sort((a,b)=>a.ts-b.ts),out=[];if(!T.length)return out;
  const m=coachModel(),withT=m.subs.filter(s=>s.pct!==null),p=T.map(testPct);
  if(T.length>=4){const k=Math.min(3,Math.floor(T.length/2)),dl=avg(p.slice(-k))-avg(p.slice(-2*k,-k));
    out.push(dl>=4?{i:'up',t:`روند کلی صعودیه: میانگین ${fa(k)} آزمون اخیرت ${fa(Math.round(dl))} درصد از قبل بهتره.`}:dl<=-4?{i:'down',t:`روند کلی نزولی شده: ${fa(k)} آزمون اخیر ${fa(Math.round(-dl))} درصد پایین‌تر از قبلیه.`}:{i:'swap',t:'روند کلی تقریباً ثابته؛ برای جهش، روی ضعیف‌ترین درس تمرکز کن.'})}
  if(withT.length){const w=withT.slice().sort((a,b)=>a.pct-b.pct)[0],s=withT.slice().sort((a,b)=>b.pct-a.pct)[0];
    out.push({i:'target',t:`ضعیف‌ترین درس ${esc(w.subj)} با ${fa(Math.round(w.pct))}٪ است. ${errAdvice(w)}`});
    if(withT.length>1&&s.subj!==w.subj)out.push({i:'star',t:`قوی‌ترین درس ${esc(s.subj)} با ${fa(Math.round(s.pct))}٪ است؛ فقط با مرور کوتاه حفظش کن و زمانش رو به درس‌های ضعیف‌تر بده.`})}
  const qs=T.reduce((n,t)=>n+t.count,0),wr=T.reduce((n,t)=>n+t.wrong,0),bl=T.reduce((n,t)=>n+t.blank,0);
  if(qs){const loss=wr/(3*qs)*100;out.push({i:'info',t:`غلط‌ها به‌طور میانگین ${fa(Math.round(loss))} درصد از نمره‌ات رو کم می‌کنن و ${fa(Math.round(bl/qs*100))}٪ تست‌ها رو نزدی.`})}
  const topic={};T.forEach(t=>String(t.note||'').split(/[\n,،;؛]+/).map(x=>x.trim()).filter(Boolean).forEach(k=>{(topic[k]=topic[k]||[]).push(testPct(t))}));
  const weakT=Object.entries(topic).map(([k,a])=>[k,avg(a),a.length]).filter(x=>x[1]<50).sort((a,b)=>a[1]-b[1]).slice(0,3);
  if(weakT.length)out.push({i:'flag',t:`مباحث ضعیف: ${weakT.map(x=>`${esc(x[0])} (${fa(Math.round(x[1]))}٪)`).join('، ')}. برای هرکدوم یه بلوک رفع اشکال بذار.`});
  const c=coachToday();if(c.primary)out.push({i:'wand',t:`امروز: ${fa(c.mins)} دقیقه ${esc(c.primary.subj)}؛ ${c.type}.`,go:c.primary.subj,mins:c.mins});
  return out;
}
function testsHtml(){
  const T=S.tests.slice().sort((a,b)=>b.ts-a.ts);
  if(!T.length)return `<div class="card tint">${empty('tasks','هنوز آزمونی ثبت نکردی','بعد از هر آزمون تستی نتیجه‌اش رو ثبت کن تا مربی نقطه‌ضعف‌ها رو پیدا کنه و برنامه رو با اون هماهنگ کنه.',['ثبت اولین آزمون','test-add'])}</div>`;
  const qs=T.reduce((n,t)=>n+t.count,0),m=coachModel(),withT=m.subs.filter(s=>s.nTests>0),ins=testInsights();
  const series=withT.map(s=>({name:s.subj,color:s.color,pts:s.pcts}));
  const secQ=qs?T.reduce((n,t)=>n+t.minutes,0)*60/qs:0;
  return `<div class="kpis"><div class="kpi"><span>آزمون‌ها</span><b>${fa(T.length)}</b></div><div class="kpi"><span>میانگین درصد</span><b>${fa(Math.round(avg(T.map(testPct))))}٪</b></div><div class="kpi"><span>دقت (درست/کل)</span><b>${qs?fa(Math.round(T.reduce((n,t)=>n+t.correct,0)/qs*100)):0}٪</b></div><div class="kpi"><span>سرعت</span><b>${fa(Math.round(secQ))} <span class="sm muted" style="font-weight:400">ثانیه/تست</span></b></div></div>
  <div class="card tint"><h3><span>${ic('wand',17)} تحلیل مربی</span></h3>${ins.map(x=>`<div class="item" style="align-items:flex-start;padding:9px 0"><span style="color:var(--a);margin-top:2px">${ic(x.i,18)}</span><div class="tt"><small style="color:var(--text);font-size:13px;margin:0">${x.t}</small>${x.go?`<button class="btn small" style="margin-top:8px" data-act="coach-go" data-subj="${esc(x.go)}" data-min="${x.mins}">شروع</button>`:''}</div></div>`).join('')}</div>
  <div class="card"><h3><span>روند درصد آزمون‌ها</span><small>خط‌چین: ۷۰٪</small></h3>${lineChart(series)}<div class="lg">${series.map(s=>`<span><span class="dot" style="background:${s.color}"></span>${esc(s.name)}</span>`).join('')}</div></div>
  <div class="card"><h3>تحلیل هر درس</h3>${withT.map(s=>`<div class="subc"><div class="h"><b><span class="dot" style="background:${s.color}"></span>${esc(s.subj)}</b><span class="pill ${s.level==='ضعیف'?'bad':s.level==='متوسط'?'warn':''}">${s.level}</span></div>
    <div class="m"><div><small>درصد</small><b>${fa(Math.round(s.pct))}٪</b></div><div><small>روند</small><b class="tr ${s.tr>1?'up':s.tr<-1?'dn':''}">${s.pcts.length<2?'—':s.tr>1?ic('up',15)+'صعودی':s.tr<-1?ic('down',15)+'نزولی':'ثابت'}</b></div><div><small>نزده / غلط</small><b>${fa(Math.round(s.blank||0))}٪ / ${fa(Math.round(s.wrong||0))}٪</b></div></div><p>${errAdvice(s)}</p></div>`).join('')}</div>
  <div class="card"><h3>آزمون‌های اخیر</h3>${T.slice(0,12).map(x=>`<div class="item"><div class="tt"><b><span class="dot" style="background:${col(x.subj)};margin-left:6px"></span>${esc(x.subj)} • ${fa(x.count)} تست</b><small>${new Date(x.ts).toLocaleDateString('fa-IR')} • ${fa(x.minutes)} دقیقه • درست ${fa(x.correct)} / غلط ${fa(x.wrong)} / نزده ${fa(x.blank)}${x.note?'<br>'+esc(x.note):''}</small></div><span class="pct">${fa(Math.round(testPct(x)))}٪</span><button class="icon-btn danger" data-act="test-del" data-id="${x.id}" aria-label="حذف">${ic('trash',16)}</button></div>`).join('')}</div>`;
}
ACT['test-del']=a=>{const i=S.tests.findIndex(t=>String(t.id)===a.dataset.id);if(i<0)return;const [rm]=S.tests.splice(i,1);save();renderAll();toast('آزمون حذف شد','بازگردانی',()=>{S.tests.push(rm);save();renderAll()})};
ACT['test-add']=()=>{
  sheet(`<h2>ثبت آزمون تستی</h2><p class="s">درصد با نمره منفی خودکار حساب می‌شه</p><label class="lb">درس</label><select class="tx" id="ts-s">${subjOpts(subj)}</select>
  <div class="row"><div><label class="lb">کل تست‌ها</label><input class="tx" id="ts-n" type="number" inputmode="numeric" min="1" value="30"></div><div><label class="lb">زمان (دقیقه)</label><input class="tx" id="ts-m" type="number" inputmode="numeric" min="1" value="45"></div></div>
  <div class="row"><div><label class="lb">درست</label><input class="tx" id="ts-c" type="number" inputmode="numeric" min="0" value="20"></div><div><label class="lb">غلط</label><input class="tx" id="ts-w" type="number" inputmode="numeric" min="0" value="5"></div><div><label class="lb">نزده</label><input class="tx" id="ts-b" type="number" inputmode="numeric" min="0" value="5"></div></div>
  <label class="lb">مباحث آزمون (اختیاری، با کاما جدا کن)</label><textarea class="tx" id="ts-t" placeholder="مثلاً حرکت‌شناسی، دینامیک"></textarea><div class="ferr" id="e-ts"></div><button class="btn" data-act="test-save">ثبت آزمون</button>`)};
ACT['test-save']=()=>{clearErr();const n=+$('#ts-n').value,c=+$('#ts-c').value,w=+$('#ts-w').value,b=+$('#ts-b').value,m=+$('#ts-m').value;
  if(!(n>=1))return ferr('e-ts','تعداد کل تست‌ها رو وارد کن');if([c,w,b,m].some(x=>!(x>=0)))return ferr('e-ts','عددها نباید منفی یا خالی باشن');
  if(c+w+b!==n)return ferr('e-ts',`جمع درست و غلط و نزده (${fa(c+w+b)}) باید برابر کل تست‌ها (${fa(n)}) باشه`);if(!(m>=1))return ferr('e-ts','زمان آزمون رو وارد کن');
  S.tests.push({id:Date.now(),subj:$('#ts-s').value,count:n,correct:c,wrong:w,blank:b,minutes:m,note:$('#ts-t').value.trim(),ts:Date.now()});rwOnTest();save();setTimeout(rwFlush,500);closeSheet();renderAll();
  const ms=missionNotices();ms.forEach(toastQ);if(!ms.length)toast(`${ic('check',18)} آزمون ثبت شد؛ تحلیل به‌روز شد`)};

/* --- notes --- */
function notesHtml(){
  const n=S.notes.slice().sort((a,b)=>b.ts-a.ts),next=n.find(x=>x.next);
  if(!n.length)return `<div class="card">${empty('note','یادداشتی نداری','کجا گیر کردی؟ چی یاد گرفتی؟ جلسه‌ی بعد از کجا شروع کنی؟ این‌جا بنویس.',['یادداشت جدید','note-add'])}</div>`;
  return (next?`<div class="card tint"><h3>جلسه بعد از اینجا شروع کن</h3><p class="main" style="margin:0;font-weight:700;line-height:1.8">${esc(next.next)}</p><p class="p">${esc(next.title)}${next.subj?' • '+esc(next.subj):''}</p></div>`:'')+`<div class="card"><h3>یادداشت‌ها</h3>${n.slice(0,30).map(x=>`<div class="item"><div class="tt"><b>${esc(x.title)}</b><small>${esc(String(x.text||'')).slice(0,160)}</small></div><button class="icon-btn danger" data-act="note-del" data-id="${x.id}" aria-label="حذف">${ic('trash',16)}</button></div>`).join('')}</div>`;
}
ACT['note-del']=a=>{const i=S.notes.findIndex(t=>String(t.id)===a.dataset.id);if(i<0)return;const [rm]=S.notes.splice(i,1);save();renderAll();toast('یادداشت حذف شد','بازگردانی',()=>{S.notes.push(rm);save();renderAll()})};
ACT['note-add']=()=>{sheet(`<h2>یادداشت مطالعه</h2><p class="s"></p><label class="lb">عنوان</label><input class="tx" id="nt-t" placeholder="مثلاً فصل حرکت‌شناسی"><label class="lb">چی یاد گرفتی یا کجا گیر کردی؟</label><textarea class="tx" id="nt-x"></textarea><label class="lb">جلسه بعد از کجا ادامه بدم؟</label><input class="tx" id="nt-n" placeholder="مثلاً تست‌های صفحه ۴۲"><label class="lb">درس</label><select class="tx" id="nt-s">${subjOpts(subj)}</select><div class="ferr" id="e-nt"></div><button class="btn" data-act="note-save">ذخیره</button>`)};
ACT['note-save']=()=>{clearErr();const t=$('#nt-t').value.trim();if(!t)return ferr('e-nt','یه عنوان بنویس');S.notes.push({id:Date.now(),title:t,text:$('#nt-x').value,next:$('#nt-n').value,subj:$('#nt-s').value,ts:Date.now()});save();closeSheet();renderAll()};

/* ====================== PROGRESS ====================== */
function progActs(){
  $('#prog-act').innerHTML=progTab==='stats'?`<button class="ib" data-act="report" aria-label="گزارش هفته">${ic('share',19)}</button>`:progTab==='hist'?`<button class="ib on" data-act="log-add" aria-label="ثبت دستی">${ic('plus',20)}</button>`:'';
}
function renderProg(){setSeg('prog-seg',progTab);progActs();$('#prog-body').innerHTML=progTab==='stats'?statsHtml():progTab==='garden'?gardenHtml():progTab==='missions'?missionsHtml():progTab==='rewards'?rewardsHtml():histHtml()}
ACT['range']=a=>{range=+a.dataset.r;renderProg()};

/* --- stats --- */
function statsHtml(){
  const min=xpTotal(),L=lvlOf(min),st=20*(L-1)**2,nx=20*L**2,days=range,today=A.today;
  let tot=0,best=0,act=0,n=0,prevTot=0;
  const vals=Array.from({length:days},(_,i)=>{const d=today-days+1+i,v=A.byDay[d]||0;tot+=v;if(v>best)best=v;if(v)act++;return{d,v}});
  for(let i=0;i<days;i++)prevTot+=A.byDay[today-2*days+1+i]||0;
  S.logs.forEach(l=>{if(dayIdx(l.ts)>=today-days+1)n++});
  const pc=prevTot?Math.round((tot-prevTot)/prevTot*100):null;
  const delta=pc===null?'':`<em class="delta ${pc>=0?'up':''}">${ic(pc>=0?'up':'down',15)}${fa(Math.abs(pc))}٪ ${pc>=0?'بیشتر':'کمتر'} از دوره قبل</em>`;
  const mx=Math.max(S.goal*60,...vals.map(x=>x.v)),H=120,gap=days>30?1:days>7?3:8;
  const plot=`<div class="plot" style="--gap:${gap}px">${vals.map((x,i)=>`<div class="col ${i===days-1?'today':''}"><i style="height:${x.v?Math.max(3,x.v/mx*H):0}px"></i></div>`).join('')}<div class="goal-line" style="bottom:${S.goal*60/mx*H}px"></div></div><div class="xl" style="--gap:${gap}px">${vals.map((x,i)=>`<span>${days<=7?wdLetter(x.d):(i%(days>30?15:5)===0?fa(new Intl.DateTimeFormat('en',{day:'numeric',timeZone:'UTC'}).format(new Date(x.d*864e5))):'')}</span>`).join('')}</div>`;
  const row=(new Date(today*864e5).getUTCDay()+1)%7,start=today-row-14*7;let hh='';
  for(let w=0;w<15;w++)for(let r=0;r<7;r++){const d=start+w*7+r;if(d>today){hh+='<i class="e"></i>';continue}const v=A.byDay[d]||0,p=v/(S.goal*60),l=!v?0:p<.25?1:p<.6?2:p<1?3:4;hh+=`<i class="${l?'l'+l:''} ${d===today?'now':''}"></i>`}
  const PN=['صبح (۵ تا ۱۲)','بعدازظهر (۱۲ تا ۱۷)','عصر (۱۷ تا ۲۱)','شب (۲۱ تا ۵)'],PI=['sunrise','sun','sunset','moon'],pm=Math.max(1,...A.parts),ps=A.parts.reduce((a,b)=>a+b,0);
  const se=Object.entries(A.bySub).sort((a,b)=>b[1]-a[1]);
  const got=ACH.filter(x=>S.ach[x.id]).length;
  return `<div class="card"><div class="lvl"><div class="badge">${fa(L)}</div><div class="info"><div class="r1"><b>سطح ${fa(L)} • ${LV[Math.min(L-1,LV.length-1)]}</b><span>${fa(Math.floor(min-st))} / ${fa(nx-st)}</span></div><div class="pbar"><i style="width:${Math.min(100,(min-st)/(nx-st)*100)}%"></i></div></div></div></div>
  ${seg([['7','۷ روز'],['30','۳۰ روز'],['90','۹۰ روز']],String(range),'range').replace(/data-k="(\d+)"/g,'data-r="$1"')}
  <div class="kpis"><div class="kpi big"><span>مجموع مطالعه</span><b>${fmtDur(tot)}</b>${delta}</div>
   <div class="kpi"><span>${ic('clock',15)}میانگین روزانه</span><b>${fmtDur(tot/days)}</b></div><div class="kpi"><span>${ic('bolt',15)}بهترین روز</span><b>${fmtDur(best)}</b></div>
   <div class="kpi"><span>${ic('calendar',15)}روزهای فعال</span><b>${fa(act)} از ${fa(days)}</b></div><div class="kpi"><span>${ic('layers',15)}جلسه‌ها</span><b>${fa(n)}</b></div></div>
  <div class="card"><h3>مطالعه روزانه <small>خط‌چین: هدف</small></h3>${plot}</div>
  <div class="card"><h3>تقویم تلاش <small>۱۵ هفته اخیر</small></h3><div class="heat">${hh}</div></div>
  <div class="card"><h3>ساعت‌های طلایی</h3>${A.parts.map((v,i)=>`<div class="hbar"><div class="h"><b>${ic(PI[i],17)}${PN[i]}</b><span>${fmtDur(v)}</span></div><div class="b"><i style="width:${v/pm*100}%;background:var(--a);opacity:${v===Math.max(...A.parts)&&ps?1:.45}"></i></div></div>`).join('')}</div>
  <div class="card"><h3>به تفکیک درس</h3>${se.length?se.map(([s,v])=>`<div class="hbar"><div class="h"><b><span class="dot" style="background:${col(s)}"></span>${esc(s)}</b><span>${fmtDur(v)} • ${fa(Math.round(v/A.total*100))}٪</span></div><div class="b"><i style="width:${v/se[0][1]*100}%;background:${col(s)}"></i></div></div>`).join(''):empty('book','هنوز جلسه‌ای ثبت نشده','با اولین جلسه، نمودارها زنده می‌شن.')}</div>
  <div class="card"><h3>دستاوردها <small>${fa(got)} از ${fa(ACH.length)}</small></h3><div class="badges">${ACH.map(x=>`<div class="bdg ${S.ach[x.id]?'on':''}"><div class="ico">${ic(x.i,22)}</div><b>${x.t}</b><small>${x.d}</small></div>`).join('')}</div></div>
  <button class="btn ghost" data-act="report">${ic('share',18)}گزارش هفته (تصویر / PDF)</button>`;
}

/* --- garden --- */
function species(sec){if(sec<900)return{n:'جوانه',p:.14};if(sec<1800)return{n:'نهال',p:.38};if(sec<2700)return{n:'درخت جوان',p:.75};if(sec<4500)return{n:'شکوفه‌دار',p:1,bloom:true};return{n:'پربار',p:1,fruit:true}}
function gardenList(){
  const it=[];
  S.logs.filter(l=>l.sec>=60).forEach(l=>it.push({t:'tree',ts:l.ts,sec:l.sec,subj:l.subj,mood:l.mood,note:l.note,task:l.task,kind:l.kind,sp:species(l.sec)}));
  S.flowers.forEach(f=>it.push({t:'flower',ts:f.ts,count:f.count,acc:f.acc,subj:f.subj}));
  S.rare.forEach(r=>it.push({t:'rare',ts:r.ts,kind:r.kind,name:r.name}));
  (S.rw.decos||[]).forEach(d=>it.push({t:'deco',ts:d.ts,id:d.id}));
  S.wilted.forEach(w=>it.push({t:'wilt',ts:w.ts,subj:w.subj,min:w.min}));
  return it.sort((a,b)=>a.ts-b.ts);
}
function itemSvg(it,sway){
  if(it.t==='tree')return plant(it.sp.p,col(it.subj),{sp:spOf(it.subj),sun:false,bloom:it.sp.bloom,fruit:it.sp.fruit,sway,lite:true});
  if(it.t==='flower')return flowerSvg(it.subj?col(it.subj):'#e8bcc6',S.subjects.indexOf(it.subj));
  if(it.t==='deco')return deSvg(it.id);
  if(it.t==='rare')return String(it.kind).startsWith('leg_')?legendTree(it.kind,{sway}):rareSvg(RARE[it.kind]?it.kind:'gold',{sway});
  return plant(.55,'#8a7348',{sp:spOf(it.subj),sun:false,wilt:true,lite:true});
}
function gardenHtml(){
  gardenItems=gardenList();const view=gardenItems.slice(-72),off=gardenItems.length-view.length;
  const nTree=gardenItems.filter(x=>x.t!=='wilt').length,gl=Math.floor(Math.sqrt(nTree/3))+1,nextAt=3*gl*gl;
  if(selTree>=view.length)selTree=-1;
  const body=view.length?view.map((it,i)=>`<button type="button" class="gt ${it.t==='rare'?(String(it.kind).startsWith('leg_')?'rare legend':'rare'):it.t==='deco'?'deco':''} ${i===selTree?'sel':''}" data-act="tree-sel" data-i="${i}" aria-label="جزئیات">${itemSvg(it,false)}</button>`).join(''):empty('tree','باغت خالیه','هر جلسه‌ی مطالعه یه درخت می‌کاره. اولین جلسه‌ات رو شروع کن.',['برو به تایمر','goto-home']);
  const leg=[['seed',species(300),'کمتر از ۱۵ دقیقه'],['sapling',species(1200),'۱۵ تا ۳۰ دقیقه'],['tree',species(2000),'۳۰ تا ۴۵ دقیقه'],['bloom',species(3600),'۴۵ تا ۷۵ دقیقه'],['fruit',species(5000),'بیشتر از ۷۵ دقیقه']];
  return `<div class="card"><div class="lvl"><div class="badge">${fa(gl)}</div><div class="info"><div class="r1"><b>باغ سطح ${fa(gl)}</b><span>${fa(nTree)} / ${fa(nextAt)}</span></div><div class="pbar"><i style="width:${Math.min(100,nTree/nextAt*100)}%"></i></div></div></div>
    <div class="row" style="margin-top:12px;font-size:12px;color:var(--mute);justify-content:space-between"><span>${fa(gardenItems.filter(x=>x.t==='tree').length)} درخت</span><span>${fa(S.flowers.length)} گل مرور</span><span>${fa(S.rare.length)} درخت نادر</span><span>${fa(S.wilted.length)} پژمرده</span></div></div>
  <div class="card"><div class="tinfo" id="tinfo">${view[selTree]?treeInfoHtml(view[selTree],selTree+off):''}</div><div class="garden" id="garden">${body}</div>${view.length?'<div class="hint">روی هر کدوم بزن تا جزئیاتش رو ببینی</div>':''}</div>
  <div class="card"><h3>چطور رشد می‌کنن؟</h3><div class="legend-g">${leg.map(([k,sp,c])=>`<div>${plant(sp.p,'var(--a)',{sun:false,bloom:sp.bloom,fruit:sp.fruit}).replace('<svg','<svg')}<span><b>${sp.n}</b><small>${c}</small></span></div>`).join('')}
    <div>${flowerSvg('#e8bcc6')}<span><b>گل مرور</b><small>هر مرور ۵ کارت به بالا</small></span></div>
    <div>${plant(1,'#e0b85a',{sun:false,bloom:true})}<span><b>درخت نادر</b><small>ماموریت‌ها و جعبه‌ها</small></span></div>
    <div>${legendTree('leg_sun',{})}<span><b>درخت افسانه‌ای</b><small>فقط از جعبه‌ها</small></span></div>
    <div>${plant(.55,'#8a7348',{sun:false,wilt:true})}<span><b>پژمرده</b><small>جلسه‌ی رهاشده</small></span></div></div></div>
  <div class="card"><h3>گونه‌های درخت <small>برای هر درس انتخاب می‌شه</small></h3><div class="legend-g">${SPECIES.map(([id,n])=>`<div>${plant(1,'var(--a)',{sun:false,bloom:true,sp:id})}<span><b>${n}</b><small>${S.subjects.filter(x=>spOf(x)===id).map(esc).join('، ')||'—'}</small></span></div>`).join('')}</div><p class="sm muted" style="margin:10px 2px 0">از تنظیمات ← درس‌ها، نوع درخت هر درس رو عوض کن.</p></div>`;
}
ACT['goto-home']=()=>go('home');
function treeInfoHtml(it,num){
  let name='',sub='',rows='',note='';
  const r=(k,v)=>`<div><small>${k}</small><b>${v}</b></div>`;
  if(it.t==='tree'){name=`${SPN[spOf(it.subj)]} ${fa(num+1)} • ${esc(it.subj)}`;sub=it.sp.n+' • '+(it.sec>=2700?'یه جلسه‌ی پربار':it.sec>=1200?'یه درخت سالم':'هر دقیقه تلاش یه برگ تازه‌ست');
    rows=r('تاریخ کاشت',fmtDate(it.ts))+r('مدت',fmtDur(it.sec))+r('ساعت',it.kind==='manual'?'ثبت دستی':fmtTime(it.ts-it.sec*1000)+' تا '+fmtTime(it.ts))+r('تمرکز',it.mood?ic('m'+it.mood,18)+MOODN[it.mood-1]:'ثبت نشده');
    note=(it.task?`<div class="nt">کار: ${esc(it.task)}</div>`:'')+(it.note?`<div class="nt">${esc(it.note)}</div>`:'')}
  else if(it.t==='flower'){name='گل مرور';sub='از یک جلسه‌ی مرور فلش‌کارت';rows=r('تاریخ',fmtDate(it.ts))+r('کارت مرور شده',fa(it.count))+r('پاسخ درست',fa(it.acc)+'٪')+r('درس',esc(it.subj||'ترکیبی'))}
  else if(it.t==='deco'){const d=DECL.find(x=>x.id===it.id)||{n:'تزئین',r:0};name=d.n;sub='تزئین باغ • جایزه‌ی جعبه‌ها';rows=r('تاریخ',fmtDate(it.ts))+r('نوع',RW_R[d.r][0])}
  else if(it.t==='rare'){const lg=String(it.kind).startsWith('leg_');name=it.name;sub=lg?'درخت افسانه‌ای • فقط از جعبه‌ها':'جایزه‌ی ماموریت‌ها و جعبه‌ها';rows=r('تاریخ',fmtDate(it.ts))+r('نوع',lg?'افسانه‌ای':RW_TR[it.kind]==='e'?'حماسی':'کمیاب')}
  else{name='درخت پژمرده';sub='جلسه رو نیمه‌کاره رها کردی';rows=r('تاریخ',fmtDate(it.ts))+r('درس',esc(it.subj||'—'))+r('زمان‌گذشته',fmtDur((it.min||0)*60))}
  return `<button class="x cl" data-act="tree-close" aria-label="بستن">${ic('x',18)}</button><div class="top"><div class="pl">${itemSvg(it,true)}</div><div><b>${name}</b><small>${sub}</small></div></div><div class="grid">${rows}</div>${note}`;
}
ACT['tree-sel']=a=>{const i=+a.dataset.i;selTree=selTree===i?-1:i;const view=gardenItems.slice(-72),off=gardenItems.length-view.length;$$('#garden .gt').forEach((x,k)=>x.classList.toggle('sel',k===selTree));const box=$('#tinfo');if(selTree>=0&&view[selTree]){box.innerHTML=treeInfoHtml(view[selTree],selTree+off);box.classList.add('on');box.scrollIntoView({block:'nearest',behavior:'smooth'})}else{box.classList.remove('on');box.innerHTML=''}};
ACT['tree-close']=()=>{selTree=-1;$$('#garden .gt').forEach(x=>x.classList.remove('sel'));const b=$('#tinfo');b.classList.remove('on');b.innerHTML=''};

/* --- missions --- */
function missionsHtml(){
  const list=missionList(missTab),tk=todayKey(),done=list.filter(m=>m.done).length,xp=list.filter(m=>m.claimed).reduce((n,m)=>n+m.xp,0);
  const bonus=missTab==='d'&&list.every(m=>m.claimed)&&!(S.missions['d'+tk]||{}).bonus;
  const ring=`<div class="ring-s"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" fill="none" stroke="var(--s2)" stroke-width="4"/><circle cx="18" cy="18" r="15" fill="none" stroke="var(--a)" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(done/Math.max(1,list.length)*94.2).toFixed(1)} 94.2"/></svg><b>${fa(done)}/${fa(list.length)}</b></div>`;
  const items=list.map(m=>`<div class="mi ${m.done?'done':''} ${m.claimed&&missTab!=='L'?'claimed':''}"><div class="mic">${ic(m.icon,20)}</div><div class="mb"><b>${esc(m.t)}</b><small>${esc(m.d)}${m.rare?` • جایزه: ${RARE[m.rare][0]}`:''}</small><div class="pbar"><i style="width:${m.cur/m.max*100}%"></i></div><div class="mf"><span>${fa(Math.round(m.cur))} / ${fa(m.max)}${m.tier?` • مرحله ${fa(m.tier.split('/')[0])} از ${fa(m.tier.split('/')[1])}`:''}</span>${m.claimed&&missTab!=='L'?'<span>دریافت شد</span>':`<button class="btn small ${m.done?'':'ghost'}" data-act="miss-claim" data-pk="${m.pk}" data-id="${m.id}" ${m.done&&!m.claimed?'':'disabled'} style="${m.done?'':'opacity:.5'}"><span class="xpv" style="${m.done?'color:inherit':''}">+${fa(m.xp)}</span> ${m.done?'دریافت':'امتیاز'}</button>`}</div></div></div>`).join('');
  return `${seg([['d','روزانه'],['w','هفتگی'],['L','همیشگی']],missTab,'miss-tab')}
  <div class="card tint"><div class="sumbar">${ring}<div class="grow"><b style="font-size:15px">${missTab==='d'?'ماموریت‌های امروز':missTab==='w'?'ماموریت‌های این هفته':'اهداف بلندمدت'}</b><div class="sm muted" style="margin-top:4px">${missTab==='d'?'هر روز ۵ ماموریت تازه':missTab==='w'?'هر هفته ۸ ماموریت تازه':'برای هر دسته مرحله‌ی بعدی رو نشون می‌دیم'} • امتیاز کل: <span class="xpv">${fa(S.xp||0)}</span></div></div></div></div>
  ${bonus?`<div class="card tint"><div class="coach"><div class="cic">${ic('gift',22)}</div><div class="grow"><p class="main">همه‌ی ماموریت‌های امروز رو گرفتی!</p><button class="btn" style="margin-top:10px" data-act="miss-bonus">دریافت جایزه‌ی ویژه (+۵۰)</button></div></div></div>`:''}
  <div class="card">${items}</div>
  <div class="sm muted" style="text-align:center;padding:4px 20px 10px;line-height:1.9">امتیاز ماموریت‌ها به سطح تو اضافه می‌شه و ماموریت‌های بلندمدت درخت نادر می‌دن.</div>`;
}
ACT['miss-tab']=a=>{missTab=a.dataset.k;renderProg()};
ACT['miss-claim']=a=>{const r=claimMission(a.dataset.pk,a.dataset.id);if(!r)return;confetti();renderAll();rwFlush();
  if(r.rare)sheet(`<div class="bigplant">${plant(1,RARE[r.rare.kind][1],{sun:false,bloom:true,sway:true})}</div><h2>${r.rare.name}</h2><p class="s">یه درخت نادر به باغت اضافه شد و ${fa(r.m.xp)} امتیاز گرفتی</p><button class="btn" data-act="sheet-close">عالیه</button>`);
  else toast(`${ic('gift',18)} ${fa(r.m.xp)} امتیاز گرفتی`)};
ACT['miss-bonus']=()=>{const k='d'+todayKey();S.missions[k]=S.missions[k]||{claimed:[]};S.missions[k].bonus=1;S.xp=(S.xp||0)+50;rwOnBonus();save();confetti();renderAll();toast(`${ic('gift',18)} ۵۰ امتیاز ویژه گرفتی`);rwFlush()};

/* --- history --- */
function histHtml(){
  const f=`<div class="fbar">${['all',...S.subjects].map(s=>`<button class="chip ${hfilter===s?'on':''}" data-act="hist-filter" data-s="${esc(s)}">${s==='all'?'همه':esc(s)}</button>`).join('')}</div>`;
  const ls=S.logs.filter(l=>hfilter==='all'||l.subj===hfilter).slice(0,250);
  if(!ls.length)return f+`<div class="card">${empty('history','هنوز سابقه‌ای نیست','اولین جلسه‌ات رو شروع کن یا یه مطالعه‌ی قبلی رو دستی ثبت کن.',['ثبت دستی','log-add'])}</div>`;
  const g={};ls.forEach(l=>{(g[dayIdx(l.ts)]=g[dayIdx(l.ts)]||[]).push(l)});
  return f+Object.keys(g).map(Number).sort((a,b)=>b-a).map(d=>{const tot=g[d].reduce((a,l)=>a+l.sec,0);
    return `<div class="dayh"><b>${dayLabel(d)}</b><span>${fmtDur(tot)}</span></div>`+g[d].map(l=>`<div class="log"><span class="dot" style="background:${col(l.subj)};width:12px;height:12px"></span><div class="n"><b>${esc(l.subj)}</b><small>${l.kind==='manual'?'ثبت دستی':fmtTime(l.ts-l.sec*1000)+' تا '+fmtTime(l.ts)}${l.task?' • '+esc(l.task):''}${l.note?' • '+esc(l.note):''}</small></div>${l.mood?`<span class="m">${ic('m'+l.mood,21)}</span>`:''}<div class="d">${fmtDur(l.sec)}</div><button class="x" data-act="hist-del" data-id="${l.id}" aria-label="حذف">${ic('x',17)}</button></div>`).join('')}).join('');
}
ACT['hist-filter']=a=>{hfilter=a.dataset.s;renderProg()};
ACT['hist-del']=a=>{const i=S.logs.findIndex(l=>String(l.id)===a.dataset.id);if(i<0)return;const [rm]=S.logs.splice(i,1);A=agg();save();renderAll();toast('حذف شد','بازگردانی',()=>{S.logs.push(rm);S.logs.sort((a,b)=>b.ts-a.ts);A=agg();save();renderAll()})};
ACT['log-add']=()=>{
  window.__dm='today';
  sheet(`<h2>ثبت دستی</h2><p class="s">مطالعه‌ای که تایمر نزدی رو اضافه کن</p><label class="lb">درس</label><select class="tx" id="m-subj">${subjOpts(subj)}</select>
  <div class="row"><div><label class="lb">ساعت</label><input class="tx" id="m-h" type="number" inputmode="numeric" min="0" max="24" placeholder="۰"></div><div><label class="lb">دقیقه</label><input class="tx" id="m-m" type="number" inputmode="numeric" min="0" max="59" placeholder="۰"></div></div>
  <label class="lb">روز</label><div class="seg"><button data-act="dm-pick" data-d="today" class="on">امروز</button><button data-act="dm-pick" data-d="yest">دیروز</button><button data-act="dm-pick" data-d="other">تاریخ دیگر</button></div>
  <input class="tx" id="m-date" type="date" style="display:none"><div class="ferr" id="e-m"></div><button class="btn" data-act="log-save">ثبت مطالعه</button>`)};
ACT['dm-pick']=a=>{window.__dm=a.dataset.d;a.parentElement.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===a));$('#m-date').style.display=window.__dm==='other'?'block':'none'};
ACT['log-save']=()=>{clearErr();const sec=(+$('#m-h').value||0)*3600+(+$('#m-m').value||0)*60;if(sec<60)return ferr('e-m','مدت مطالعه رو وارد کن');
  let ts=Date.now();if(window.__dm==='yest')ts-=864e5;if(window.__dm==='other'){const v=$('#m-date').value;if(!v)return ferr('e-m','تاریخ رو انتخاب کن');const [y,m,d]=v.split('-').map(Number);ts=new Date(y,m-1,d,12).getTime()}
  closeSheet();addLog({subj:$('#m-subj').value,sec,ts,kind:'manual',mood:0,note:''})};

/* --- addLog (rewrites v4 version: plan credit, missions, XP) --- */
function addLog(l){
  const prevTotal=xpTotal(),prevToday=A.todaySec;
  const rec=Object.assign({id:Date.now()+Math.random()},l);
  S.logs.push(rec);S.logs.sort((a,b)=>b.ts-a.ts);
  if(dayIdx(rec.ts)===dayIdx(Date.now()))autoCredit(rec);
  A=agg();
  const msgs=[],newAch=[],nl=lvlOf(xpTotal()),pl=lvlOf(prevTotal);
  if(nl>pl){msgs.push(`${ic('bolt',18)} سطح ${fa(nl)}: ${LV[Math.min(nl-1,LV.length-1)]}`);confetti()}
  if(prevToday<S.goal*60&&A.todaySec>=S.goal*60){msgs.push(`${ic('target',18)} هدف امروز کامل شد`);confetti()}
  ACH.forEach(x=>{if(!S.ach[x.id]&&x.f(A)){S.ach[x.id]=Date.now();newAch.push(x.id);msgs.push(`${ic(x.i,18)} دستاورد جدید: ${x.t}`)}});
  rwAfterLog(rec,prevToday,nl>pl?nl:0,newAch);rwShieldCheck();
  save();missionNotices().forEach(m=>msgs.push(m));
  const rwm=rwTake();msgs.slice(0,3).concat(rwm).forEach(toastQ);if(!msgs.length&&!rwm.length)toast(`${ic('check',18)} ثبت شد`);
  renderAll();schedDaily();
}

/* ====================== SETTINGS ====================== */
const getP=p=>p.split('.').reduce((o,k)=>o[k],S);
const setP=(p,v)=>{const a=p.split('.'),l=a.pop();a.reduce((o,k)=>o[k],S)[l]=v};
const stepRow=(label,k,min,max,step,unit,sub)=>{const v=getP(k);return `<div class="set-row"><div>${label}${sub?`<small>${sub}</small>`:''}</div><div class="step"><button data-act="step" data-k="${k}" data-min="${min}" data-max="${max}" data-step="${step}" data-d="-1" aria-label="کمتر">−</button><b>${k==='goal'?fmtDur(v*60):fa(v)+' '+unit}</b><button data-act="step" data-k="${k}" data-min="${min}" data-max="${max}" data-step="${step}" data-d="1" aria-label="بیشتر">+</button></div></div>`};
const togRow=(label,p,sub)=>`<div class="set-row"><div>${label}${sub?`<small>${sub}</small>`:''}</div><label class="sw"><input type="checkbox" data-bind="${p}" ${getP(p)?'checked':''}><span></span></label></div>`;
function renderSet(){
  const am=S.set.amb||'off';
  $('#set-body').innerHTML=`
  <div class="ssec">${ic('user',15)}پروفایل</div>
  <div class="card"><label class="lb">اسم تو</label><input class="tx" data-bind="name" value="${esc(S.name)}" placeholder="مثلاً حسام" style="margin-bottom:0">${stepRow('هدف روزانه','goal',15,720,15,'','برای حلقه‌ی بیرونی و ماموریت‌ها')}</div>
  <div class="ssec">${ic('bell',15)}اعلان‌ها</div>
  <div class="card">${togRow('پایان تایمر','set.notify','حتی وقتی برنامه بسته است')}${togRow('یادآور روزانه','reminder.on',NATIVE?'هر روز سر ساعت مشخص':'فقط در نسخه‌ی نصب‌شده‌ی اندروید دقیق کار می‌کنه')}
   ${S.reminder.on?`<div class="set-row"><div>ساعت یادآور</div><input class="tx" type="time" data-bind="reminder.time" value="${S.reminder.time}" style="width:130px;margin:0"></div>`:''}</div>
  <div class="ssec">${ic('palette',15)}ظاهر</div>
  <div class="card"><label class="lb">تم رنگی</label><div class="thgrid">${THEMES.filter(t=>!t.lock||rwHas('themes',t.id)).map(t=>`<button class="thm ${S.theme===t.id?'on':''}" data-act="theme" data-id="${t.id}"><div class="pv" style="background:${t.c[0]}"><i style="flex:1;background:${t.c[1]}"></i><i style="flex:1.4;background:${t.c[2]}"></i></div>${t.n}</button>`).join('')}</div><p class="sm muted" style="margin:10px 2px 0">${ic('gift',13)} تم‌های ویژه فقط از جعبه‌ها به دست میان (${fa(S.rw.themes.length)} از ${fa(THEMES.filter(t=>t.lock).length)}).</p>
   <div class="hr"></div><label class="lb">فونت</label><div class="fontl">${FONTS.map(f=>`<button class="fopt ${S.font===f.id?'on':''}" data-act="font" data-id="${f.id}" style="font-family:${f.id==='system-ui'?'system-ui':`'${f.id}',Tahoma`}"><b>درسینو؛ امروز هم یه قدم جلوتر</b><span style="font-family:var(--font)">${f.n}${f.local?' • داخلی':''}</span></button>`).join('')}</div>
   <p class="sm muted" style="margin:10px 2px 0;line-height:1.9">فونت‌های «داخلی» بدون اینترنت هم کار می‌کنن. بقیه از اینترنت بارگذاری می‌شن و آفلاین، فونت سیستم نشون داده می‌شه.</p></div>
  <div class="ssec">${ic('timer',15)}تایمر</div>
  <div class="card">${stepRow('مدت تمرکز','set.focus',5,120,5,'دقیقه')}${stepRow('استراحت کوتاه','set.short',1,30,1,'دقیقه')}${stepRow('استراحت بلند','set.long',5,60,5,'دقیقه')}${stepRow('استراحت بلند بعد از','set.every',2,8,1,'جلسه')}
   ${togRow('شروع خودکار مرحله بعد','set.autoBreak')}${togRow('حالت سخت‌گیر','set.strict','اگه بیشتر از ۲۰ ثانیه از برنامه بری بیرون، نهال پژمرده می‌شه')}</div>
  <div class="ssec">${ic('headphones',15)}صدا و لرزش</div>
  <div class="card"><label class="lb">صدای محیط موقع تمرکز</label><div class="seg">${[['off','خاموش'],['rain','باران'],['wind','باد'],['brown','نویز']].map(([k,l])=>`<button data-act="amb" data-k="${k}" class="${am===k?'on':''}">${l}</button>`).join('')}</div>
   ${togRow('صدای پایان تایمر','set.sound')}${togRow('لرزش','set.vibrate')}${togRow('روشن ماندن صفحه','set.awake','موقع تایمر')}</div>
  <div class="ssec">${ic('book',15)}درس‌ها</div>
  <div class="card">${S.subjects.map(s=>`<div class="tag"><span class="dot" style="background:${col(s)};width:12px;height:12px"></span><b>${esc(s)}</b><button class="icon-btn" data-act="sp-pick" data-s="${esc(s)}" aria-label="نوع درخت" style="width:48px;height:48px;padding:1px">${plant(1,col(s),{sun:false,bloom:true,sp:spOf(s)})}</button><button class="x" data-act="subj-del" data-s="${esc(s)}" aria-label="حذف">${ic('x',17)}</button></div>`).join('')}<div class="sub-row"><input class="tx" id="new-subj" placeholder="درس جدید"><button class="btn sm" data-act="subj-add">افزودن</button></div></div>
  <div class="ssec">${ic('file',15)}گزارش و داده</div>
  <div class="card"><button class="btn ghost" data-act="report" style="margin-bottom:10px">${ic('share',18)}گزارش هفته (تصویر / PDF)</button><button class="btn" data-act="backup">${ic('download',18)}پشتیبان‌گیری و بازیابی</button><p class="sm muted" style="margin:10px 2px 0;line-height:1.9">${lastBackupText()}</p><button class="btn danger" data-act="wipe" style="margin-top:12px">پاک کردن همه چیز</button></div>
  ${widgetsCardHtml()}
  ${updCardHtml()}
  <div class="ssec">${ic('help',15)}راهنما</div>
  <div class="card"><button class="btn ghost" data-act="tour">نمایش راهنمای برنامه</button></div>
  <div class="quote">درسینو • نسخه ۵</div>`;
}
document.addEventListener('input',e=>{const t=e.target;if(!t.dataset||!t.dataset.bind||t.type==='checkbox'||t.type==='time')return;setP(t.dataset.bind,t.value.trim());save();if(t.dataset.bind==='name')$('#hello-n').textContent=S.name||'خوش اومدی'});
document.addEventListener('change',async e=>{
  const t=e.target;if(!t.dataset||!t.dataset.bind)return;const p=t.dataset.bind;
  if(t.type==='checkbox'||t.type==='time'){setP(p,t.type==='checkbox'?t.checked:t.value);save();
    if(p==='set.motion')moApply();
    if(p==='set.liveNotif'){if(t.checked){if(NATIVE)await notifPerm();liveSync(true)}else liveCancel()}
    if(p==='set.awake'&&run)t.checked?lock():unlock();
    if(p==='set.notify'){if(t.checked){await ensureChannels();if(!(await notifPerm()))toast('اجازه اعلان داده نشد. از تنظیمات گوشی فعالش کن')}if(run)schedEnd()}
    if(p==='reminder.on'){if(t.checked){await ensureChannels();if(!(await notifPerm())&&NATIVE)toast('اجازه اعلان داده نشد. از تنظیمات گوشی فعالش کن')}renderSet();schedDaily()}
    if(p==='reminder.time'){schedDaily();toast(`${ic('bell',18)} یادآور روی ${fa(S.reminder.time)} تنظیم شد`)}}
});
ACT['step']=a=>{const k=a.dataset.k,v=getP(k),n=Math.min(+a.dataset.max,Math.max(+a.dataset.min,v+(+a.dataset.d)*(+a.dataset.step)));setP(k,n);save();renderSet();drawClock();setMain();if(run)schedEnd();if(k==='goal')renderHome()};
ACT['theme']=a=>{S.theme=a.dataset.id;save();applyTheme();lastKey='';rKey='';renderAll()};
ACT['font']=a=>{S.font=a.dataset.id;save();applyFont();renderSet()};
ACT['amb']=a=>setAmb(a.dataset.k);
ACT['subj-add']=()=>{const v=$('#new-subj').value.trim();if(!v||S.subjects.includes(v)){toast('اسم معتبر وارد کن');return}S.subjects.push(v);save();renderAll()};
ACT['subj-del']=a=>{if(S.subjects.length<2){toast('حداقل یک درس لازم است');return}confirmSheet('حذف درس',`«${esc(a.dataset.s)}» از فهرست درس‌ها حذف بشه؟ سوابق قبلی می‌مونن.`,'حذف',()=>{S.subjects=S.subjects.filter(x=>x!==a.dataset.s);if(!S.subjects.includes(subj))subj=S.subjects[0];save();renderAll()},true)};
ACT['backup']=()=>{sheet(`<h2>پشتیبان‌گیری</h2><p class="s">این متن رو کپی کن و جایی امن نگه دار</p><textarea class="tx" id="ex" style="height:150px" readonly>${esc(JSON.stringify(S))}</textarea><button class="btn" data-act="copy-backup">کپی</button>`)};
ACT['copy-backup']=async()=>{const t=$('#ex');try{await navigator.clipboard.writeText(t.value)}catch(e){t.select();document.execCommand('copy')}toast(`${ic('check',18)} کپی شد`)};
ACT['restore']=()=>{sheet(`<h2>بازیابی</h2><p class="s">متن پشتیبان رو بچسبون. داده‌های فعلی جایگزین می‌شن.</p><textarea class="tx" id="im" style="height:150px"></textarea><div class="ferr" id="e-im"></div><button class="btn" data-act="restore-go">بازیابی</button>`)};
ACT['restore-go']=()=>{try{const o=JSON.parse($('#im').value);if(!Array.isArray(o.logs)||!Array.isArray(o.subjects))throw 0;o.timer=null;store.set(o);location.reload()}catch(e){ferr('e-im','متن معتبر نیست')}};
ACT['wipe']=()=>confirmSheet('پاک کردن همه چیز','همه‌ی جلسه‌ها، کارت‌ها، آزمون‌ها و تنظیمات پاک می‌شن و برگشت نداره.','پاک کن',()=>{window.__restoring=true;stopRun();store.set(JSON.parse(JSON.stringify(DEF)));location.reload()},true);

/* audio ambience UI */
function setAmb(k){S.set.amb=k;save();updAmbUI();if(curView==='set')renderSet();if(run)ambStart();else ambStart(true)}
function updAmbUI(){const am=S.set.amb||'off';$('#amb-t').textContent=AMBN[am];$('#amb-btn').classList.toggle('on',am!=='off');$('#r-amb-t').textContent=AMBN[am]}
function cycleAmb(){const o=['off','rain','wind','brown'];setAmb(o[(o.indexOf(S.set.amb||'off')+1)%4])}
$('#amb-btn').onclick=cycleAmb;

/* focus-room scenes + stats */
const SCENES=[['plain','ساده','moon'],['night','شب ستاره‌ای','stars'],['rain','بارانی','rain']];
function applyScene(){const r=$('#room');r.classList.remove('sc-night','sc-rain');if(S.scene==='night')r.classList.add('sc-night');if(S.scene==='rain')r.classList.add('sc-rain');const sc=SCENES.find(x=>x[0]===S.scene)||SCENES[0];$('#r-scene').innerHTML=`${ic(sc[2],19)}<span>${sc[1]}</span>`}
$('#r-scene').onclick=()=>{const i=SCENES.findIndex(x=>x[0]===S.scene);S.scene=SCENES[(i+1)%SCENES.length][0];save();applyScene();roomWake()};
let rsCache='';const _dr=drawRoom;
drawRoom=function(e,T,p,txt,lab){_dr(e,T,p,txt,lab);const n=S.logs.filter(l=>dayIdx(l.ts)===A.today).length,s=`${fmtDur(A.todaySec)}|${n}|${A.streak}`;if(s!==rsCache){rsCache=s;$('#r-stat').innerHTML=`<span>امروز ${fmtDur(A.todaySec)}</span><span>${fa(n)} جلسه</span><span>${fa(A.streak)} روز پیاپی</span>`}updAmbUI()};

/* reminders (native schedule + web fallback) */
async function schedDaily(){
  if(!LN)return;try{await LN.cancel({notifications:[{id:2001}]})}catch(e){}
  const r=S.reminder;if(!r.on||!(await notifPerm()))return;const[h,m]=String(r.time||'19:00').split(':').map(Number);
  const due=dueCards().length,body=due>=5?`${fa(due)} کارت برای مرور منتظرته.`:A&&A.streak>0?`${fa(A.streak)} روز پیاپی شدی. امروز هم ادامه بده.`:'وقت مطالعه‌ست. یه جلسه کوتاه شروع کن.';
  try{await LN.schedule({notifications:[{id:2001,title:'درسینو',body,channelId:'reminder',schedule:{on:{hour:h,minute:m},allowWhileIdle:true}}]})}catch(e){}}
function webReminder(){
  if(NATIVE||!S.reminder.on||!('Notification' in window)||Notification.permission!=='granted')return;
  const d=new Date(),now=`${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  if(now===S.reminder.time&&S.reminder.last!==todayKey()){S.reminder.last=todayKey();save();try{new Notification('درسینو',{body:'وقت مطالعه‌ست. یه جلسه کوتاه شروع کن.'})}catch(e){}}}
setInterval(webReminder,30000);

/* strict mode: leaving the app withers the tree */
let leftAt=0;
function witherNow(){const e=elapsed();stopRun();acc=0;customMin=null;S.wilted.push({id:Date.now(),ts:Date.now(),subj,min:Math.round(e/60)});save();pt();$('#plant').innerHTML=plant(.55,'#8a7348',{sp:spOf(subj),wilt:true});lastKey='wilt';wiltUntil=Date.now()+2500;drawClock();setMain();renderAll();toast(`${ic('leaf',18)} از برنامه رفتی بیرون و نهال پژمرد`)}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){if(run&&phase==='focus'&&S.set.strict)leftAt=Date.now();return}
  if(leftAt){const away=Date.now()-leftAt;leftAt=0;if(run&&phase==='focus'&&S.set.strict&&away>20000){witherNow();return}}
  drawClock();if(run)lock();
});

/* ====================== weekly report (image + PDF) ====================== */
async function makeReport(){
  const W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
  const cs=getComputedStyle(document.documentElement),V=n=>cs.getPropertyValue(n).trim();
  const bg=V('--bg'),s1=V('--s1'),s2=V('--s2'),line=V('--line'),text=V('--text'),mute=V('--mute'),acc=V('--a'),ink=V('--ink');
  const f=FONTS.find(x=>x.id===S.font)||FONTS[0],fam=f.id==='system-ui'?'system-ui,Tahoma,sans-serif':`"${f.id}",Tahoma,sans-serif`;
  try{await Promise.all([document.fonts.load(`400 30px ${fam}`),document.fonts.load(`800 30px ${fam}`)])}catch(e){}
  g.direction='rtl';
  const T=(s,x,y,sz,wt,c,al)=>{g.font=`${wt} ${sz}px ${fam}`;g.fillStyle=c;g.textAlign=al||'right';g.fillText(s,x,y)};
  const RR=(x,y,w,h,r,fill,st)=>{g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);if(fill){g.fillStyle=fill;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=2;g.stroke()}};
  g.fillStyle=bg;g.fillRect(0,0,W,H);
  const M=metrics(),ws=weekStart(),we=new Date(ws);we.setDate(we.getDate()+6);
  const wk=weekStart().getTime(),logs=S.logs.filter(l=>l.ts>=wk),totalMin=Math.round(logs.reduce((n,l)=>n+l.sec,0)/60);
  const prevStart=wk-7*864e5,prevMin=Math.round(S.logs.filter(l=>l.ts>=prevStart&&l.ts<wk).reduce((n,l)=>n+l.sec,0)/60);
  // header
  T('گزارش هفته',W-70,130,70,800,text);T(`${faDate(ws)} تا ${faDate(we)}${S.name?' • '+S.name:''}`,W-70,190,32,400,mute);
  RR(70,86,96,96,28,s2);g.fillStyle=acc;g.beginPath();g.arc(118,124,20,0,7);g.fill();g.fillRect(114,134,8,26);
  // hero
  RR(70,240,W-140,260,36,s1,line);
  T('مجموع مطالعه',W-110,310,30,400,mute);
  T(`${fa(Math.floor(totalMin/60))} ساعت و ${fa(totalMin%60)} دقیقه`,W-110,400,68,800,text);
  const dl=prevMin?Math.round((totalMin-prevMin)/prevMin*100):null;
  T(dl===null?'اولین هفته‌ی ثبت‌شده':`${fa(Math.abs(dl))}٪ ${dl>=0?'بیشتر':'کمتر'} از هفته قبل`,W-110,460,30,700,dl!==null&&dl>=0?acc:mute);
  T(`${fa(M.w.goalDays)} روز با هدف`,150,460,28,400,mute,'left');
  // bars
  const by={};S.logs.forEach(l=>{const d=dayIdx(l.ts);by[d]=(by[d]||0)+l.sec});const base=dayIdx(ws.getTime()),vals=Array.from({length:7},(_,i)=>(by[base+i]||0)/60),mx=Math.max(S.goal,...vals,30);
  RR(70,530,W-140,330,36,s1,line);T('مطالعه‌ی روزانه',W-110,590,30,700,text);
  const bw=88,gap=(W-220-bw*7)/6;
  vals.forEach((v,i)=>{const x=W-110-bw-(bw+gap)*i,h=Math.max(6,v/mx*170),y=800-h;RR(x,y,bw,h,14,v>=S.goal?acc:s2);if(v>0)RR(x,y,bw,h,14,v>=S.goal?acc:`${acc}66`);T(WD[i].slice(0,3),x+bw/2,838,22,400,mute,'center');if(v>0)T(fa(Math.round(v)),x+bw/2,y-10,22,700,text,'center')});
  g.strokeStyle=mute;g.setLineDash([8,8]);g.globalAlpha=.6;g.beginPath();g.moveTo(110,800-S.goal/mx*170);g.lineTo(W-110,800-S.goal/mx*170);g.stroke();g.setLineDash([]);g.globalAlpha=1;
  // tiles
  const tile=(i,label,val)=>{const w=(W-140-40)/3,x=W-70-w-(w+20)*i;RR(x,890,w,150,30,s1,line);T(label,x+w-28,945,26,400,mute);T(val,x+w-28,1005,52,800,text)};
  tile(0,'روز پیاپی',fa(A.streak));tile(1,'جلسه',fa(logs.length));tile(2,'مرور کارت',fa(M.w.reviews));
  // subjects
  RR(70,1070,W-140,170,36,s1,line);
  const bs={};logs.forEach(l=>bs[l.subj]=(bs[l.subj]||0)+l.sec);const top=Object.entries(bs).sort((a,b)=>b[1]-a[1]).slice(0,3),tm=top[0]?top[0][1]:1;
  T('درس‌های پرتکرار',W-110,1124,28,700,text);
  if(!top.length)T('این هفته هنوز جلسه‌ای ثبت نشده',W-110,1190,28,400,mute);
  top.forEach(([s,v],i)=>{const y=1155+i*30;T(s,W-110,y+10,22,400,text);const bwid=380*v/tm;RR(W-420-bwid,y-8,bwid,16,8,col(s));T(fmtDur(v),130,y+10,22,400,mute,'left')});
  // footer
  const c=coachToday();T(c.primary?`پیشنهاد مربی: ${c.primary.subj} • ${c.type}`:'با درسینو هر روز یه قدم جلوتر',W-70,1290,30,700,acc);T('درسینو',110,1290,30,800,mute,'left');
  return cv;
}
function dlBlob(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
function jpegPdf(dataUrl,iw,ih){
  const bin=atob(dataUrl.split(',')[1]),img=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)img[i]=bin.charCodeAt(i);
  const PW=595,PH=842,sc=Math.min(PW/iw,PH/ih),w=iw*sc,h=ih*sc,x=(PW-w)/2,y=(PH-h)/2,enc=s=>new TextEncoder().encode(s),parts=[],offs=[];let off=0;
  const push=u=>{parts.push(u);off+=u.length};
  push(enc('%PDF-1.4\n'));
  const obj=(n,b)=>{offs[n]=off;push(enc(`${n} 0 obj\n`));push(enc(b));push(enc('\nendobj\n'))};
  obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  obj(3,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
  offs[4]=off;push(enc(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${iw} /Height ${ih} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>\nstream\n`));push(img);push(enc('\nendstream\nendobj\n'));
  const cont=`q ${w.toFixed(2)} 0 0 ${h.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)} cm /Im0 Do Q`;obj(5,`<< /Length ${cont.length} >>\nstream\n${cont}\nendstream`);
  const xo=off;let xr='xref\n0 6\n0000000000 65535 f \n';for(let i=1;i<=5;i++)xr+=String(offs[i]).padStart(10,'0')+' 00000 n \n';
  push(enc(xr+`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xo}\n%%EOF`));return new Blob(parts,{type:'application/pdf'});
}
let rep=null;
ACT['report']=async()=>{
  sheet(`<h2>گزارش هفته</h2><p class="s">در حال ساخت گزارش…</p>`);
  try{const cv=await makeReport(),url=cv.toDataURL('image/jpeg',.92);rep={cv,url};
    sheet(`<h2>گزارش هفته آماده شد</h2><p class="s">برای اشتراک‌گذاری با دوستان یا معلم</p><img class="rpt" src="${url}" alt="گزارش هفته"><div class="row"><button class="btn" data-act="rep-share">${ic('share',18)}اشتراک‌گذاری</button></div><div class="row" style="margin-top:10px"><button class="btn ghost" data-act="rep-img">${ic('image',18)}تصویر</button><button class="btn ghost" data-act="rep-pdf">${ic('file',18)}PDF</button></div>`)}
  catch(e){console.error(e);closeSheet();toast('ساخت گزارش ممکن نشد')}};
ACT['rep-img']=async()=>{const b=await new Promise(r=>rep.cv.toBlob(r,'image/jpeg',.92));dlBlob(b,'darsino-week.jpg');toast('تصویر ذخیره شد؛ اگه دانلود نشد روی عکس نگه دار')};
ACT['rep-pdf']=()=>{dlBlob(jpegPdf(rep.url,rep.cv.width,rep.cv.height),'darsino-week.pdf');toast('PDF ساخته شد')};
ACT['rep-share']=async()=>{const b=await new Promise(r=>rep.cv.toBlob(r,'image/jpeg',.92)),file=new File([b],'darsino-week.jpg',{type:'image/jpeg'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'گزارش هفته درسینو'});return}catch(e){if(e&&e.name==='AbortError')return}}
  dlBlob(b,'darsino-week.jpg');toast('اشتراک‌گذاری مستقیم پشتیبانی نشد؛ تصویر ذخیره شد')};

/* ====================== onboarding + tour ====================== */
const TOUR=[['timer','تایمر و درخت','هر جلسه‌ی تمرکز یه درخت می‌کاره. می‌تونی وارد «اتاق تمرکز» بشی تا هیچ چیز حواست رو پرت نکنه.'],['calendar','برنامه‌ی هوشمند','مربی بر اساس آزمون‌ها، امتحان‌ها و زمان آزادت هفته رو می‌چینه و دلیل هر انتخاب رو هم می‌گه.'],['cards','یادگیری','فلش‌کارت‌ها با تکرار فاصله‌دار سر موقع نشونت داده می‌شن و تحلیل آزمون‌ها نقطه‌ضعف‌هات رو پیدا می‌کنه.'],['chart','پیشرفت','آمار، باغ، ماموریت‌های روزانه و هفتگی و دستاوردها همه یه‌جاست.']];
let tourI=0;
function tour(i){tourI=i;const t=TOUR[i],last=i===TOUR.length-1;
  sheet(`<div class="tour-ic">${ic(t[0],34)}</div><h2>${t[1]}</h2><p class="s" style="min-height:66px">${t[2]}</p><div class="tour-dots">${TOUR.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div>
  <div class="row">${i?'<button class="btn ghost" data-act="tour-prev">قبلی</button>':'<button class="btn ghost" data-act="tour-end">رد کردن</button>'}<button class="btn" data-act="${last?'tour-end':'tour-next'}">${last?'شروع':'بعدی'}</button></div>`,false)}
ACT['tour']=()=>tour(0);ACT['tour-next']=()=>tour(tourI+1);ACT['tour-prev']=()=>tour(tourI-1);ACT['tour-end']=()=>{S.tour=true;save();closeSheet()};
function onboard(){
  window.__g=120;
  sheet(`<h2>به درسینو خوش اومدی</h2><p class="s">دو تا سؤال کوتاه تا برات شخصی‌سازی کنیم</p><label class="lb">اسمت چیه؟</label><input class="tx" id="ob-n" placeholder="اسم">
  <label class="lb">هدف مطالعه‌ی روزانه</label><div class="presets" id="ob-g" style="justify-content:flex-start">${[60,120,180,240].map(m=>`<button class="chip ${m===120?'on':''}" data-act="ob-goal" data-m="${m}">${fmtDur(m*60)}</button>`).join('')}</div>
  <button class="btn" style="margin-top:14px" data-act="ob-go">ادامه</button>`,false)}
ACT['ob-goal']=a=>{window.__g=+a.dataset.m;$$('#ob-g .chip').forEach(x=>x.classList.toggle('on',x===a))};
ACT['ob-go']=()=>{S.name=$('#ob-n').value.trim();S.goal=window.__g;S.onboarded=true;save();renderAll();tour(0)};

/* ---------- rewards: art ---------- */
let lgN=0;
const BXP={
 wood:{b1:'#b97a45',b2:'#6f3f1e',l1:'#cf9159',l2:'#8a4f27',band:'#e0b95e',gem:'#ffe39a',glow:'#ffd98a'},
 silver:{b1:'#e6edf4',b2:'#7f93a8',l1:'#f3f7fb',l2:'#a3b5c8',band:'#5d7087',gem:'#5cb4ff',glow:'#bfe3ff'},
 gold:{b1:'#ffe596',b2:'#c0791a',l1:'#fff3c2',l2:'#e0a032',band:'#a8640f',gem:'#ff5470',glow:'#ffe08a'},
 legend:{b1:'#6a3cc8',b2:'#1d0e47',l1:'#8a58ea',l2:'#2d1768',band:'#ffcb52',gem:'#ffe08a',glow:'#d9b3ff'}
};
function boxSvg(t,open){
  const p=BXP[t]||BXP.wood,id='bx'+(++lgN),lid='M18 60Q18 26 60 26Q102 26 102 60Z';
  let ex='';
  if(t==='silver')ex=[[26,66],[94,66],[26,96],[94,96]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="1.8" fill="#fff" opacity=".8"/>`).join('');
  if(t==='gold')ex=`<path d="M46 28l5-9 5 6 4-8 4 8 5-6 5 9z" fill="${p.band}" stroke="#ffe08a" stroke-width="1"/>`;
  if(t==='legend')ex=`<path class="lg-tw" fill="#ffe08a" d="M60 70l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z"/>`+[[14,40,0],[106,46,.6],[22,100,1.1],[100,98,.3]].map(q=>lgStar(q[0],q[1],1.5,q[2],'#ffe08a')).join('');
  return `<svg viewBox="0 0 120 120" class="bxs${open?' open':''}"><defs>
<linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.b1}"/><stop offset="1" stop-color="${p.b2}"/></linearGradient>
<linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.l1}"/><stop offset="1" stop-color="${p.l2}"/></linearGradient>
<radialGradient id="${id}g"><stop offset="0" stop-color="${p.glow}" stop-opacity=".95"/><stop offset="1" stop-color="${p.glow}" stop-opacity="0"/></radialGradient>
<clipPath id="${id}c"><path d="${lid}"/></clipPath></defs>
<ellipse cx="60" cy="108" rx="40" ry="6" fill="rgba(0,0,0,.28)"/>
<ellipse class="bx-glow" cx="60" cy="56" rx="54" ry="40" fill="url(#${id}g)"/>
<g class="bx-body"><rect x="20" y="58" width="80" height="46" rx="7" fill="url(#${id}b)"/>
<path d="M22 74h76M22 89h76" stroke="rgba(0,0,0,.18)" stroke-width="1.2"/>
<rect x="31" y="58" width="9" height="46" fill="${p.band}" opacity=".9"/><rect x="80" y="58" width="9" height="46" fill="${p.band}" opacity=".9"/>
<rect x="52" y="62" width="16" height="20" rx="4" fill="${p.band}"/><circle cx="60" cy="70" r="3.4" fill="${p.gem}"/><path d="M60 72v6" stroke="${p.b2}" stroke-width="2" stroke-linecap="round"/></g>
<g class="bx-lid"><path d="${lid}" fill="url(#${id}l)"/>
<g clip-path="url(#${id}c)"><rect x="31" y="20" width="9" height="42" fill="${p.band}" opacity=".9"/><rect x="80" y="20" width="9" height="42" fill="${p.band}" opacity=".9"/><path d="M30 36Q60 22 90 36" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none"/></g>
<rect x="16" y="56" width="88" height="8" rx="3.5" fill="${p.band}"/>${ex}</g></svg>`;
}
function lgStar(x,y,s,d,c){return `<path class="lg-tw" style="animation-delay:${d}s;fill:${c}" transform="translate(${x} ${y}) scale(${s})" d="M0-3L.8-.8 3 0 .8.8 0 3-.8.8-3 0-.8-.8z"/>`}
const LGP={
 sun:{aura:'#ffd45e',d:'#b3620b',m:'#f0a41c',f:'#ffd96a',h:'#fff3bf',t1:'#5c3317',t2:'#b0723c',acc:'#ffe9a0'},
 aurora:{aura:'#6fffd2',d:'#2b2f9c',m:'#3fcfbd',f:'#8ffbe1',h:'#e6fff8',t1:'#241a4d',t2:'#7060c4',acc:'#ff9be8'},
 moon:{aura:'#9fc2ff',d:'#34509f',m:'#7aa0ee',f:'#c6dcff',h:'#ffffff',t1:'#2e3764',t2:'#7381b8',acc:'#ffffff'}
};
const LGB=[
 [[22,44,15],[78,44,15],[36,28,16],[64,28,16],[50,22,17],[30,55,12],[70,55,12],[50,50,16],[15,35,10],[85,35,10]],
 [[30,40,13],[70,40,13],[42,26,13],[58,26,13],[50,34,15],[24,51,10],[76,51,10],[40,51,12],[60,51,12],[50,15,11]],
 [[36,33,8],[64,33,8],[50,25,8],[28,46,6],[72,46,6],[44,44,7],[58,44,7],[50,11,6],[20,38,6],[80,38,6],[40,19,6],[60,19,6]]
];
function legendTree(kind,o={}){
  kind=String(kind).replace('leg_','');const P=LGP[kind]||LGP.sun,id='lg'+(++lgN),R=seedRand('legend'+kind);
  let s=`<defs><radialGradient id="${id}a"><stop offset="0" stop-color="${P.aura}" stop-opacity=".55"/><stop offset=".6" stop-color="${P.aura}" stop-opacity=".14"/><stop offset="1" stop-color="${P.aura}" stop-opacity="0"/></radialGradient>
<linearGradient id="${id}t" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${P.t1}"/><stop offset=".55" stop-color="${P.t2}"/><stop offset="1" stop-color="${P.t1}"/></linearGradient>
<linearGradient id="${id}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${kind==='aurora'?'#44f0cf':P.m}"/><stop offset="1" stop-color="${kind==='aurora'?'#a06bff':P.m}"/></linearGradient>
<linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#44f0cf"/><stop offset=".5" stop-color="#7d8cff"/><stop offset="1" stop-color="#ff9be8"/></linearGradient></defs>`;
  s+=`<circle class="lg-aura" cx="50" cy="42" r="50" fill="url(#${id}a)"/>`;
  if(kind==='sun'){let r='';for(let i=0;i<12;i++)r+=`<path d="M50 40L${(47).toFixed(1)} -8L53 -8Z" transform="rotate(${i*30} 50 40)"/>`;s+=`<g class="lg-spin" fill="${P.f}" opacity=".16">${r}</g>`}
  if(kind==='aurora')s+=[[14,6],[24,4],[33,5]].map((q,i)=>`<path class="lg-wave" style="animation-delay:-${i*1.4}s" d="M-6 ${q[0]}Q22 ${q[0]-12} 50 ${q[0]+2}T106 ${q[0]-2}" fill="none" stroke="url(#${id}r)" stroke-width="${q[1]+2}" stroke-linecap="round" opacity=".42"/>`).join('');
  if(kind==='moon'){s+=`<path d="M76 6A15 15 0 1 0 91 25A12 12 0 1 1 76 6Z" fill="#f4f8ff"/><circle cx="76" cy="18" r="22" fill="#cfe2ff" opacity=".13"/>`;for(let i=0;i<9;i++)s+=lgStar((6+R()*88).toFixed(1),(4+R()*34).toFixed(1),(.5+R()*.6).toFixed(2),(R()*2).toFixed(1),'#fff')}
  s+=`<ellipse cx="50" cy="93" rx="36" ry="5" fill="rgba(0,0,0,.18)"/><path d="M12 93Q50 76 88 93Z" fill="${kind==='sun'?'#4d3a22':kind==='aurora'?'#1d1a3f':'#222c52'}"/><path d="M12 93Q50 76 88 93" fill="none" stroke="${P.f}" stroke-opacity=".5" stroke-width="1"/>`;
  [[20,90],[30,88],[72,88],[82,90]].forEach((q,i)=>{s+=`<path d="M${q[0]} ${q[1]}q-2-5-3-7M${q[0]} ${q[1]}q1-6 3-8" stroke="${P.f}" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".85"/>`});
  [[22,89,2.2],[78,89,2.6]].forEach((q,i)=>{s+=`<path d="M${q[0]-q[2]} ${q[1]}a${q[2]} ${q[2]} 0 0 1 ${q[2]*2} 0z" fill="${P.acc}"/><rect x="${q[0]-.5}" y="${q[1]}" width="1" height="2.4" fill="${P.t2}"/>`});
  let g=`<path d="M41 92Q47 88 50 80Q53 88 59 92Q50 86 41 92Z" fill="url(#${id}t)"/><path d="M50 90C46 78 54 70 50 54" fill="none" stroke="url(#${id}t)" stroke-width="8" stroke-linecap="round"/>`;
  g+=`<path d="M44 91Q34 90 27 94M56 91Q66 90 73 94M46 91Q42 95 36 96M54 91Q58 95 64 96" fill="none" stroke="${P.t1}" stroke-width="2.4" stroke-linecap="round"/>`;
  g+=`<path d="M50 62Q38 58 27 49M50 60Q62 56 73 47M50 54Q45 44 38 36M50 54Q56 44 63 36" fill="none" stroke="url(#${id}t)" stroke-width="3.2" stroke-linecap="round"/>`;
  if(kind==='aurora')g+=`<path d="M50 88C47 78 53 70 50 56" fill="none" stroke="#7dffe1" stroke-width="1" opacity=".8" class="lg-tw"/>`;
  const fills=[P.d,kind==='aurora'?`url(#${id}m)`:P.m,P.f];
  LGB.forEach((L,li)=>{L.forEach(b=>{g+=`<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="${fills[li]}"${li===2?' opacity=".92"':''}/>`})});
  for(let i=0;i<46;i++){const b=LGB[1+Math.floor(R()*2)][Math.floor(R()*10)],a=R()*6.283,x=b[0]+Math.cos(a)*b[2]*.95,y=b[1]+Math.sin(a)*b[2]*.9;
    g+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="2.4" ry="1.2" transform="rotate(${(a*57.3+90).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${i%3?P.h:P.f}" opacity=".85"/>`}
  [[44,28,5],[58,22,4],[34,40,4],[66,38,4.5]].forEach(b=>{g+=`<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="${P.h}" opacity=".35"/>`});
  if(kind==='sun'){[[28,52,0],[72,50,.4],[39,62,.8],[61,61,1.2]].forEach(q=>{g+=`<path d="M${q[0]} ${q[1]-4}v6" stroke="${P.t1}" stroke-width=".7"/><g class="lg-tw" style="animation-delay:${q[2]}s"><circle cx="${q[0]}" cy="${q[1]+4.5}" r="4.5" fill="${P.aura}" opacity=".3"/><rect x="${q[0]-2}" y="${q[1]+2}" width="4" height="5.4" rx="1.4" fill="#ffb02e" stroke="${P.t1}" stroke-width=".5"/></g>`})}
  if(kind==='aurora'){for(let i=0;i<12;i++){const b=LGB[2][Math.floor(R()*12)],a=R()*6.283;g+=`<circle class="lg-tw" style="animation-delay:${(R()*2).toFixed(1)}s" cx="${(b[0]+Math.cos(a)*b[2]*.7).toFixed(1)}" cy="${(b[1]+Math.sin(a)*b[2]*.7).toFixed(1)}" r="1.7" fill="${P.acc}"/>`}}
  if(kind==='moon'){[[30,52,0],[70,50,.6],[42,60,1.1],[58,59,.3]].forEach(q=>{g+=`<path d="M${q[0]} ${q[1]-3}v5" stroke="#fff" stroke-opacity=".6" stroke-width=".6"/><path class="lg-tw" style="animation-delay:${q[2]}s" fill="#fff2b8" transform="translate(${q[0]} ${q[1]+4.5}) scale(1.5)" d="M0-2.4L.7-.8 2.4-.7 1.1.4 1.5 2 0 1.1-1.5 2-1.1.4-2.4-.7-.7-.8z"/>`})}
  s+=`<g class="swg"${o.sway?` style="animation-delay:-${((Date.now()/1000)%3.6).toFixed(2)}s"`:''}>${g}</g>`;
  if(kind==='moon')for(let i=0;i<6;i++)s+=`<circle class="lg-float" style="animation-delay:-${(i*.9).toFixed(1)}s" cx="${(14+R()*72).toFixed(1)}" cy="${(40+R()*40).toFixed(1)}" r="1.1" fill="#fff6b0"/>`;
  const pc=kind==='sun'?['#ffd45e','#ffe9a0']:kind==='aurora'?['#ff9be8','#8ffbe1']:['#ffffff','#cfe2ff'];
  for(let i=0;i<7;i++)s+=`<ellipse class="lg-fall" style="animation-delay:-${(i*.8).toFixed(1)}s;animation-duration:${(4.5+R()*2).toFixed(1)}s" cx="${(18+R()*64).toFixed(1)}" cy="${(40+R()*14).toFixed(1)}" rx="1.4" ry=".8" fill="${pc[i%2]}"/>`;
  [[10,24,2,0],[90,18,2.2,.5],[8,60,1.6,1],[93,56,1.8,1.4],[50,3,2.2,.8],[26,10,1.4,.3],[74,10,1.5,1.1]].forEach(q=>{s+=lgStar(q[0],q[1],q[2],q[3],P.acc)});
  return `<svg viewBox="0 0 100 100" class="tree lgt lg-${kind}${o.sway?' sw':''}">${s}</svg>`;
}
const RWE={
 ember:`<g fill="#ffb26b">${[[24,50,0],[76,44,.6],[34,24,1.2],[66,22,1.8]].map(q=>`<circle class="lg-rise" style="animation-delay:${q[2]}s" cx="${q[0]}" cy="${q[1]}" r="1.4"/>`).join('')}</g>`,
 frost:[[16,30,0],[84,26,.5],[12,60,1],[88,58,1.5]].map(q=>`<g class="lg-tw" style="animation-delay:${q[2]}s" stroke="#e8f8ff" stroke-width=".9" stroke-linecap="round"><path d="M${q[0]-3} ${q[1]}h6M${q[0]} ${q[1]-3}v6M${q[0]-2} ${q[1]-2}l4 4M${q[0]+2} ${q[1]-2}l-4 4"/></g>`).join(''),
 amethyst:`<path d="M14 92l4-12 4 12zM80 92l3-9 4 9zM22 92l3-7 3 7z" fill="#c9a8ff" stroke="#8a5fe0" stroke-width=".6"/>`,
 ruby:`<g fill="#ff4d6d">${[[34,40],[66,36],[50,28],[42,52],[60,50]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="2.2"/>`).join('')}</g>`,
 jade:`<path d="M20 90q-2-8 2-14M80 90q2-8-2-14" stroke="#7bf0c0" stroke-width="1.4" fill="none" stroke-linecap="round" class="lg-tw"/>`,
 midnight:[[18,22,0],[84,30,.7],[30,10,1.2],[72,12,.3]].map(q=>lgStar(q[0],q[1],1.3,q[2],'#cfe0ff')).join('')
};
function rareSvg(kind,o={}){
  const R=RARE[kind]||RARE.gold,id='rr'+(++lgN);
  let svg=plantOak(1,R[1],{sun:false,bloom:true,sway:o.sway});
  const epic=RW_TR[kind]==='e';
  const aura=`<defs><radialGradient id="${id}"><stop offset="0" stop-color="${R[1]}" stop-opacity="${epic?.5:.32}"/><stop offset="1" stop-color="${R[1]}" stop-opacity="0"/></radialGradient></defs><circle class="lg-aura" cx="50" cy="48" r="${epic?48:42}" fill="url(#${id})"/>`;
  const sp=[[14,28,0],[86,22,.6],[10,58,1.1]].concat(epic?[[90,56,1.5],[50,4,.9]]:[]).map(q=>lgStar(q[0],q[1],1.4,q[2],R[1])).join('');
  svg=svg.replace(/^(<svg[^>]*>)/,'$1'+aura).replace(/<\/svg>$/,(RWE[kind]||'')+sp+'</svg>');
  return svg;
}
const G0='<ellipse cx="50" cy="92" rx="30" ry="5" fill="rgba(128,128,128,.16)"/>';
const DECO_SVG={
 lantern:()=>G0+`<rect x="38" y="84" width="24" height="7" rx="2" fill="#8e969e"/><rect x="45" y="46" width="10" height="38" fill="#a6aeb6"/><rect x="36" y="30" width="28" height="18" rx="2" fill="#7c848c"/><rect x="41" y="34" width="18" height="10" rx="1.5" fill="#ffd66b"/><circle cx="50" cy="39" r="14" fill="#ffd66b" opacity=".22" class="lg-aura"/><path d="M32 30l18-14 18 14z" fill="#656d75"/><circle cx="50" cy="14" r="3" fill="#8e969e"/>`,
 mushroom:()=>G0+`<rect x="42" y="62" width="10" height="26" rx="4" fill="#f3e7d3"/><path d="M26 64Q26 38 47 38Q68 38 68 64Z" fill="#e0505a"/><circle cx="38" cy="52" r="4" fill="#fff"/><circle cx="54" cy="46" r="3.4" fill="#fff"/><circle cx="58" cy="58" r="2.6" fill="#fff"/><rect x="66" y="76" width="6" height="14" rx="3" fill="#f3e7d3"/><path d="M60 78Q60 66 69 66Q78 66 78 78Z" fill="#f0a54a"/><circle cx="66" cy="73" r="1.6" fill="#fff"/>`,
 birdhouse:()=>G0+`<rect x="47" y="56" width="6" height="34" fill="#8a6a4a"/><rect x="30" y="34" width="40" height="30" rx="3" fill="#d9a766"/><path d="M24 36L50 14l26 22z" fill="#b5533c"/><circle cx="50" cy="48" r="6" fill="#4b3322"/><rect x="42" y="62" width="16" height="3" fill="#8a6a4a"/><g class="lg-float"><ellipse cx="74" cy="22" rx="5" ry="3.4" fill="#4da3ff"/><circle cx="79" cy="20" r="2.6" fill="#4da3ff"/><path d="M82 20l4 1-4 1z" fill="#ffb02e"/></g>`,
 bench:()=>G0+`<rect x="20" y="52" width="60" height="7" rx="2" fill="#b8814f"/><rect x="20" y="38" width="60" height="6" rx="2" fill="#a06f40"/><rect x="24" y="44" width="4" height="10" fill="#7a4f2a"/><rect x="72" y="44" width="4" height="10" fill="#7a4f2a"/><rect x="24" y="59" width="5" height="28" fill="#6a4423"/><rect x="71" y="59" width="5" height="28" fill="#6a4423"/><circle cx="84" cy="86" r="3" fill="#f06a8a"/><circle cx="16" cy="88" r="2.6" fill="#ffd66b"/>`,
 butterflies:()=>G0+`<path d="M30 90v-14M50 90v-20M70 90v-12" stroke="#6fae6a" stroke-width="2"/><circle cx="30" cy="74" r="4" fill="#f06a8a"/><circle cx="50" cy="66" r="4.6" fill="#ffd66b"/><circle cx="70" cy="74" r="4" fill="#a98bff"/><g class="lg-float"><ellipse cx="36" cy="38" rx="9" ry="6" transform="rotate(-24 36 38)" fill="#5cb4ff"/><ellipse cx="46" cy="38" rx="9" ry="6" transform="rotate(24 46 38)" fill="#7dd0ff"/><rect x="40" y="32" width="2" height="14" rx="1" fill="#2c3e50"/></g><g class="lg-float" style="animation-delay:-1.2s"><ellipse cx="66" cy="22" rx="7" ry="4.6" transform="rotate(-24 66 22)" fill="#ff9b5c"/><ellipse cx="74" cy="22" rx="7" ry="4.6" transform="rotate(24 74 22)" fill="#ffc07a"/><rect x="69" y="17" width="2" height="11" rx="1" fill="#2c3e50"/></g>`,
 fountain:()=>G0+`<ellipse cx="50" cy="84" rx="30" ry="8" fill="#9aa5b1"/><ellipse cx="50" cy="82" rx="26" ry="6" fill="#6ec6f5"/><rect x="46" y="52" width="8" height="30" fill="#b3bcc6"/><ellipse cx="50" cy="52" rx="14" ry="4" fill="#9aa5b1"/><path d="M50 50Q36 30 28 52M50 50Q64 30 72 52M50 50V26" stroke="#8fdcff" stroke-width="2.4" fill="none" stroke-linecap="round" class="lg-tw"/><circle cx="50" cy="24" r="2.4" fill="#bfeaff"/><circle cx="30" cy="58" r="1.8" fill="#bfeaff"/><circle cx="70" cy="58" r="1.8" fill="#bfeaff"/>`,
 cat:()=>G0+`<path d="M66 86Q86 84 82 62Q80 54 74 58" stroke="#f0a24a" stroke-width="6" fill="none" stroke-linecap="round" class="lg-tail"/><ellipse cx="46" cy="72" rx="20" ry="18" fill="#f0a24a"/><circle cx="46" cy="46" r="15" fill="#f0a24a"/><path d="M32 40l2-16 12 8zM60 40l-2-16-12 8z" fill="#f0a24a"/><path d="M35 34l.8-6 5 3zM57 34l-.8-6-5 3z" fill="#f6b3b3"/><ellipse cx="40" cy="46" rx="2.4" ry="3.2" fill="#2c3e50"/><ellipse cx="52" cy="46" rx="2.4" ry="3.2" fill="#2c3e50"/><circle cx="40.8" cy="44.8" r=".8" fill="#fff"/><circle cx="52.8" cy="44.8" r=".8" fill="#fff"/><path d="M46 51l-2 2h4z" fill="#d9707a"/><path d="M30 50l-8-2M30 53l-8 2M62 50l8-2M62 53l8 2" stroke="#fff" stroke-width=".8"/><path d="M34 62q4 3 8 0M44 58v10M52 58v10" stroke="#d98a30" stroke-width="1.6" fill="none"/><ellipse cx="38" cy="88" rx="7" ry="3.6" fill="#f6b565"/><ellipse cx="54" cy="88" rx="7" ry="3.6" fill="#f6b565"/>`,
 crystal:()=>G0+`<circle cx="50" cy="60" r="30" fill="#7ff0ff" opacity=".16" class="lg-aura"/><path d="M50 90L36 62 50 18 64 62Z" fill="#6fe3f5"/><path d="M50 90L50 18 64 62Z" fill="#9ff6ff"/><path d="M34 90L22 68 32 44 44 68Z" fill="#c69bff"/><path d="M72 90L62 72 70 52 82 72Z" fill="#ff9be8"/>${lgStar(30,30,1.6,0,'#fff')}${lgStar(76,40,1.4,.8,'#fff')}`,
 windmill:()=>G0+`<path d="M38 90L44 40H56L62 90Z" fill="#e9d9bd"/><path d="M44 40L50 28 56 40Z" fill="#b5533c"/><rect x="46" y="72" width="8" height="18" rx="4" fill="#7a4f2a"/><rect x="47" y="54" width="6" height="8" rx="1" fill="#5cb4ff"/><g class="lg-spin2"><rect x="48.6" y="4" width="2.8" height="24" fill="#8a6a4a"/><rect x="48.6" y="28" width="2.8" height="24" fill="#8a6a4a" transform="translate(0 0)"/><rect x="26" y="26.6" width="24" height="2.8" fill="#8a6a4a"/><rect x="50" y="26.6" width="24" height="2.8" fill="#8a6a4a"/><path d="M52 6h10v10H52zM52 40h-10v10h10zM28 14v10h10zM72 30v10H62z" fill="#fff" opacity=".9"/></g><circle cx="50" cy="28" r="3.4" fill="#6a4423"/>`,
 star:()=>G0+`<circle cx="50" cy="62" r="28" fill="#ffd45e" opacity=".2" class="lg-aura"/><path d="M50 36l7 14 15 2-11 11 3 15-14-8-14 8 3-15-11-11 15-2z" fill="#ffd45e" stroke="#ffb02e" stroke-width="1.4" stroke-linejoin="round"/><path d="M14 18Q30 28 40 44" stroke="#ffe9a0" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>${lgStar(24,66,1.4,0,'#fff2b8')}${lgStar(78,50,1.8,.7,'#fff2b8')}${lgStar(72,84,1.2,1.2,'#fff2b8')}`,
 rainbow:()=>G0+`${['#ff6b6b','#ffa94d','#ffe066','#69db7c','#4dabf7','#9775fa'].map((c,i)=>`<path d="M${12+i*4} 84A${38-i*4} ${38-i*4} 0 0 1 ${88-i*4} 84" fill="none" stroke="${c}" stroke-width="4.2"/>`).join('')}<g fill="#fff"><ellipse cx="18" cy="84" rx="12" ry="6"/><ellipse cx="26" cy="80" rx="8" ry="5.4"/><ellipse cx="82" cy="84" rx="12" ry="6"/><ellipse cx="74" cy="80" rx="8" ry="5.4"/></g>${lgStar(50,20,1.6,0,'#fff2b8')}`,
 chest:()=>G0+`<circle cx="50" cy="60" r="34" fill="#ffd45e" opacity=".22" class="lg-aura"/><rect x="22" y="62" width="56" height="28" rx="5" fill="#8a4f27"/><rect x="22" y="62" width="56" height="7" fill="#d9b25a"/><rect x="31" y="62" width="6" height="28" fill="#d9b25a"/><rect x="63" y="62" width="6" height="28" fill="#d9b25a"/><path d="M22 62Q22 42 36 36L64 36Q78 42 78 62Z" fill="#a8663a" transform="rotate(-18 24 60)"/><path d="M26 62Q40 40 50 56Q60 38 74 62Z" fill="#ffd45e"/><circle cx="38" cy="56" r="4" fill="#ffe08a"/><circle cx="52" cy="52" r="4.4" fill="#ffd45e"/><circle cx="64" cy="57" r="3.8" fill="#ffe08a"/><rect x="46" y="70" width="8" height="10" rx="2" fill="#ffcb52"/>${lgStar(30,38,1.6,0,'#fff')}${lgStar(74,34,1.8,.6,'#fff')}${lgStar(50,24,1.4,1.1,'#fff')}`
};
const deSvg=(id,sway)=>`<svg viewBox="0 0 100 100" class="tree deco">${DECO_SVG[id]?DECO_SVG[id]():''}</svg>`;

/* ====================== REWARDS: data + logic ====================== */
Object.assign(ICO,{
 coin:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.500"/><path d="M12 9.500v5"/>',
 lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 quote:'<path d="M10 7H6v5h3c0 2-1 3-3 3M18 7h-4v5h3c0 2-1 3-3 3"/>',
 trophy:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v4M8 21h8M10 18h4"/>'
});
Object.assign(RARE,{jade:['درخت یشمی','#4fd6a0'],midnight:['درخت نیمه‌شب','#6f86ff'],ember:['درخت آتشین','#ff7a45'],frost:['درخت یخبندان','#9fe3ff'],amethyst:['درخت آمیتیست','#b58cff'],ruby:['درخت یاقوتی','#e5546b'],
 leg_sun:['درخت هزارنور','#ffd45e'],leg_aurora:['درخت شفق','#6fffd2'],leg_moon:['درخت ماه‌گرفته','#9fc2ff']});
const RW_R=[['معمولی','#9fb0bf'],['کمیاب','#5cb4ff'],['حماسی','#b685ff'],['افسانه‌ای','#ffcb52']];
const RW_TR={silver:'r',sakura:'r',jade:'r',midnight:'r',gold:'e',crystal:'e',ember:'e',frost:'e',amethyst:'e',ruby:'e'};
const RW_TREEL=Object.keys(RW_TR).map(k=>({k,r:RW_TR[k]==='e'?2:1}));
const RW_LEGL=[{k:'leg_sun',n:'درخت هزارنور',c:'#ffd45e',d:'تاجی از طلای زنده، فانوس‌های آویزان و گلبرگ‌های زرین'},{k:'leg_aurora',n:'درخت شفق',c:'#6fffd2',d:'تاجی از رنگ‌های شفق قطبی با روبان‌های نور'},{k:'leg_moon',n:'درخت ماه‌گرفته',c:'#9fc2ff',d:'زیر نور ماه، با ستاره‌های آویزان و کرم‌های شب‌تاب'}];
const PITY_MAX=60;
const BOXES={
 wood:{n:'جعبه چوبی',c:'#c98b52',w:[72,24,3.6,.4],mins:[0],pp:1,price:90,sub:'یک جایزه'},
 silver:{n:'جعبه نقره‌ای',c:'#b8c6d4',w:[38,42,16,4],mins:[0],pp:2,price:260,sub:'یک جایزه • شانس بهتر'},
 gold:{n:'جعبه طلایی',c:'#f3b93f',w:[10,40,38,12],mins:[0,1],pp:4,price:700,sub:'دو جایزه • حداقل یکی کمیاب'},
 legend:{n:'صندوق افسانه‌ای',c:'#b685ff',w:[0,18,50,32],mins:[2,1,1],pp:3,price:2400,sub:'سه جایزه • حماسی تضمینی'}
};
const BOX_ORDER=['wood','silver','gold','legend'];
const QT=[
['امروز لازم نیست عالی باشی؛ فقط لازمه شروع کنی.','هر صفحه‌ای که می‌خونی، یه پله از نردبون آینده‌ته.','ذهن تو مثل ماهیچه‌ست؛ با تمرین قوی می‌شه، نه با نگرانی.','یه جلسه‌ی کوتاه، بهتر از هزار نیتِ بلنده.','خسته شدی؟ استراحت کن، تسلیم نشو.','کار امروزت، تشکر فردای توئه.','سخت بودنش یعنی داری رشد می‌کنی.','قدم‌های کوچیک هم تو مسیر درست، به مقصد می‌رسن.','تمرکز یه هدیه‌ست که فقط به خودت می‌دی.','اشتباه یعنی دارم یاد می‌گیرم، نه اینکه نمی‌تونم.','همین که الان نشستی سر درس، نصف راه رو رفتی.','دانه‌ای که امروز بکاری، فصل امتحان میوه می‌ده.','با خودت مهربون باش؛ ولی قولت رو فراموش نکن.','یه نفس عمیق، یه صفحه‌ی دیگه.','پیشرفت یعنی دیروزت رو یه ذره جا بذاری.','برنامه‌ریزی کن، بعد به برنامه اعتماد کن.','هیچ‌کس یک‌شبه استاد نشده؛ همه یه روزی اول راه بودن.','مغزت وقتی استراحت می‌کنه هم داره یاد می‌گیره.','سؤال‌های سخت، مغز رو جوون نگه می‌دارن.','اگه نمی‌دونی از کجا شروع کنی، از ساده‌ترین بخش شروع کن.','تکرار، پنهان‌ترین رازِ یادگیریه.','کمی بیشتر از دیروز؛ همین کافیه.','لبخند بزن؛ داری یه آدم قوی‌تر می‌سازی.','امروز رو به فردا نسپار؛ فردا خودش کار خودش رو داره.'],
['کوه رو با یه قدم شروع می‌کنن، نه با نگاه کردن بهش.','صبر، آروم‌ترین شکلِ قدرته.','چراغِ علم رو روشن کن؛ تاریکی خودش کنار می‌ره.','آدم‌های بزرگ هم روزهایی نخواستن؛ ولی رفتن.','جلسه‌ی امروزت رو به خودِ ده سال بعدت هدیه بده.','استعداد دروازه‌ست؛ تلاش، راهه.','سکوتِ یه اتاقِ درس، پر از صدای آینده‌ست.','هر «نمی‌تونم» رو با «هنوز» عوض کن.','تو برای رکورد دیگران نمی‌خونی؛ برای نسخه‌ی بهتر خودت می‌خونی.','وقتی کار سخت می‌شه، یعنی از جای قبلی‌ت رد شدی.','آرامش همون‌جاست که سه دقیقه‌ی اول رو تحمل کنی.','کتاب‌ها دری‌ان که فقط با خوندن باز می‌شن.','با هر مرور، ریشه‌های دانستنت عمیق‌تر می‌شه.','سخت‌ترین قدم، پا گذاشتن به اتاقِ درسه؛ بعدش راه خودش باز می‌شه.','ستاره‌ها رو با بلند پرواز کردن نمی‌گیرن؛ با ادامه دادن می‌گیرن.','زمان نمی‌ایسته؛ ولی تو می‌تونی بهترین استفاده رو ازش بکنی.','هر شکستی یه نقشه‌ی دقیق‌تره برای دفعه‌ی بعد.','امروز یه قطره‌ای؛ ولی دریاها همین‌جوری ساخته شدن.','ذهنی که کشیده شد، دیگه به اندازه‌ی قبل برنمی‌گرده.','یادگیری یعنی تو رودخونه شنا کنی، نه اینکه کنارش وایستی.'],
['آینده‌ات رو همین ساعتی می‌سازی که الان داری می‌گذرونی.','کسی که هر روز یه کم می‌خونه، یه روز از همه جلوتره.','مرز میون «می‌خوام» و «می‌شم»، یه عادته به اسم پایداری.','فقط باید تا آخرین صفحه‌ی همین جلسه دووم بیاری؛ بعدش دوباره از نو.','ذهنِ آروم، بهترین کتابِ درسیه که داری.','اگه راهی که می‌ری سخته، مطمئن باش به جای بلندی می‌ره.','اراده یعنی وقتی هیچ‌کس نگاه نمی‌کنه هم بخونی.','یادگیری تنها سرمایه‌ایه که با خرج کردن بیشتر می‌شه.','ترس رو بذار کنار میز؛ مدادت رو بردار.','کسی که پشت میز کار می‌کنه، داره به آینده نامه می‌نویسه.','قهرمان‌ها اونایی نیستن که نمی‌افتن؛ اونایی‌ان که پا می‌شن.','هر دقیقه‌ای که با تمرکز می‌خونی، یه خشت از قلعه‌ی آینده‌ته.','موفقیت یه روز بزرگ نیست؛ هزار روزِ معمولیِ پشت سر هم‌ه.','بلند شو، آب بخور، شروع کن. بقیه‌اش خودش میاد.'],
['ستاره‌ای که امشب می‌بینی، میلیون‌ها سال راه اومده تا برسه؛ تو هم می‌رسی، فقط ادامه بده.','تو درخت افسانه‌ای خودتی؛ هر روزِ تلاش، یه حلقه به تنه‌ات اضافه می‌کنه.','روزی به این ساعت‌ها نگاه می‌کنی و می‌گی: همین‌جا بود که همه‌چیز شروع شد.','دنیا به کسی تعظیم می‌کنه که حتی وقتی خسته‌ست، یه صفحه‌ی دیگه می‌خونه.','تو ذره‌ای از نور داری که فقط با کار کردن روشن می‌شه؛ امروز روشنش کن.','افسانه‌ها از همین جلسه‌های کوچیکِ بدون تماشاچی ساخته می‌شن.']
];
const QL=[];QT.forEach((a,ri)=>a.forEach((t,i)=>QL.push({id:'q'+ri+'_'+i,r:ri,t})));
const DECL=[{id:'lantern',n:'فانوس سنگی',r:0},{id:'mushroom',n:'قارچ جادویی',r:0},{id:'birdhouse',n:'لانه‌ی پرنده',r:0},{id:'bench',n:'نیمکت باغ',r:1},{id:'butterflies',n:'باغ پروانه‌ها',r:1},{id:'fountain',n:'چشمه‌ی کوچک',r:1},{id:'cat',n:'گربه‌ی باغ',r:2},{id:'crystal',n:'کریستال شب‌تاب',r:2},{id:'windmill',n:'آسیاب بادی',r:2},{id:'star',n:'ستاره‌ی افتاده',r:2},{id:'rainbow',n:'رنگین‌کمان',r:3},{id:'chest',n:'گنج طلایی',r:3}];
const THL=[{id:'ruby',n:'یاقوت',r:2},{id:'aurora',n:'شفق قطبی',r:2},{id:'goldnight',n:'نیمه‌شب طلایی',r:3}];
const TTL=[['تازه‌جوان',0],['کنجکاوِ باغ',0],['سحرخیزِ نو',0],['دوستدارِ کتاب',0],['شکارچی ساعت',1],['نگهبانِ شعله',1],['ستاره‌ی تمرکز',1],['باغبانِ پیگیر',1],['ذهنِ پولادین',2],['مسافرِ ماراتن',2],['پادشاهِ مرور',2],['استادِ آرامش',2],['افسانه‌ی درسینو',3],['فرمانروای جنگل',3]].map((x,i)=>({id:'t'+i,n:x[0],r:x[1]}));
const RW_G=[{coins:28,xp:12,quote:26,deco:8,title:8,boost:6,box:12},{coins:20,xp:10,quote:22,tree:14,deco:10,title:8,shield:6,box:10},{coins:14,xp:8,quote:20,tree:18,deco:12,theme:10,title:8,shield:4,box:6},{legtree:42,quote:22,theme:14,deco:8,title:10,coins:4}];
const RW_RNG=[[22,45],[60,120],[150,300],[500,800]],RW_XP=[[10,25],[30,60],[80,150],[250,400]];
const rwHas=(k,id)=>(S.rw[k]||[]).some(x=>(x&&x.id!==undefined?x.id:x)===id);
const rwBoxCount=()=>BOX_ORDER.reduce((n,t)=>n+(S.rw.box[t]||0),0);
const rwInt=([a,b])=>a+Math.floor(Math.random()*(b-a+1));
const rwTitleName=()=>{const t=TTL.find(x=>x.id===S.rw.title);return t&&rwHas('titles',t.id)?t.n:''};
let rwPend=[];
function rwOpts(g,ri){
  switch(g){
    case 'coins':return[{k:'coins',n:rwInt(RW_RNG[ri])}];
    case 'xp':return[{k:'xp',n:rwInt(RW_XP[ri])}];
    case 'quote':return QL.filter(q=>q.r===ri&&!rwHas('quotes',q.id)).map(q=>({k:'quote',q}));
    case 'tree':return RW_TREEL.filter(t=>t.r===ri).map(t=>({k:'tree',kind:t.k}));
    case 'legtree':return RW_LEGL.map(t=>({k:'tree',kind:t.k,leg:1}));
    case 'deco':return DECL.filter(d=>d.r===ri&&!rwHas('decos',d.id)).map(d=>({k:'deco',d}));
    case 'theme':return THL.filter(t=>t.r===ri&&!rwHas('themes',t.id)).map(t=>({k:'theme',t}));
    case 'title':return TTL.filter(t=>t.r===ri&&!rwHas('titles',t.id)).map(t=>({k:'title',t}));
    case 'boost':return[{k:'boost',n:ri===0?1:3}];
    case 'shield':return[{k:'shield'}];
    case 'box':return[{k:'box',t:['wood','wood','silver','gold'][ri],n:ri===1?2:1}];
  }return[]}
function rwRarity(bt,min,force){
  if(force)return 3;
  const w=BOXES[bt].w.map((x,i)=>i<min?0:x),T=w.reduce((a,b)=>a+b,0);let r=Math.random()*T;
  for(let i=0;i<4;i++){if(r<w[i])return i;r-=w[i]}return Math.max(min,0)}
function rwDrop(ri){
  const av=[];for(const[g,w]of Object.entries(RW_G[ri])){const o=rwOpts(g,ri);if(o.length)av.push([w,o])}
  let T=av.reduce((a,b)=>a+b[0],0),r=Math.random()*T,sel=av[0];
  for(const a of av){if(r<a[0]){sel=a;break}r-=a[0]}
  const it=sel[1][Math.floor(Math.random()*sel[1].length)];
  return rwApply(it,ri)}
function rwApply(it,ri){
  const rw=S.rw,now=Date.now(),res={r:ri,k:it.k};
  if(it.k==='coins'){rw.coins+=it.n;res.n=it.n}
  else if(it.k==='xp'){S.xp=(S.xp||0)+it.n;res.n=it.n}
  else if(it.k==='quote'){rw.quotes.push(it.q.id);res.q=it.q}
  else if(it.k==='tree'){const R=RARE[it.kind];S.rare.push({id:now+Math.random(),ts:now,kind:it.kind,name:R[0]});res.kind=it.kind;res.name=R[0];res.leg=!!it.leg}
  else if(it.k==='deco'){rw.decos.push({id:it.d.id,ts:now});res.d=it.d}
  else if(it.k==='theme'){rw.themes.push(it.t.id);res.t=it.t}
  else if(it.k==='title'){rw.titles.push(it.t.id);res.t=it.t}
  else if(it.k==='boost'){rw.boost+=it.n;res.n=it.n}
  else if(it.k==='shield'){rw.shield++}
  else if(it.k==='box'){rw.box[it.t]+=it.n;res.t=it.t;res.n=it.n}
  return res}
function rwGive(t,n,why){S.rw.box[t]=(S.rw.box[t]||0)+n;rwPend.push({box:t,n,why})}
function rwOpen(bt){
  const rw=S.rw;if(!(rw.box[bt]>0))return;
  const B=BOXES[bt];rw.box[bt]--;rw.opened++;
  const res=B.mins.map((m,i)=>rwDrop(rwRarity(bt,m,i===0&&rw.pity>=PITY_MAX)));
  if(res.some(x=>x.r===3))rw.pity=0;else rw.pity+=B.pp;
  rw.hist.unshift({ts:Date.now(),bt,items:res.map(x=>({r:x.r,n:rwName(x)}))});rw.hist=rw.hist.slice(0,24);
  rwCheckAch();save();rwShow(bt,res)}
const rwOpenBest=()=>{const t=[...BOX_ORDER].reverse().find(x=>S.rw.box[x]>0);if(t)rwOpen(t)};
function rwName(r){
  if(r.k==='coins')return fa(r.n)+' سکه';if(r.k==='xp')return fa(r.n)+' امتیاز';if(r.k==='quote')return 'جمله‌ی طلایی';
  if(r.k==='tree')return r.name;if(r.k==='deco')return r.d.n;if(r.k==='theme')return 'تم '+r.t.n;if(r.k==='title')return 'عنوان «'+r.t.n+'»';
  if(r.k==='boost')return 'تقویت سکه';if(r.k==='shield')return 'سپر پیوستگی';if(r.k==='box')return (r.n>1?fa(r.n)+' ':'')+BOXES[r.t].n;return ''}
function rwCheckAch(){ACH.forEach(x=>{if(!S.ach[x.id]&&x.f(agg())){S.ach[x.id]=Date.now();toastQ(`${ic(x.i,18)} دستاورد جدید: ${x.t}`)}})}
/* streak shield */
function rwShieldCheck(){
  const rw=S.rw;if(!rw.shield)return;const by={};S.logs.forEach(l=>{by[dayIdx(l.ts)]=1});const ok=d=>by[d]||rw.sd[d],t=dayIdx(Date.now());
  if(ok(t-1)||!ok(t-2)||!ok(t-3))return;
  rw.sd[t-1]=1;rw.shield--;save();setTimeout(()=>toast(`${ic('shield',18)} سپر پیوستگی استفاده شد؛ رشته‌ی روزهات نشکست`),1200)}
/* earning */
function rwAfterLog(rec,prevToday,lvl,newAch){
  const rw=S.rw,man=rec.kind==='manual',min=rec.sec/60,dk=todayKey(),d=rw.day[dk]=rw.day[dk]||{};
  let c=Math.floor(min/4);if(man)c=Math.floor(c/2);if(rec.mood>=4)c+=2;let dbl=false;
  if(c>0&&rw.boost>0&&!man){c*=2;rw.boost--;dbl=true}
  if(c>0){rw.coins+=c;rwPend.push({m:`${ic('coin',18)} +${fa(c)} سکه${dbl?' (تقویت ×۲)':''}`})}
  if(!man&&min>=15){
    let t=null;const rk=x=>BOX_ORDER.indexOf(x),best=x=>{if(!t||rk(x)>rk(t))t=x};
    if(!d.first){d.first=1;best('wood')}
    const r=Math.random(),pk=min>=90?'silver':min>=45?(r<.25?'silver':r<.9?'wood':null):min>=25?(r<.65?'wood':null):(r<.4?'wood':null);
    if(pk)best(pk);
    if(t)rwGive(t,1,'جلسه')}
  if(prevToday<S.goal*60&&A.todaySec>=S.goal*60&&!d.goal){d.goal=1;rw.coins+=20;rwGive('silver',1,'هدف روزانه')}
  const run=A.today-A.streak+1;[[3,'wood'],[7,'silver'],[14,'gold'],[21,'gold'],[30,'legend'],[50,'legend'],[100,'legend']].forEach(([n,t])=>{const k=n+'@'+run;if(A.streak>=n&&!rw.sm[k]){rw.sm[k]=1;rwGive(t,1,'پیوستگی '+n+' روزه')}});
  if(lvl)rwGive(lvl<=3?'wood':lvl<=6?'silver':'gold',1,'سطح تازه');
  (newAch||[]).forEach(()=>rwGive('silver',1,'دستاورد'));
}
function rwOnMission(pk,m){const rw=S.rw;rw.coins+=Math.max(3,Math.round(m.xp/3));rwGive(pk==='L'?(m.rare?'gold':'silver'):pk[0]==='w'?'silver':'wood',1,'ماموریت')}
function rwOnBonus(){rwGive('gold',1,'جایزه‌ی ویژه')}
function rwOnReview(n){const rw=S.rw;rw.coins+=Math.floor(n/5);rwPend.push({m:`${ic('coin',18)} +${fa(Math.floor(n/5))} سکه از مرور`});if(n>=10&&Math.random()<.4)rwGive('wood',1,'مرور')}
function rwOnTest(){S.rw.coins+=5;if(Math.random()<.5)rwGive('wood',1,'آزمون')}
function rwTake(){
  const out=[];let nb=0;rwPend.forEach(p=>{if(p.box)nb+=p.n;else out.push(p.m)});rwPend=[];
  if(nb)out.unshift({m:`${ic('gift',18)} ${fa(nb)} جعبه‌ی جدید گرفتی`,act:'باز کن',fn:rwOpenBest});
  return out}
function rwFlush(){rwTake().forEach(toastQ);save()}
function rwWelcome(){const rw=S.rw;if(rw.welcomed)return;rw.welcomed=true;rw.coins+=60;rw.box.wood+=2;save();setTimeout(()=>{toast(`${ic('gift',18)} هدیه‌ی خوش‌آمد: ۲ جعبه و ۶۰ سکه`,'باز کن',rwOpenBest);renderAll()},1600)}
function rwChips(){const n=rwBoxCount();return `<button class="c2" data-act="goto" data-v="prog" data-t="rewards" style="cursor:pointer">${ic('coin',16)}<b>${fa(S.rw.coins)}</b></button>`+(n?`<button class="c2" data-act="goto" data-v="prog" data-t="rewards" style="cursor:pointer;border-color:var(--a)">${ic('gift',16)}<b>${fa(n)}</b> جعبه</button>`:'')}
function rwMerge(a,b){
  a=a||{};b=b||{};const o=JSON.parse(JSON.stringify(a));if(!b||typeof b!=='object')return o;
  ['quotes','themes','titles'].forEach(k=>{o[k]=[...new Set([...(o[k]||[]),...(b[k]||[])])]});
  const dm=new Map((o.decos||[]).map(x=>[x.id,x]));(b.decos||[]).forEach(x=>{if(!dm.has(x.id))dm.set(x.id,x)});o.decos=[...dm.values()];
  o.box=o.box||{};BOX_ORDER.forEach(t=>{o.box[t]=Math.max(+o.box[t]||0,+(b.box||{})[t]||0)});
  ['coins','pity','opened','boost','shield'].forEach(k=>{o[k]=Math.max(+o[k]||0,+b[k]||0)});
  ['sd','sm','day'].forEach(k=>{o[k]=Object.assign({},b[k]||{},o[k]||{})});o.welcomed=o.welcomed||b.welcomed;if(!o.title&&b.title)o.title=b.title;return o}

/* ====================== REWARDS: UI ====================== */
let rwTab='boxes',rwBusy=false,rwRes=[],rwIdx=0,rwBt='wood';
const rwOwnTree=k=>S.rare.filter(x=>x.kind===k).length;
function rwQuoteHtml(q,lg){return `<div class="gq ${q.r>=3?'l':''}"><svg class="corner c1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 21V9a6 6 0 0 1 6-6h12"/><circle cx="9" cy="9" r="1.6" fill="currentColor"/></svg><svg class="corner c2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 21V9a6 6 0 0 1 6-6h12"/><circle cx="9" cy="9" r="1.6" fill="currentColor"/></svg><svg class="corner c3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 21V9a6 6 0 0 1 6-6h12"/><circle cx="9" cy="9" r="1.6" fill="currentColor"/></svg><svg class="corner c4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 21V9a6 6 0 0 1 6-6h12"/><circle cx="9" cy="9" r="1.6" fill="currentColor"/></svg><span class="qm">“</span><div class="qt">${esc(q.t)}</div><div class="qs">✦ جمله‌ی طلایی • ${RW_R[q.r][0]} ✦</div></div>`}
function rwDisp(r){
  const sz=(s,c)=>`<div class="art ${c||''}">${s}</div>`;
  if(r.k==='quote')return{html:rwQuoteHtml(r.q),title:'',sub:'به کتابخانه‌ی جمله‌هات اضافه شد'};
  if(r.k==='tree')return{html:sz(r.leg?legendTree(r.kind,{sway:true}):rareSvg(r.kind,{sway:true})),title:r.name,sub:r.leg?'درخت افسانه‌ای • به باغت اضافه شد':'درخت ویژه • به باغت اضافه شد'};
  if(r.k==='deco')return{html:sz(deSvg(r.d.id)),title:r.d.n,sub:'تزئین تازه برای باغت'};
  if(r.k==='theme'){const T=THEMES.find(x=>x.id===r.t.id);return{html:`<div class="themeprev">${T.c.map(c=>`<i style="background:${c}"></i>`).join('')}</div>`,title:'تم '+r.t.n,sub:'از تنظیمات یا همین‌جا فعالش کن'}}
  if(r.k==='title')return{html:`<div class="rbig" style="font-size:34px;padding:34px 0">${esc(r.t.n)}</div>`,title:'عنوان تازه',sub:'کنار اسمت توی صفحه‌ی اول نشون داده می‌شه'};
  if(r.k==='coins')return{html:`<div class="rbig">+${fa(r.n)}</div>`,title:'سکه',sub:'برای خرید جعبه از فروشگاه'};
  if(r.k==='xp')return{html:`<div class="rbig">+${fa(r.n)}</div>`,title:'امتیاز',sub:'به سطح تو اضافه شد'};
  if(r.k==='boost')return{html:sz(`<svg viewBox="0 0 24 24" fill="none" stroke="#ffcb52" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" style="width:100%;height:100%;padding:24px">${ICO.bolt}</svg>`,'sm'),title:'تقویت سکه ×۲',sub:`برای ${fa(r.n)} جلسه‌ی بعدی سکه دو برابر می‌شه`};
  if(r.k==='shield')return{html:sz(`<svg viewBox="0 0 24 24" fill="none" stroke="#5cb4ff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" style="width:100%;height:100%;padding:24px">${ICO.shield}</svg>`,'sm'),title:'سپر پیوستگی',sub:'یک روز نخوندن، رشته‌ی روزهات رو نمی‌شکنه'};
  if(r.k==='box')return{html:sz(boxSvg(r.t),'sm'),title:(r.n>1?fa(r.n)+' ':'')+BOXES[r.t].n,sub:'یه جعبه‌ی دیگه توی انبارته'};
  return{html:'',title:'',sub:''}}
function rwEl(){let e=$('#rwo');if(!e){e=document.createElement('div');e.id='rwo';e.setAttribute('aria-hidden','true');document.body.appendChild(e)}return e}
function rwChime(ri){if(!S.set.sound)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const ns=[[523,659],[523,659,784],[523,659,784,1046],[523,659,784,1046,1318,1568]][ri||0];
  ns.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;o.connect(g);g.connect(ac.destination);const t=ac.currentTime+i*.1;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.18,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+.45);o.start(t);o.stop(t+.5)})}catch(e){}}
function rwSparks(n){const e=$('#rwo');if(!e)return;for(let i=0;i<n;i++){const s=document.createElement('i');s.className='spark';const a=Math.random()*6.283,d=80+Math.random()*(Math.min(innerWidth,innerHeight)*.5);s.style.left='50%';s.style.top='44%';s.style.setProperty('--dx',Math.cos(a)*d+'px');s.style.setProperty('--dy',Math.sin(a)*d+'px');s.style.animationDelay=Math.random()*.2+'s';e.appendChild(s);setTimeout(()=>s.remove(),1700)}}
function rwShow(bt,res){
  const e=rwEl();rwBusy=true;rwRes=res;rwIdx=0;rwBt=bt;e.style.setProperty('--rc',BOXES[bt].c);e.classList.remove('rev');
  e.innerHTML=`<button class="rx" data-act="rw-close" aria-label="بستن">${ic('x',20)}</button><div class="rays"></div><div class="rname">${BOXES[bt].n}</div><div class="bxbig" id="rw-bx">${boxSvg(bt)}</div><div class="rhint" id="rw-hint">روی جعبه بزن تا باز بشه</div>`;
  e.classList.add('on');e.setAttribute('aria-hidden','false');document.body.classList.add('noscroll');
  $('#rw-bx').onclick=rwBurst}
function rwBurst(){
  const bx=$('#rw-bx');if(!bx||bx.dataset.d)return;bx.dataset.d=1;$('#rw-hint').style.visibility='hidden';bx.classList.add('shake');
  if(S.set.vibrate&&navigator.vibrate)navigator.vibrate([40,60,40,60,90]);
  setTimeout(()=>{const sv=bx.querySelector('svg');if(sv)sv.classList.add('open');rwSparks(18)},780);
  setTimeout(()=>rwReveal(0),1300)}
function rwReveal(i){
  const e=$('#rwo');if(!e)return;const r=rwRes[i],bt=rwBt,last=i===rwRes.length-1,more=S.rw.box[bt]||0,col=RW_R[r.r][1],D=rwDisp(r);
  e.style.setProperty('--rc',col);e.classList.add('rev');rwIdx=i;
  let act='';
  if(r.k==='theme')act=`<button class="btn" data-act="rw-theme" data-id="${r.t.id}">فعال کن</button>`;
  else if(r.k==='title')act=`<button class="btn" data-act="rw-title" data-id="${r.t.id}">استفاده کن</button>`;
  else if(r.k==='tree'||r.k==='deco')act=`<button class="btn" data-act="rw-garden">ببین توی باغ</button>`;
  let btns;
  if(!last)btns=`<button class="btn" data-act="rw-next">بعدی</button>`;
  else btns=`<button class="btn ghost" data-act="rw-close">بستن</button>`+(act||(more?`<button class="btn" data-act="rw-again" data-t="${bt}">یکی دیگه (${fa(more)})</button>`:''));
  const dots=rwRes.length>1?`<div class="rdots">${rwRes.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</div>`:'';
  e.innerHTML=`<button class="rx" data-act="rw-close" aria-label="بستن">${ic('x',20)}</button>${dots}<div class="rays"></div><div class="rcard"><span class="rbadge">${RW_R[r.r][0]}</span>${D.html}${D.title?`<h2>${esc(D.title)}</h2>`:''}<p>${D.sub}</p></div><div class="rbtns">${btns}</div>`;
  rwSparks(8+r.r*14);rwChime(r.r);if(r.r>=2)confetti();if(S.set.vibrate&&navigator.vibrate)navigator.vibrate(r.r>=3?[60,40,60,40,160]:30)}
function rwClose(){const e=$('#rwo');if(e){e.classList.remove('on','rev');e.setAttribute('aria-hidden','true');e.innerHTML=''}document.body.classList.remove('noscroll');rwBusy=false;renderAll()}
ACT['rw-open']=a=>{if(!rwBusy)rwOpen(a.dataset.t)};
ACT['rw-close']=rwClose;
ACT['rw-next']=()=>rwReveal(rwIdx+1);
ACT['rw-again']=a=>{const t=a.dataset.t;rwClose();setTimeout(()=>rwOpen(t),150)};
ACT['rw-garden']=()=>{rwClose();progTab='garden';go('prog')};
ACT['rw-theme']=a=>{S.theme=a.dataset.id;save();applyTheme();toast(`${ic('check',18)} تم فعال شد`)};
ACT['rw-title']=a=>{S.rw.title=a.dataset.id;save();renderHome();toast(`${ic('check',18)} عنوان فعال شد`)};
ACT['rw-tab']=a=>{rwTab=a.dataset.k;renderProg()};
ACT['rw-equip-title']=a=>{S.rw.title=S.rw.title===a.dataset.id?'':a.dataset.id;save();renderAll()};
ACT['rw-buy']=a=>{
  const id=a.dataset.id,rw=S.rw,pr=id==='shield'?300:id==='boost'?150:BOXES[id].price;
  if(rw.coins<pr){toast('سکه‌ات کافی نیست');return}
  rw.coins-=pr;if(id==='shield'){rw.shield++;toast(`${ic('shield',18)} سپر پیوستگی خریده شد`)}else if(id==='boost'){rw.boost+=3;toast(`${ic('bolt',18)} سکه‌ی ۳ جلسه‌ی بعدی ×۲ می‌شه`)}else{rw.box[id]++;toast(`${ic('gift',18)} ${BOXES[id].n} خریده شد`,'باز کن',()=>rwOpen(id))}
  save();renderAll()};
ACT['rw-view']=a=>{
  const g=a.dataset.g,id=a.dataset.id;let h='';
  if(g==='tree'){const own=rwOwnTree(id),R=RARE[id],leg=id.startsWith('leg_'),L=RW_LEGL.find(x=>x.k===id),ri=leg?3:RW_TR[id]==='e'?2:1;
    h=`<div class="bigplant" style="width:200px;height:200px;${own?'':'filter:brightness(0) opacity(.3)'}">${leg?legendTree(id,{sway:true}):rareSvg(id,{sway:true})}</div><h2>${own?R[0]:'؟؟؟'}</h2><p class="s"><span class="rtag" style="--rc:${RW_R[ri][1]}">${RW_R[ri][0]}</span><br>${own?(L?L.d:'درخت ویژه‌ی باغ تو')+(own>1?` • ${fa(own)} عدد داری`:''):(leg?'فقط از جعبه‌ها به دست میاد؛ هر چه جعبه‌ی بهتر، شانس بیشتر.':'از جعبه‌ها یا ماموریت‌های بلندمدت به دست میاد.')}</p>`}
  else if(g==='deco'){const d=DECL.find(x=>x.id===id),own=rwHas('decos',id);h=`<div class="bigplant" style="width:170px;height:170px;${own?'':'filter:brightness(0) opacity(.3)'}">${deSvg(id)}</div><h2>${own?d.n:'؟؟؟'}</h2><p class="s"><span class="rtag" style="--rc:${RW_R[d.r][1]}">${RW_R[d.r][0]}</span><br>${own?'یکی از تزئینات باغ تو':'فقط از جعبه‌ها به دست میاد'}</p>`}
  else if(g==='quote'){const q=QL.find(x=>x.id===id);h=`<div style="margin:6px 0 16px">${rwQuoteHtml(q)}</div>`}
  sheet(h+`<button class="btn ghost" data-act="sheet-close">بستن</button>`)};
function rwHistHtml(){const h=S.rw.hist.slice(0,6);if(!h.length)return '';return `<div class="card"><h3>آخرین جایزه‌ها</h3>${h.map(x=>x.items.map(i=>`<div class="hrow"><i class="rd" style="background:${RW_R[i.r][1]}"></i><b style="font-weight:600">${esc(i.n)}</b><span>${BOXES[x.bt].n}</span></div>`).join('')).join('')}</div>`}
function rewardsHtml(){
  const rw=S.rw,tabs=seg([['boxes','جعبه‌ها'],['coll','کلکسیون'],['shop','فروشگاه']],rwTab,'rw-tab');
  const wallet=`<div class="card"><div class="wal"><div class="gold"><small>${ic('coin',14)}سکه</small><b>${fa(rw.coins)}</b></div><div><small>${ic('gift',14)}جعبه‌ها</small><b>${fa(rwBoxCount())}</b></div><div><small>${ic('layers',14)}باز شده</small><b>${fa(rw.opened)}</b></div></div>
   <div class="pity"><div class="r1"><span>تضمین درخت افسانه‌ای</span><span>${fa(Math.min(rw.pity,PITY_MAX))} / ${fa(PITY_MAX)}</span></div><div class="pbar"><i style="width:${Math.min(100,rw.pity/PITY_MAX*100)}%"></i></div></div>
   ${(rw.boost||rw.shield)?`<div class="row" style="margin-top:12px;gap:8px;flex-wrap:wrap">${rw.boost?`<span class="chip on">${ic('bolt',14)} سکه ×۲ برای ${fa(rw.boost)} جلسه</span>`:''}${rw.shield?`<span class="chip on">${ic('shield',14)} ${fa(rw.shield)} سپر پیوستگی</span>`:''}</div>`:''}</div>`;
  let body='';
  if(rwTab==='boxes'){
    body=`<div class="bxg" style="margin-bottom:12px">${BOX_ORDER.map(t=>{const B=BOXES[t],n=rw.box[t]||0;return `<div class="bxc ${n?'has':'zero'}" style="--bc:${B.c}"><span class="cnt">${fa(n)}</span><div class="art">${boxSvg(t)}</div><b>${B.n}</b><small>${B.sub}</small><button class="btn ${n?'':'ghost'}" data-act="rw-open" data-t="${t}" ${n?'':'disabled style="opacity:.5"'}>باز کن</button></div>`}).join('')}</div>
    ${rwHistHtml()}
    <div class="card"><h3>چطور جعبه بگیرم؟</h3><div class="how">
     <div>${ic('timer',17)}<span>هر جلسه‌ی تمرکز ۱۵ دقیقه به بالا شانس جعبه داره؛ اولین جلسه‌ی هر روز تضمینیه.</span></div>
     <div>${ic('target',17)}<span>رسیدن به هدف روزانه: جعبه‌ی نقره‌ای.</span></div>
     <div>${ic('flame',17)}<span>پیوستگی ۳، ۷، ۱۴ و ۳۰ روزه جعبه‌های بهتر می‌ده.</span></div>
     <div>${ic('gift',17)}<span>جایزه‌ی ماموریت‌ها، ارتقای سطح و دستاوردهای تازه.</span></div>
     <div>${ic('cards',17)}<span>مرور فلش‌کارت و ثبت آزمون هم شانس جعبه دارن.</span></div>
     <div>${ic('coin',17)}<span>سکه‌هات رو توی فروشگاه خرج کن.</span></div></div></div>`}
  else if(rwTab==='coll'){
    const qn=rw.quotes.length,tn=RW_TREEL.filter(t=>rwOwnTree(t.k)).length,dn=rw.decos.length,hn=rw.themes.length+rw.titles.length;
    const legs=RW_LEGL.map(L=>{const n=rwOwnTree(L.k);return `<button class="legc ${n?'':'lk'}" style="--lc:${L.c}" data-act="rw-view" data-g="tree" data-id="${L.k}"><div class="art">${legendTree(L.k,{sway:!!n})}</div><div><span class="rtag" style="--rc:#ffcb52">افسانه‌ای</span><b>${n?L.n:'درخت افسانه‌ای قفل'}</b><small>${n?L.d+(n>1?` • ${fa(n)} عدد`:''):'فقط از جعبه‌ها به دست میاد'}</small></div></button>`}).join('');
    const trees=RW_TREEL.map(t=>{const n=rwOwnTree(t.k);return `<button class="cc ${n?'':'lk'}" data-act="rw-view" data-g="tree" data-id="${t.k}">${n>1?`<span class="x2">×${fa(n)}</span>`:''}<div class="art">${rareSvg(t.k)}</div><b>${n?RARE[t.k][0]:'؟؟؟'}</b><small style="color:${RW_R[t.r][1]}">${RW_R[t.r][0]}</small></button>`}).join('');
    const decos=DECL.map(d=>{const n=rwHas('decos',d.id);return `<button class="cc ${n?'':'lk'}" data-act="rw-view" data-g="deco" data-id="${d.id}"><div class="art">${deSvg(d.id)}</div><b>${n?d.n:'؟؟؟'}</b><small style="color:${RW_R[d.r][1]}">${RW_R[d.r][0]}</small></button>`}).join('');
    const qs=QL.filter(q=>rwHas('quotes',q.id)).sort((a,b)=>b.r-a.r);
    const ths=THL.map(t=>{const n=rwHas('themes',t.id),T=THEMES.find(x=>x.id===t.id);return `<button class="cc ${n?(S.theme===t.id?'on':''):'lk'}" ${n?`data-act="rw-theme" data-id="${t.id}"`:''}><div class="art" style="display:grid;place-items:center"><div class="themeprev" style="margin:0">${T.c.slice(0,3).map(c=>`<i style="background:${c};width:16px;height:40px;border-radius:7px"></i>`).join('')}</div></div><b>${n?t.n:'؟؟؟'}</b><small style="color:${RW_R[t.r][1]}">${RW_R[t.r][0]}</small></button>`}).join('');
    const tts=TTL.map(t=>{const n=rwHas('titles',t.id);return `<button class="chip ${n?(rw.title===t.id?'on':''):''}" ${n?`data-act="rw-equip-title" data-id="${t.id}"`:'disabled style="opacity:.4"'}>${n?esc(t.n):ic('lock',13)+' '+RW_R[t.r][0]}</button>`}).join('');
    body=`<button class="btn poster-btn" data-act="coll-photo">${ic('nimg',20)}ساخت عکس کلکسیون و ذخیره</button><div class="card tint"><div class="sumbar"><div class="grow"><b style="font-size:15px">کلکسیون تو</b><div class="sm muted" style="margin-top:4px;line-height:1.9">${fa(qn)} از ${fa(QL.length)} جمله • ${fa(tn+RW_LEGL.filter(l=>rwOwnTree(l.k)).length)} از ${fa(RW_TREEL.length+RW_LEGL.length)} درخت • ${fa(dn)} از ${fa(DECL.length)} تزئین</div></div></div></div>
    <div class="ssec">${ic('crown',15)}درخت‌های افسانه‌ای</div><div class="legs">${legs}</div>
    <div class="ssec">${ic('tree',15)}درخت‌های ویژه</div><div class="card"><div class="cgrid">${trees}</div></div>
    <div class="ssec">${ic('quote',15)}کتابخانه‌ی جمله‌های طلایی</div><div class="card">${qs.length?`<div class="qlist">${qs.map(q=>`<button class="qcard ${q.r>=2?'e':''}" style="--rc:${RW_R[q.r][1]}" data-act="rw-view" data-g="quote" data-id="${q.id}"><i></i>${esc(q.t)}</button>`).join('')}</div>`:empty('quote','هنوز جمله‌ای نداری','از جعبه‌ها جمله‌ی طلایی پیدا کن.')}<p class="sm muted" style="margin:10px 2px 0">${fa(QL.length-qn)} جمله‌ی دیگه هنوز قفله.</p></div>
    <div class="ssec">${ic('sprout',15)}تزئینات باغ</div><div class="card"><div class="cgrid">${decos}</div></div>
    <div class="ssec">${ic('palette',15)}تم‌ها و عنوان‌ها</div><div class="card"><div class="cgrid" style="margin-bottom:12px">${ths}</div><div class="fbar" style="flex-wrap:wrap">${tts}</div></div>`}
  else{
    const row=(art,t,d,pr,id,extra)=>`<div class="shop"><div class="art">${art}</div><div class="tt"><b>${t}</b><small>${d}</small></div><button class="btn ${rw.coins>=pr?'':'ghost'}" data-act="rw-buy" data-id="${id}" ${rw.coins>=pr?'':'disabled'}>${ic('coin',15)} ${fa(pr)}</button></div>`;
    body=`<div class="card"><h3>جعبه‌ها</h3>${BOX_ORDER.map(t=>row(boxSvg(t),BOXES[t].n,BOXES[t].sub,BOXES[t].price,t)).join('')}</div>
    <div class="card"><h3>ابزارها</h3>${row(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ICO.shield}</svg>`,'سپر پیوستگی','اگه یه روز نخونی، رشته‌ی روزهات نمی‌شکنه',300,'shield')}${row(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ICO.bolt}</svg>`,'تقویت سکه ×۲','سکه‌ی ۳ جلسه‌ی بعدی دو برابر',150,'boost')}</div>
    <div class="sm muted" style="text-align:center;padding:4px 20px 10px;line-height:1.9">سکه رو از جلسه‌ها، ماموریت‌ها و جایزه‌ها جمع می‌کنی. جلسه‌ی ثبت دستی نصف سکه می‌ده و جعبه نداره.</div>`}
  return tabs+wallet+body}

/* ====================== MOTION ====================== */
const MO_NAV=['home','plan','learn','prog','set'],moRM=matchMedia('(prefers-reduced-motion: reduce)');
const moOn=()=>S.set.motion!==false&&!moRM.matches;
let moPend=0,moSeen=new WeakSet(),moIO=null,moSched=0,moY=0,moNavHid=false,moTk=false,moBar=null;
const moSel='.card,.ncard,.jzc,.ssec,.legc,.bxc,.empty,.coach,.kpis>.kpi,.quote,.hbar,.cgrid>*';
const moDone=(el,cls)=>{const f=e=>{if(e.target!==el)return;el.classList.remove(cls);el.style.removeProperty('--i');el.removeEventListener('animationend',f)};el.addEventListener('animationend',f)};
function moApply(){document.documentElement.classList.toggle('no-motion',S.set.motion===false)}
function moStagger(list){
  if(!moOn())return;let i=0;
  list.forEach(el=>{if(!el||el.offsetParent===null)return;const r=el.getBoundingClientRect();if(r.top>innerHeight||r.bottom<0)return;
    el.classList.remove('rv','rv-in','mo-in');el.style.setProperty('--i',Math.min(i++,10));void el.offsetWidth;el.classList.add('mo-in');moSeen.add(el);moDone(el,'mo-in')});
  moFx(list)}
function moCount(b){
  if(b.dataset.mc)return;const m=b.textContent.trim().match(/^([۰-۹0-9٬,]+)(٪?)$/);if(!m)return;b.dataset.mc=1;
  const n=+m[1].replace(/[٬,]/g,'').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));if(!isFinite(n)||n<3)return;
  const t0=performance.now(),D=Math.min(1200,500+n*.5),sfx=m[2];
  const st=now=>{const p=Math.min(1,(now-t0)/D),e=1-Math.pow(1-p,3);b.textContent=fa(Math.round(n*e))+sfx;if(p<1)requestAnimationFrame(st)};requestAnimationFrame(st)}
function moFx(roots){
  (roots.length!==undefined?[...roots]:[roots]).forEach(r=>{if(!r||!r.querySelectorAll)return;
    r.querySelectorAll('.kpi b,.wal b').forEach(moCount);
    r.querySelectorAll('.plot i').forEach((e,i)=>{e.style.setProperty('--i',i);e.classList.add('mo-grow');moDone(e,'mo-grow')});
    r.querySelectorAll('.heat i:not(.e)').forEach((e,i)=>{e.style.setProperty('--i',Math.min(i,70));e.classList.add('mo-pop');moDone(e,'mo-pop')});
    r.querySelectorAll('.pbar i,.hbar .b i').forEach(e=>{const w=e.style.width;if(!w)return;e.style.transition='none';e.style.width='0';void e.offsetWidth;e.style.transition='';requestAnimationFrame(()=>{e.style.width=w})})})}
function moScan(){
  moSched=0;if(!moOn()||!moIO)return;const v=document.querySelector('.view.on');if(!v)return;
  v.querySelectorAll(moSel).forEach(el=>{
    if(moSeen.has(el))return;moSeen.add(el);
    const p=el.parentElement&&el.parentElement.closest('.rv,.mo-in');if(p)return;
    if(el.getBoundingClientRect().top>innerHeight*.92){el.classList.add('rv');moIO.observe(el)}})}
function moSegs(){
  document.querySelectorAll('.seg').forEach(seg=>{
    const btns=[...seg.children].filter(x=>x.tagName==='BUTTON');if(!btns.length||!seg.offsetWidth)return;
    let pill=[...seg.children].find(x=>x.classList&&x.classList.contains('segpill'));
    const key=seg.id||('d:'+btns.map(b=>b.dataset.act||b.dataset.t||b.textContent).join('|')),idx=btns.findIndex(b=>b.classList.contains('on'));
    const put=(p,b,inst)=>{p.style.transition=inst?'none':'';p.style.width=b.offsetWidth+'px';p.style.transform=`translateX(${b.offsetLeft}px)`;p.style.opacity=1};
    if(idx<0){if(pill)pill.style.opacity=0;return}
    if(!pill){pill=document.createElement('i');pill.className='segpill';seg.prepend(pill);seg.classList.add('mp');
      const pi=moSegMem.get(key);if(pi!==undefined&&pi!==idx&&btns[pi]&&moOn()){put(pill,btns[pi],true);void pill.offsetWidth}else put(pill,btns[idx],true)}
    put(pill,btns[idx],false);moSegMem.set(key,idx)})}
const moSegMem=new Map();
function moTargets(v){const el=$('#v-'+v);if(!el)return[];
  if(v==='home')return[...el.querySelectorAll('.chips,.phases,.presets,.ring-wrap,.dots,.subjects,.ctrl,#home-more>*,.quote')];
  return[...el.querySelectorAll(':scope>.seg,:scope>[id$="-body"]>*')]}
function moView(o,v){
  document.querySelectorAll('header.ph').forEach(h=>{h.style.transform='';h.style.opacity=''});
  moSegs();if(!moOn())return;const el=$('#v-'+v);if(!el)return;
  const od=MO_NAV.indexOf(o),nd=MO_NAV.indexOf(v);el.style.setProperty('--vx',(nd>od?-24:24)+'px');
  el.classList.remove('vin');void el.offsetWidth;el.classList.add('vin');moDone(el,'vin');
  moStagger(moTargets(v));moScroll()}
function moAfterRender(id){if(moPend&&Date.now()-moPend<700){moPend=0;const b=$(id);if(b)moStagger([...b.children])}moSched||(moSched=requestAnimationFrame(moScan));moSegs()}
function moScroll(){
  moTk=false;const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  if(moBar)moBar.style.transform=`scaleX(${h>40?Math.min(1,y/h):0})`;
  if(!moOn())return;
  const hd=document.querySelector('.view.on>header.ph');if(hd&&!hd.closest('#room')){const k=Math.min(Math.max(y,0),240);hd.style.transform=k?`translateY(${(k*.3).toFixed(1)}px)`:'';hd.style.opacity=k?Math.max(0,1-k/230).toFixed(2):''}
  const d=y-moY;if(Math.abs(d)>8){const hide=d>0&&y>160&&!document.body.classList.contains('noscroll');if(hide!==moNavHid){moNavHid=hide;$('#nav').classList.toggle('nav-hide',hide)}moY=y}
  if(y<60&&moNavHid){moNavHid=false;$('#nav').classList.remove('nav-hide')}}
function moThemeFade(){if(!moOn())return;const h=document.documentElement;h.classList.add('th-anim');clearTimeout(moThemeFade.t);moThemeFade.t=setTimeout(()=>h.classList.remove('th-anim'),650)}
function moInit(){
  moApply();
  const amb=document.createElement('div');amb.id='ambient';amb.innerHTML='<i></i><i></i><i></i>';document.body.prepend(amb);
  moBar=document.createElement('div');moBar.id='sprog';document.body.appendChild(moBar);
  moIO=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;moIO.unobserve(el);el.classList.add('rv-in');moFx(el);setTimeout(()=>el.classList.remove('rv','rv-in'),750)}),{rootMargin:'0px 0px -6% 0px',threshold:.04});
  addEventListener('scroll',()=>{if(!moTk){moTk=true;requestAnimationFrame(moScroll)}},{passive:true});
  addEventListener('resize',()=>moSegs());
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.seg button'))moPend=Date.now()},true);
  document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.btn');if(!b||b.disabled||!moOn())return;const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,i=document.createElement('i');i.className='rip';i.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;b.appendChild(i);setTimeout(()=>i.remove(),650)},{passive:true});
  new MutationObserver(rs=>{let sc=0,sg=0;for(const r of rs){
      if(r.type==='attributes'){if(r.target.parentElement&&r.target.parentElement.classList.contains('seg'))sg=1;continue}
      for(const n of r.addedNodes){if(n.nodeType!==1||n.id==='toasts'||(n.classList&&(n.classList.contains('toast')||n.classList.contains('spark')||n.classList.contains('rip')||n.classList.contains('segpill'))))continue;sc=1;if(n.matches&&n.matches('.seg')||n.querySelector&&n.querySelector('.seg'))sg=1}}
    if(sc&&!moSched)moSched=requestAnimationFrame(moScan);if(sc||sg)requestAnimationFrame(moSegs)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  [['renderPlan','#plan-body'],['renderLearn','#learn-body'],['renderProg','#prog-body']].forEach(([n,id])=>{const f=window[n]||eval(n);const w=function(){f.apply(this,arguments);moAfterRender(id)};eval(n+'=w')});
  setTimeout(()=>{moSegs();moScan();moScroll()},200);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>moSegs())}

/* ====================== NOTES (نکته‌نامه) ====================== */
Object.assign(ICO,{
 nst:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8z"/>',
 nimg:'<rect x="3.5" y="5" width="17" height="14" rx="3"/><circle cx="9" cy="10.5" r="1.7"/><path d="M4 17l5-4.5 4 3.5 3-2.5 4 3.5"/>',
 ncopy:'<rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5v-2a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2"/>',
 npin:'<path d="M12 17v4M8 4h8l-1 6 3 3H6l3-3z"/>',
 nsrch:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
 nbold:'<path d="M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z"/>',
 nhl:'<path d="M5 20h14M8 15l7-9 3 2.5-6 8.5z"/>',
 nlist:'<path d="M9 7h11M9 12h11M9 17h11"/><circle cx="4.5" cy="7" r=".8"/><circle cx="4.5" cy="12" r=".8"/><circle cx="4.5" cy="17" r=".8"/>',
 nol:'<path d="M10 7h10M10 12h10M10 17h10M4 6l1.5-1v4M4 15h2.5L4 18h2.5"/>',
 nh:'<path d="M6 5v14M18 5v14M6 12h12"/>',
 nund:'<path d="M7 5v6a5 5 0 0 0 10 0V5M5 20h14"/>',
 nclr:'<path d="M6 7l11 11M17 7L6 18"/>',
 nundo:'<path d="M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 8"/>',
 nchev:'<path d="M9 6l6 6-6 6"/>',nref:'<path d="M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5"/>',
 nbook:'<path d="M5 4.5h10a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h10"/>',
 ntest:'<rect x="5" y="3.5" width="14" height="17" rx="3"/><path d="M9 9l1.5 1.5L14 7M9 15h6"/>'
});
const NIMG=(()=>{let db=null;const mem=new Map();
 const open=()=>new Promise(r=>{if(db)return r(db);try{const q=indexedDB.open('dorsino-img',1);q.onupgradeneeded=()=>q.result.createObjectStore('i');q.onsuccess=()=>{db=q.result;r(db)};q.onerror=()=>r(null)}catch(e){r(null)}});
 const tx=async(m,f)=>{const d=await open();if(!d)return null;return new Promise(res=>{try{const t=d.transaction('i',m),rq=f(t.objectStore('i'));t.oncomplete=()=>res(rq&&rq.result!==undefined?rq.result:true);t.onerror=()=>res(null)}catch(e){res(null)}})};
 return{async put(id,v){mem.set(id,v);await tx('readwrite',s=>s.put(v,id))},
  async get(id){if(mem.has(id))return mem.get(id);const v=await tx('readonly',s=>s.get(id));return v&&v!==true?v:null},
  async del(id){mem.delete(id);await tx('readwrite',s=>s.delete(id))},
  async dump(ids){const o={};for(const id of ids){const v=await this.get(id);if(v)o[id]=v}return o},
  async restore(o){for(const[k,v]of Object.entries(o||{}))await this.put(k,v)}}})();
const nImgIds=()=>S.notes.flatMap(n=>(n.imgs||[]).map(i=>i.id));
function nimgMake(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();
  im.onload=()=>{const mk=(m,q)=>{const k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',q)};
    try{res({f:mk(1400,.74),t:mk(240,.62)})}catch(e){rej(e)}URL.revokeObjectURL(u)};im.onerror=()=>{URL.revokeObjectURL(u);rej()};im.src=u})}
const NCOL=['none','mint','gold','rose','sky','violet','orange','slate'],NREASON=['بی‌دقتی','ندونستن مبحث','فراموشی فرمول','کمبود زمان','برداشت اشتباه','حدس غلط'];
const NFS_L={s:'کوچک',m:'متوسط',l:'بزرگ'},NAL_L={r:'راست',c:'وسط',j:'تراز'},NFF_L={a:'ایران‌سنس',b:'پیدا',c:'دوران'};
let nF={q:'',kind:'all',subj:'all',star:false},ned=null,nRev=null;
const nPlain=h=>{const d=document.createElement('div');d.innerHTML=String(h||'').replace(/<\/(div|p|li|h3)>|<br\s*\/?>/gi,'\n');return(d.textContent||'').replace(/\n{3,}/g,'\n\n').trim()};
const nHtml=n=>n.html!==undefined?n.html:esc(n.text||'').replace(/\n/g,'<br>');
const nOk=/^[#\w(),.\s%-]+$/;
function nSan(h){
  const t=document.createElement('div');t.innerHTML=h;
  const A={B:1,STRONG:1,I:1,EM:1,U:1,SPAN:1,MARK:1,UL:1,OL:1,LI:1,H3:1,DIV:1,P:1,BR:1,FONT:1};
  const walk=el=>{[...el.childNodes].forEach(c=>{
    if(c.nodeType===3)return;if(c.nodeType!==1){c.remove();return}
    walk(c);
    if(!A[c.tagName]){c.replaceWith(...c.childNodes);return}
    let st='';if(c.tagName==='FONT'&&c.getAttribute('color')&&nOk.test(c.getAttribute('color')))st+='color:'+c.getAttribute('color')+';';
    ['color','background-color'].forEach(p=>{const v=c.style&&c.style.getPropertyValue(p);if(v&&nOk.test(v))st+=p+':'+v+';'});
    [...c.attributes].forEach(a=>c.removeAttribute(a.name));if(st)c.setAttribute('style',st);
    if(c.tagName==='FONT'){const s=document.createElement('span');if(st)s.setAttribute('style',st);s.append(...c.childNodes);c.replaceWith(s)}
  })};walk(t);return t.innerHTML}
function nSrc(n){
  const p=[];if(n.subj)p.push(`<span class="ns"><i style="background:${col(n.subj)}"></i>${esc(n.subj)}</span>`);
  if(n.kind==='test'){if(n.testNo)p.push(`<span>تست ${fa(n.testNo)}</span>`);if(n.page)p.push(`<span>ص ${fa(n.page)}</span>`);if(n.book)p.push(`<span>${esc(n.book)}</span>`)}
  else if(n.kind==='study'){if(n.book)p.push(`<span>${ic('nbook',13)}${esc(n.book)}</span>`);if(n.page)p.push(`<span>ص ${fa(n.page)}</span>`)}
  if(n.topic)p.push(`<span class="nt">${esc(n.topic)}</span>`);
  return p.join('')}
function ntFiltered(){
  const q=nF.q.trim().toLowerCase();
  return S.notes.filter(n=>(nF.kind==='all'||(n.kind||'free')===nF.kind)&&(nF.subj==='all'||n.subj===nF.subj)&&(!nF.star||n.star)&&(!q||[n.title,n.text,n.topic,n.book,n.subj,(n.tags||[]).join(' ')].join(' ').toLowerCase().includes(q)))
    .sort((a,b)=>(b.pin?1:0)-(a.pin?1:0)||(b.upd||b.ts)-(a.upd||a.ts))}
function ntCard(n){
  const im=n.imgs||[],kd=n.kind||'free';
  return `<div class="nb ncard" data-c="${n.color||'none'}" data-fs="${n.fs||'m'}" data-al="${n.al||'r'}" data-ff="${n.ff||'a'}" data-act="nt-edit" data-id="${n.id}">
   <div class="nmeta"><span class="nk ${kd}">${ic(kd==='test'?'ntest':kd==='study'?'nbook':'note',13)}${NKL[kd]}</span>${nSrc(n)}${n.reason?`<span class="nr">${esc(n.reason)}</span>`:''}<span class="nspc"></span>${n.pin?`<span class="npn">${ic('npin',14)}</span>`:''}</div>
   ${n.title?`<h4>${esc(n.title)}</h4>`:''}<div class="nbody">${nHtml(n)}</div>
   ${im.length?`<div class="nimgs">${im.slice(0,4).map((x,i)=>`<button data-act="nt-img" data-n="${n.id}" data-i="${i}" style="background-image:url(${x.t})">${i===3&&im.length>4?`<b>+${fa(im.length-3)}</b>`:''}</button>`).join('')}</div>`:''}
   ${(n.tags||[]).length?`<div class="ntags">${n.tags.map(t=>`<span>#${esc(t)}</span>`).join('')}</div>`:''}
   ${n.next?`<div class="nnext">${ic('flag',14)}<span>${esc(n.next)}</span></div>`:''}
   <div class="nfoot"><span class="nms">${[1,2,3].map(i=>`<i class="${(n.mastery||0)>=i?'on':''}"></i>`).join('')}</span><span class="nd">${fmtDate(n.upd||n.ts)}</span><span class="nspc"></span>
    <button class="ib sm ${n.star?'on':''}" data-act="nt-star" data-id="${n.id}" aria-label="مهم">${ic('nst',16)}</button><button class="ib sm" data-act="nt-copy" data-id="${n.id}" aria-label="کپی">${ic('ncopy',16)}</button><button class="ib sm" data-act="nt-card" data-id="${n.id}" aria-label="فلش‌کارت">${ic('cards',16)}</button><button class="ib sm danger" data-act="nt-del" data-id="${n.id}" aria-label="حذف">${ic('trash',16)}</button></div></div>`}
const NKL={test:'از تست',study:'از درس',free:'آزاد'};
const ntList=()=>{const a=ntFiltered();return a.length?a.map(ntCard).join(''):`<div class="card"><p class="p" style="text-align:center;margin:8px 0">نکته‌ای با این فیلتر پیدا نشد.</p></div>`};
function notesHtml(){
  const N=S.notes;
  if(!N.length)return `<div class="card tint">${empty('note','نکته‌نامه‌ات خالیه','هر نکته‌ای که موقع تست زدن یا خوندن کتاب فهمیدی رو اینجا با شماره‌ی تست، صفحه و مبحثش بنویس؛ عکس هم می‌تونی بذاری.',['اولین نکته','nt-add'])}</div>`;
  const next=N.slice().sort((a,b)=>(b.upd||b.ts)-(a.upd||a.ts)).find(x=>x.next),ti=N.filter(n=>n.kind==='test').length,wi=N.filter(n=>(n.imgs||[]).length).length;
  return (next?`<div class="card tint"><h3>جلسه بعد از اینجا شروع کن</h3><p class="main" style="margin:0;font-weight:700;line-height:1.8">${esc(next.next)}</p><p class="p">${esc(next.title||next.topic||'')}${next.subj?' • '+esc(next.subj):''}</p></div>`:'')+
  `<div class="kpis"><div class="kpi"><span>کل نکته‌ها</span><b>${fa(N.length)}</b></div><div class="kpi"><span>از تست‌ها</span><b>${fa(ti)}</b></div></div>
   <div class="nsearch">${ic('nsrch',18)}<input id="nt-q" class="tx" placeholder="جستجو توی نکته‌ها، مبحث، کتاب، برچسب..." value="${esc(nF.q)}" autocomplete="off"></div>
   <div class="fbar" style="flex-wrap:wrap">${[['all','همه'],['test','از تست'],['study','از درس'],['free','آزاد']].map(([k,l])=>`<button class="chip ${nF.kind===k?'on':''}" data-act="nt-fk" data-k="${k}">${l}</button>`).join('')}<button class="chip ${nF.star?'on':''}" data-act="nt-fs">${ic('nst',13)} مهم</button>${S.subjects.length>1?['all',...S.subjects].map(s=>`<button class="chip ${nF.subj===s?'on':''}" data-act="nt-fsub" data-s="${esc(s)}">${s==='all'?'همه‌ی درس‌ها':esc(s)}</button>`).join(''):''}</div>
   <button class="btn ghost" style="margin:2px 0 12px" data-act="nt-rev">${ic('nref',18)}مرور نکته‌ها (${fa(Math.min(N.length,10))} نکته)</button>
   <div id="nt-list">${ntList()}</div>`}
const ntRefresh=()=>{const l=$('#nt-list');if(l)l.innerHTML=ntList();$$('#learn-body .chip[data-act^=nt-f]').forEach(()=>{});renderLearn()};
/* ---------- editor ---------- */
function nedState(id){
  const b=id?S.notes.find(x=>String(x.id)===String(id)):null;
  return{id:b?b.id:null,base:b,kind:b?(b.kind||'free'):'study',subj:b?b.subj||'':(typeof subj!=='undefined'&&subj)||S.subjects[0]||'',book:b?b.book||'':'',page:b?b.page||'':'',testNo:b?b.testNo||'':'',topic:b?b.topic||'':'',reason:b?b.reason||'':'',title:b?b.title||'':'',html:b?nHtml(b):'',color:b?b.color||'none':'none',fs:b?b.fs||'m':'m',al:b?b.al||'r':'r',ff:b?b.ff||'a':'a',tags:b?(b.tags||[]).slice():[],star:!!(b&&b.star),pin:!!(b&&b.pin),mastery:b?b.mastery||0:0,next:b?b.next||'':'',imgs:b?(b.imgs||[]).slice():[],added:[],removed:[],dirty:false}}
function nedSrcHtml(){
  const d=ned,books=[...new Set(S.notes.map(n=>n.book).filter(Boolean))],tops=[...new Set(S.notes.filter(n=>n.subj===d.subj).map(n=>n.topic).filter(Boolean))];
  const dl=`<datalist id="dl-b">${books.map(b=>`<option value="${esc(b)}">`).join('')}</datalist><datalist id="dl-t">${tops.map(b=>`<option value="${esc(b)}">`).join('')}</datalist>`;
  if(d.kind==='test')return `${dl}<div class="ngrid"><div><label class="lb">شماره‌ی تست</label><input class="tx" inputmode="numeric" data-nf="testNo" value="${esc(d.testNo)}" placeholder="مثلاً ۱۲"></div><div><label class="lb">صفحه</label><input class="tx" inputmode="numeric" data-nf="page" value="${esc(d.page)}" placeholder="مثلاً ۴۵"></div></div>
   <label class="lb">مبحث</label><input class="tx" list="dl-t" data-nf="topic" value="${esc(d.topic)}" placeholder="مثلاً مشتق، قانون دوم نیوتون...">
   <label class="lb">منبع تست (اختیاری)</label><input class="tx" list="dl-b" data-nf="book" value="${esc(d.book)}" placeholder="مثلاً کتاب تست ... یا آزمون ...">
   <label class="lb">دلیل اشتباه</label><div class="fbar" style="flex-wrap:wrap;margin:0">${NREASON.map(r=>`<button class="chip ${d.reason===r?'on':''}" data-act="nt-reason" data-r="${r}">${r}</button>`).join('')}</div>`;
  if(d.kind==='study')return `${dl}<label class="lb">کتاب / منبع</label><input class="tx" list="dl-b" data-nf="book" value="${esc(d.book)}" placeholder="مثلاً زیست دوازدهم">
   <div class="ngrid"><div><label class="lb">صفحه</label><input class="tx" inputmode="numeric" data-nf="page" value="${esc(d.page)}" placeholder="مثلاً ۸۷"></div><div><label class="lb">فصل / مبحث</label><input class="tx" list="dl-t" data-nf="topic" value="${esc(d.topic)}" placeholder="مثلاً فصل ۳"></div></div>`;
  return `${dl}<label class="lb">مبحث (اختیاری)</label><input class="tx" list="dl-t" data-nf="topic" value="${esc(d.topic)}" placeholder="این نکته درباره‌ی چیه؟">`}
const nedImgsHtml=()=>`<div class="nimgrow">${ned.imgs.map((x,i)=>`<div class="nth" style="background-image:url(${x.t})"><button data-act="nt-img-view" data-i="${i}" aria-label="نمایش"></button><button class="rm" data-act="nt-img-del" data-i="${i}" aria-label="حذف">${ic('x',13)}</button></div>`).join('')}<button class="nadd" data-act="nt-img-add">${ic('nimg',22)}<span>افزودن عکس</span></button></div>`;
const nedTagsHtml=()=>`<div class="fbar" style="flex-wrap:wrap;margin:0 0 8px">${ned.tags.map((t,i)=>`<button class="chip on" data-act="nt-tag-del" data-i="${i}">#${esc(t)} ${ic('x',12)}</button>`).join('')}</div><div class="row" style="gap:8px"><input class="tx" id="ned-tag" placeholder="برچسب جدید (مثلاً فرمول)" style="flex:1"><button class="btn small" data-act="nt-tag-add" style="width:auto">افزودن</button></div>`;
function nedBuild(){
  const d=ned,e=nedEl();
  e.innerHTML=`<div class="ned-h"><button class="ib" data-act="nt-close" aria-label="بستن">${ic('x',20)}</button><b>${d.id?'ویرایش نکته':'نکته‌ی تازه'}</b><button class="btn small" data-act="nt-save" style="width:auto;padding:10px 18px">ذخیره</button></div>
  <div class="ned-b" id="ned-scroll">
   <div class="seg" id="ned-kind">${[['test','از تست'],['study','از درس / کتاب'],['free','آزاد']].map(([k,l])=>`<button data-act="nt-kind" data-k="${k}" class="${d.kind===k?'on':''}">${l}</button>`).join('')}</div>
   <label class="lb">درس</label><div class="fbar" id="ned-subj" style="flex-wrap:wrap;margin:0">${S.subjects.map(s=>`<button class="chip ${d.subj===s?'on':''}" data-act="nt-subj" data-s="${esc(s)}"><i class="dot" style="background:${col(s)}"></i>${esc(s)}</button>`).join('')}</div>
   <div id="ned-src" class="ned-src">${nedSrcHtml()}</div>
   <label class="lb">عنوان نکته (اختیاری)</label><input class="tx" data-nf="title" value="${esc(d.title)}" placeholder="یه تیتر کوتاه">
   <label class="lb">خود نکته</label>
   <div class="nb nedblk" id="ned-blk" data-c="${d.color}" data-fs="${d.fs}" data-al="${d.al}" data-ff="${d.ff}">
    <div class="nbt" id="ned-tb">${[['bold','nbold'],['underline','nund'],['hl','nhl'],['h3','nh'],['ul','nlist'],['ol','nol'],['clr','nclr'],['undo','nundo']].map(([c,i])=>`<button data-cmd="${c}" aria-label="${c}">${ic(i,17)}</button>`).join('')}<span class="nspc"></span>${['#ff6f8e','#5cb4ff','#4fd6a0','#ffcb52'].map(c=>`<button class="cdot" data-cmd="fc" data-v="${c}" style="--c:${c}" aria-label="رنگ"></button>`).join('')}</div>
    <div id="ned-body" class="nbody ned-body" contenteditable="true" data-ph="اینجا بنویس: چی فهمیدی؟ چرا اشتباه کردی؟ راه‌حل درست چی بود؟" dir="rtl">${d.html}</div></div>
   <div class="nstyle"><div><small>رنگ بلوک</small><div class="nsw">${NCOL.map(c=>`<button class="sw-c ${d.color===c?'on':''}" data-act="nt-color" data-c="${c}" data-c-v="${c}" aria-label="${c}"></button>`).join('')}</div></div>
    ${[['fs','اندازه‌ی متن',NFS_L],['al','چینش',NAL_L],['ff','قلم',NFF_L]].map(([k,l,M])=>`<div><small>${l}</small><div class="seg mini" id="ns-${k}">${Object.entries(M).map(([v,t])=>`<button data-act="nt-st" data-k="${k}" data-v="${v}" class="${d[k]===v?'on':''}">${t}</button>`).join('')}</div></div>`).join('')}</div>
   <label class="lb">عکس‌ها (سؤال، شکل کتاب، فرمول، راه‌حل...)</label><div id="ned-imgs">${nedImgsHtml()}</div>
   <input type="file" id="ned-file" accept="image/*" multiple style="display:none">
   <label class="lb">برچسب‌ها</label><div id="ned-tags">${nedTagsHtml()}</div>
   <label class="lb">چقدر بهش مسلطم؟</label><div class="seg" id="ned-mast">${[[0,'هنوز نه'],[1,'یه کم'],[2,'خوب'],[3,'کامل']].map(([v,l])=>`<button data-act="nt-mast" data-v="${v}" class="${d.mastery===v?'on':''}">${l}</button>`).join('')}</div>
   <div class="row" style="gap:10px;margin:12px 0 0"><button class="chip ${d.star?'on':''}" id="ned-star" data-act="nt-tg" data-k="star">${ic('nst',14)} مهمه</button><button class="chip ${d.pin?'on':''}" id="ned-pin" data-act="nt-tg" data-k="pin">${ic('npin',14)} سنجاق بالا</button></div>
   <label class="lb">جلسه‌ی بعد از کجا شروع کنم؟ (اختیاری)</label><input class="tx" data-nf="next" value="${esc(d.next)}" placeholder="مثلاً تست‌های صفحه ۴۲ رو دوباره بزن">
   ${d.id?`<button class="btn ghost danger" style="margin-top:18px" data-act="nt-del" data-id="${d.id}" data-close="1">${ic('trash',17)}حذف این نکته</button>`:''}<div style="height:40px"></div></div>`;
  $('#ned-file').onchange=async ev=>{const fs=[...ev.target.files];ev.target.value='';for(const f of fs){try{const m=await nimgMake(f),id='im'+Date.now()+Math.random().toString(36).slice(2,6);await NIMG.put(id,m.f);ned.imgs.push({id,t:m.t});ned.added.push(id);ned.dirty=true}catch(x){toast('این عکس خونده نشد')}}$('#ned-imgs').innerHTML=nedImgsHtml()};
  const body=$('#ned-body');body.addEventListener('input',()=>{ned.dirty=true});
  body.addEventListener('paste',ev=>{ev.preventDefault();const t=(ev.clipboardData||window.clipboardData).getData('text/plain');document.execCommand('insertText',false,t)})}
function nedEl(){let e=$('#ned');if(!e){e=document.createElement('div');e.id='ned';document.body.appendChild(e);
  e.addEventListener('pointerdown',ev=>{const b=ev.target.closest('[data-cmd]');if(!b)return;ev.preventDefault();nedCmd(b.dataset.cmd,b.dataset.v)});
  e.addEventListener('input',ev=>{const t=ev.target;if(t.dataset&&t.dataset.nf){ned[t.dataset.nf]=t.value;ned.dirty=true}});
  e.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target.id==='ned-tag'){ev.preventDefault();ACT['nt-tag-add']()}})}return e}
function nedCmd(c,v){const B=$('#ned-body');B.focus();document.execCommand('styleWithCSS',false,true);
  if(c==='bold'||c==='underline'||c==='undo')document.execCommand(c);
  else if(c==='hl'){const cur=document.queryCommandValue('hiliteColor')||document.queryCommandValue('backColor');document.execCommand('hiliteColor',false,/255,\s*224|ffe08a/i.test(cur)?'transparent':'#ffe08a')}
  else if(c==='h3'){const f=String(document.queryCommandValue('formatBlock')).toLowerCase();document.execCommand('formatBlock',false,f==='h3'?'div':'h3')}
  else if(c==='ul')document.execCommand('insertUnorderedList');else if(c==='ol')document.execCommand('insertOrderedList');
  else if(c==='clr')document.execCommand('removeFormat');else if(c==='fc')document.execCommand('foreColor',false,v);
  ned.dirty=true}
function nedOpen(id,pre){ned=nedState(id);if(pre)Object.assign(ned,pre,{dirty:true});nedBuild();const e=nedEl();e.classList.add('on');document.body.classList.add('noscroll')}
function nedClose(force){
  if(!force&&ned&&(ned.dirty||(ned.added||[]).length)){sheet(`<h2>ذخیره کنم؟</h2><p class="s">تغییراتت هنوز ذخیره نشده.</p><div class="row"><button class="btn ghost" data-act="nt-discard">دور بریز</button><button class="btn" data-act="nt-save">ذخیره</button></div>`);return}
  const e=$('#ned');if(e){e.classList.remove('on');setTimeout(()=>{if(!e.classList.contains('on'))e.innerHTML=''},300)}document.body.classList.remove('noscroll');ned=null}
ACT['nt-add']=()=>nedOpen();ACT['nt-edit']=a=>{if(ev_skip(a))return;nedOpen(a.dataset.id)};
const ev_skip=a=>false;
ACT['nt-close']=()=>nedClose(false);
ACT['nt-discard']=()=>{closeSheet();(ned.added||[]).forEach(id=>NIMG.del(id));nedClose(true)};
ACT['nt-kind']=a=>{ned.kind=a.dataset.k;ned.dirty=true;$$('#ned-kind button').forEach(b=>b.classList.toggle('on',b===a));$('#ned-src').innerHTML=nedSrcHtml()};
ACT['nt-subj']=a=>{ned.subj=a.dataset.s;ned.dirty=true;$$('#ned-subj .chip').forEach(b=>b.classList.toggle('on',b===a));$('#ned-src').innerHTML=nedSrcHtml()};
ACT['nt-reason']=a=>{ned.reason=ned.reason===a.dataset.r?'':a.dataset.r;ned.dirty=true;$$('#ned-src [data-act=nt-reason]').forEach(b=>b.classList.toggle('on',b.dataset.r===ned.reason))};
ACT['nt-color']=a=>{ned.color=a.dataset.c;ned.dirty=true;$('#ned-blk').dataset.c=ned.color;$$('.nsw .sw-c').forEach(b=>b.classList.toggle('on',b===a))};
ACT['nt-st']=a=>{const k=a.dataset.k;ned[k]=a.dataset.v;ned.dirty=true;$('#ned-blk').dataset[k]=ned[k];$$('#ns-'+k+' button').forEach(b=>b.classList.toggle('on',b===a))};
ACT['nt-mast']=a=>{ned.mastery=+a.dataset.v;ned.dirty=true;$$('#ned-mast button').forEach(b=>b.classList.toggle('on',b===a))};
ACT['nt-tg']=a=>{const k=a.dataset.k;ned[k]=!ned[k];ned.dirty=true;a.classList.toggle('on',ned[k])};
ACT['nt-tag-add']=()=>{const i=$('#ned-tag'),t=i.value.trim().replace(/^#/,'');if(!t)return;if(!ned.tags.includes(t))ned.tags.push(t);ned.dirty=true;$('#ned-tags').innerHTML=nedTagsHtml();$('#ned-tag').focus()};
ACT['nt-tag-del']=a=>{ned.tags.splice(+a.dataset.i,1);ned.dirty=true;$('#ned-tags').innerHTML=nedTagsHtml()};
ACT['nt-img-add']=()=>$('#ned-file').click();
ACT['nt-img-del']=a=>{const [x]=ned.imgs.splice(+a.dataset.i,1);if(x){if(ned.added.includes(x.id)){NIMG.del(x.id);ned.added=ned.added.filter(i=>i!==x.id)}else ned.removed.push(x.id)}ned.dirty=true;$('#ned-imgs').innerHTML=nedImgsHtml()};
ACT['nt-img-view']=a=>nLightbox(ned.imgs,+a.dataset.i);
ACT['nt-img']=a=>{const n=S.notes.find(x=>String(x.id)===a.dataset.n);if(n)nLightbox(n.imgs||[],+a.dataset.i)};
async function nLightbox(list,i){
  let e=$('#nlb');if(!e){e=document.createElement('div');e.id='nlb';document.body.appendChild(e)}
  let k=i;const show=async()=>{const v=await NIMG.get(list[k].id)||list[k].t;e.innerHTML=`<button class="ib" data-act="nlb-x" aria-label="بستن">${ic('x',20)}</button><div class="nlb-s"><img src="${v}" alt=""></div>${list.length>1?`<div class="nlb-n"><button class="ib" data-act="nlb-n" data-d="1">${ic('nchev',18)}</button><span>${fa(k+1)} / ${fa(list.length)}</span><button class="ib" data-act="nlb-n" data-d="-1">${ic('nchev',18)}</button></div>`:''}`};
  window.__nlb=d=>{k=(k+d+list.length)%list.length;show()};e.classList.add('on');await show()}
ACT['nlb-x']=()=>{const e=$('#nlb');if(e){e.classList.remove('on');e.innerHTML=''}};ACT['nlb-n']=a=>window.__nlb&&window.__nlb(+a.dataset.d);
ACT['nt-save']=()=>{
  closeSheet();const d=ned,html=nSan($('#ned-body').innerHTML),text=nPlain(html);
  if(!text&&!d.imgs.length&&!d.title.trim()){toast('یه چیزی بنویس یا عکسی اضافه کن');return}
  const now=Date.now(),o=Object.assign({},d.base||{},{kind:d.kind,subj:d.subj,book:d.book.trim(),page:String(d.page).trim(),testNo:String(d.testNo).trim(),topic:d.topic.trim(),reason:d.kind==='test'?d.reason:'',title:d.title.trim(),html,text,color:d.color,fs:d.fs,al:d.al,ff:d.ff,tags:d.tags,star:d.star,pin:d.pin,mastery:d.mastery,next:d.next.trim(),imgs:d.imgs,upd:now});
  if(d.id){const i=S.notes.findIndex(x=>String(x.id)===String(d.id));if(i>=0)S.notes[i]=o}else{o.id=now;o.ts=now;S.notes.push(o);rwOnNote()}
  d.removed.forEach(id=>NIMG.del(id));save();nedClose(true);renderAll();rwFlush();toast(`${ic('check',18)} نکته ذخیره شد`)};
ACT['nt-del']=a=>{const i=S.notes.findIndex(t=>String(t.id)===a.dataset.id);if(i<0)return;const [rm]=S.notes.splice(i,1);save();if(a.dataset.close){const e=$('#ned');if(e){e.classList.remove('on');e.innerHTML=''}document.body.classList.remove('noscroll');ned=null}renderAll();
  toast('نکته حذف شد','بازگردانی',()=>{S.notes.push(rm);save();renderAll()});setTimeout(()=>{if(!S.notes.some(x=>x.id===rm.id))(rm.imgs||[]).forEach(x=>NIMG.del(x.id))},9000)};
ACT['note-del']=ACT['nt-del'];ACT['note-add']=ACT['nt-add'];
ACT['nt-star']=a=>{const n=S.notes.find(x=>String(x.id)===a.dataset.id);if(n){n.star=!n.star;save();$('#nt-list').innerHTML=ntList()}};
ACT['nt-copy']=async a=>{const n=S.notes.find(x=>String(x.id)===a.dataset.id);if(!n)return;const t=[n.title,nSrcText(n),nPlain(nHtml(n))].filter(Boolean).join('\n');try{await navigator.clipboard.writeText(t);toast(`${ic('check',18)} کپی شد`)}catch(e){toast('کپی ممکن نشد')}};
const nSrcText=n=>[n.subj,n.kind==='test'&&n.testNo?'تست '+n.testNo:'',n.book,n.page?'ص '+n.page:'',n.topic].filter(Boolean).join(' • ');
ACT['nt-card']=a=>{const n=S.notes.find(x=>String(x.id)===a.dataset.id);if(!n)return;const back=nPlain(nHtml(n));if(!back){toast('اول متنی برای نکته بنویس');return}
  S.flashcards.push({id:Date.now(),front:n.title||n.topic||'نکته‌ی '+(n.subj||'درس'),back,subj:n.subj||S.subjects[0],due:Date.now(),interval:0,ease:2.5,reps:0,lapses:0,created:Date.now()});save();renderAll();toast(`${ic('cards',18)} به فلش‌کارت‌ها اضافه شد`)};
ACT['nt-fk']=a=>{nF.kind=a.dataset.k;renderLearn()};ACT['nt-fs']=()=>{nF.star=!nF.star;renderLearn()};ACT['nt-fsub']=a=>{nF.subj=a.dataset.s;renderLearn()};
document.addEventListener('input',e=>{if(e.target.id==='nt-q'){nF.q=e.target.value;const l=$('#nt-list');if(l)l.innerHTML=ntList()}});
/* quick review */
ACT['nt-rev']=()=>{const q=S.notes.slice().sort((a,b)=>(a.mastery||0)-(b.mastery||0)+(Math.random()-.5)).slice(0,10);nRev={q,i:0};nRevShow()};
function nRevShow(){const n=nRev.q[nRev.i];if(!n){sheet(`<h2>آفرین!</h2><p class="s">مرور نکته‌ها تموم شد.</p><button class="btn" data-act="sheet-close">بستن</button>`);S.rw.coins+=5;save();return}
  sheet(`<p class="s" style="margin:0 0 8px">${fa(nRev.i+1)} از ${fa(nRev.q.length)}</p><div class="nb ncard rev" data-c="${n.color||'none'}" data-fs="${n.fs||'m'}" data-al="${n.al||'r'}" data-ff="${n.ff||'a'}"><div class="nmeta">${nSrc(n)}</div>${n.title?`<h4>${esc(n.title)}</h4>`:''}<div class="nbody" style="-webkit-line-clamp:unset;max-height:46vh;overflow:auto">${nHtml(n)}</div></div><div class="row" style="margin-top:14px"><button class="btn ghost" data-act="nt-rv" data-v="0">دوباره بعداً</button><button class="btn" data-act="nt-rv" data-v="1">یادم موند</button></div>`)}
ACT['nt-rv']=a=>{const n=nRev.q[nRev.i];if(n&&a.dataset.v==='1'){n.mastery=Math.min(3,(n.mastery||0)+1);n.upd=n.upd||n.ts;save()}nRev.i++;nRevShow()};
function rwOnNote(){const rw=S.rw,dk=todayKey(),d=rw.day[dk]=rw.day[dk]||{};d.notes=(d.notes||0)+1;if(d.notes<=5){rw.coins+=4;rwPend.push({m:`${ic('coin',18)} +۴ سکه برای نکته‌نویسی`});if(Math.random()<.2)rwGive('wood',1,'نکته')}}

/* ====================== INTRO (eye -> mountain, made of typographic symbols) ====================== */
function introStart(){
  const root=document.getElementById('intro');if(!root)return;
  if(S.set.intro===false||moRM.matches){root.remove();return}
  const cv=document.createElement('canvas');root.appendChild(cv);
  const dpr=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;
  cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';
  const ctx=cv.getContext('2d');ctx.scale(dpr,dpr);
  const COLS=Math.max(42,Math.min(60,Math.round(W/7.6))),cw=W/COLS,chh=cw*1.9,ROWS=Math.floor(H/chh),ratio=chh/cw,hw=COLS/2,hh=ROWS*ratio/2,fs=cw*1.65;
  const acc=(getComputedStyle(document.documentElement).getPropertyValue('--a').trim()||'#8fc4a6');
  const hex=(h)=>{h=h.replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');return[parseInt(h.slice(0,2),16)||140,parseInt(h.slice(2,4),16)||196,parseInt(h.slice(4,6),16)||166]};
  const TINT=[[255,203,82],[255,255,255],hex(acc.startsWith('#')?acc:'#8fc4a6'),[120,150,160],[255,155,92],[255,236,170]];
  const hs=(a,b,k)=>{const v=Math.sin(a*127.1+b*311.7+k*74.7)*43758.5453;return v-Math.floor(v)};
  const vn=x=>{const f=Math.floor(x),t=x-f,u=t*t*(3-2*t);return hs(f,7,3)*(1-u)+hs(f+1,7,3)*u};
  const SY='/\\:€$#@%&*+=~^|(){}<>;!?-_';
  const lc=(dx,dy)=>{const a=Math.atan2(dy,dx),n=((Math.round(a/(Math.PI/4))%4)+4)%4;return['-','\\','|','/'][n]};
  const cellOf=(ux,uy)=>{const c=Math.round(ux+hw-.5),r=Math.round(uy/ratio+ROWS/2-.5);return(c<0||c>=COLS||r<0||r>=ROWS)?-1:r*COLS+c};
  const put=(M,ux,uy,ch,a,k)=>{const i=cellOf(ux,uy);if(i<0)return;const o=M.get(i);if(!o||o[1]<=a)M.set(i,[ch,a,k])};
  const set=(M,ux,uy,ch,a,k)=>{const i=cellOf(ux,uy);if(i>=0)M.set(i,[ch,a,k])};
  /* ---- EYE ---- */
  const EA=COLS*.43,EB=EA*.56,EY=-hh*.08;
  const sf=x=>Math.max(0,1-(x/EA)*(x/EA)),yu=(x,o)=>-EB*o*Math.pow(sf(x),.72),yl=(x,o)=>EB*.8*o*Math.pow(sf(x),.85);
  function eye(o,lx,ly,t){
    const M=new Map(),P=(x,y,ch,a,k)=>put(M,x,y+EY,ch,a,k);
    if(o>.35)for(let k=0;k<40;k++){if(hs(k,1,9)<.3)continue;const an=k*Math.PI/20;for(let j=0;j<5;j++){const r=EA*(1.12+.1*j+.025*Math.sin(t*3+k));P(Math.cos(an)*r,Math.sin(an)*r*.5,j%2?'.':':',(.55-.1*j)*Math.min(1,(o-.35)*2),k%3?3:0)}}
    for(let x=-EA;x<=EA;x+=.35){const u=yu(x,o),l=yl(x,o),su=(yu(x+.5,o)-yu(x-.5,o)),sl=(yl(x+.5,o)-yl(x-.5,o));
      P(x,u,Math.abs(su)<.32?'-':su>0?'\\':'/',1,1);P(x,l,Math.abs(sl)<.32?'_':sl>0?'\\':'/',.9,1);
      if(o>.02){P(x,u-.2,'.',.3,3);P(x,l+.2,'.',.3,3)}}
    P(-EA-1.3,0,'<',1,1);P(EA+1.3,0,'>',1,1);
    if(o>.08){const ix=lx*EA*.32,iy=ly*EB*.25,ri=EB*.82*Math.min(1,o*1.5);
      for(let x=-EA;x<=EA;x+=1)for(let y=yu(x,o);y<=yl(x,o);y+=ratio*.5){
        const dx=x-ix,dy=y-iy,d=Math.hypot(dx,dy);let ch=null,a=1,k=0;
        if(d<=ri){if(d>ri*.86){ch=lc(-dy,dx);k=4}else if(d>ri*.44){ch=hs(x|0,y|0,3)<.16?['€','$','%','&'][(x+y)&3]:lc(dx,dy);k=hs(x|0,y|0,5)<.35?5:0;a=.9}else if(d>ri*.3){ch='@';k=1}else{ch=hs(x|0,y|0,2)<.3?'.':null;a=.4;k=5}}
        else if(hs(Math.round(x),Math.round(y),8)<.16){ch=hs(x|0,y|0,6)<.5?':':'.';a=.3;k=3}
        if(ch)P(x,y,ch,a,k)}
      if(ri>2){P(ix-ri*.38,iy-ri*.42,'o',1,1);P(ix-ri*.2,iy-ri*.48,'.',.9,1)}}
    if(o>.1){const m=Math.min(1,o*1.4);for(let x=-EA*.82;x<=EA*.82;x+=EA*.115){const u=yu(x,o),s=yu(x+.5,o)-yu(x-.5,o),n=Math.hypot(s,1),nx=s/n,ny=-1/n,L=(2+2.2*sf(x)*sf(x))*m;
      for(let j=1;j<=L;j+=1.25)P(x+nx*j*1.3,u+ny*j*1.1,lc(nx,ny*ratio),.9-.07*j,1)}
      for(let x=-EA*.8;x<=EA*.8;x+=.4){const y=-EB*1.55-o*3.4+Math.pow(x/EA,2)*EB*.55+(x/EA)*EB*.16,sl2=(Math.pow((x+.5)/EA,2)-Math.pow((x-.5)/EA,2))*EB*.5+.2;P(x,y,Math.abs(sl2)<.3?'=':sl2>0?'\\':'/',.7*m,0)}}
    return M}
  /* ---- MOUNTAIN ---- */
  const bY=hh*.78,pX=hw*.04,pY=-hh*.5;
  const jag=x=>(vn(x*.33)-.5)*2.6+(vn(x*.85)-.5)*1.1;
  const main=x=>{const d=x-pX,ad=Math.abs(d);return Math.min(bY-1,pY+Math.pow(ad,.84)*(d<0?3.1:3.7)+jag(x)*(.3+ad*.05))};
  const sideL=x=>-hh*.1+Math.abs(x+hw*.74)*1.5+jag(x+9)*.55,sideR=x=>hh*.0+Math.abs(x-hw*.76)*1.6+jag(x+4)*.55,mid=x=>Math.min(sideL(x),sideR(x),bY-1);
  const back=x=>-hh*.16+9*vn(x*.1+3)+Math.abs(x)*.16;
  const snow=x=>pY+9+4*vn(x*.38+5)+Math.abs(x-pX)*.42;
  const mtnStatic=(()=>{const M=new Map(),mx=hw+1;
    const mc=[hw*.5,-hh*.62,5.2];for(let x=mc[0]-7;x<=mc[0]+7;x+=1)for(let y=mc[1]-7;y<=mc[1]+7;y+=ratio*.5){const d=Math.hypot(x-mc[0],y-mc[1]);if(d<=mc[2]-1)set(M,x,y,'.',.55,0);else if(d<=mc[2]+.4)set(M,x,y,'O',1,5)}
    for(let x=-mx;x<=mx;x+=1)for(let y=back(x);y<hh;y+=ratio*.5)set(M,x,y,Math.abs(y-back(x))<.8?(back(x+.6)>back(x-.6)?'\\':'/'):'.',Math.abs(y-back(x))<.8?.4:.16,3);
    for(let x=-mx;x<=mx;x+=1){const r=mid(x);for(let y=r;y<hh;y+=ratio*.5){const e=y-r<.8,s=sideL(x)<sideR(x);if(!e&&y<r+9&&(Math.abs(x+hw*.74)<9||Math.abs(x-hw*.76)<9)&&y-r<5+3*vn(x*.5)){set(M,x,y,['*',"'",'.','^'][Math.floor(hs(x,y,2)*4)],.85,1);continue}set(M,x,y,e?(mid(x+.6)>mid(x-.6)?'\\':'/'):[':','/',';','.'][Math.floor(hs(x,y,1)*4)],e?.8:Math.max(.1,.5-(y-r)/hh*.5),e?1:3)}}
    for(let x=-mx;x<=mx;x+=1){const r=main(x),d0=x-pX;
      for(let y=r;y<hh;y+=ratio*.5){const dd=y-r,lit=d0<0,edge=dd<.85;let ch,a,k;
        if(edge){ch=Math.abs(x-pX)<1.2&&dd<.6?'^':(main(x+.6)>main(x-.6)?'\\':'/');a=1;k=1}
        else if(y<snow(x)){ch=['*',"'",'.','^','`','+'][Math.floor(hs(x,y,2)*6)];a=.95;k=hs(x,y,3)<.3?0:1}
        else if(lit){ch=['/',':','€','$',';','|','/'][Math.floor(hs(x,y,4)*7)];a=Math.max(.12,.85-dd/hh*.85);k=hs(x,y,5)<.25?4:0}
        else{ch=['\\','#','%','&','@','8','\\'][Math.floor(hs(x,y,6)*7)];a=Math.max(.08,.6-dd/hh*.7);k=hs(x,y,7)<.5?2:3}
        set(M,x,y,ch,a,k)}}
    for(let x=-mx;x<=mx;x+=1.6){const h=1.5+hs(x,2,2)*3.2;for(let j=0;j<h;j+=ratio*.8)set(M,x+(j*.2),bY-1.2-j,j<.5?'Y':'A',.75,2)}
    for(let y=bY;y<hh;y+=ratio*.5)for(let x=-mx;x<=mx;x+=1)set(M,x,y,['~','_','.','-'][Math.floor(hs(x,y,9)*4)],.22,3);
    return M})();
  const trail=(()=>{const pts=[];for(let i=0;i<=6;i++){const y=bY-3-(bY-3-(pY+2))*i/6,xr=pX-(y-pY)/.98;pts.push([i%2?xr*.12+pX*.88:xr*.72+pX*.28,y])}pts[6]=[pX-.2,pY+1.4];
    const s=[];for(let i=0;i<6;i++){const a=pts[i],b=pts[i+1],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1]));for(let j=0;j<n;j++)s.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}s.push(pts[6]);return s})();
  const stars=Array.from({length:44},(_,i)=>[(hs(i,1,1)*2-1)*hw,-hh+hs(i,2,2)*hh*.8,hs(i,3,3)*6]).filter(s=>s[1]<main(s[0])-3&&s[1]<back(s[0])-2);
  function mtnDyn(t,tp,fp){const M=new Map();
    stars.forEach(s=>{const a=.35+.65*Math.abs(Math.sin(t*1.6+s[2]));put(M,s[0],s[1],['.','*','+','·'][Math.floor(s[2])%4],a,hs(s[0],1,1)<.5?1:5)});
    for(let x=-hw;x<hw;x+=1){const y=bY+.2+Math.sin(t*1.4+x*.5)*.5;put(M,x,y,'~',.4,3)}
    const n=Math.floor(tp*(trail.length-1));
    for(let i=0;i<=n;i++){const p=trail[i];put(M,p[0],p[1],i===n&&tp<1?'@':'.',i===n?1:.75,i===n?1:0);if(i===n&&tp<1){const q=trail[Math.max(0,i-1)];put(M,q[0],q[1],'*',.8,5)}}
    if(fp>0){const fx=pX,fy=pY-.6;for(let j=0;j<3;j++)put(M,fx,fy-j*ratio*Math.min(1,fp*1.6),'|',1,1);
      if(fp>.3){const w=Math.floor(t*5)%2;put(M,fx+1.1,fy-2*ratio,'>',1,0);put(M,fx+2.2,fy-2*ratio,w?'}':'>',.95,0);put(M,fx+3.3,fy-2*ratio,w?'>':'}',.85,5)}
      if(fp<1){const r=fp*(hw*.5);for(let k=0;k<26;k++){const an=k*Math.PI/13;put(M,fx+Math.cos(an)*r,fy-ratio+Math.sin(an)*r*.6,['*','+','.',"'"][k%4],1-fp,k%2?0:1)}}}
    return M}
  /* ---- draw ---- */
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`700 ${fs}px ui-monospace,Menlo,Consolas,"Courier New",monospace`;
  const cap=document.createElement('div');cap.className='intro-cap';cap.innerHTML='<b>درسینو</b><span>هر روز، یه قدم تا قله</span>';root.appendChild(cap);
  const hint=document.createElement('div');hint.className='intro-skip';hint.textContent='برای رد شدن بزن';root.appendChild(hint);
  const rgba=(k,a)=>{const c=TINT[k]||TINT[1];return`rgba(${c[0]},${c[1]},${c[2]},${Math.max(0,Math.min(1,a)).toFixed(3)})`};
  const rnd=(i,t)=>SY[Math.floor(hs(i,Math.floor(t*22),4)*SY.length)];
  function paint(M,mode,p,t){M.forEach((v,i)=>{let[ch,a,k]=v,c=i%COLS,r=(i/COLS)|0,x=(c+.5)*cw,y=(r+.5)*chh,h=hs(c,r,1);
    if(mode==='in'){const th=h*.72;if(p<th)return;const q=Math.min(1,(p-th)/.28);if(q<1){ch=rnd(i,t);a*=q*.9;y-=(1-q)*chh*3}}
    else if(mode==='out'){const th=h*.62;if(p>=th){const q=(p-th)/.38;if(q>=1)return;ch=q>.15?rnd(i,t):ch;a*=1-q;y+=q*chh*5;x+=(h-.5)*q*cw*3}}
    ctx.fillStyle=rgba(k,a);ctx.fillText(ch,x,y)})}
  const glow=(x,y,r,k,a)=>{const g=ctx.createRadialGradient(x,y,0,x,y,r),c=TINT[k];g.addColorStop(0,`rgba(${c[0]},${c[1]},${c[2]},${a})`);g.addColorStop(1,`rgba(${c[0]},${c[1]},${c[2]},0)`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)};
  const ez=x=>x<=0?0:x>=1?1:x*x*(3-2*x),T_END=7.4;let t0=performance.now(),raf=0,ended=false,capOn=false;
  const dur={form:.95,open:2.0,look:3.5,close:4.0,morph:5.15,climb:6.35,flag:6.9};
  function frame(now){
    const t=window.__introT!==undefined?window.__introT:(now-t0)/1000;
    ctx.clearRect(0,0,W,H);
    const eyeY=((EY/ratio+ROWS/2)*chh);
    if(t<5.2){
      let o=0,lx=0,ly=0;
      if(t>=dur.form){o=ez((t-dur.form)/1.0);const lt=t-1.95;if(lt>0){lx=Math.sin(lt*1.9)*.85*Math.min(1,lt);ly=Math.sin(lt*1.2)*.35}
        [[2.7,.16],[3.25,.16]].forEach(b=>{const d=Math.abs(t-b[0]);if(d<b[1])o*=.06+.94*(d/b[1])});
        if(t>3.55)o*=1-ez((t-3.55)/.35)}
      glow(W/2,eyeY,W*.6,0,.16*(.2+.8*o));
      const E=eye(o,lx,ly,t);
      if(t<dur.form)paint(E,'in',t/dur.form,t);
      else if(t>=4.0)paint(E,'out',(t-4.0)/.9,t);
      else paint(E,'on',0,t)}
    if(t>=4.15){
      const mp=(t-4.15)/1.1;glow(W*.5,H*.42,W*.8,0,.1*ez(mp));
      if(mp<1)paint(mtnStatic,'in',mp,t);else paint(mtnStatic,'on',1,t);
      if(mp>=.7){const tp=ez((t-5.0)/1.5),fp=Math.max(0,(t-6.5)/1.1);paint(mtnDyn(t,Math.min(1,tp),Math.min(1,fp)),'on',1,t)}
      if(!capOn&&t>5.4){capOn=true;cap.classList.add('on')}}
    if(t>=6.75&&!root.classList.contains('out')){root.classList.add('out')}
    if(t<T_END&&!ended)raf=requestAnimationFrame(frame);else if(!ended)finish()}
  function finish(){if(ended)return;ended=true;cancelAnimationFrame(raf);root.classList.add('out');setTimeout(()=>root.remove(),900)}
  root.addEventListener('click',()=>{root.classList.add('out');setTimeout(finish,60)},{once:true});
  window.__introFinish=finish;
  raf=requestAnimationFrame(frame)}

/* ====================== ANSWER SHEETS (پاسخ‌برگ) ====================== */
Object.assign(ICO,{
 shedit:'<path d="M5 19l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L9 18z"/>',
 shflag:'<path d="M6 21V4M6 5h11l-2.5 4L17 13H6"/>',
 shkey:'<circle cx="8" cy="12" r="3.5"/><path d="M11.5 12H21M17 12v3M20 12v2.5"/>',
 shpause:'<path d="M9 5v14M15 5v14"/>',
 shsheet:'<rect x="5" y="3.5" width="14" height="17" rx="3"/><circle cx="9" cy="9" r="1.3"/><circle cx="13" cy="9" r="1.3"/><circle cx="9" cy="14" r="1.3"/><circle cx="13" cy="14" r="1.3"/>'});
const shAll=()=>S.sheets||(S.sheets=[]);
const shGet=id=>shAll().find(x=>String(x.id)===String(id));
const shEn=s=>String(s).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const shNum=v=>{const n=parseInt(shEn(v),10);return isFinite(n)?n:0};
const shClock=sec=>{sec=Math.max(0,Math.round(sec));const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60,p=x=>String(x).padStart(2,'0');return fa(h?`${h}:${p(m)}:${p(s)}`:`${p(m)}:${p(s)}`)};
const shAtts=sh=>sh.attempts||(sh.attempts=[]);
const shRunning=sh=>shAtts(sh).find(a=>a.st==='run'||a.st==='pause');
const shElapsed=at=>(at.acc||0)+(at.st==='run'?(Date.now()-at.since)/1000:0);
const shIdx=(sh,at)=>at&&at.only?at.only.filter(q=>q<sh.n):Array.from({length:sh.n},(_,i)=>i);
function shScore(sh,at){
  const ix=shIdx(sh,at);let c=0,w=0,b=0,u=0,f=0;
  ix.forEach(q=>{const a=at.ans[q]||0,k=(sh.key||[])[q]||0;if(at.fl&&at.fl[q])f++;if(!a)b++;else if(!k)u++;else if(a===k)c++;else w++});
  const tot=ix.length,graded=c+w,neg=sh.neg?w/Math.max(1,sh.opts-1):0,net=c-neg;
  return{c,w,b,u,f,tot,graded,net,pct:tot?Math.max(-100,net/tot*100):0,raw:tot?c/tot*100:0}}
const shKeyFull=sh=>{const k=sh.key||[];for(let q=0;q<sh.n;q++)if(!k[q])return false;return true};
const shKeyHas=sh=>(sh.key||[]).some(Boolean);
let shV=null,shTk=0,shSv=0,shForm=null;
const shSaveSoon=()=>{clearTimeout(shSv);shSv=setTimeout(save,350)};
function shNormalize(sh){const n=sh.n;['key'].forEach(k=>{sh[k]=(sh[k]||[]).slice(0,n);while(sh[k].length<n)sh[k].push(0)});
  shAtts(sh).forEach(a=>{['ans','fl','times'].forEach(k=>{a[k]=(a[k]||[]).slice(0,n);while(a[k].length<n)a[k].push(0)})})}
function shCheckExpired(){let ch=0;shAll().forEach(sh=>{const a=shRunning(sh);if(a&&sh.mode==='timed'&&a.st==='run'&&shElapsed(a)>=sh.limit*60){shDone(sh,a,true,true);ch=1}});return ch}
/* ---------- list tab ---------- */
function shCard(sh){
  const at=shAtts(sh),run=shRunning(sh),done=at.filter(a=>a.st==='done'),last=done[done.length-1],sc=last&&shKeyHas(sh)?shScore(sh,last):null;
  const best=done.length&&shKeyHas(sh)?Math.max(...done.map(a=>shScore(sh,a).pct)):null;
  return `<div class="card shc" data-act="sh-open" data-id="${sh.id}">
   <div class="shc-t"><div class="shc-n"><b>${esc(sh.name)}</b><small>${sh.subj?`<i class="dot" style="background:${col(sh.subj)}"></i>${esc(sh.subj)}`:''}${sh.topic?` • ${esc(sh.topic)}`:''}</small></div>
    <span class="shb ${sh.mode}">${sh.mode==='timed'?ic('timer',13)+' '+fa(sh.limit)+' دقیقه':'آزاد'}</span></div>
   <div class="shc-m"><span>${fa(sh.n)} تست</span><span>${fa(sh.opts)} گزینه‌ای</span>${sh.start>1?`<span>از تست ${fa(sh.start)}</span>`:''}${sh.neg?'<span>نمره‌ی منفی</span>':''}<span>${fa(done.length)} بار زده</span></div>
   ${run?`<div class="shrun">${ic('timer',15)} یه پاسخ‌برگ نیمه‌کاره داری • ${fa(shScoreAns(run))} از ${fa(shIdx(sh,run).length)} تست زده</div>`:''}
   ${sc?`<div class="shres"><div class="shpct" style="--p:${Math.max(0,sc.pct)}">${fa(Math.round(sc.pct))}٪</div><div class="shst"><span class="ok">${fa(sc.c)} درست</span><span class="bad">${fa(sc.w)} غلط</span><span class="nz">${fa(sc.b)} نزده</span></div>${best!==null&&done.length>1?`<small>بهترین: ${fa(Math.round(best))}٪</small>`:''}</div>`:done.length?`<p class="sm muted" style="margin:8px 0 0">${ic('shkey',14)} برای دیدن نتیجه، کلید جواب‌ها رو وارد کن.</p>`:''}
   <div class="row" style="margin-top:12px;gap:8px"><button class="btn" data-act="sh-start" data-id="${sh.id}">${run?'ادامه بده':done.length?'دوباره بزن':'شروع'}</button></div></div>`}
const shScoreAns=at=>(at.ans||[]).filter(Boolean).length;
function sheetsHtml(){
  const A=shAll();
  if(!A.length)return `<div class="card tint">${empty('shsheet','پاسخ‌برگ نداری','جواب تست‌ها رو اینجا بزن تا کتاب تستت تمیز بمونه و هر وقت خواستی دوباره بتونی همون تست‌ها رو بزنی. می‌تونی زماندار هم بزنی.',['پاسخ‌برگ جدید','sh-new'])}</div>`;
  const done=A.flatMap(s=>shAtts(s).filter(a=>a.st==='done').map(a=>({s,a}))),totalQ=done.reduce((n,x)=>n+shIdx(x.s,x.a).length,0);
  const graded=done.filter(x=>shKeyHas(x.s)),avg=graded.length?graded.reduce((n,x)=>n+Math.max(0,shScore(x.s,x.a).pct),0)/graded.length:null;
  return `<div class="kpis"><div class="kpi"><span>تست زده‌شده</span><b>${fa(totalQ)}</b></div><div class="kpi"><span>میانگین نمره</span><b>${avg===null?'—':fa(Math.round(avg))+'٪'}</b></div></div>`+A.slice().sort((a,b)=>((shRunning(b)?1:0)-(shRunning(a)?1:0))||(b.upd||b.id)-(a.upd||a.id)).map(shCard).join('')}
/* ---------- create / edit form ---------- */
function shFormOpen(id){
  const b=id?shGet(id):null;
  shForm=b?{id:b.id,name:b.name,subj:b.subj,topic:b.topic||'',book:b.book||'',page:b.page||'',n:b.n,start:b.start,opts:b.opts,mode:b.mode,limit:b.limit,neg:!!b.neg}:{id:null,name:'',subj:(typeof subj!=='undefined'&&subj)||S.subjects[0]||'',topic:'',book:'',page:'',n:20,start:1,opts:4,mode:'free',limit:30,neg:false};
  const f=shForm,tops=[...new Set(shAll().map(s=>s.topic).filter(Boolean))];
  sheet(`<h2>${b?'ویرایش پاسخ‌برگ':'پاسخ‌برگ جدید'}</h2>
  <label class="lb">درس</label><select class="tx" id="sf-subj">${subjOpts(f.subj)}</select>
  <label class="lb">مبحث</label><input class="tx" id="sf-topic" list="sf-dl" value="${esc(f.topic)}" placeholder="مثلاً مشتق، فصل ۳..."><datalist id="sf-dl">${tops.map(t=>`<option value="${esc(t)}">`).join('')}</datalist>
  <div class="ngrid"><div><label class="lb">تعداد تست</label><input class="tx" id="sf-n" inputmode="numeric" value="${f.n}"></div><div><label class="lb">شماره‌ی اولین تست</label><input class="tx" id="sf-start" inputmode="numeric" value="${f.start}"></div></div>
  <div class="fbar" style="flex-wrap:wrap;margin:8px 0 0">${[10,15,20,25,30,45,60,100].map(v=>`<button class="chip" data-act="sf-n" data-v="${v}">${fa(v)}</button>`).join('')}</div>
  <label class="lb">تعداد گزینه‌ها</label><div class="seg" id="sf-opts">${[3,4,5].map(v=>`<button data-act="sf-opt" data-v="${v}" class="${f.opts===v?'on':''}">${fa(v)} گزینه‌ای</button>`).join('')}</div>
  <label class="lb">نوع تست</label><div class="seg" id="sf-mode"><button data-act="sf-mode" data-v="free" class="${f.mode==='free'?'on':''}">آزاد (بدون زمان)</button><button data-act="sf-mode" data-v="timed" class="${f.mode==='timed'?'on':''}">زماندار</button></div>
  <div id="sf-timed" style="${f.mode==='timed'?'':'display:none'}"><label class="lb">زمان (دقیقه)</label><input class="tx" id="sf-limit" inputmode="numeric" value="${f.limit}"><div class="fbar" style="flex-wrap:wrap;margin:8px 0 0">${[10,20,30,45,60,90,120,180].map(v=>`<button class="chip" data-act="sf-lim" data-v="${v}">${fa(v)}</button>`).join('')}</div><p class="sm muted" id="sf-pace" style="margin:8px 2px 0"></p></div>
  <label class="lb">نام پاسخ‌برگ (اختیاری)</label><input class="tx" id="sf-name" value="${esc(f.name)}" placeholder="اگه خالی بذاری خودش اسم می‌ذاره">
  <div class="ngrid"><div><label class="lb">منبع / کتاب تست</label><input class="tx" id="sf-book" value="${esc(f.book)}" placeholder="اختیاری"></div><div><label class="lb">صفحه‌ها</label><input class="tx" id="sf-page" value="${esc(f.page)}" placeholder="مثلاً ۴۲ تا ۵۰"></div></div>
  <div class="row" style="margin:14px 0 4px;gap:10px"><button class="chip ${f.neg?'on':''}" id="sf-neg" data-act="sf-neg">نمره‌ی منفی (هر غلط = ۱ تقسیم بر تعداد گزینه‌ها منهای ۱)</button></div>
  <div class="row" style="margin-top:14px"><button class="btn ghost" data-act="sheet-close">انصراف</button><button class="btn" data-act="sh-save">${b?'ذخیره':'ساخت پاسخ‌برگ'}</button></div>`);
  shPace()}
function shPace(){const p=$('#sf-pace');if(!p)return;const n=shNum($('#sf-n').value),m=shNum($('#sf-limit').value);p.textContent=n&&m?`میانگین ${fa(Math.round(m*60/n))} ثانیه برای هر تست`:''}
document.addEventListener('input',e=>{if(e.target.id==='sf-n'||e.target.id==='sf-limit')shPace()});
ACT['sh-new']=()=>shFormOpen();
ACT['sf-n']=a=>{$('#sf-n').value=a.dataset.v;shPace()};ACT['sf-lim']=a=>{$('#sf-limit').value=a.dataset.v;shPace()};
ACT['sf-opt']=a=>{shForm.opts=+a.dataset.v;$$('#sf-opts button').forEach(b=>b.classList.toggle('on',b===a))};
ACT['sf-mode']=a=>{shForm.mode=a.dataset.v;$$('#sf-mode button').forEach(b=>b.classList.toggle('on',b===a));$('#sf-timed').style.display=shForm.mode==='timed'?'':'none';if(shForm.mode==='timed'&&!shForm.negTouched){shForm.neg=true;$('#sf-neg').classList.add('on')}shPace()};
ACT['sf-neg']=a=>{shForm.neg=!shForm.neg;shForm.negTouched=true;a.classList.toggle('on',shForm.neg)};
ACT['sh-save']=()=>{
  const f=shForm,n=Math.min(300,Math.max(1,shNum($('#sf-n').value)||0)),start=Math.max(1,shNum($('#sf-start').value)||1),lim=Math.max(1,shNum($('#sf-limit').value)||30);
  if(!$('#sf-n').value.trim()||!n){toast('تعداد تست رو بنویس');return}
  const subj_=$('#sf-subj').value,topic=$('#sf-topic').value.trim(),name=$('#sf-name').value.trim()||[subj_,topic].filter(Boolean).join(' – ')||'پاسخ‌برگ',now=Date.now();
  const o={name,subj:subj_,topic,book:$('#sf-book').value.trim(),page:$('#sf-page').value.trim(),n,start,opts:f.opts,mode:f.mode,limit:lim,neg:f.neg,upd:now};
  if(f.id){const sh=shGet(f.id);Object.assign(sh,o);shNormalize(sh)}else{const sh=Object.assign({id:now,created:now,key:Array(n).fill(0),attempts:[]},o);shAll().push(sh)}
  save();closeSheet();renderAll();toast(`${ic('check',18)} پاسخ‌برگ ذخیره شد`)};
ACT['sh-del']=a=>{const i=shAll().findIndex(x=>String(x.id)===a.dataset.id);if(i<0)return;const [rm]=shAll().splice(i,1);save();shClose(true);renderAll();toast('پاسخ‌برگ حذف شد','بازگردانی',()=>{shAll().push(rm);save();renderAll()})};
/* ---------- overlay ---------- */
function shEl(){let e=$('#ans');if(!e){e=document.createElement('div');e.id='ans';document.body.appendChild(e)}return e}
function shShow(v){shV=Object.assign({view:'detail',f:'all'},shV||{},v);shRender();const e=shEl();e.classList.add('on');document.body.classList.add('noscroll');if(shV.view==='answer'){lock();shTickStart()}else shTickStop()}
function shClose(force){shTickStop();const e=$('#ans');if(e){e.classList.remove('on');setTimeout(()=>{if(!e.classList.contains('on'))e.innerHTML=''},320)}document.body.classList.remove('noscroll');shV=null;clearTimeout(shSv);save();if(!run)unlock();if(!force)renderAll()}
function shTickStart(){shTickStop();shTk=setInterval(shTick,500);shTick()}
function shTickStop(){clearInterval(shTk);shTk=0}
function shTick(){
  if(!shV||shV.view!=='answer'){return}const sh=shGet(shV.id),at=sh&&shAtts(sh).find(a=>a.id===shV.at);if(!at)return;
  const el=shElapsed(at),c=$('#sh-clock');if(!c)return;
  if(sh.mode==='timed'){const rem=sh.limit*60-el;c.textContent=shClock(rem);c.classList.toggle('warn',rem<=300&&rem>60);c.classList.toggle('bad',rem<=60);
    const left=shIdx(sh,at).length-shScoreAns(at),p=$('#sh-pace');if(p)p.textContent=left>0&&rem>0?`${fa(Math.round(rem/left))} ثانیه برای هر تست مونده`:'';
    if(at.st==='run'){if(rem<=300&&!at.w5){at.w5=1;beep();toast(`${ic('timer',18)} ۵ دقیقه مونده`)}if(rem<=60&&!at.w1){at.w1=1;beep();toast(`${ic('timer',18)} یک دقیقه مونده`)}if(rem<=0){shDone(sh,at,true)}}}
  else c.textContent=shClock(el)}
function shRender(){
  const e=shEl(),sh=shGet(shV.id);if(!sh){shClose();return}
  e.className=(e.classList.contains('on')?'on ':'')+'v-'+shV.view;
  if(shV.view==='detail')e.innerHTML=shDetailHtml(sh);else if(shV.view==='answer')e.innerHTML=shAnswerHtml(sh);else if(shV.view==='result')e.innerHTML=shResultHtml(sh);else if(shV.view==='key')e.innerHTML=shKeyHtml(sh)}
const shHead=(sh,title,extra)=>`<div class="ans-h"><button class="ib" data-act="sh-back" aria-label="بستن">${ic('x',20)}</button><div class="ans-t"><b>${esc(title||sh.name)}</b><small>${[sh.subj,sh.topic].filter(Boolean).map(esc).join(' • ')}</small></div>${extra||''}</div>`;
function shRowsHtml(sh,ix,get,sel,flg){return ix.map(q=>{const a=get(q),f=flg?flg(q):0;return `<div class="qr${f?' fl':''}" id="qr${q}"><span class="qn">${fa(sh.start+q)}</span><div class="qo">${Array.from({length:sh.opts},(_,i)=>i+1).map(o=>`<button class="qb${a===o?' on':''}" data-act="${sel}" data-q="${q}" data-o="${o}">${fa(o)}</button>`).join('')}</div>${flg?`<button class="qf" data-act="sh-flag" data-q="${q}" aria-label="مشکوک">${ic('shflag',18)}</button>`:''}</div>`}).join('')}
function shAnswerHtml(sh){
  const at=shAtts(sh).find(a=>a.id===shV.at),ix=shIdx(sh,at);
  return shHead(sh,'',`<div class="ans-clock" id="sh-clock">—</div><button class="ib" data-act="sh-pause" aria-label="مکث">${ic('shpause',18)}</button>`)+
  `<div class="ans-bar"><i id="sh-pb" style="width:${shScoreAns(at)/ix.length*100}%"></i></div><div class="ans-sub"><span id="sh-cnt">${fa(shScoreAns(at))} از ${fa(ix.length)}</span><span id="sh-fl">${ic('shflag',13)} ${fa(at.fl.filter(Boolean).length)}</span>${sh.mode==='timed'?'<span id="sh-pace"></span>':''}</div>
  <div class="ans-b" id="ans-list">${shRowsHtml(sh,ix,q=>at.ans[q],'sh-pick',q=>at.fl[q])}<div style="height:90px"></div></div>
  <div class="ans-f"><button class="btn" data-act="sh-finish">پایان و تصحیح</button></div>
  <div class="ans-pause" id="ans-pause" style="display:${at.st==='pause'?'flex':'none'}"><div><b>مکث کردی</b><p>زمان متوقف شده.</p><button class="btn" data-act="sh-pause">ادامه بده</button></div></div>`}
ACT['sh-pick']=a=>{
  const sh=shGet(shV.id),at=shAtts(sh).find(x=>x.id===shV.at);if(!at||at.st!=='run')return;
  const q=+a.dataset.q,o=+a.dataset.o,now=Date.now(),dt=(now-(at.lastTap||at.since))/1000;at.times[q]=(at.times[q]||0)+Math.min(300,Math.max(0,dt));at.lastTap=now;
  at.ans[q]=at.ans[q]===o?0:o;
  $$('#qr'+q+' .qb').forEach(b=>b.classList.toggle('on',+b.dataset.o===at.ans[q]));
  const ix=shIdx(sh,at),n=shScoreAns(at);$('#sh-cnt').textContent=`${fa(n)} از ${fa(ix.length)}`;$('#sh-pb').style.width=(n/ix.length*100)+'%';
  if(S.set.vibrate&&navigator.vibrate)navigator.vibrate(8);
  const r=$('#qr'+q).getBoundingClientRect();if(at.ans[q]&&r.bottom>innerHeight*.7)$('#ans-list').scrollBy({top:r.height*2.2,behavior:'smooth'});
  shSaveSoon()};
ACT['sh-flag']=a=>{const sh=shGet(shV.id),at=shAtts(sh).find(x=>x.id===shV.at);if(!at||at.st!=='run')return;const q=+a.dataset.q;at.fl[q]=at.fl[q]?0:1;$('#qr'+q).classList.toggle('fl',!!at.fl[q]);$('#sh-fl').innerHTML=`${ic('shflag',13)} ${fa(at.fl.filter(Boolean).length)}`;shSaveSoon()};
ACT['sh-pause']=()=>{const sh=shGet(shV.id),at=shAtts(sh).find(x=>x.id===shV.at);if(!at)return;
  if(at.st==='run'){at.acc=shElapsed(at);at.st='pause'}else if(at.st==='pause'){at.st='run';at.since=Date.now();at.lastTap=Date.now()}
  const p=$('#ans-pause');if(p)p.style.display=at.st==='pause'?'flex':'none';save();shTick()};
ACT['sh-back']=()=>{const v=shV&&shV.view;if(v==='answer'){const sh=shGet(shV.id),at=shAtts(sh).find(x=>x.id===shV.at);if(at&&at.st==='run'){at.acc=shElapsed(at);at.st='pause'}save();shShow({view:'detail'})}else if(v==='result'||v==='key')shShow({view:'detail'});else shClose()};
ACT['sh-open']=a=>{shV=null;shShow({id:a.dataset.id,view:'detail'})};
function shStart(sh,only){
  const now=Date.now(),at={id:now,ts:now,st:'run',since:now,acc:0,lastTap:now,only:only||null,ans:Array(sh.n).fill(0),fl:Array(sh.n).fill(0),times:Array(sh.n).fill(0)};
  shAtts(sh).push(at);sh.upd=now;save();shV=null;shShow({id:sh.id,view:'answer',at:at.id})}
ACT['sh-start']=a=>{const sh=shGet(a.dataset.id),run=shRunning(sh);
  if(run){sheet(`<h2>پاسخ‌برگ نیمه‌کاره داری</h2><p class="s">می‌خوای ادامه بدی یا از نو شروع کنی؟ (از نو یعنی پاسخ‌های قبلی کنار گذاشته می‌شه)</p><div class="row"><button class="btn ghost" data-act="sh-restart" data-id="${sh.id}">از نو</button><button class="btn" data-act="sh-resume" data-id="${sh.id}">ادامه بده</button></div>`);return}
  shStart(sh)};
ACT['sh-resume']=a=>{closeSheet();const sh=shGet(a.dataset.id),at=shRunning(sh);if(at.st==='pause'){at.st='run';at.since=Date.now();at.lastTap=Date.now()}shV=null;shShow({id:sh.id,view:'answer',at:at.id})};
ACT['sh-restart']=a=>{closeSheet();const sh=shGet(a.dataset.id);sh.attempts=shAtts(sh).filter(x=>x.st==='done');shStart(sh)};
ACT['sh-again']=a=>shStart(shGet(shV.id));
ACT['sh-wrong']=()=>{const sh=shGet(shV.id),at=shAtts(sh).find(x=>x.id===shV.at),ix=shIdx(sh,at).filter(q=>{const an=at.ans[q],k=sh.key[q];return !an||(k&&an!==k)});if(!ix.length){toast('همه‌ی تست‌ها درست بودن!');return}shStart(sh,ix)};
ACT['sh-finish']=()=>{const sh=shGet(shV.id),at=shAtts(sh).find(x=>x.id===shV.at),b=shIdx(sh,at).length-shScoreAns(at);
  if(b>0){sheet(`<h2>${fa(b)} تست نزدی</h2><p class="s">مطمئنی می‌خوای تموم کنی؟</p><div class="row"><button class="btn ghost" data-act="sheet-close">برگرد</button><button class="btn" data-act="sh-finish2">پایان</button></div>`);return}shDone(sh,at,false)};
ACT['sh-finish2']=()=>{closeSheet();const sh=shGet(shV.id),at=shAtts(sh).find(x=>x.id===shV.at);shDone(sh,at,false)};
function shDone(sh,at,auto,silent){
  if(at.st==='done')return;at.dur=Math.min(shElapsed(at),sh.mode==='timed'?sh.limit*60:1e9);at.st='done';at.end=Date.now();
  const sc=shScore(sh,at);
  if(shKeyHas(sh)||true){const tot=sc.tot;S.tests.push({id:Date.now(),subj:sh.subj,count:tot,correct:sc.c,wrong:sc.w,blank:sc.b,minutes:Math.max(1,Math.round(at.dur/60)),note:'از پاسخ‌برگ: '+sh.name,ts:Date.now(),sheet:sh.id,att:at.id});at.logged=1}
  rwOnSheet(sh,at,sc);save();
  if(silent)return;
  if(auto){toast(`${ic('timer',18)} زمان تموم شد`);beep()}
  shShow({id:sh.id,view:'result',at:at.id});rwFlush()}
function rwOnSheet(sh,at,sc){const rw=S.rw,n=sc.tot,c=Math.max(3,Math.round(n/4)+(sc.pct>=80?5:0));rw.coins+=c;rwPend.push({m:`${ic('coin',18)} +${fa(c)} سکه از پاسخ‌برگ`});if(n>=15&&Math.random()<.5)rwGive(sc.pct>=80&&n>=30?'silver':'wood',1,'پاسخ‌برگ')}
/* ---------- detail ---------- */
function shDetailHtml(sh){
  const at=shAtts(sh),run=shRunning(sh),done=at.filter(a=>a.st==='done'),hasKey=shKeyHas(sh);
  const sc=done.map(a=>({a,s:shScore(sh,a)})),best=hasKey&&sc.length?Math.max(...sc.map(x=>x.s.pct)):null,avg=hasKey&&sc.length?sc.reduce((n,x)=>n+x.s.pct,0)/sc.length:null;
  return shHead(sh,'',`<button class="ib" data-act="sh-edit" data-id="${sh.id}" aria-label="ویرایش">${ic('shedit',18)}</button>`)+`<div class="ans-b" style="padding:14px 16px">
   <div class="card tint"><div class="shc-m" style="margin:0"><span>${fa(sh.n)} تست</span><span>${fa(sh.opts)} گزینه‌ای</span>${sh.mode==='timed'?`<span>${ic('timer',12)} ${fa(sh.limit)} دقیقه</span>`:'<span>آزاد</span>'}${sh.neg?'<span>نمره‌ی منفی</span>':''}${sh.book?`<span>${esc(sh.book)}</span>`:''}${sh.page?`<span>ص ${esc(sh.page)}</span>`:''}</div>
    ${hasKey&&sc.length?`<div class="kpis" style="margin:12px 0 0"><div class="kpi"><span>بهترین</span><b>${fa(Math.round(best))}٪</b></div><div class="kpi"><span>میانگین</span><b>${fa(Math.round(avg))}٪</b></div></div>`:''}</div>
   <button class="btn" data-act="sh-start" data-id="${sh.id}" style="margin-bottom:10px">${run?'ادامه‌ی پاسخ‌برگ':done.length?'دوباره بزن (پاسخ‌برگ خالی)':'شروع'}</button>
   <button class="btn ghost" data-act="sh-key">${ic('shkey',18)}${shKeyFull(sh)?'ویرایش کلید جواب‌ها':hasKey?'تکمیل کلید جواب‌ها':'وارد کردن کلید جواب‌ها'}</button>
   ${sc.length>1?`<div class="card" style="margin-top:12px"><h3>روند پیشرفت</h3><div class="shtrend">${sc.slice(-12).map(x=>`<div><i style="height:${Math.max(4,Math.min(100,x.s.pct))}%"></i><small>${hasKey?fa(Math.round(x.s.pct)):''}</small></div>`).join('')}</div></div>`:''}
   <div class="ssec">${ic('history',15)}دفعه‌های قبل</div>
   ${sc.length?sc.slice().reverse().map(x=>`<button class="card shatt" data-act="sh-res" data-at="${x.a.id}"><div><b>${fmtDate(x.a.end||x.a.ts)}</b><small>${fa(x.s.c)} درست • ${fa(x.s.w)} غلط • ${fa(x.s.b)} نزده • ${shClock(x.a.dur||0)}${x.a.only?' • فقط غلط‌ها':''}</small></div><div class="shpct sm" style="--p:${Math.max(0,x.s.pct)}">${hasKey?fa(Math.round(x.s.pct))+'٪':'—'}</div></button>`).join(''):`<div class="card"><p class="p" style="text-align:center;margin:6px 0">هنوز هیچ دفعه‌ای نزدی.</p></div>`}
   <button class="btn ghost danger" style="margin-top:14px" data-act="sh-del" data-id="${sh.id}">${ic('trash',17)}حذف این پاسخ‌برگ</button><div style="height:30px"></div></div>`}
ACT['sh-edit']=a=>{closeSheet();shFormOpen(a.dataset.id)};
ACT['sh-res']=a=>shShow({view:'result',at:+a.dataset.at,f:'all'});
/* ---------- result ---------- */
function shResultHtml(sh){
  const at=shAtts(sh).find(a=>a.id===shV.at);if(!at)return shDetailHtml(sh);
  const sc=shScore(sh,at),hasKey=shKeyHas(sh),ix=shIdx(sh,at),done=shAtts(sh).filter(a=>a.st==='done'),i=done.indexOf(at),prev=i>0?shScore(sh,done[i-1]):null,f=shV.f||'all';
  const st=q=>{const an=at.ans[q],k=sh.key[q];return !an?'blank':!k?'unk':an===k?'ok':'bad'};
  const rows=ix.filter(q=>f==='all'||(f==='bad'&&st(q)==='bad')||(f==='blank'&&st(q)==='blank')||(f==='fl'&&at.fl[q])||(f==='wrong'&&(st(q)==='bad'||st(q)==='blank'))).map(q=>{const s=st(q),an=at.ans[q],k=sh.key[q];
    return `<div class="rr ${s}"><span class="qn">${fa(sh.start+q)}</span><div class="rrm"><span>${an?'جواب تو: <b>'+fa(an)+'</b>':'نزدی'}</span><span>${k?'کلید: <b>'+fa(k)+'</b>':'بدون کلید'}</span></div>${at.fl[q]?`<span class="rrf">${ic('shflag',15)}</span>`:''}<span class="rt">${fa(Math.round(at.times[q]||0))}ث</span>${s==='bad'||s==='blank'?`<button class="ib sm" data-act="sh-note" data-q="${q}" aria-label="نکته">${ic('note',16)}</button>`:''}<span class="rrs">${s==='ok'?ic('check',18):s==='bad'?ic('x',18):s==='blank'?'—':'؟'}</span></div>`}).join('');
  const avgT=ix.length?(at.dur||0)/ix.length:0;
  return shHead(sh,'نتیجه',`<button class="ib" data-act="sh-key" aria-label="کلید">${ic('shkey',18)}</button>`)+`<div class="ans-b" style="padding:14px 16px">
   ${hasKey?`<div class="card tint shbig"><div class="shpct lg" style="--p:${Math.max(0,sc.pct)}">${fa(Math.round(sc.pct))}٪</div><div class="shbs"><div class="kpis" style="margin:0"><div class="kpi"><span>درست</span><b class="gc">${fa(sc.c)}</b></div><div class="kpi"><span>غلط</span><b class="rc">${fa(sc.w)}</b></div><div class="kpi"><span>نزده</span><b>${fa(sc.b)}</b></div></div></div></div>
   <div class="card"><div class="shline"><span>درصد بدون نمره‌ی منفی</span><b>${fa(Math.round(sc.raw))}٪</b></div>${sh.neg?`<div class="shline"><span>نمره‌ی خالص (با منفی)</span><b>${fa(Math.round(sc.net*10)/10)} از ${fa(sc.tot)}</b></div>`:''}<div class="shline"><span>زمان کل</span><b>${shClock(at.dur||0)}</b></div><div class="shline"><span>میانگین هر تست</span><b>${fa(Math.round(avgT))} ثانیه</b></div>${prev?`<div class="shline"><span>نسبت به دفعه‌ی قبل</span><b class="${sc.pct>=prev.pct?'gc':'rc'}">${sc.pct>=prev.pct?'+':'−'}${fa(Math.abs(Math.round(sc.pct-prev.pct)))}٪</b></div>`:''}${sc.u?`<div class="shline"><span>بدون کلید</span><b>${fa(sc.u)} تست</b></div>`:''}</div>`
   :`<div class="card tint">${empty('shkey','کلید جواب‌ها رو وارد کن','پاسخ‌هات ذخیره شد. با وارد کردن کلید، تصحیح و درصد حساب می‌شه.',['وارد کردن کلید','sh-key'])}</div>`}
   <div class="fbar" style="flex-wrap:wrap">${[['all','همه'],['wrong','غلط و نزده'],['bad','غلط'],['blank','نزده'],['fl','مشکوک']].map(([k,l])=>`<button class="chip ${f===k?'on':''}" data-act="sh-f" data-k="${k}">${l}</button>`).join('')}</div>
   <div class="card" style="padding:4px 12px">${rows||'<p class="p" style="text-align:center">موردی نیست.</p>'}</div>
   <div class="row" style="margin-top:14px;gap:10px"><button class="btn ghost" data-act="sh-again">دوباره بزن (خالی)</button>${hasKey?'<button class="btn" data-act="sh-wrong">فقط غلط‌ها و نزده‌ها</button>':''}</div><div style="height:30px"></div></div>`}
ACT['sh-f']=a=>{shV.f=a.dataset.k;shRender()};
ACT['sh-note']=a=>{const sh=shGet(shV.id),at=shAtts(sh).find(x=>x.id===shV.at),q=+a.dataset.q;shClose(true);learnTab='notes';go('learn');
  nedOpen(null,{kind:'test',subj:sh.subj,topic:sh.topic||'',testNo:String(sh.start+q),page:sh.page||'',book:sh.book||'',reason:at.ans[q]?'':'حدس غلط',title:''})};
/* ---------- key ---------- */
function shKeyHtml(sh){
  return shHead(sh,'کلید جواب‌ها')+`<div class="ans-b" style="padding:12px 16px"><div class="card tint"><label class="lb" style="margin-top:0">یه‌جا بچسبون (مثلاً ۱۳۲۴۱۲۳۴...)</label><textarea class="tx" id="sk-paste" rows="2" placeholder="جواب‌ها رو پشت سر هم یا با فاصله بنویس"></textarea><button class="btn ghost" style="margin-top:8px" data-act="sk-apply">اعمال روی کلید</button><p class="sm muted" id="sk-info" style="margin:8px 2px 0"></p></div>
   <div class="card" style="padding:0" id="sk-list">${shRowsHtml(sh,Array.from({length:sh.n},(_,i)=>i),q=>sh.key[q],'sk-pick')}</div><div style="height:90px"></div></div><div class="ans-f"><button class="btn" data-act="sk-save">ذخیره‌ی کلید</button></div>`}
ACT['sh-key']=()=>shShow({view:'key'});
ACT['sk-pick']=a=>{const sh=shGet(shV.id),q=+a.dataset.q,o=+a.dataset.o;sh.key[q]=sh.key[q]===o?0:o;$$('#qr'+q+' .qb').forEach(b=>b.classList.toggle('on',+b.dataset.o===sh.key[q]));shSaveSoon()};
ACT['sk-apply']=()=>{const sh=shGet(shV.id),t=shEn($('#sk-paste').value).replace(/[^0-9]/g,''),d=t.split('').map(Number).filter(x=>x>=1&&x<=sh.opts);if(!d.length){$('#sk-info').textContent='عددی بین ۱ و '+fa(sh.opts)+' پیدا نشد.';return}
  d.slice(0,sh.n).forEach((v,i)=>{sh.key[i]=v});save();$('#sk-info').textContent=`${fa(Math.min(d.length,sh.n))} جواب ثبت شد${d.length>sh.n?` (${fa(d.length-sh.n)} تای اضافی نادیده گرفته شد)`:d.length<sh.n?` (${fa(sh.n-d.length)} تا هنوز خالیه)`:''}`;
  $('#sk-list').innerHTML=shRowsHtml(sh,Array.from({length:sh.n},(_,i)=>i),q=>sh.key[q],'sk-pick')};
ACT['sk-save']=()=>{save();const back=shAtts(shGet(shV.id)).filter(a=>a.st==='done').pop();toast(`${ic('check',18)} کلید ذخیره شد`);if(back)shShow({view:'result',at:back.id});else shShow({view:'detail'})};

/* ====================== LIVE TIMER NOTIFICATION ====================== */
const LIVE_ID=1002;let liveLast=0,liveKey='',liveOn=false,liveChOk=false;
const liveEnabled=()=>S.set.liveNotif!==false;
async function liveChannel(){if(liveChOk||!LN)return;try{await LN.createChannel({id:'timerlive',name:'تایمر در حال اجرا',description:'نمایش زنده‌ی تایمر مطالعه توی نوار اعلان',importance:2,visibility:1,vibration:false});liveChOk=true}catch(e){}}
function liveText(){
  const e=elapsed(),T=tgt(),brk=isBrk(),title=PHN[phase]+(brk?'':' • '+subj);let body;
  if(T){const rem=Math.max(0,T-e),end=new Date(Date.now()+rem*1000),at=fa(pad(end.getHours())+':'+pad(end.getMinutes()));
    body=run?`${fa(clockText(e,T))} مونده  •  پایان ساعت ${at}`:`متوقف شد  •  ${fa(clockText(e,T))} مونده`}
  else body=run?`${fa(clockText(e,0))} مطالعه  •  در حال اجرا`:`متوقف شد  •  ${fa(clockText(e,0))}`;
  return{title,body}}
async function liveShow(){
  if(!liveEnabled())return;const t=liveText(),key=t.title+'|'+t.body;if(key===liveKey)return;liveKey=key;
  if(LN){if(!S.set.liveAsked){S.set.liveAsked=true;save();await notifPerm()}await liveChannel();
    try{await LN.schedule({notifications:[{id:LIVE_ID,title:t.title,body:t.body,channelId:'timerlive',ongoing:true,autoCancel:false}]});liveOn=true}catch(e){}}
  else if('serviceWorker' in navigator&&'Notification' in window&&Notification.permission==='granted'){
    try{const r=await navigator.serviceWorker.ready;await r.showNotification(t.title,{body:t.body,tag:'dorsino-live',renotify:false,silent:true,requireInteraction:true,icon:'icons/icon-192.png',badge:'icons/icon-192.png'});liveOn=true}catch(e){}}}
async function liveCancel(){liveKey='';liveOn=false;
  if(LN){try{await LN.cancel({notifications:[{id:LIVE_ID}]})}catch(e){}}
  else if('serviceWorker' in navigator&&'Notification' in window){try{const r=await navigator.serviceWorker.ready,l=await r.getNotifications({tag:'dorsino-live'});l.forEach(n=>n.close())}catch(e){}}}
function liveSync(force){
  if(!liveEnabled()){if(liveOn)liveCancel();return}
  if(!(run||acc>0)){liveCancel();return}
  liveLast=Date.now();if(force)liveKey='';liveShow()}
function liveTick(){if(!run||!liveEnabled())return;const gap=document.hidden?1000:5000;if(Date.now()-liveLast>=gap){liveLast=Date.now();liveShow()}}
function liveBoot(){document.addEventListener('visibilitychange',()=>{if(run||acc>0)liveSync(true)});if(run||acc>0)liveSync(true);else liveCancel()}

/* ====================== COLLECTION POSTER ====================== */
let posterCv=null;
const pxRgb=c=>{c=String(c||'').trim();let m=/^#([0-9a-f]{6})$/i.exec(c);if(m){const n=parseInt(m[1],16);return[n>>16,n>>8&255,n&255]}m=/^#([0-9a-f]{3})$/i.exec(c);if(m){return m[1].split('').map(x=>parseInt(x+x,16))}m=/rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(c);return m?[+m[1],+m[2],+m[3]]:[143,196,166]};
const pxMix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
const pxCss=(c,a)=>a===undefined?`rgb(${c[0]},${c[1]},${c[2]})`:`rgba(${c[0]},${c[1]},${c[2]},${a})`;
function pxStar(g,x,y,r,col,a){g.save();g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.moveTo(x,y-r);g.quadraticCurveTo(x,y,x+r,y);g.quadraticCurveTo(x,y,x,y+r);g.quadraticCurveTo(x,y,x-r,y);g.quadraticCurveTo(x,y,x,y-r);g.fill();g.restore()}
async function makePoster(){
  try{await document.fonts.ready;await document.fonts.load('800 60px '+(wFam().split(',')[0]))}catch(e){}
  const W=1080,H=1920,X=wctx(W,H),g=X.g,T=X.T,R=seedRand('poster'+(S.name||'x')),AC=pxRgb(T.a),GOLD=[255,203,82],vn=(x)=>{const f=Math.floor(x),t=x-f,u=t*t*(3-2*t),h=i=>{const v=Math.sin(i*127.1)*43758.5453;return v-Math.floor(v)};return h(f)*(1-u)+h(f+1)*u};
  const NIGHT=[5,8,20],sky=g.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,pxCss(pxMix(NIGHT,AC,.08)));sky.addColorStop(.3,pxCss(pxMix([10,18,44],AC,.2)));sky.addColorStop(.55,pxCss(pxMix([22,30,62],AC,.34)));sky.addColorStop(.72,pxCss(pxMix([34,26,56],AC,.42)));sky.addColorStop(1,pxCss(pxMix([4,6,12],AC,.1)));
  g.fillStyle=sky;g.fillRect(0,0,W,H);
  /* aurora */
  const blur=(px,fn)=>{g.save();if('filter' in g)g.filter=`blur(${px}px)`;fn();g.restore()};
  [[330,.0,AC,.22],[470,.8,pxMix(AC,[150,110,255],.7),.17],[600,1.6,pxMix(AC,[90,220,255],.6),.14]].forEach(([y0,ph,c,a])=>{blur(26,()=>{g.beginPath();g.moveTo(-60,y0);for(let x=-60;x<=W+60;x+=30)g.lineTo(x,y0+Math.sin(x/170+ph)*70+Math.sin(x/80+ph*2)*22);g.lineTo(W+60,y0+200);for(let x=W+60;x>=-60;x-=30)g.lineTo(x,y0+230+Math.sin(x/140+ph+1)*50);g.closePath();const lg=g.createLinearGradient(0,y0-80,0,y0+260);lg.addColorStop(0,pxCss(c,0));lg.addColorStop(.35,pxCss(c,a));lg.addColorStop(1,pxCss(c,0));g.fillStyle=lg;g.fill()})});
  /* stars */
  for(let i=0;i<260;i++){const x=R()*W,y=R()*1150,r=.5+R()*1.7,a=.25+R()*.75;g.fillStyle=`rgba(255,255,255,${a*(1-y/1400)})`;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
  for(let i=0;i<26;i++){const x=R()*W,y=R()*900,r=6+R()*12;pxStar(g,x,y,r,i%3?'#fff':pxCss(GOLD),.5+R()*.5)}
  /* moon */
  const mx=870,my=330;blur(18,()=>{const rg=g.createRadialGradient(mx,my,40,mx,my,260);rg.addColorStop(0,'rgba(255,240,200,.5)');rg.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=rg;g.fillRect(mx-280,my-280,560,560)});
  const mg=g.createRadialGradient(mx-18,my-18,10,mx,my,76);mg.addColorStop(0,'#fffaf0');mg.addColorStop(1,'#eadcb4');g.fillStyle=mg;g.beginPath();g.arc(mx,my,74,0,7);g.fill();g.fillStyle='rgba(180,160,120,.22)';[[-22,-8,14],[18,16,10],[-4,30,8],[26,-26,7]].forEach(c=>{g.beginPath();g.arc(mx+c[0],my+c[1],c[2],0,7);g.fill()});
  /* mountains */
  const ridge=(y0,amp,seed,c,a,hi)=>{g.beginPath();g.moveTo(-20,H);for(let x=-20;x<=W+20;x+=12){const y=y0-amp*(vn(x/190+seed)*1.1+vn(x/70+seed*3)*.35)-Math.max(0,1-Math.abs(x-540)/380)*amp*.55;g.lineTo(x,y)}g.lineTo(W+20,H);g.closePath();const lg=g.createLinearGradient(0,y0-amp*1.6,0,y0+120);lg.addColorStop(0,pxCss(c,a));lg.addColorStop(1,pxCss(pxMix(c,NIGHT,.6),a));g.fillStyle=lg;g.fill();g.strokeStyle=pxCss(hi,.28);g.lineWidth=2.5;g.beginPath();for(let x=-20;x<=W+20;x+=12){const y=y0-amp*(vn(x/190+seed)*1.1+vn(x/70+seed*3)*.35)-Math.max(0,1-Math.abs(x-540)/380)*amp*.55;x===-20?g.moveTo(x,y):g.lineTo(x,y)}g.stroke()};
  ridge(930,250,1.3,pxMix([58,78,128],AC,.34),.95,pxMix(AC,[255,255,255],.7));ridge(1010,200,4.7,pxMix([38,52,98],AC,.3),.97,pxMix(AC,[255,255,255],.5));ridge(1090,140,8.2,pxMix([22,32,66],AC,.22),1,pxMix(AC,[255,255,255],.32));
  /* fog */
  const fg=g.createLinearGradient(0,980,0,1220);fg.addColorStop(0,'rgba(180,200,255,0)');fg.addColorStop(.6,pxCss(pxMix([200,215,255],AC,.4),.14));fg.addColorStop(1,'rgba(180,200,255,0)');g.fillStyle=fg;g.fillRect(0,980,W,240);
  /* gather items */
  const all=gardenList(),legs=all.filter(i=>i.t==='rare'&&String(i.kind).startsWith('leg_')),rares=all.filter(i=>i.t==='rare'&&!String(i.kind).startsWith('leg_')),decos=all.filter(i=>i.t==='deco'),trees=all.filter(i=>i.t==='tree').sort((a,b)=>b.sp.p-a.sp.p),flowers=all.filter(i=>i.t==='flower');
  const treeSvg=(it,sz)=>it.t==='tree'?plant(it.sp.p,col(it.subj),{sp:spOf(it.subj),sun:false,bloom:it.sp.bloom,fruit:it.sp.fruit,sway:false}):it.t==='flower'?flowerSvg(it.subj?col(it.subj):'#e8bcc6',S.subjects.indexOf(it.subj)):it.t==='deco'?deSvg(it.id):it.t==='rare'?(String(it.kind).startsWith('leg_')?legendTree(it.kind,{}):rareSvg(RARE[it.kind]?it.kind:'gold',{})):plant(.55,'#8a7348',{sp:spOf(it.subj),sun:false,wilt:true});
  const hero=legs[0]||rares[rares.length-1]||trees[0]||null,rest=[];
  legs.slice(1,3).forEach(i=>rest.push([i,1.15]));rares.filter(i=>i!==hero).slice(-4).forEach(i=>rest.push([i,1]));decos.slice(0,5).forEach(i=>rest.push([i,.7]));trees.filter(i=>i!==hero).slice(0,8).forEach(i=>rest.push([i,1]));flowers.slice(0,2).forEach(i=>rest.push([i,.55]));
  const pick=rest.slice(0,16),rows=[[],[],[]];pick.forEach((p,i)=>rows[[1,0,2,1,0,2][i%6]].push(p));
  const ground=(c1,c2,y0,amp,ph)=>{g.beginPath();g.moveTo(-20,H);for(let x=-20;x<=W+20;x+=20)g.lineTo(x,y0+Math.sin(x/210+ph)*amp+Math.sin(x/90+ph)*amp*.3);g.lineTo(W+20,H);g.closePath();const lg=g.createLinearGradient(0,y0-40,0,y0+260);lg.addColorStop(0,c1);lg.addColorStop(1,c2);g.fillStyle=lg;g.fill()};
  const gc=pxMix([40,88,62],AC,.35);
  const imgs=new Map();await Promise.all([hero,...pick.map(p=>p[0])].filter(Boolean).map(async it=>{if(imgs.has(it))return;imgs.set(it,await svgToImg(treeSvg(it),600))}));
  const draw=(it,cx,by,sz,aura)=>{const im=imgs.get(it);if(!im)return;if(aura){blur(24,()=>{const rg=g.createRadialGradient(cx,by-sz*.55,10,cx,by-sz*.55,sz*.75);const rc=pxRgb(RARE[it.kind]?RARE[it.kind][1]:T.a);rg.addColorStop(0,pxCss(rc,.5));rg.addColorStop(1,pxCss(rc,0));g.fillStyle=rg;g.fillRect(cx-sz,by-sz*1.5,sz*2,sz*2)})}
    g.save();g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(cx,by+2,sz*.3,sz*.045,0,0,7);g.fill();g.restore();g.drawImage(im,cx-sz/2,by-sz*.92,sz,sz)};
  /* back hill + hero */
  ground(pxCss(pxMix(gc,[255,255,255],.1)),pxCss(pxMix(gc,[0,0,0],.6)),1160,14,0.5);
  if(hero)draw(hero,540,1170,hero.t==='rare'&&String(hero.kind).startsWith('leg_')?640:420,true);
  const place=(row,list,by0,sz0,ph,amp)=>{const n=list.length;list.forEach(([it,k],i)=>{const cx=90+(900*(i+.5)/Math.max(1,n))+(R()-.5)*50,by=by0+Math.sin(cx/150+ph)*amp+(R()-.5)*10,sz=sz0*k*(it.t==='rare'&&String(it.kind).startsWith('leg_')?1.35:1);draw(it,cx,by,sz,it.t==='rare'&&String(it.kind).startsWith('leg_'))})};
  place(0,rows[0],1195,230,0.5,8);
  ground(pxCss(pxMix(gc,[255,255,255],.2)),pxCss(pxMix(gc,[0,0,0],.7)),1250,16,2.0);
  place(1,rows[1],1285,290,2.0,10);
  ground(pxCss(pxMix(gc,[255,255,255],.28)),pxCss(pxMix(gc,[0,0,0],.75)),1340,18,3.5);
  place(2,rows[2],1385,350,3.5,12);
  /* foreground grass + fireflies */
  for(let i=0;i<190;i++){const x=R()*W,y=1360+R()*60+Math.sin(x/130+3.5)*16,h=14+R()*34,l=(R()-.5)*18;g.strokeStyle=pxCss(pxMix(gc,[255,255,255],.25+R()*.4),.9);g.lineWidth=2+R()*1.6;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.3,y-h*.6,x+l,y-h);g.stroke()}
  [['#f4a6c0'],['#ffe08a'],['#ffffff'],['#c8a6ff']].forEach((c,k)=>{for(let i=0;i<7;i++){const x=R()*W,y=1395+R()*38,h=26+R()*30;g.strokeStyle=pxCss(pxMix(gc,[255,255,255],.3));g.lineWidth=2.5;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-h);g.stroke();g.fillStyle=c[0];g.beginPath();g.arc(x,y-h,7+R()*4,0,7);g.fill();g.fillStyle='#f2c94c';g.beginPath();g.arc(x,y-h,2.8,0,7);g.fill()}});
  for(let i=0;i<46;i++){const x=R()*W,y=700+R()*700,r=3+R()*5,a=.35+R()*.6;const rg=g.createRadialGradient(x,y,0,x,y,r*6);rg.addColorStop(0,`rgba(255,235,150,${a})`);rg.addColorStop(1,'rgba(255,235,150,0)');g.fillStyle=rg;g.fillRect(x-r*6,y-r*6,r*12,r*12);g.fillStyle=`rgba(255,250,210,${Math.min(1,a+.3)})`;g.beginPath();g.arc(x,y,r*.55,0,7);g.fill()}
  /* top + bottom shading */
  const tv=g.createLinearGradient(0,0,0,420);tv.addColorStop(0,'rgba(2,4,10,.7)');tv.addColorStop(1,'rgba(2,4,10,0)');g.fillStyle=tv;g.fillRect(0,0,W,420);
  const bv=g.createLinearGradient(0,1380,0,H);bv.addColorStop(0,'rgba(2,4,10,0)');bv.addColorStop(.35,'rgba(2,4,10,.7)');bv.addColorStop(1,'rgba(2,4,10,.92)');g.fillStyle=bv;g.fillRect(0,1380,W,H-1380);
  /* header */
  const gt=g.createLinearGradient(0,120,0,230);gt.addColorStop(0,'#fff3c4');gt.addColorStop(.6,'#ffcb52');gt.addColorStop(1,'#e59a1f');
  wtext(X,'کلکسیون من',W/2,118,34,700,'rgba(255,255,255,.62)');
  g.save();g.shadowColor='rgba(255,203,82,.55)';g.shadowBlur=36;wtext(X,`باغ ${S.name||'من'}`,W/2,222,112,800,gt);g.restore();
  const Lv=lvlOf(xpTotal()),ttl=rwTitleName();
  wtext(X,`سطح ${fa(Lv)} • ${LV[Math.min(LV.length-1,Lv-1)]}${ttl?' • '+ttl:''}`,W/2,284,38,600,'rgba(255,255,255,.82)');
  g.strokeStyle='rgba(255,203,82,.55)';g.lineWidth=2.4;g.beginPath();g.moveTo(300,330);g.lineTo(500,330);g.moveTo(580,330);g.lineTo(780,330);g.stroke();pxStar(g,540,330,13,'#ffcb52',1);
  /* stats panel */
  const px=56,py=1404,pw=968,ph2=292;wrr(X,px,py,pw,ph2,52,'rgba(8,12,26,.66)',pxCss(AC,.5),3);wrr(X,px+8,py+8,pw-16,ph2-16,46,null,'rgba(255,255,255,.07)',2);
  const owned=a=>a.length,stats=[['tree',fa(all.filter(i=>i.t==='tree').length),'درخت'],['crown',fa(legs.length),'افسانه‌ای'],['sprout',fa(rares.length),'درخت ویژه'],['gift',fa(S.rw.opened),'جعبه باز شد'],['quote',`${fa(S.rw.quotes.length)}/${fa(QL.length)}`,'جمله‌ی طلایی'],['layers',`${fa(decos.length)}/${fa(DECL.length)}`,'تزئینات']];
  stats.forEach((s,i)=>{const c=i%3,r=Math.floor(i/3),cx=px+pw-(c+.5)*(pw/3),cy=py+58+r*130;wicon(X,s[0],cx,cy-2,42,pxCss(GOLD),1.7);wtext(X,s[1],cx,cy+50,48,800,'#ffffff');wtext(X,s[2],cx,cy+86,25,500,'rgba(255,255,255,.62)')});
  g.strokeStyle='rgba(255,255,255,.1)';g.lineWidth=2;g.beginPath();g.moveTo(px+60,py+ph2/2);g.lineTo(px+pw-60,py+ph2/2);g.stroke();
  /* themes + hours */
  const hrs=Math.round(A.total/3600),th=[...THEMES.filter(t=>!t.lock).slice(0,0),...THEMES.filter(t=>t.lock&&rwHas('themes',t.id))],cur=THEMES.find(t=>t.id===S.theme);
  const qg=g.createLinearGradient(0,1730,0,1800);qg.addColorStop(0,'#fff3c4');qg.addColorStop(1,'#ffcb52');
  const q=QL.filter(x=>rwHas('quotes',x.id)).sort((a,b)=>b.r-a.r)[0],qt=q?q.t:'هر روز، یه قدم تا قله';
  wwrap(X,'«'+qt+'»',860,33,700).slice(0,2).forEach((l,i,a)=>{g.save();g.shadowColor='rgba(255,203,82,.5)';g.shadowBlur=18;wtext(X,l,W/2,(a.length>1?1748:1768)+i*44,31,700,qg);g.restore()});
  wtext(X,`${fa(hrs)} ساعت مطالعه  •  ${fa(A.streak)} روز پیاپی  •  ${fa(A.goalDays)} روز هدف`,W/2,1842,28,600,'rgba(255,255,255,.78)');
  const sw=[...(cur?[cur]:[]),...th.filter(t=>!cur||t.id!==cur.id)].slice(0,7);sw.forEach((t,i)=>{const cx=W/2+(i-(sw.length-1)/2)*58;g.fillStyle=t.c[1];g.beginPath();g.arc(cx,1866,17,0,7);g.fill();g.fillStyle=t.c[2];g.beginPath();g.arc(cx,1866,9,0,7);g.fill();g.strokeStyle=i===0?'#ffcb52':'rgba(255,255,255,.4)';g.lineWidth=i===0?4:2;g.beginPath();g.arc(cx,1866,17,0,7);g.stroke()});
  wtext(X,'درسینو',W/2,1912,24,800,'rgba(255,255,255,.5)');
  posterCv=X.c;return X.c}

ACT['coll-photo']=async()=>{
  sheet(`<h2>در حال ساخت عکس…</h2><p class="s">درخت‌ها و تزئیناتت دارن چیده می‌شن</p><div class="poster-wait">${ic('sprout',34)}</div>`,false);
  try{const cv=await makePoster(),url=cv.toDataURL('image/jpeg',.93);
    sheet(`<h2>کلکسیونت آماده‌ست</h2><p class="s">ذخیره کن یا برای دوستات بفرست</p><img class="rpt poster-img" src="${url}" alt="کلکسیون"><div class="row"><button class="btn" data-act="poster-share">${ic('share',18)}ذخیره / اشتراک‌گذاری</button></div><div class="row" style="margin-top:10px"><button class="btn ghost" data-act="poster-dl">${ic('image',18)}دانلود تصویر</button><button class="btn ghost" data-act="sheet-close">بستن</button></div>`)}
  catch(e){console.error(e);closeSheet();toast('ساخت عکس ممکن نشد')}};
ACT['poster-dl']=async()=>{if(!posterCv)return;const b=await new Promise(r=>posterCv.toBlob(r,'image/jpeg',.93));dlBlob(b,'darsino-collection.jpg');toast('تصویر ذخیره شد؛ اگه دانلود نشد از «ذخیره / اشتراک‌گذاری» استفاده کن')};
ACT['poster-share']=async()=>{if(!posterCv)return;const url=posterCv.toDataURL('image/jpeg',.93),FS=PLG('Filesystem'),SH=PLG('Share'),name=`darsino-collection-${isoDay(Date.now())}.jpg`;
  if(FS&&SH){try{const r=await FS.writeFile({path:name,data:url.split(',')[1],directory:'CACHE'});await SH.share({title:'کلکسیون درسینو',text:'باغ من توی درسینو',url:r.uri,dialogTitle:'ذخیره یا ارسال عکس'});return}catch(e){const m=String(e&&e.message||e);if(/cancel/i.test(m))return;console.error(e)}}
  const b=await new Promise(r=>posterCv.toBlob(r,'image/jpeg',.93)),file=new File([b],name,{type:'image/jpeg'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'کلکسیون درسینو'});return}catch(e){if(e&&e.name==='AbortError')return}}
  dlBlob(b,name);toast('اشتراک‌گذاری مستقیم پشتیبانی نشد؛ تصویر دانلود شد')};

/* ====================== JOZVE (جزوه) ====================== */
Object.assign(ICO,{
 jbook:'<path d="M5 4.5h11a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6"/>',
 jpen:'<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/>',jtext:'<path d="M5 6V4.5h14V6M12 4.5V19.5M9 19.5h6"/>',
 jhl:'<path d="M5 20h14M8 15l7-9 3 2.5-6 8.5z"/>',jeras:'<path d="M7 17l-3-3 9-9 6 6-6 6H7zM9 9l6 6"/>',
 jline:'<path d="M5 19L19 5"/>',jarrow:'<path d="M5 19L19 5M9 5h10v10"/>',jrect:'<rect x="4.5" y="6.5" width="15" height="11" rx="1.5"/>',jcirc:'<ellipse cx="12" cy="12" rx="8" ry="6.5"/>',jtri:'<path d="M12 5l8 14H4z"/>',
 jundo:'<path d="M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 8"/>',jredo:'<path d="M15 7l5 5-5 5M20 12H10a6 6 0 0 0 0 8"/>',
 jfsz:'<path d="M3 19L8 6l5 13M4.5 15h7M16 19v-8M13 14l3-3 3 3"/>',jbox:'<rect x="4.5" y="6.5" width="15" height="11" rx="2.5" stroke-dasharray="3 2"/>',
 jchk:'<rect x="4.5" y="5.5" width="5" height="5" rx="1"/><path d="M5.5 8l1.5 1.5 2.5-3M13 8h7M13 16h7"/><rect x="4.5" y="13.5" width="5" height="5" rx="1"/>',
 jalr:'<path d="M20 6H8M20 11H4M20 16H10M20 21H6"/>',jalc:'<path d="M18 6H6M20 11H4M17 16H7M19 21H5"/>',
 jflip:'<path d="M4 6h8v12H4zM12 6l8-1v14l-8-1M7 10h2M7 14h2"/>',jpages:'<rect x="5" y="3.5" width="9" height="12" rx="1.5"/><path d="M9 19.5h9a1.5 1.5 0 0 0 1.5-1.500V8"/>',
 jrot:'<path d="M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5"/>',jital:'<path d="M10 5h7M7 19h7M14 5l-4 14"/>',jstr:'<path d="M5 12h14M8.5 8c.4-2 2-3 3.5-3 2 0 3.5 1 3.5 2.5M8.5 16c.5 1.5 2 2.5 3.5 2.5 2 0 3.5-1 3.5-2.5"/>',jcol:'<circle cx="12" cy="12" r="8"/><circle cx="8.5" cy="10" r="1.2"/><circle cx="12" cy="7.5" r="1.2"/><circle cx="15.5" cy="10" r="1.2"/><path d="M10 17c1.5 1 4 .5 4-1.5"/>',jfont:'<path d="M3 18L8 6l5 12M4.8 14h6.4M14 18l3-7 3 7M15 16h4"/>',jmore:'<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>'});
const JZ_COV=[['#2f7d6d','#1d4f45'],['#3b5ba5','#243a70'],['#b5483d','#742a22'],['#d19130','#8a5a14'],['#7a4fa3','#4a2c6c'],['#2d8aa3','#195468'],['#4f5563','#2a2d36'],['#c25a86','#86325a']];
const JZ_PAP={cream:['#fbf6e8','#e0d4b0','#2b2a26','کرم'],white:['#ffffff','#d7e0ec','#1d232b','سفید'],yellow:['#fff6c4','#ead878','#2b2610','زرد'],mint:['#eaf7ef','#b9dac8','#1b2b22','سبز'],sky:['#eaf3ff','#b7cfee','#17243a','آبی'],dark:['#1b2030','#3a4262','#e8ecf5','شب']};
const JZ_PT={lined:'خط‌دار',grid:'شطرنجی',dots:'نقطه‌ای',blank:'ساده'},JZ_CV={plain:'ساده',dots:'نقطه',stripes:'راه‌راه',waves:'موج'};
const JZ_PEN=['#1d232b','#2563eb','#dc2626','#16a34a','#ea7a0c','#9333ea','#ffffff'],JZ_HL=['#ffe08a','#a8f0c6','#ffc0d6','#b9dcff','transparent'],JZ_TC=['#1d232b','#dc2626','#2563eb','#16a34a','#ea7a0c','#9333ea','#7a8494'];
const jzIdx=()=>S.jozve||(S.jozve=[]);
let jzV=null,jzT=0,jzF={q:'',subj:'all',star:false},jzImgCache=new Map(),jzForm=null;
const jzPlain=h=>nPlain(h||'');
/* ---------- sanitizer (rich) ---------- */
const jzOk=/^[#\w(),.\s%'"-]+$/;
function jzSan(h){
  const t=document.createElement('div');t.innerHTML=h;
  const A=new Set(['B','STRONG','I','EM','U','S','STRIKE','SPAN','MARK','UL','OL','LI','H1','H2','H3','DIV','P','BR','FONT','SUB','SUP','BLOCKQUOTE']);
  const walk=el=>{[...el.childNodes].forEach(c=>{
    if(c.nodeType===3)return;if(c.nodeType!==1){c.remove();return}
    walk(c);if(!A.has(c.tagName)){c.replaceWith(...c.childNodes);return}
    let st='';if(c.tagName==='FONT'){const v=c.getAttribute('color');if(v&&jzOk.test(v))st+='color:'+v+';'}
    ['color','background-color','font-size','font-family','text-align'].forEach(p=>{const v=c.style&&c.style.getPropertyValue(p);if(v&&jzOk.test(v))st+=p+':'+v+';'});
    const cls=(c.getAttribute('class')||'').split(/\s+/).filter(x=>['jck','bx','wv'].includes(x)).join(' '),dd=c.tagName==='DIV'&&cls.includes('jck')?c.getAttribute('data-d'):null;
    [...c.attributes].forEach(a=>c.removeAttribute(a.name));if(st)c.setAttribute('style',st);if(cls)c.setAttribute('class',cls);if(dd!==null)c.setAttribute('data-d',dd==='1'?'1':'0');
    if(c.tagName==='FONT'){const s=document.createElement('span');if(st)s.setAttribute('style',st);s.append(...c.childNodes);c.replaceWith(s)}})};
  walk(t);return t.innerHTML}
/* ---------- storage ---------- */
async function jzLoad(id){return await NIMG.get('nb:'+id)}
function jzNewPage(){return{id:Date.now()+Math.floor(Math.random()*999),html:'',ink:[],imgs:[]}}
function jzCapture(){if(!jzV)return;const pg=jzV.nb.pages[jzV.i],tx=$('#jz-text');if(pg&&tx&&jzV.dirtyText){pg.html=jzSan(tx.innerHTML);jzV.dirtyText=false}}
function jzFlush(){
  if(!jzV)return;jzCapture();const nb=jzV.nb;nb.upd=Date.now();nb.cur=jzV.i;NIMG.put('nb:'+nb.id,nb);
  const ix=jzIdx().find(x=>x.id===nb.id);if(ix){ix.upd=nb.upd;ix.pc=nb.pages.length;ix.cur=nb.cur;const first=nb.pages.find(p=>jzPlain(p.html));ix.snip=first?jzPlain(first.html).replace(/\s+/g,' ').slice(0,110):'';ix.search=nb.pages.map(p=>jzPlain(p.html)).join(' ').slice(0,1500)}
  save()}
const jzSoon=()=>{clearTimeout(jzT);jzT=setTimeout(jzFlush,600)};
async function jzImgSrc(im){if(jzImgCache.has(im.id))return jzImgCache.get(im.id);const v=await NIMG.get(im.id);if(v){jzImgCache.set(im.id,v);return v}return im.t}
async function jzDumpInto(out){for(const ix of jzIdx()){const nb=await jzLoad(ix.id);if(!nb)continue;out['nb:'+ix.id]=nb;for(const p of nb.pages)for(const im of(p.imgs||[])){const v=await NIMG.get(im.id);if(v)out[im.id]=v}}}
/* ---------- list ---------- */
function jzCover(n){
  const c=JZ_COV[n.color||0]||JZ_COV[0];
  return `<div class="jzc cv-${n.cover||'plain'}" style="--c1:${c[0]};--c2:${c[1]}" data-act="jz-open" data-id="${n.id}"><div class="jzc-spine"></div><div class="jzc-band"></div>${n.pin?`<span class="jzc-pin">${ic('npin',15)}</span>`:''}${n.star?`<span class="jzc-star">${ic('nst',15)}</span>`:''}<div class="jzc-lbl"><b>${esc(n.title)}</b><small>${n.subj?esc(n.subj):'جزوه'}${n.topic?' • '+esc(n.topic):''}</small></div><div class="jzc-meta"><span>${fa(n.pc||1)} صفحه</span></div>${n.snip?`<div class="jzc-snip">${esc(n.snip)}</div>`:''}<button class="jzc-more" data-act="jz-menu" data-id="${n.id}" aria-label="گزینه‌ها">${ic('jmore',18)}</button><div class="jzc-rib"></div></div>`}
function jzFiltered(){const q=jzF.q.trim().toLowerCase();return jzIdx().filter(n=>(jzF.subj==='all'||n.subj===jzF.subj)&&(!jzF.star||n.star)&&(!q||[n.title,n.subj,n.topic,n.book,(n.tags||[]).join(' '),n.search].join(' ').toLowerCase().includes(q))).sort((a,b)=>(b.pin?1:0)-(a.pin?1:0)||(b.upd||b.ts)-(a.upd||a.ts))}
const jzGrid=()=>{const a=jzFiltered();return a.length?`<div class="jzgrid">${a.map(jzCover).join('')}</div>`:`<div class="card"><p class="p" style="text-align:center;margin:8px 0">جزوه‌ای پیدا نشد.</p></div>`};
function jozveHtml(){
  const A=jzIdx();
  if(!A.length)return `<div class="card tint">${empty('jbook','هنوز جزوه‌ای نداری','یه جزوه‌ی واقعی بساز؛ توش بنویس، خط بکش، هایلایت کن، شکل بکش و عکس بذار. صفحه‌هاش رو مثل کتاب ورق می‌زنی.',['ساخت اولین جزوه','jz-new'])}</div>`;
  return `<div class="kpis"><div class="kpi"><span>جزوه‌ها</span><b>${fa(A.length)}</b></div><div class="kpi"><span>کل صفحه‌ها</span><b>${fa(A.reduce((n,x)=>n+(x.pc||1),0))}</b></div></div>
  <div class="nsearch">${ic('nsrch',18)}<input id="jz-q" class="tx" placeholder="جستجو توی جزوه‌ها و متن صفحه‌ها..." value="${esc(jzF.q)}" autocomplete="off"></div>
  <div class="fbar" style="flex-wrap:wrap"><button class="chip ${jzF.star?'on':''}" data-act="jz-fs">${ic('nst',13)} مهم</button>${S.subjects.length>1?['all',...S.subjects].map(s=>`<button class="chip ${jzF.subj===s?'on':''}" data-act="jz-fsub" data-s="${esc(s)}">${s==='all'?'همه‌ی درس‌ها':esc(s)}</button>`).join(''):''}</div>
  <div id="jz-list">${jzGrid()}</div>`}
document.addEventListener('input',e=>{if(e.target.id==='jz-q'){jzF.q=e.target.value;const l=$('#jz-list');if(l)l.innerHTML=jzGrid()}});
ACT['jz-fs']=()=>{jzF.star=!jzF.star;renderLearn()};ACT['jz-fsub']=a=>{jzF.subj=a.dataset.s;renderLearn()};
/* ---------- create / edit form ---------- */
function jzFormOpen(id){
  const b=id?jzIdx().find(x=>x.id===+id||String(x.id)===String(id)):null;
  jzForm=b?{id:b.id,title:b.title,subj:b.subj||'',book:b.book||'',topic:b.topic||'',color:b.color||0,cover:b.cover||'plain',paper:b.paper||'lined',pcol:b.pcol||'cream',tags:(b.tags||[]).slice(),star:!!b.star,pin:!!b.pin,mastery:b.mastery||0}:{id:null,title:'',subj:(typeof subj!=='undefined'&&subj)||S.subjects[0]||'',book:'',topic:'',color:Math.floor(Math.random()*JZ_COV.length),cover:'plain',paper:'lined',pcol:'cream',tags:[],star:false,pin:false,mastery:0};
  const f=jzForm;
  sheet(`<h2>${b?'مشخصات جزوه':'جزوه‌ی جدید'}</h2>
  <div class="jzprev" id="jz-prev">${jzCover({id:0,title:f.title||'عنوان جزوه',subj:f.subj,topic:f.topic,color:f.color,cover:f.cover,pc:1,ts:Date.now()}).replace('data-act="jz-open"','')}</div>
  <label class="lb">عنوان جزوه</label><input class="tx" id="jf-t" value="${esc(f.title)}" placeholder="مثلاً جزوه‌ی ریاضی - فصل ۳" autocomplete="off">
  <label class="lb">درس</label><select class="tx" id="jf-s">${subjOpts(f.subj)}</select>
  <div class="ngrid"><div><label class="lb">منبع / کتاب</label><input class="tx" id="jf-b" value="${esc(f.book)}" placeholder="اختیاری"></div><div><label class="lb">مبحث</label><input class="tx" id="jf-p" value="${esc(f.topic)}" placeholder="اختیاری"></div></div>
  <label class="lb">رنگ جلد</label><div class="nsw">${JZ_COV.map((c,i)=>`<button class="sw-c ${f.color===i?'on':''}" data-act="jf-col" data-i="${i}" style="background:${c[0]}" aria-label="رنگ"></button>`).join('')}</div>
  <label class="lb">طرح جلد</label><div class="seg mini" id="jf-cv">${Object.entries(JZ_CV).map(([k,l])=>`<button data-act="jf-cov" data-k="${k}" class="${f.cover===k?'on':''}">${l}</button>`).join('')}</div>
  <label class="lb">نوع کاغذ</label><div class="seg mini" id="jf-pp">${Object.entries(JZ_PT).map(([k,l])=>`<button data-act="jf-pap" data-k="${k}" class="${f.paper===k?'on':''}">${l}</button>`).join('')}</div>
  <label class="lb">رنگ کاغذ</label><div class="nsw" id="jf-pc">${Object.entries(JZ_PAP).map(([k,v])=>`<button class="sw-c ${f.pcol===k?'on':''}" data-act="jf-pcol" data-k="${k}" style="background:${v[0]}" aria-label="${v[3]}"></button>`).join('')}</div>
  <label class="lb">برچسب‌ها (با ویرگول جدا کن)</label><input class="tx" id="jf-g" value="${esc(f.tags.join('، '))}" placeholder="مثلاً فرمول، مرور">
  <div class="row" style="gap:10px;margin:12px 0 0"><button class="chip ${f.star?'on':''}" data-act="jf-tg" data-k="star">${ic('nst',14)} مهمه</button><button class="chip ${f.pin?'on':''}" data-act="jf-tg" data-k="pin">${ic('npin',14)} سنجاق بالا</button></div>
  <div class="row" style="margin-top:16px"><button class="btn ghost" data-act="sheet-close">انصراف</button><button class="btn" data-act="jz-save">${b?'ذخیره':'ساخت جزوه'}</button></div>`)}
const jzPrev=()=>{const e=$('#jz-prev');if(!e)return;const f=jzForm;f.title=($('#jf-t')||{}).value||f.title;e.innerHTML=jzCover({id:0,title:f.title||'عنوان جزوه',subj:($('#jf-s')||{}).value||f.subj,topic:($('#jf-p')||{}).value||'',color:f.color,cover:f.cover,pc:1,ts:Date.now()}).replace('data-act="jz-open"','')};
document.addEventListener('input',e=>{if(['jf-t','jf-p'].includes(e.target.id))jzPrev()});
ACT['jz-new']=()=>jzFormOpen();
ACT['jf-col']=a=>{jzForm.color=+a.dataset.i;$$('.nsw .sw-c[data-act=jf-col]').forEach(b=>b.classList.toggle('on',b===a));jzPrev()};
ACT['jf-cov']=a=>{jzForm.cover=a.dataset.k;$$('#jf-cv button').forEach(b=>b.classList.toggle('on',b===a));jzPrev()};
ACT['jf-pap']=a=>{jzForm.paper=a.dataset.k;$$('#jf-pp button').forEach(b=>b.classList.toggle('on',b===a))};
ACT['jf-pcol']=a=>{jzForm.pcol=a.dataset.k;$$('#jf-pc .sw-c').forEach(b=>b.classList.toggle('on',b===a))};
ACT['jf-tg']=a=>{const k=a.dataset.k;jzForm[k]=!jzForm[k];a.classList.toggle('on',jzForm[k])};
ACT['jz-save']=async()=>{
  const f=jzForm,title=$('#jf-t').value.trim()||[$('#jf-s').value,$('#jf-p').value.trim()].filter(Boolean).join(' – ')||'جزوه‌ی من',now=Date.now();
  const meta={title,subj:$('#jf-s').value,book:$('#jf-b').value.trim(),topic:$('#jf-p').value.trim(),color:f.color,cover:f.cover,paper:f.paper,pcol:f.pcol,tags:$('#jf-g').value.split(/[,،]/).map(x=>x.trim().replace(/^#/,'')).filter(Boolean),star:f.star,pin:f.pin,mastery:f.mastery};
  if(f.id){const ix=jzIdx().find(x=>x.id===f.id);Object.assign(ix,meta);ix.upd=now;const nb=await jzLoad(f.id);if(nb){Object.assign(nb,meta);NIMG.put('nb:'+f.id,nb);if(jzV&&jzV.nb.id===f.id){Object.assign(jzV.nb,meta);jzApplyPaper()}}save();closeSheet();renderAll();toast(`${ic('check',18)} ذخیره شد`)}
  else{const id=now,nb=Object.assign({id,ts:now,upd:now,cur:0,pages:[jzNewPage()]},meta);jzIdx().push(Object.assign({id,ts:now,upd:now,pc:1,cur:0,snip:'',search:''},meta));await NIMG.put('nb:'+id,nb);save();closeSheet();renderAll();jzOpen(id)}};
ACT['jz-menu']=a=>{const n=jzIdx().find(x=>String(x.id)===a.dataset.id);if(!n)return;
  sheet(`<h2>${esc(n.title)}</h2><div class="jzm"><button class="btn ghost" data-act="jz-edit" data-id="${n.id}">${ic('jpen',18)}مشخصات و رنگ جلد</button><button class="btn ghost" data-act="jz-star" data-id="${n.id}">${ic('nst',18)}${n.star?'برداشتن علامت مهم':'علامت مهم'}</button><button class="btn ghost" data-act="jz-pin" data-id="${n.id}">${ic('npin',18)}${n.pin?'برداشتن سنجاق':'سنجاق بالا'}</button><button class="btn ghost" data-act="jz-copy" data-id="${n.id}">${ic('ncopy',18)}کپی متن همه‌ی صفحه‌ها</button><button class="btn ghost danger" data-act="jz-del" data-id="${n.id}">${ic('trash',18)}حذف جزوه</button></div>`)};
ACT['jz-edit']=a=>{closeSheet();setTimeout(()=>jzFormOpen(a.dataset.id),260)};
ACT['jz-star']=a=>{const n=jzIdx().find(x=>String(x.id)===a.dataset.id);n.star=!n.star;save();closeSheet();renderAll()};
ACT['jz-pin']=a=>{const n=jzIdx().find(x=>String(x.id)===a.dataset.id);n.pin=!n.pin;save();closeSheet();renderAll()};
ACT['jz-copy']=async a=>{const nb=await jzLoad(a.dataset.id);if(!nb)return;const t=nb.pages.map((p,i)=>`— صفحه ${fa(i+1)} —\n${jzPlain(p.html)}`).join('\n\n');try{await navigator.clipboard.writeText(`${nb.title}\n\n${t}`);toast(`${ic('check',18)} متن جزوه کپی شد`)}catch(e){toast('کپی ممکن نشد')}closeSheet()};
ACT['jz-del']=a=>{sheet(`<h2>حذف جزوه؟</h2><p class="s">همه‌ی صفحه‌ها و عکس‌های این جزوه پاک می‌شن و برنمی‌گردن.</p><div class="row"><button class="btn ghost" data-act="sheet-close">انصراف</button><button class="btn danger" data-act="jz-del2" data-id="${a.dataset.id}">حذف</button></div>`)};
ACT['jz-del2']=async a=>{closeSheet();const i=jzIdx().findIndex(x=>String(x.id)===a.dataset.id);if(i<0)return;const [rm]=jzIdx().splice(i,1);const nb=await jzLoad(rm.id);if(nb)for(const p of nb.pages)for(const im of(p.imgs||[]))NIMG.del(im.id);NIMG.del('nb:'+rm.id);if(jzV&&jzV.nb.id===rm.id)jzClose(true);save();renderAll();toast('جزوه حذف شد')};
/* ---------- editor shell ---------- */
function jzEl(){let e=$('#jz');if(!e){e=document.createElement('div');e.id='jz';document.body.appendChild(e)}return e}
async function jzOpen(id){
  const nb=await jzLoad(id);if(!nb){toast('این جزوه پیدا نشد');return}
  jzV={nb,i:Math.min(nb.cur||0,nb.pages.length-1),mode:'text',tool:'pen',color:'#1d232b',size:3,shape:'l',hist:[],redo:[],sel:null,dirtyText:false,sub:null};
  if(nb.paper==='dark'||nb.pcol==='dark')jzV.color='#ffffff';
  jzBuild();const e=jzEl();e.classList.add('on');document.body.classList.add('noscroll');jzMode('text')}
ACT['jz-open']=a=>{if(a.dataset.id)jzOpen(+a.dataset.id)};
function jzClose(force){if(!jzV)return;clearTimeout(jzT);jzFlush();const e=$('#jz');if(e){e.classList.remove('on');setTimeout(()=>{if(!e.classList.contains('on'))e.innerHTML=''},320)}document.body.classList.remove('noscroll');jzV=null;if(!force)renderAll()}
ACT['jz-back']=()=>jzClose();
function jzBuild(){
  const e=jzEl(),nb=jzV.nb;
  e.innerHTML=`<div class="jz-top"><button class="ib" data-act="jz-back" aria-label="بستن">${ic('x',20)}</button><div class="jz-tt"><b>${esc(nb.title)}</b><small id="jz-pn"></small></div><button class="ib" data-act="jz-pages" aria-label="صفحه‌ها">${ic('jpages',19)}</button><button class="ib" data-act="jz-more" aria-label="گزینه‌ها">${ic('jmore',19)}</button></div>
  <div class="jz-stage" id="jz-stage"><div class="jz-book" id="jz-book"><div class="jz-paper" id="jz-paper"><div class="jz-spiral"></div><div class="jz-imgs" id="jz-imgs"></div><div class="jz-text" id="jz-text" contenteditable="true" dir="rtl" data-ph="اینجا بنویس..."></div><canvas class="jz-ink" id="jz-ink"></canvas></div></div></div>
  <div class="jz-dock"><div class="jz-ctx" id="jz-ctx"></div><div class="jz-bar"><button class="jz-nv" data-act="jz-pv" aria-label="صفحه‌ی قبل">${ic('nchev',20)}</button><div class="jz-modes" id="jz-modes">${[['text','jtext','متن'],['draw','jpen','نقاشی'],['img','nimg','عکس'],['read','jflip','ورق‌زدن']].map(([k,i,l])=>`<button data-act="jz-mode" data-m="${k}">${ic(i,19)}<span>${l}</span></button>`).join('')}</div><button class="jz-nv r" data-act="jz-nx" aria-label="صفحه‌ی بعد">${ic('nchev',20)}</button></div></div>
  <input type="file" id="jz-file" accept="image/*" multiple style="display:none">`;
  const tx=$('#jz-text');
  tx.addEventListener('input',()=>{jzV.dirtyText=true;jzSoon()});
  tx.addEventListener('paste',ev=>{ev.preventDefault();document.execCommand('insertText',false,(ev.clipboardData||window.clipboardData).getData('text/plain'))});
  tx.addEventListener('click',ev=>{const c=ev.target.closest('.jck');if(c&&ev.offsetX>c.clientWidth-30&&ev.target===c){c.dataset.d=c.dataset.d==='1'?'0':'1';jzV.dirtyText=true;jzSoon()}});
  e.addEventListener('pointerdown',ev=>{const b=ev.target.closest('[data-cmd]');if(b){ev.preventDefault();jzCmd(b.dataset.cmd,b.dataset.v)}},{passive:false});
  $('#jz-file').onchange=async ev=>{const fs=[...ev.target.files];ev.target.value='';for(const f of fs)await jzAddImg(f)};
  new ResizeObserver(()=>jzSizeInk()).observe($('#jz-paper'));
  jzInkEvents();jzApplyPaper();jzRenderPage()}
function jzApplyPaper(){
  const nb=jzV.nb,p=$('#jz-paper');if(!p)return;const c=JZ_PAP[nb.pcol||'cream'];
  p.dataset.p=nb.paper||'lined';p.style.setProperty('--pb',c[0]);p.style.setProperty('--pl',c[1]);p.style.setProperty('--pt',c[2]);p.classList.toggle('pdark',nb.pcol==='dark')}
function jzRenderPage(){
  const nb=jzV.nb,pg=nb.pages[jzV.i];if(!pg)return;
  $('#jz-text').innerHTML=pg.html||'';$('#jz-pn').textContent=`صفحه ${fa(jzV.i+1)} از ${fa(nb.pages.length)}`;
  jzV.hist=[];jzV.redo=[];jzV.sel=null;jzRenderImgs();jzSizeInk();jzCtx()}
/* ---------- modes + context bars ---------- */
function jzMode(m){
  jzCapture();jzV.mode=m;jzV.sub=null;const p=$('#jz-paper'),tx=$('#jz-text');
  p.dataset.mode=m;tx.contentEditable=m==='text'?'true':'false';
  $$('#jz-modes button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));
  jzV.sel=null;jzRenderImgs();jzCtx();
  if(m==='text'){}else{const s=window.getSelection&&window.getSelection();s&&s.removeAllRanges&&s.removeAllRanges();if(document.activeElement)document.activeElement.blur()}}
ACT['jz-mode']=a=>jzMode(a.dataset.m);
const jzB=(cmd,ic_,v,on)=>`<button class="jzt ${on?'on':''}" data-cmd="${cmd}"${v?` data-v="${v}"`:''} aria-label="${cmd}">${ic(ic_,18)}</button>`;
const jzSw=(cols,cmd,cur)=>cols.map(c=>`<button class="jzsw ${cur===c?'on':''}" data-cmd="${cmd}" data-v="${c}" style="--c:${c==='transparent'?'#fff':c}" aria-label="${c}">${c==='transparent'?ic('nclr',12):''}</button>`).join('');
function jzCtx(){
  const e=$('#jz-ctx');if(!e||!jzV)return;const v=jzV;let h='';
  if(v.mode==='text'){
    h=`<div class="jzrow">${jzB('bold','nbold')}${jzB('italic','jital')}${jzB('underline','nund')}${jzB('strike','jstr')}${jzB('hlmenu','jhl')}${jzB('colmenu','jcol')}${jzB('h2','nh')}${jzB('sz+','jfsz')}${jzB('box','jbox')}${jzB('ul','nlist')}${jzB('ol','nol')}${jzB('chk','jchk')}${jzB('al-r','jalr')}${jzB('al-c','jalc')}${jzB('fmenu','jfont')}${jzB('clr','jeras')}${jzB('undo','nundo')}${jzB('redo','jredo')}</div>`;
    if(v.sub==='hl')h+=`<div class="jzrow sub">${jzSw(JZ_HL,'hl')}</div>`;
    if(v.sub==='col')h+=`<div class="jzrow sub">${jzSw(JZ_TC,'fc')}</div>`;
    if(v.sub==='font')h+=`<div class="jzrow sub">${[['IRANSansX','ایران‌سنس'],['Peyda','پیدا'],['Doran','دوران'],['Vazirmatn','وزیر']].map(([f,l])=>`<button class="chip" data-cmd="font" data-v="${f}" style="font-family:'${f}'">${l}</button>`).join('')}${[['wv','خط موجی']].map(([f,l])=>`<button class="chip" data-cmd="wave">${l}</button>`).join('')}</div>`}
  else if(v.mode==='draw'){
    const T=[['pen','jpen'],['hl','jhl'],['eras','jeras']],SH=[['l','jline'],['a','jarrow'],['r','jrect'],['o','jcirc'],['t','jtri']];
    h=`<div class="jzrow">${T.map(([k,i])=>`<button class="jzt ${v.tool===k?'on':''}" data-act="jz-tool" data-t="${k}">${ic(i,19)}</button>`).join('')}<span class="jzdiv"></span>${SH.map(([k,i])=>`<button class="jzt ${v.tool==='shape'&&v.shape===k?'on':''}" data-act="jz-shape" data-s="${k}">${ic(i,19)}</button>`).join('')}<span class="jzdiv"></span><button class="jzt" data-act="jz-undo">${ic('jundo',19)}</button><button class="jzt" data-act="jz-redo">${ic('jredo',19)}</button><button class="jzt" data-act="jz-clearink" aria-label="پاک کردن نقاشی">${ic('trash',18)}</button></div>
    <div class="jzrow sub">${v.tool!=='eras'?JZ_PEN.map(c=>`<button class="jzsw ${v.color===c?'on':''}" data-act="jz-pcol" data-c="${c}" style="--c:${c}"></button>`).join(''):''}<span class="jzdiv"></span>${[2,4,8].map((s,i)=>`<button class="jzsz ${v.size===s?'on':''}" data-act="jz-psz" data-s="${s}"><i style="height:${s+1}px"></i></button>`).join('')}</div>`}
  else if(v.mode==='img'){
    const im=v.sel!=null?v.nb.pages[v.i].imgs.find(x=>x.id===v.sel):null;
    h=`<div class="jzrow"><button class="btn small" data-act="jz-addimg" style="width:auto;flex:none">${ic('nimg',17)} افزودن عکس</button>${im?`<button class="jzt" data-act="jz-isz" data-d="-1">−</button><button class="jzt" data-act="jz-isz" data-d="1">+</button><button class="jzt" data-act="jz-irot">${ic('jrot',18)}</button><button class="chip" data-act="jz-ifr">${['بدون قاب','سفید','چسب'][im.f||0]}</button><button class="jzt danger" data-act="jz-idel">${ic('trash',18)}</button>`:'<span class="jzhint">روی عکس بزن تا انتخاب بشه</span>'}</div>`}
  else h=`<div class="jzrow"><span class="jzhint">برای ورق زدن، صفحه رو بکش یا از فلش‌ها استفاده کن</span></div>`;
  e.innerHTML=h}
/* ---------- text commands ---------- */
function jzCmd(c,val){
  const tx=$('#jz-text');if(!tx||jzV.mode!=='text')return;tx.focus();const d=document;d.execCommand('styleWithCSS',false,true);
  const simple={bold:'bold',italic:'italic',underline:'underline',strike:'strikeThrough',ul:'insertUnorderedList',ol:'insertOrderedList',undo:'undo',redo:'redo',clr:'removeFormat','al-r':'justifyRight','al-c':'justifyCenter'};
  if(c==='hlmenu'){jzV.sub=jzV.sub==='hl'?null:'hl';return jzCtx()}if(c==='colmenu'){jzV.sub=jzV.sub==='col'?null:'col';return jzCtx()}if(c==='fmenu'){jzV.sub=jzV.sub==='font'?null:'font';return jzCtx()}
  if(simple[c])d.execCommand(simple[c]);
  else if(c==='hl')d.execCommand('hiliteColor',false,val==='transparent'?'transparent':val);
  else if(c==='fc')d.execCommand('foreColor',false,val);
  else if(c==='font')d.execCommand('fontName',false,val);
  else if(c==='h2'){const f=String(d.queryCommandValue('formatBlock')).toLowerCase();d.execCommand('formatBlock',false,f==='h2'?'div':'h2')}
  else if(c==='sz+'){const cur=+(d.queryCommandValue('fontSize')||3);d.execCommand('fontSize',false,cur>=6?3:cur+1)}
  else if(c==='box'||c==='wave'){const s=window.getSelection();if(s.rangeCount&&!s.isCollapsed){const sp=d.createElement('span');sp.className=c==='box'?'bx':'wv';try{s.getRangeAt(0).surroundContents(sp)}catch(e){}}}
  else if(c==='chk')d.execCommand('insertHTML',false,'<div class="jck" data-d="0"><br></div>');
  jzV.dirtyText=true;jzSoon()}
/* ---------- ink ---------- */
const jzCv=()=>$('#jz-ink'),jzW=()=>$('#jz-paper').clientWidth||360;
function jzSizeInk(){const c=jzCv(),p=$('#jz-paper');if(!c||!p)return;const w=p.clientWidth,h=p.clientHeight,dpr=Math.min(2,devicePixelRatio||1);if(c.width!==Math.round(w*dpr)||c.height!==Math.round(h*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);c.style.width=w+'px';c.style.height=h+'px'}jzRedraw()}
function jzStroke(g,s,k){
  const P=s.p;if(!P||!P.length)return;g.save();g.lineCap='round';g.lineJoin='round';g.strokeStyle=s.c;g.fillStyle=s.c;const kw=k*1000/360;g.lineWidth=Math.max(1,s.w*kw);
  if(s.k==='h'){g.globalAlpha=.4;g.lineCap='butt';g.lineWidth=s.w*kw*3.2}
  g.beginPath();
  if(s.k==='s'){const[a,b]=[P[0],P[P.length-1]],x1=a[0]*k,y1=a[1]*k,x2=b[0]*k,y2=b[1]*k;
    if(s.s==='l'||s.s==='a'){g.moveTo(x1,y1);g.lineTo(x2,y2);if(s.s==='a'){const an=Math.atan2(y2-y1,x2-x1),L=14+s.w*kw*1.2;g.moveTo(x2,y2);g.lineTo(x2-L*Math.cos(an-.45),y2-L*Math.sin(an-.45));g.moveTo(x2,y2);g.lineTo(x2-L*Math.cos(an+.45),y2-L*Math.sin(an+.45))}}
    else if(s.s==='r'){g.rect(Math.min(x1,x2),Math.min(y1,y2),Math.abs(x2-x1),Math.abs(y2-y1))}
    else if(s.s==='o'){g.ellipse((x1+x2)/2,(y1+y2)/2,Math.abs(x2-x1)/2||1,Math.abs(y2-y1)/2||1,0,0,7)}
    else if(s.s==='t'){g.moveTo((x1+x2)/2,Math.min(y1,y2));g.lineTo(Math.max(x1,x2),Math.max(y1,y2));g.lineTo(Math.min(x1,x2),Math.max(y1,y2));g.closePath()}
    g.stroke()}
  else if(P.length===1){g.arc(P[0][0]*k,P[0][1]*k,Math.max(.8,s.w*kw/2),0,7);g.fill()}
  else{g.moveTo(P[0][0]*k,P[0][1]*k);for(let i=1;i<P.length-1;i++){const mx=(P[i][0]+P[i+1][0])/2*k,my=(P[i][1]+P[i+1][1])/2*k;g.quadraticCurveTo(P[i][0]*k,P[i][1]*k,mx,my)}const L=P[P.length-1];g.lineTo(L[0]*k,L[1]*k);g.stroke()}
  g.restore()}
function jzRedraw(extra){const c=jzCv();if(!c||!jzV)return;const g=c.getContext('2d'),dpr=c.width/(c.clientWidth||1),k=jzW()/1000;g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,c.width,c.height);(jzV.nb.pages[jzV.i].ink||[]).forEach(s=>jzStroke(g,s,k));if(extra)jzStroke(g,extra,k)}
function jzHit(s,x,y,r){const P=s.p;if(s.k==='s'){const[a,b]=[P[0],P[P.length-1]];let pts=[];const N=24;if(s.s==='l'||s.s==='a')for(let i=0;i<=N;i++)pts.push([a[0]+(b[0]-a[0])*i/N,a[1]+(b[1]-a[1])*i/N]);else{const x1=Math.min(a[0],b[0]),x2=Math.max(a[0],b[0]),y1=Math.min(a[1],b[1]),y2=Math.max(a[1],b[1]);for(let i=0;i<=N;i++){const t=i/N;pts.push([x1+(x2-x1)*t,y1],[x1+(x2-x1)*t,y2],[x1,y1+(y2-y1)*t],[x2,y1+(y2-y1)*t])}}return pts.some(q=>Math.hypot(q[0]-x,q[1]-y)<r)}
  for(let i=0;i<P.length;i++){if(Math.hypot(P[i][0]-x,P[i][1]-y)<r)return true;if(i&&Math.hypot((P[i][0]+P[i-1][0])/2-x,(P[i][1]+P[i-1][1])/2-y)<r)return true}return false}
function jzInkEvents(){
  const c=jzCv();let cur=null,act=false;
  const pos=ev=>{const r=c.getBoundingClientRect(),k=1000/r.width;return[Math.round((ev.clientX-r.left)*k),Math.round((ev.clientY-r.top)*k)]};
  c.addEventListener('pointerdown',ev=>{if(!jzV||jzV.mode!=='draw')return;ev.preventDefault();c.setPointerCapture(ev.pointerId);act=true;const p=pos(ev),v=jzV;
    if(v.tool==='eras'){v.eraseSnap=v.nb.pages[v.i].ink.slice();jzErase(p);return}
    cur={k:v.tool==='shape'?'s':v.tool==='hl'?'h':'p',s:v.shape,c:v.tool==='hl'&&v.color==='#ffffff'?'#ffe08a':v.color,w:v.tool==='hl'?v.size*1.5:v.size,p:[p]};if(v.tool==='hl'&&v.color==='#1d232b')cur.c='#ffd84a';jzRedraw(cur)},{passive:false});
  c.addEventListener('pointermove',ev=>{if(!act||!jzV)return;const p=pos(ev),v=jzV;if(v.tool==='eras'){jzErase(p);return}if(!cur)return;
    if(cur.k==='s'){cur.p=[cur.p[0],p]}else{const L=cur.p[cur.p.length-1];if(Math.hypot(p[0]-L[0],p[1]-L[1])>2.2)cur.p.push(p)}jzRedraw(cur)});
  const end=()=>{if(!act||!jzV)return;act=false;const v=jzV,pg=v.nb.pages[v.i];
    if(v.tool==='eras'){if(v.eraseSnap&&v.eraseSnap.length!==pg.ink.length){v.hist.push(v.eraseSnap);v.redo=[];jzSoon()}v.eraseSnap=null;return}
    if(cur){if(cur.k==='s'&&cur.p.length<2){cur=null;jzRedraw();return}v.hist.push(pg.ink.slice());if(v.hist.length>60)v.hist.shift();v.redo=[];pg.ink=pg.ink.concat([cur]);cur=null;jzRedraw();jzSoon()}};
  c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end)}
function jzErase(p){const pg=jzV.nb.pages[jzV.i],n=pg.ink.length;pg.ink=pg.ink.filter(s=>!jzHit(s,p[0],p[1],20));if(pg.ink.length!==n)jzRedraw()}
ACT['jz-tool']=a=>{jzV.tool=a.dataset.t;if(jzV.tool==='hl'&&jzV.color==='#ffffff')jzV.color='#1d232b';jzCtx()};
ACT['jz-shape']=a=>{jzV.tool='shape';jzV.shape=a.dataset.s;jzCtx()};
ACT['jz-pcol']=a=>{jzV.color=a.dataset.c;jzCtx()};ACT['jz-psz']=a=>{jzV.size=+a.dataset.s;jzCtx()};
ACT['jz-undo']=()=>{const v=jzV,pg=v.nb.pages[v.i];if(!v.hist.length)return;v.redo.push(pg.ink.slice());pg.ink=v.hist.pop();jzRedraw();jzSoon()};
ACT['jz-redo']=()=>{const v=jzV,pg=v.nb.pages[v.i];if(!v.redo.length)return;v.hist.push(pg.ink.slice());pg.ink=v.redo.pop();jzRedraw();jzSoon()};
ACT['jz-clearink']=()=>{const v=jzV,pg=v.nb.pages[v.i];if(!pg.ink.length)return;v.hist.push(pg.ink.slice());pg.ink=[];v.redo=[];jzRedraw();jzSoon()};
/* ---------- images ---------- */
async function jzAddImg(file){
  try{const m=await nimgMake(file),id='jm'+Date.now()+Math.random().toString(36).slice(2,6);await NIMG.put(id,m.f);jzImgCache.set(id,m.f);
    const pg=jzV.nb.pages[jzV.i];pg.imgs.push({id,t:m.t,x:200,y:180+pg.imgs.length*40,w:520,r:0,f:1});jzV.sel=id;jzSoon();jzRenderImgs();jzCtx()}catch(e){toast('این عکس خونده نشد')}}
ACT['jz-addimg']=()=>$('#jz-file').click();
async function jzRenderImgs(){
  const box=$('#jz-imgs');if(!box||!jzV)return;const pg=jzV.nb.pages[jzV.i],W=jzW();
  box.innerHTML=(pg.imgs||[]).map(im=>`<div class="jzi f${im.f||0}${jzV.sel===im.id?' sel':''}" data-id="${im.id}" style="left:${im.x/10}%;top:${im.y/1000*W}px;width:${im.w/10}%;transform:rotate(${im.r||0}deg)"><img src="${im.t}" alt="" draggable="false"><i class="rz"></i></div>`).join('');
  for(const im of pg.imgs){const el=box.querySelector(`[data-id="${im.id}"] img`);if(el){const s=await jzImgSrc(im);if(el.isConnected&&s)el.src=s}}}
(function(){let d=null;
  document.addEventListener('pointerdown',ev=>{const el=ev.target.closest&&ev.target.closest('.jzi');if(!el||!jzV||jzV.mode!=='img')return;ev.preventDefault();const pg=jzV.nb.pages[jzV.i],im=pg.imgs.find(x=>x.id===el.dataset.id);if(!im)return;
    if(jzV.sel!==im.id){jzV.sel=im.id;$$('.jzi').forEach(x=>x.classList.toggle('sel',x===el));jzCtx()}
    d={im,el,rz:ev.target.classList.contains('rz'),sx:ev.clientX,sy:ev.clientY,ox:im.x,oy:im.y,ow:im.w,k:1000/jzW()};el.setPointerCapture&&el.setPointerCapture(ev.pointerId)},{passive:false});
  document.addEventListener('pointermove',ev=>{if(!d)return;const dx=(ev.clientX-d.sx)*d.k,dy=(ev.clientY-d.sy)*d.k,W=jzW();
    if(d.rz){d.im.w=Math.max(120,Math.min(1000,d.ow-dx));d.im.x=d.ox+(d.ow-d.im.w)*0+0;d.el.style.width=d.im.w/10+'%'}
    else{d.im.x=Math.max(-100,Math.min(900,d.ox+dx));d.im.y=Math.max(0,d.oy+dy);d.el.style.left=d.im.x/10+'%';d.el.style.top=d.im.y/1000*W+'px'}});
  const up=()=>{if(d){d=null;jzSoon()}};document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)})();
const jzSelImg=()=>jzV.nb.pages[jzV.i].imgs.find(x=>x.id===jzV.sel);
ACT['jz-isz']=a=>{const im=jzSelImg();if(!im)return;im.w=Math.max(120,Math.min(1000,im.w+(+a.dataset.d)*70));jzRenderImgs();jzSoon()};
ACT['jz-irot']=()=>{const im=jzSelImg();if(!im)return;im.r=((im.r||0)+12)%360;jzRenderImgs();jzSoon()};
ACT['jz-ifr']=()=>{const im=jzSelImg();if(!im)return;im.f=((im.f||0)+1)%3;jzRenderImgs();jzCtx();jzSoon()};
ACT['jz-idel']=()=>{const pg=jzV.nb.pages[jzV.i],i=pg.imgs.findIndex(x=>x.id===jzV.sel);if(i<0)return;const [x]=pg.imgs.splice(i,1);setTimeout(()=>{if(!jzV||!jzV.nb.pages.some(p=>p.imgs.some(y=>y.id===x.id)))NIMG.del(x.id)},9000);jzV.sel=null;jzRenderImgs();jzCtx();jzSoon()};
/* ---------- pages + flip ---------- */
function jzFlipTo(idx,dir){
  const nb=jzV.nb;if(idx<0||idx>=nb.pages.length)return;jzCapture();
  const book=$('#jz-book'),paper=$('#jz-paper');let ghost=null;
  if(moOn()){ghost=paper.cloneNode(true);ghost.id='';ghost.classList.add('jz-ghost');const gi=ghost.querySelector('canvas'),ci=jzCv();if(gi){const im=document.createElement('img');im.src=ci.toDataURL();im.className='jz-ink';gi.replaceWith(im)}ghost.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));ghost.style.transformOrigin=dir>0?'right center':'left center';book.appendChild(ghost)}
  jzV.i=idx;jzRenderPage();nb.cur=idx;jzSoon();
  if(ghost){requestAnimationFrame(()=>requestAnimationFrame(()=>{ghost.classList.add(dir>0?'flip-n':'flip-p')}));setTimeout(()=>ghost.remove(),760)}}
ACT['jz-pv']=()=>{if(jzV.i>0)jzFlipTo(jzV.i-1,-1);else toast('اولین صفحه‌ست')};
ACT['jz-nx']=()=>{if(jzV.i>=jzV.nb.pages.length-1){jzAddPage();return}jzFlipTo(jzV.i+1,1)};
function jzAddPage(){const nb=jzV.nb;jzCapture();nb.pages.splice(jzV.i+1,0,jzNewPage());const d=todayKey(),rw=S.rw,dd=rw.day[d]=rw.day[d]||{};dd.jz=(dd.jz||0)+1;if(dd.jz<=6){rw.coins+=3;rwPend.push({m:`${ic('coin',18)} +۳ سکه برای صفحه‌ی تازه`})}jzFlipTo(jzV.i+1,1);jzFlush();rwFlush();toast(`${ic('check',18)} صفحه‌ی ${fa(jzV.i+1)} اضافه شد`)}
ACT['jz-more']=()=>{const nb=jzV.nb;sheet(`<h2>${esc(nb.title)}</h2><div class="jzm"><button class="btn ghost" data-act="jz-addpage">${ic('plus',18)}صفحه‌ی جدید بعد از این</button><button class="btn ghost" data-act="jz-pcard">${ic('cards',18)}تبدیل این صفحه به فلش‌کارت</button><button class="btn ghost" data-act="jz-pcopy">${ic('ncopy',18)}کپی متن این صفحه</button><button class="btn ghost" data-act="jz-meta">${ic('jpen',18)}مشخصات، رنگ جلد و کاغذ</button><button class="btn ghost danger" data-act="jz-pdel">${ic('trash',18)}حذف این صفحه</button></div>`)};
ACT['jz-addpage']=()=>{closeSheet();jzAddPage()};
ACT['jz-meta']=()=>{closeSheet();const id=jzV.nb.id;setTimeout(()=>jzFormOpen(id),260)};
ACT['jz-pcopy']=async()=>{closeSheet();jzCapture();try{await navigator.clipboard.writeText(jzPlain(jzV.nb.pages[jzV.i].html));toast(`${ic('check',18)} کپی شد`)}catch(e){toast('کپی ممکن نشد')}};
ACT['jz-pcard']=()=>{closeSheet();jzCapture();const nb=jzV.nb,t=jzPlain(nb.pages[jzV.i].html);if(!t){toast('این صفحه متنی نداره');return}const lines=t.split('\n').filter(Boolean);S.flashcards.push({id:Date.now(),front:lines[0].slice(0,80),back:lines.slice(1).join('\n')||t,subj:nb.subj||S.subjects[0],due:Date.now(),interval:0,ease:2.5,reps:0,lapses:0,created:Date.now()});save();toast(`${ic('cards',18)} فلش‌کارت ساخته شد (خط اول = روی کارت)`)};
ACT['jz-pdel']=()=>{const nb=jzV.nb;if(nb.pages.length<2){sheet(`<h2>نمی‌شه</h2><p class="s">یه جزوه حداقل یه صفحه لازم داره. می‌تونی محتوای این صفحه رو پاک کنی.</p><button class="btn" data-act="sheet-close">باشه</button>`);return}
  sheet(`<h2>حذف این صفحه؟</h2><p class="s">متن، نقاشی و عکس‌های این صفحه پاک می‌شن.</p><div class="row"><button class="btn ghost" data-act="sheet-close">انصراف</button><button class="btn danger" data-act="jz-pdel2">حذف</button></div>`)};
ACT['jz-pdel2']=()=>{closeSheet();const nb=jzV.nb,[pg]=nb.pages.splice(jzV.i,1);(pg.imgs||[]).forEach(x=>NIMG.del(x.id));jzV.i=Math.min(jzV.i,nb.pages.length-1);jzRenderPage();jzFlush()};
ACT['jz-pages']=()=>{jzCapture();const nb=jzV.nb;
  sheet(`<h2>صفحه‌های جزوه</h2><div class="jzth">${nb.pages.map((p,i)=>`<button class="jzthp ${i===jzV.i?'on':''}" data-act="jz-goto" data-i="${i}" style="--pb:${JZ_PAP[nb.pcol||'cream'][0]};--pt:${JZ_PAP[nb.pcol||'cream'][2]}"><span class="n">${fa(i+1)}</span><div>${esc(jzPlain(p.html).slice(0,70))||'<i>خالی</i>'}</div>${(p.imgs||[]).length?`<em>${ic('nimg',13)} ${fa(p.imgs.length)}</em>`:''}${(p.ink||[]).length?`<em>${ic('jpen',13)}</em>`:''}</button>`).join('')}<button class="jzthp add" data-act="jz-addpage">${ic('plus',22)}<span>صفحه‌ی جدید</span></button></div>`)};
ACT['jz-goto']=a=>{closeSheet();const i=+a.dataset.i;if(i!==jzV.i)jzFlipTo(i,i>jzV.i?1:-1)};
(function(){let sx=0,sy=0,on=false;
  document.addEventListener('pointerdown',ev=>{if(!jzV||jzV.mode!=='read'||!ev.target.closest('#jz-paper'))return;on=true;sx=ev.clientX;sy=ev.clientY});
  document.addEventListener('pointerup',ev=>{if(!on)return;on=false;if(!jzV)return;const dx=ev.clientX-sx,dy=ev.clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){dx<0?ACT['jz-nx']():ACT['jz-pv']()}})})();

/* ====================== boot ====================== */
shCheckExpired();rwShieldCheck();rwWelcome();
hydrate();applyTheme();applyFont();applyScene();updAmbUI();
moInit();introStart();liveBoot();
$('#quote').textContent=QUOTES[Math.floor(Math.random()*QUOTES.length)];
renderAll();
if(run){clearInterval(tick);tick=setInterval(drawClock,250);lock()}
ensureChannels().then(()=>schedDaily());
if(!S.onboarded&&!S.logs.length)onboard();
if(APP){try{APP.addListener('backButton',()=>{if($('#review').classList.contains('on')){ACT['rv-close']();return}if($('#nlb')&&$('#nlb').classList.contains('on')){ACT['nlb-x']();return}if($('#jz')&&$('#jz').classList.contains('on')&&!$('#sheet').classList.contains('on')){jzClose();return}if($('#ans')&&$('#ans').classList.contains('on')&&!$('#sheet').classList.contains('on')){ACT['sh-back']();return}if($('#ned')&&$('#ned').classList.contains('on')&&!$('#sheet').classList.contains('on')){nedClose(false);return}if($('#rwo')&&$('#rwo').classList.contains('on')){rwClose();return}if($('#sheet').classList.contains('on')&&sheetDismiss){closeSheet();return}if(roomOn){closeRoom();return}if(curView!=='home'){go('home');return}APP.minimizeApp()})}catch(e){}}
if('serviceWorker' in navigator&&!NATIVE&&/^https?:$/.test(location.protocol)){
  window.addEventListener('load',()=>{
    navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(r=>{r.update().catch(()=>{})}).catch(()=>{});
    let reloaded=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(reloaded)return;reloaded=true;if(!run&&!roomOn&&!$('#sheet').classList.contains('on')&&!rv)location.reload()});
  });
}

/* ====================== backup & restore (file-based) ====================== */
const SNAP_KEY='dorsino-snaps';
const dayAgo=ts=>{if(!ts)return null;return Math.floor((Date.now()-ts)/864e5)};
function lastBackupText(){const d=dayAgo(S.lastBackup);return S.lastBackup?(d===0?'آخرین پشتیبان: امروز':`آخرین پشتیبان: ${fa(d)} روز پیش`):'هنوز پشتیبان نگرفتی؛ اگه حافظه‌ی مرورگر یا اپ پاک بشه، داده‌هات از بین می‌ره.'}
const counts=d=>({logs:(d.logs||[]).length,cards:(d.flashcards||[]).length,tests:(d.tests||[]).length,tasks:(d.tasks||[]).length,exams:(d.exams||[]).length,notes:(d.notes||[]).length,hours:Math.round((d.logs||[]).reduce((n,l)=>n+(+l.sec||0),0)/3600*10)/10});
function backupObj(){const d=JSON.parse(JSON.stringify(S));d.timer=null;return{app:'dorsino',format:2,version:5,exportedAt:new Date().toISOString(),ts:Date.now(),counts:counts(d),data:d}}
function parseBackup(text){
  let o;try{o=JSON.parse(String(text).trim())}catch(e){return{err:'این فایل یا متن، پشتیبان معتبر درسینو نیست (JSON خراب است).'}}
  const d=o&&o.app==='dorsino'&&o.data?o.data:o;
  if(!d||typeof d!=='object'||!Array.isArray(d.logs)||!Array.isArray(d.subjects))return{err:'این فایل پشتیبان درسینو نیست.'};
  return{data:d,ts:o.ts||null,images:o.images||null}
}
function markBackup(){S.lastBackup=Date.now();save();if(curView==='set')renderSet();renderHome()}

/* export */
async function exportFile(){
  const obj=backupObj();try{const im=await NIMG.dump(nImgIds());await jzDumpInto(im);if(Object.keys(im).length)obj.images=im}catch(e){}const json=JSON.stringify(obj),name=`darsino-backup-${isoDay(Date.now())}.json`;
  const FS=PLG('Filesystem'),SH=PLG('Share');
  if(FS&&SH){try{const r=await FS.writeFile({path:name,data:json,directory:'CACHE',encoding:'utf8'});await SH.share({title:'پشتیبان درسینو',text:'فایل پشتیبان درسینو',url:r.uri,dialogTitle:'ذخیره یا ارسال پشتیبان'});markBackup();toast(`${ic('check',18)} پشتیبان آماده شد`);return}catch(e){const m=String(e&&e.message||e);if(/cancel/i.test(m))return;console.error(e)}}
  const file=new File([json],name,{type:'application/json'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'پشتیبان درسینو'});markBackup();return}catch(e){if(e&&e.name==='AbortError')return}}
  dlBlob(new Blob([json],{type:'application/json'}),name);markBackup();toast(`${ic('check',18)} فایل پشتیبان ذخیره شد (پوشه‌ی دانلودها)`);
}
async function copyBackup(){const t=JSON.stringify(backupObj());try{await navigator.clipboard.writeText(t);markBackup();toast(`${ic('check',18)} متن پشتیبان کپی شد`)}catch(e){sheet(`<h2>کپی دستی</h2><p class="s">متن رو انتخاب و کپی کن</p><textarea class="tx" id="ex" style="height:160px" readonly>${esc(t)}</textarea><button class="btn" data-act="sheet-close">بستن</button>`);setTimeout(()=>{const x=$('#ex');x&&x.select()},50);markBackup()}}

/* automatic local snapshots (last 5, at most one per 20h) */
function readSnaps(){try{return JSON.parse(localStorage.getItem(SNAP_KEY)||'[]')}catch(e){return[]}}
function writeSnaps(a){for(let i=0;i<4;i++){try{localStorage.setItem(SNAP_KEY,JSON.stringify(a));return true}catch(e){a=a.slice(1)}}return false}
function autoSnapshot(force,label){
  const c=counts(S);if(!force&&c.logs<2&&c.cards<3&&c.tests<1)return;
  const a=readSnaps(),last=a[a.length-1];if(!force&&last&&Date.now()-last.ts<20*36e5)return;
  const d=JSON.parse(JSON.stringify(S));d.timer=null;a.push({ts:Date.now(),label:label||'',counts:c,data:d});writeSnaps(a.slice(-5));
}
async function askPersist(){try{if(navigator.storage&&navigator.storage.persist)await navigator.storage.persist()}catch(e){}}

/* restore */
function mergeData(cur,inc){
  const out=JSON.parse(JSON.stringify(cur));
  const uni=(k,key,pick)=>{out[k]=out[k]||[];const idx=new Map(out[k].map((x,i)=>[key(x),i]));(inc[k]||[]).forEach(x=>{const kk=key(x);if(!idx.has(kk)){idx.set(kk,out[k].length);out[k].push(x)}else if(pick){const i=idx.get(kk);if(pick(x,out[k][i]))out[k][i]=x}})};
  uni('logs',x=>String(x.id||x.ts+':'+x.sec));uni('tests',x=>String(x.id||x.ts));uni('tasks',x=>String(x.id));uni('exams',x=>String(x.id));uni('notes',x=>String(x.id));uni('sheets',x=>String(x.id));uni('jozve',x=>String(x.id));
  uni('flashcards',x=>String(x.id),(a,b)=>(a.reps||0)>(b.reps||0));uni('reviews',x=>x.ts+':'+(x.id||''));uni('flowers',x=>String(x.id));uni('rare',x=>String(x.id));uni('wilted',x=>String(x.id));
  out.subjects=[...new Set([...(out.subjects||[]),...(inc.subjects||[])])];
  out.weekly=Object.assign({},inc.weekly||{},out.weekly||{});
  out.missions=out.missions||{};Object.entries(inc.missions||{}).forEach(([k,v])=>{const c=out.missions[k]=out.missions[k]||{claimed:[]};c.claimed=[...new Set([...(c.claimed||[]),...((v&&v.claimed)||[])])];if(v&&v.bonus)c.bonus=1});
  out.mseen=Object.assign({},inc.mseen||{},out.mseen||{});out.ach=Object.assign({},inc.ach||{},out.ach||{});out.xp=Math.max(+out.xp||0,+inc.xp||0);out.rw=rwMerge(out.rw,inc.rw);
  if(!out.name&&inc.name)out.name=inc.name;return out}
let pendingRestore=null;
function previewRestore(parsed,title){
  pendingRestore=parsed;const c=counts(parsed.data),cu=counts(S);
  const when=parsed.ts?new Intl.DateTimeFormat('fa-IR',{dateStyle:'medium',timeStyle:'short'}).format(parsed.ts):'نامشخص';
  sheet(`<h2>${title||'بازیابی پشتیبان'}</h2><p class="s">ساخته‌شده در ${when}</p>
  <div class="kpis" style="margin-bottom:10px"><div class="kpi"><span>داخل پشتیبان</span><b style="font-size:15px">${fa(c.logs)} جلسه • ${fa(c.hours)} ساعت</b><span style="margin-top:6px">${fa(c.cards)} کارت • ${fa(c.tests)} آزمون</span></div><div class="kpi"><span>داده‌ی فعلی</span><b style="font-size:15px">${fa(cu.logs)} جلسه • ${fa(cu.hours)} ساعت</b><span style="margin-top:6px">${fa(cu.cards)} کارت • ${fa(cu.tests)} آزمون</span></div></div>
  <div class="seg"><button data-act="rs-mode" data-m="merge" class="on">ادغام (پیشنهادی)</button><button data-act="rs-mode" data-m="replace">جایگزین کردن</button></div>
  <p class="sm muted" id="rs-note" style="line-height:1.9;margin:0 2px 14px">موارد جدید به داده‌ی فعلی اضافه می‌شن و چیزی پاک نمی‌شه. تنظیمات فعلی‌ات می‌مونه.</p>
  <div class="row"><button class="btn ghost" data-act="sheet-close">انصراف</button><button class="btn" data-act="rs-apply">بازیابی</button></div>`);
  window.__rsMode='merge'}
ACT['rs-mode']=a=>{window.__rsMode=a.dataset.m;a.parentElement.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===a));$('#rs-note').textContent=window.__rsMode==='merge'?'موارد جدید به داده‌ی فعلی اضافه می‌شن و چیزی پاک نمی‌شه. تنظیمات فعلی‌ات می‌مونه.':'همه‌ی داده‌ی فعلی با محتوای پشتیبان جایگزین می‌شه. قبلش یه نسخه‌ی امن از داده‌ی فعلی نگه داشته می‌شه.'};
ACT['rs-apply']=()=>{
  if(!pendingRestore)return;
  if(pendingRestore.images&&!pendingRestore.__imgd){const pr=pendingRestore;pr.__imgd=1;toast('در حال بازیابی عکس‌ها...');NIMG.restore(pr.images).then(()=>ACT['rs-apply']());return}autoSnapshot(true,'قبل از بازیابی');
  const base=window.__rsMode==='merge'?mergeData(S,pendingRestore.data):pendingRestore.data;base.timer=null;
  window.__restoring=true;stopRun();store.set(base);toast(`${ic('check',18)} بازیابی شد؛ برنامه دوباره باز می‌شه`);setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify(base))}catch(e){}location.reload()},900)};

/* sheets */
ACT['backup']=()=>{
  const c=counts(S),snaps=readSnaps().slice().reverse();
  sheet(`<h2>پشتیبان‌گیری و بازیابی</h2><p class="s">${lastBackupText()}</p>
  <div class="kpis" style="margin-bottom:12px;grid-template-columns:repeat(3,1fr)"><div class="kpi"><span>جلسه‌ها</span><b>${fa(c.logs)}</b></div><div class="kpi"><span>کارت‌ها</span><b>${fa(c.cards)}</b></div><div class="kpi"><span>آزمون‌ها</span><b>${fa(c.tests)}</b></div></div>
  <button class="btn" data-act="bk-export">${ic('download',18)}ذخیره / ارسال فایل پشتیبان</button>
  <p class="sm muted" style="margin:8px 2px 14px;line-height:1.9">فایل رو توی گوگل‌درایو، تلگرام یا حافظه‌ی گوشی نگه دار.</p>
  <label class="btn ghost" style="cursor:pointer">${ic('file',18)}بازیابی از فایل<input type="file" id="bk-file" accept=".json,application/json,text/plain,*/*" style="display:none"></label>
  <div class="row" style="margin-top:10px"><button class="btn ghost" data-act="bk-copy">کپی متن پشتیبان</button><button class="btn ghost" data-act="bk-paste">بازیابی از متن</button></div>
  ${snaps.length?`<div class="hr"></div><label class="lb">نسخه‌های خودکار این دستگاه</label>${snaps.map((s,i)=>`<div class="item" style="padding:9px 0"><div class="tt"><b style="font-size:13px">${new Intl.DateTimeFormat('fa-IR',{dateStyle:'medium',timeStyle:'short'}).format(s.ts)}${s.label?' • '+s.label:''}</b><small>${fa(s.counts.logs)} جلسه • ${fa(s.counts.cards)} کارت • ${fa(s.counts.tests)} آزمون</small></div><button class="btn small ghost" data-act="snap-restore" data-i="${snaps.length-1-i}">بازگردانی</button></div>`).join('')}`:''}`)};
ACT['bk-export']=()=>exportFile();
ACT['bk-copy']=()=>copyBackup();
ACT['bk-paste']=()=>{sheet(`<h2>بازیابی از متن</h2><p class="s">متن پشتیبان رو اینجا بچسبون</p><textarea class="tx" id="im" style="height:150px"></textarea><div class="ferr" id="e-im"></div><button class="btn" data-act="bk-paste-go">ادامه</button>`)};
ACT['bk-paste-go']=()=>{clearErr();const r=parseBackup($('#im').value);if(r.err)return ferr('e-im',r.err);previewRestore(r)};
ACT['snap-restore']=a=>{const s=readSnaps()[+a.dataset.i];if(!s)return;previewRestore({data:s.data,ts:s.ts},'بازگردانی نسخه‌ی خودکار')};
document.addEventListener('change',e=>{const t=e.target;if(!t||t.id!=='bk-file'||!t.files||!t.files[0])return;const f=t.files[0];
  if(f.size>20*1024*1024){toast('فایل خیلی بزرگه');return}
  const rd=new FileReader();rd.onload=()=>{const r=parseBackup(rd.result);if(r.err){toast(r.err);return}previewRestore(r)};rd.onerror=()=>toast('خوندن فایل ممکن نشد');rd.readAsText(f);t.value=''});

/* nag card on home */
function backupNagHtml(){
  const c=counts(S);if(c.logs<3&&c.cards<5)return '';
  const d=dayAgo(S.lastBackup);if(Date.now()<(S.nagUntil||0)||(d!==null&&d<7))return '';
  return `<div class="card tint"><div class="coach"><div class="cic">${ic('shield',22)}</div><div class="grow"><h4>امنیت داده‌ها</h4><p class="main" style="font-size:14.5px">${S.lastBackup?`${fa(d)} روزه پشتیبان نگرفتی.`:'هنوز پشتیبان نگرفتی.'} یه فایل پشتیبان جلوی از دست رفتن زحمت‌هات رو می‌گیره.</p><div class="acts" style="margin-top:12px"><button class="btn" data-act="backup">پشتیبان بگیر</button><button class="btn ghost" data-act="nag-later" style="width:auto">بعداً</button></div></div></div></div>`}
ACT['nag-later']=()=>{S.nagUntil=Date.now()+3*864e5;save();renderHome()};
{const _rh=renderHome;renderHome=function(){_rh();const m=$('#home-more');if(m){const n=backupNagHtml();if(n)m.insertAdjacentHTML('afterbegin',n)}}}
askPersist();autoSnapshot(false);renderHome();

/* ====================== updates: web OTA + APK release check ====================== */
const BUILD_ID='20261201.01';
let BI=null;
async function loadBI(){if(BI)return BI;try{const r=await fetch('./build.json',{cache:'no-store'});if(r.ok)BI=await r.json()}catch(e){}return BI||{}}
const pendingWeb=()=>{try{return(localStorage.getItem('ota:id')||'')>BUILD_ID}catch(e){return false}};
async function checkUpdates(manual){
  const out={apk:null};
  if(!navigator.onLine){if(manual)toast('اینترنت نداری');return out}
  if('serviceWorker' in navigator){try{const r=await navigator.serviceWorker.getRegistration();r&&r.update()}catch(e){}}
  const bi=await loadBI();
  if(NATIVE&&bi.pages){
    try{const r=await fetch(bi.pages+'app.js?t='+Date.now(),{cache:'no-store'});
      if(r.ok){const t=await r.text(),m=t.match(/const BUILD_ID='([^']+)'/),cur=localStorage.getItem('ota:id')||'';
        if(m&&t.length>50000&&m[1]>BUILD_ID&&m[1]>cur&&m[1]!==(localStorage.getItem('ota:bad')||'')){
          const rc=await fetch(bi.pages+'app.css?t='+Date.now(),{cache:'no-store'}),css=rc.ok?await rc.text():'';
          if(css.length>2000){localStorage.setItem('ota:js',t);localStorage.setItem('ota:css',css);localStorage.setItem('ota:id',m[1]);localStorage.setItem('ota:fail','0')}}}}catch(e){}}
  if(NATIVE&&bi.repo){
    try{const r=await fetch(`https://api.github.com/repos/${bi.repo}/releases/latest`,{headers:{Accept:'application/vnd.github+json'}});
      if(r.ok){const j=await r.json(),n=parseInt(String(j.tag_name||'').replace(/\D/g,''))||0,a=(j.assets||[]).find(x=>/\.apk$/i.test(x.name));
        if(a&&n>(+bi.run||0))out.apk={n,url:a.browser_download_url,name:j.name||''}}}catch(e){}}
  S.upd={checked:Date.now(),apk:out.apk,run:+(bi.run||0)};save();
  if(manual){if(pendingWeb()||out.apk)toast(`${ic('check',18)} آپدیت جدید پیدا شد`);else toast(`${ic('check',18)} همه‌چیز به‌روزه`)}
  if(curView==='home')renderHome();if(curView==='set')renderSet();
  return out;
}
function updateBannerHtml(){
  let h='';
  if(pendingWeb())h+=`<div class="card tint"><div class="coach"><div class="cic">${ic('download',22)}</div><div class="grow"><h4>به‌روزرسانی</h4><p class="main" style="font-size:14.5px">نسخه‌ی تازه‌ی درسینو دانلود شد. برای اعمالش برنامه یک بار دوباره باز می‌شه.</p><div class="acts" style="margin-top:12px"><button class="btn" data-act="upd-apply">اعمال کن</button></div></div></div></div>`;
  const u=S.upd||{};
  if(u.apk&&u.apk.n>(+u.run||0))h+=`<div class="card tint"><div class="coach"><div class="cic">${ic('gift',22)}</div><div class="grow"><h4>نسخه‌ی جدید اپ</h4><p class="main" style="font-size:14.5px">یه نسخه‌ی تازه‌ی درسینو آماده‌ست. دانلودش کن و روی نسخه‌ی فعلی نصب کن؛ اطلاعاتت می‌مونه.</p><div class="acts" style="margin-top:12px"><button class="btn" data-act="upd-apk">دانلود و نصب</button></div></div></div></div>`;
  return h;
}
function updCardHtml(){
  const web=!NATIVE;
  return `<div class="ssec">${ic('download',15)}نسخه و به‌روزرسانی</div><div class="card">
   <div class="set-row"><div>نسخه‌ی برنامه<small>${NATIVE?'نسخه‌ی نصب‌شده (اپ)':'نسخه‌ی وب'} • ${BUILD_ID}</small></div><button class="btn small ghost" data-act="upd-check">بررسی</button></div>
   ${togRow('اعلان زنده‌ی تایمر','set.liveNotif','وقتی تایمر کار می‌کنه، زمان رو توی نوار اعلان گوشی نشون می‌ده')}
   ${togRow('انیمیشن ورود (چشم و کوه)','set.intro','وقتی برنامه باز می‌شه نمایش بده')}
   ${togRow('انیمیشن و حرکت نرم','set.motion','اگه گوشیت کند شد یا حرکت اذیتت می‌کنه خاموشش کن')}
   ${togRow('بررسی خودکار آپدیت','set.autoUpdate',web?'نسخه‌ی وب خودش به‌روز می‌شه':'هر بار که اپ رو باز می‌کنی')}
   <p class="sm muted" style="margin:10px 2px 0;line-height:1.9">${web?'روی نسخه‌ی وب، بعد از آپدیت گیت‌هاب با یک بار بستن و باز کردن صفحه، نسخه‌ی جدید میاد.':'تغییرهای ظاهر و ویژگی‌ها خودکار دانلود و با باز شدن بعدی اعمال می‌شن. نسخه‌ی کامل اپ هم اگه آماده شد خبرت می‌کنیم.'}</p></div>`;
}
ACT['upd-check']=()=>checkUpdates(true);
ACT['upd-apply']=()=>{try{localStorage.setItem('ota:fail','0')}catch(e){}location.reload()};
ACT['upd-apk']=()=>{const u=(S.upd||{}).apk;if(u)window.open(u.url,'_system')};
{const _rh2=renderHome;renderHome=function(){_rh2();const m=$('#home-more'),b=updateBannerHtml();if(m&&b)m.insertAdjacentHTML('afterbegin',b)}}
renderHome();
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S.set.autoUpdate!==false&&NATIVE&&Date.now()-((S.upd||{}).checked||0)>6*36e5)checkUpdates(false)});
if(S.set.autoUpdate!==false)setTimeout(()=>checkUpdates(false),4000);
try{localStorage.setItem('ota:fail','0')}catch(e){}

/* ====================== home-screen widgets (images drawn by the app) ====================== */
const WB=PLG('WidgetBridge');
const wTheme=()=>{const cs=getComputedStyle(document.documentElement),V=n=>cs.getPropertyValue(n).trim();return{bg:V('--bg'),s1:V('--s1'),s2:V('--s2'),line:V('--line'),text:V('--text'),mute:V('--mute'),a:V('--a'),ink:V('--ink')}};
const wFam=()=>{const f=FONTS.find(x=>x.id===S.font)||FONTS[0];return f.id==='system-ui'?'system-ui,Tahoma,sans-serif':`"${f.id}","IRANSansX",Tahoma,sans-serif`};
function wctx(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.direction='rtl';return{c,g,w,h,T:wTheme(),fam:wFam()}}
const wtext=(X,s,x,y,sz,wt,col,al)=>{X.g.font=`${wt} ${sz}px ${X.fam}`;X.g.fillStyle=col;X.g.textAlign=al||'center';X.g.textBaseline='alphabetic';X.g.fillText(s,x,y)};
const wrr=(X,x,y,w,h,r,fill,st,lw)=>{const g=X.g;g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);if(fill){g.fillStyle=fill;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw||3;g.stroke()}};
const walpha=(hex,a)=>/^#[0-9a-f]{6}$/i.test(hex)?hex+Math.round(a*255).toString(16).padStart(2,'0'):hex;
function wcard(w,h,tint){const X=wctx(w,h);wrr(X,3,3,w-6,h-6,46,X.T.s1,X.T.line);if(tint)wrr(X,3,3,w-6,h-6,46,walpha(X.T.a,.10));return X}
function wicon(X,n,cx,cy,sz,col,lw){const g=X.g,s=sz/24;g.save();g.translate(cx-sz/2,cy-sz/2);g.scale(s,s);g.strokeStyle=col;g.fillStyle=col;g.lineWidth=lw||1.8;g.lineCap='round';g.lineJoin='round';
  for(const m of (ICO[n]||'').matchAll(/<(path|circle|rect)\b([^>]*)\/?>/g)){const a=k=>{const r=new RegExp('(?:^|\\s)'+k+'="([^"]*)"').exec(m[2]);return r?r[1]:null},fl=a('fill')==='currentColor';
    if(m[1]==='path'){const p=new Path2D(a('d'));fl?g.fill(p):g.stroke(p)}
    else if(m[1]==='circle'){g.beginPath();g.arc(+a('cx'),+a('cy'),+a('r'),0,7);fl?g.fill():g.stroke()}
    else{g.beginPath();const x=+a('x'),y=+a('y'),w=+a('width'),h=+a('height'),r=+(a('rx')||0);if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);fl?g.fill():g.stroke()}}
  g.restore()}
function wwrap(X,txt,maxW,sz,wt){const g=X.g;g.font=`${wt} ${sz}px ${X.fam}`;const lines=[];let cur='';for(const w of String(txt).split(' ')){const t=cur?cur+' '+w:w;if(g.measureText(t).width>maxW&&cur){lines.push(cur);cur=w}else cur=t}if(cur)lines.push(cur);return lines}
function wring(X,cx,cy,r,lw,p,col){const g=X.g;g.lineWidth=lw;g.lineCap='round';g.strokeStyle=X.T.s2;g.beginPath();g.arc(cx,cy,r,0,Math.PI*2);g.stroke();if(p>0){g.strokeStyle=col||X.T.a;g.beginPath();g.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,p));g.stroke()}}
function svgToImg(svg,sz){const T=wTheme();let s=String(svg).replace(/var\(--a\)/g,T.a).replace(/var\(--w\)/g,T.a);if(!/xmlns=/.test(s))s=s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" width="'+sz+'" height="'+sz+'"');
  return new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)})}

const WIDGETS={
 streak:{w:440,h:440,tint:1,draw:async X=>{const T=X.T;wicon(X,'flame',220,112,112,T.a,1.5);wtext(X,fa(A.streak),220,282,132,800,T.text);wtext(X,A.streak?'روز پیاپی':'امروز شروع کن',220,346,42,500,T.mute);
   for(let i=0;i<7;i++){const d=A.today-6+i,on=(A.byDay[d]||0)>0;X.g.beginPath();X.g.arc(220+(3-i)*44,396,11,0,7);X.g.fillStyle=on?T.a:T.s2;X.g.fill()}}},
 today:{w:440,h:440,draw:async X=>{const T=X.T,p=A.todaySec/(S.goal*60);wring(X,220,205,128,26,p);wtext(X,fmtDur(A.todaySec),220,222,66,800,T.text);wtext(X,'امروز',220,278,38,500,T.mute);wtext(X,`هدف ${fmtDur(S.goal*60)} • ${fa(Math.min(100,Math.round(p*100)))}٪`,220,404,36,500,T.mute)}},
 timer:{w:880,h:440,draw:async X=>{const T=X.T,p=A.todaySec/(S.goal*60);wicon(X,'timer',W_R-30,96,64,T.a,1.7);wtext(X,subj,W_R-110,112,64,800,T.text,'right');wtext(X,`${fa(Math.round((tgt()||S.set.focus*60)/60))} دقیقه تمرکز`,W_R,178,40,500,T.mute,'right');
   wrr(X,64,70,300,150,75,T.a);wtext(X,'شروع',214,170,62,800,T.ink);
   wtext(X,`امروز ${fmtDur(A.todaySec)} از ${fmtDur(S.goal*60)}`,W_R,320,36,500,T.mute,'right');wrr(X,64,350,880-128,16,8,T.s2);wrr(X,64+(880-128)*(1-Math.min(1,p)),350,(880-128)*Math.min(1,p),16,8,T.a)}},
 timer_run:{w:880,h:440,draw:async X=>{const T=X.T;wicon(X,'tree',W_R-30,96,64,T.a,1.7);wtext(X,subj,W_R-110,112,64,800,T.text,'right');wtext(X,'در حال تمرکز…',W_R,178,40,500,T.a,'right');wtext(X,'زمان باقی‌مانده',W_R,330,34,500,T.mute,'right');wrr(X,64,350,880-128,16,8,T.s2);wrr(X,880-64-(880-128)*.35,350,(880-128)*.35,16,8,T.a)}},
 cards:{w:440,h:440,tint:1,draw:async X=>{const T=X.T,n=dueCards().length;wicon(X,n?'cards':'check',220,112,104,T.a,1.5);wtext(X,fa(n),220,282,128,800,T.text);wtext(X,n?'کارت برای مرور':'همه مرور شده',220,346,42,500,T.mute);wtext(X,`${fa(S.flashcards.length)} کارت کل`,220,402,32,500,T.mute)}},
 plan:{w:880,h:440,draw:async X=>{const T=X.T,it=todayItems(),done=it.filter(i=>i.done).length;wtext(X,'برنامه امروز',W_R,96,52,800,T.text,'right');wtext(X,it.length?`${fa(done)} از ${fa(it.length)}`:'',64,92,38,500,T.mute,'left');
   if(!it.length){wtext(X,'برای امروز چیزی نچیدی',440,250,44,500,T.mute);wtext(X,'بزن تا مربی هفته‌ات رو بچینه',440,310,34,500,T.mute);return}
   it.slice(0,4).forEach((x,i)=>{const y=150+i*68;X.g.beginPath();X.g.arc(W_R-18,y+22,17,0,7);if(x.done){X.g.fillStyle=T.a;X.g.fill()}else{X.g.strokeStyle=T.mute;X.g.lineWidth=3;X.g.stroke()}
     const col_=x.done?T.mute:T.text;wtext(X,x.title.length>26?x.title.slice(0,25)+'…':x.title,W_R-58,y+36,42,500,col_,'right');
     if(x.done){X.g.font=`500 42px ${X.fam}`;const tw=X.g.measureText(x.title.length>26?x.title.slice(0,25)+'…':x.title).width;X.g.strokeStyle=T.mute;X.g.lineWidth=3;X.g.beginPath();X.g.moveTo(W_R-58,y+24);X.g.lineTo(W_R-58-tw,y+24);X.g.stroke()}
     X.g.beginPath();X.g.arc(150,y+22,9,0,7);X.g.fillStyle=col(x.subj||'');X.g.fill();wtext(X,x.min?`${fa(x.min)}د`:'',120,y+34,34,500,T.mute,'right')})}},
 week:{w:880,h:440,draw:async X=>{const T=X.T,vals=Array.from({length:7},(_,i)=>{const d=A.today-6+i;return{d,v:(A.byDay[d]||0)/60}}),mx=Math.max(S.goal,...vals.map(x=>x.v),30),tot=vals.reduce((n,x)=>n+x.v,0);
   wtext(X,'این هفته',W_R,92,52,800,T.text,'right');wtext(X,fmtDur(tot*60),64,90,42,700,T.a,'left');
   const bw=82,gap=(880-128-bw*7)/6,base=370,H=190;X.g.setLineDash([10,10]);X.g.strokeStyle=T.mute;X.g.globalAlpha=.6;X.g.lineWidth=2.5;X.g.beginPath();X.g.moveTo(64,base-S.goal/mx*H);X.g.lineTo(816,base-S.goal/mx*H);X.g.stroke();X.g.setLineDash([]);X.g.globalAlpha=1;
   vals.forEach((x,i)=>{const px=816-bw-(bw+gap)*i,h=x.v?Math.max(10,x.v/mx*H):6;wrr(X,px,base-h,bw,h,14,i===6?T.a:(x.v>=S.goal?T.a:walpha(T.a,.4)));wtext(X,wdLetter(x.d),px+bw/2,412,34,500,i===6?T.text:T.mute)})}},
 garden:{w:880,h:660,draw:async X=>{const T=X.T,it=gardenList().slice(-16);wtext(X,'باغ من',W_R,96,52,800,T.text,'right');wtext(X,`${fa(S.logs.filter(l=>l.sec>=60).length)} درخت • ${fa(S.flowers.length)} گل`,64,92,36,500,T.mute,'left');
   if(!it.length){wtext(X,'باغت خالیه؛ اولین جلسه رو شروع کن',440,360,44,500,T.mute);return}
   const ims=await Promise.all(it.map(x=>svgToImg(itemSvg(x,false),240)));
   it.forEach((x,i)=>{const r=Math.floor(i/8),c=i%8,sz=96,px=816-sz-c*(sz+4),py=140+r*220;if(ims[i])X.g.drawImage(ims[i],px-4,py,sz+8,sz+8)});
   for(let r=0;r<Math.ceil(it.length/8);r++){X.g.fillStyle=walpha(T.mute,.35);X.g.fillRect(64,140+r*220+112,752,6)}}},
 exam:{w:440,h:220,draw:async X=>{const T=X.T,ex=nearestExam();wicon(X,'flag',330,62,52,T.a,1.7);
   if(!ex){wtext(X,'امتحانی ثبت نشده',220,150,40,500,T.mute);return}
   wtext(X,ex.d===0?'امروز':fa(ex.d),110,140,96,800,T.text);wtext(X,ex.d===0?'روز امتحانه':'روز تا امتحان',330,130,34,500,T.mute);wtext(X,ex.x.title.length>22?ex.x.title.slice(0,21)+'…':ex.x.title,220,200,34,700,T.text)}},
 missions:{w:440,h:440,draw:async X=>{const T=X.T,ms=missionList('d'),d=ms.filter(m=>m.done).length;wring(X,220,170,100,22,d/Math.max(1,ms.length));wtext(X,`${fa(d)}/${fa(ms.length)}`,220,186,62,800,T.text);
   wtext(X,'ماموریت‌های امروز',220,330,38,700,T.text);const nx=ms.find(m=>!m.done);wtext(X,nx?(nx.t.length>16?nx.t.slice(0,15)+'…':nx.t):'همه کامل شد',220,386,34,500,T.mute)}},
 level:{w:440,h:220,draw:async X=>{const T=X.T,min=xpTotal(),L=lvlOf(min),st=20*(L-1)**2,nx=20*L**2,pr=Math.min(1,(min-st)/(nx-st));wrr(X,300,40,100,100,28,walpha(T.a,.18),T.a,3);wtext(X,fa(L),350,108,60,800,T.a);
   wtext(X,LV[Math.min(L-1,LV.length-1)],280,84,44,800,T.text,'right');wtext(X,`${fa(Math.floor(min-st))} / ${fa(nx-st)}`,280,128,30,500,T.mute,'right');wrr(X,40,164,360,16,8,T.s2);wrr(X,400-360*pr,164,360*pr,16,8,T.a)}},
 quote:{w:880,h:220,tint:1,draw:async X=>{const T=X.T,q=QUOTES[(A.today%QUOTES.length+QUOTES.length)%QUOTES.length],ls=wwrap(X,q,700,44,500);wicon(X,'sprout',W_R-30,70,60,T.a,1.7);ls.slice(0,2).forEach((l,i)=>wtext(X,l,W_R-90,92+i*62,44,500,T.text,'right'))}},
 tree:{w:440,h:440,draw:async X=>{const T=X.T,e=elapsed(),Tt=tgt(),p=Tt?Math.min(1,e/Tt):.5,last=gardenList().filter(x=>x.t==='tree').slice(-1)[0],useRun=(run||e>0)&&!isBrk();
   const svg=useRun?plant(p,col(subj),{sp:spOf(subj),sun:true}):(last?itemSvg(last,false):plant(.3,col(subj),{sp:spOf(subj)}));const im=await svgToImg(svg,300);if(im)X.g.drawImage(im,70,24,300,300);
   wtext(X,useRun?STAGES[stageOf(p)][1]:(last?'آخرین درخت من':'اولین جلسه رو شروع کن'),220,372,42,700,T.text);wtext(X,useRun?subj:(last?last.subj:''),220,414,32,500,T.mute)}},
 mini:{w:880,h:220,draw:async X=>{const T=X.T,cols=[['flame',fa(A.streak),'روز پیاپی'],['clock',fmtDur(A.todaySec),'امروز'],['cards',fa(dueCards().length),'کارت مرور']];
   cols.forEach((c,i)=>{const cx=740-i*290;wicon(X,c[0],cx,62,50,T.a,1.7);wtext(X,c[1],cx,142,58,800,T.text);wtext(X,c[2],cx,190,30,500,T.mute);if(i<2){X.g.fillStyle=T.line;X.g.fillRect(cx-145-1.5,44,3,132)}})}}
};
const W_R=816;   // right content edge for 880px-wide widgets
const WLIST=[['streak','پیاپی'],['today','امروز'],['timer','تایمر'],['cards','کارت‌ها'],['plan','برنامه'],['week','هفته'],['garden','باغ'],['exam','امتحان'],['missions','ماموریت‌ها'],['level','سطح'],['quote','انگیزه'],['tree','درخت'],['mini','خلاصه']];
async function renderWidgetImages(){
  A=agg();const f=wFam();try{await Promise.all([document.fonts.load(`500 30px ${f}`),document.fonts.load(`800 30px ${f}`)])}catch(e){}
  const out={};
  for(const [name,def] of Object.entries(WIDGETS)){const X=wcard(def.w,def.h,def.tint);if(def.w===440&&def.h===220){}try{await def.draw(X)}catch(e){console.error('widget',name,e)}out[name]=X.c.toDataURL('image/png')}
  return out;
}
let wHash={},wBusy=false,wPending=false,wTimerH=null;
async function pushWidgets(force){
  if(!WB||S.set.widgets===false)return;
  if(wBusy){wPending=true;return}wBusy=true;
  try{const imgs=await renderWidgetImages();
    for(const [n,url] of Object.entries(imgs)){const b64=url.split(',')[1],h=b64.length+':'+b64.slice(-48)+b64.slice(1200,1248);if(!force&&wHash[n]===h)continue;wHash[n]=h;await WB.update({images:{[n]:b64}})}
    const T=tgt(),endAt=(run&&T&&!isBrk())?Date.now()+Math.max(0,Math.round((T-elapsed())*1000)):0;
    await WB.update({timerEndAt:endAt,timerLabel:subj,timerColor:wTheme().text,refresh:true})}catch(e){console.error(e)}
  wBusy=false;if(wPending){wPending=false;schedWidgets(600)}
}
const schedWidgets=(ms)=>{clearTimeout(wTimerH);wTimerH=setTimeout(()=>pushWidgets(false),ms||900)};
{const _ra=renderAll;renderAll=function(){_ra();schedWidgets(1200)}}
{const _sr=startRun,_st=stopRun;startRun=function(){_sr();schedWidgets(300)};stopRun=function(){_st();schedWidgets(600)}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pushWidgets(false)});
setInterval(()=>{if(!document.hidden)pushWidgets(false)},5*60000);

/* deep links from widgets */
function handleDeepLink(url){
  try{const r=String(url).replace(/^dorsino:\/\//,'').split(/[?#]/)[0].replace(/\/$/,'');
    const m={timer:()=>go('home'),start:()=>{go('home');if(!run)toggleRun()},plan:()=>{planTab='week';go('plan')},tasks:()=>{planTab='tasks';go('plan')},exam:()=>{planTab='exams';go('plan')},cards:()=>{learnTab='cards';go('learn')},review:()=>{go('learn');ACT['rv-start']({dataset:{}})},garden:()=>{progTab='garden';go('prog')},missions:()=>{progTab='missions';go('prog')},stats:()=>{progTab='stats';go('prog')},settings:()=>go('set')};
    (m[r]||m.timer)()}catch(e){console.error(e)}
}
if(APP){try{APP.addListener('appUrlOpen',e=>handleDeepLink(e.url));if(APP.getLaunchUrl)APP.getLaunchUrl().then(r=>{if(r&&r.url)setTimeout(()=>handleDeepLink(r.url),700)}).catch(()=>{})}catch(e){}}

/* settings card */
function widgetsCardHtml(){
  return `<div class="ssec">${ic('grid',15)}ویجت‌ها</div><div class="card">${NATIVE?`${togRow('به‌روز نگه داشتن ویجت‌ها','set.widgets','هر بار که اپ استفاده می‌شه')}
   <p class="sm muted" style="margin:10px 2px 12px;line-height:1.9">صفحه‌ی اصلی گوشی رو نگه دار ← <b style="color:var(--text)">ویجت‌ها (Widgets)</b> ← <b style="color:var(--text)">درسینو</b>. ${WLIST.length} ویجت مختلف داره.</p>
   <div class="why" style="margin:0 0 12px">${WLIST.map(w=>`<span>${w[1]}</span>`).join('')}</div><button class="btn ghost" data-act="w-push">${ic('reset',17)}به‌روزرسانی همین حالا</button>`
   :`<p class="sm muted" style="margin:0;line-height:1.9">ویجت‌های صفحه‌ی اصلی فقط توی نسخه‌ی اندروید (APK) کار می‌کنن. ${WLIST.length} ویجت داره: ${WLIST.map(w=>w[1]).join('، ')}.</p>`}</div>`;
}
ACT['w-push']=async()=>{await pushWidgets(true);toast(`${ic('check',18)} ویجت‌ها به‌روز شد`)};
setTimeout(()=>pushWidgets(false),2500);
