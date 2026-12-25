const $=s=>document.querySelector(s);
const DEMO=true; // লাইভ করার আগে false করুন: ওপরের ডেমো বার চলে যাবে
let L='bn';try{if(localStorage.lang==='en')L='en'}catch(e){}
const t=(b,e)=>L==='bn'?b:e;
const num=n=>L==='bn'?String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]):String(n);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TEL='01999017001',MAP='https://maps.app.goo.gl/ssUMjQetDhH5nWw27';
const DAY=[['রবিবার','Sunday','রবি','Su'],['সোমবার','Monday','সোম','Mo'],['মঙ্গলবার','Tuesday','মঙ্গ','Tu'],['বুধবার','Wednesday','বুধ','We'],['বৃহস্পতিবার','Thursday','বৃহ','Th'],['শুক্রবার','Friday','শুক্র','Fr'],['শনিবার','Saturday','শনি','Sa']];
const ORDER=[6,0,1,2,3,4,5];
const now=new Date(Date.now()+6*36e5); // Dhaka is UTC+6; read with UTC getters
const TODAY=now.getUTCDay();
let day=TODAY;
const ALL=[0,1,2,3,4,5,6],XF=[0,1,2,3,4,6],XT=[0,1,2,3,5,6];
// key: bn, en, short text bn, en
const DEP={
med:['মেডিসিন','Medicine','জ্বর, উচ্চ রক্তচাপ ও সাধারণ শারীরিক সমস্যা','Fever, blood pressure and general illness'],
gas:['গ্যাস্ট্রোএন্টারোলজি','Gastroenterology','পেট, পরিপাকতন্ত্র ও লিভারের সমস্যা','Stomach, digestive and liver problems'],
car:['হৃদরোগ','Cardiology','হৃদযন্ত্র ও রক্তচাপের সমস্যা','Heart and blood pressure problems'],
dia:['ডায়াবেটিস','Diabetes','রক্তে শর্করা নিয়ন্ত্রণ ও নিয়মিত ফলোআপ','Blood sugar control and follow-up'],
neu:['নিউরোলজি','Neurology','মাথাব্যথা, খিঁচুনি, স্নায়ু ও মস্তিষ্কের সমস্যা','Headache, seizures, nerve and brain problems'],
gyn:['স্ত্রী ও প্রসূতি রোগ','Gynaecology & obstetrics','গর্ভকালীন সেবা ও নারীদের স্বাস্থ্য','Pregnancy care and women’s health'],
ped:['শিশু রোগ','Paediatrics','নবজাতক, শিশু ও কিশোরদের চিকিৎসা','Care for newborns, children and teenagers'],
sur:['সার্জারি','Surgery','জেনারেল, ল্যাপারোস্কোপিক ও কোলোরেক্টাল সার্জারি','General, laparoscopic and colorectal surgery'],
ort:['অর্থোপেডিকস','Orthopaedics','হাড়, জোড়া ও আঘাতের চিকিৎসা','Bones, joints and injuries'],
ent:['নাক, কান ও গলা','ENT','কান, সাইনাস, টনসিল ও গলার সমস্যা','Ear, sinus, tonsil and throat problems'],
ski:['চর্ম ও যৌন রোগ','Dermatology','ত্বক, অ্যালার্জি ও যৌন রোগ','Skin, allergy and sexual health'],
den:['দন্ত','Dentistry','দাঁত ও মাড়ির চিকিৎসা','Teeth and gums'],
che:['বক্ষব্যাধি','Chest medicine','কাশি, হাঁপানি ও ফুসফুসের সমস্যা','Cough, asthma and lung problems'],
nut:['পুষ্টি','Nutrition','খাদ্যাভ্যাস ও পুষ্টি পরামর্শ','Diet and nutrition advice'],
icu:['আইসিইউ','ICU','সংকটাপন্ন রোগীর নিবিড় পরিচর্যা','Intensive care for critical patients']};
// bn, en, departments, qualifications, days, fee
const D=[
['ডা. হাসমত আলী','Dr. Hasmat Ali','neu','MBBS, PhD (Neurosurgery)',ALL,700],
['ডা. মোহাম্মদ রাশিদুল ইসলাম','Dr. Mohammad Rashidul Islam','gas med','MBBS, BCS (Health), MD (Gastroenterology)',[0,2,4],600],
['ডা. সালমা নাহার','Dr. Salma Nahar','gyn','MBBS, BCS, FCPS (Gynae & Obs)',XT,600],
['ডা. রাজী মাহমুদ তালুকদার','Dr. Rajee Mahmud Talukder','med','MBBS, FCPS (Medicine)',XF,800],
['ডা. মনজুর মোর্শেদ','Dr. Monjur Morshed','med dia','MBBS, CCD, FCPS (Medicine), MD',XT,600],
['ডা. আবুল কালাম আজাদ','Dr. Abul Kalam Azad','sur','MBBS, MS (Surgery)',ALL,700],
['ডা. মাহমুদুল হাসান','Dr. Mahmudul Hasan','ort','MBBS, D-Ortho',[6,2,5],500],
['ডা. আবুল হাসনাত জাফর','Dr. Abul Hasnat Jafar','car med','MBBS, BCS (Health)',XF,800],
['ডা. হুমায়ুন কবির','Dr. Humayun Kabir','neu','MBBS, BCS (Health), MD (Neurology)',[0,2,4],600],
['ডা. মতিউর রহমান','Dr. Matiur Rahman','ped','MBBS, PGPN, DCH (Glasgow)',XF,600],
['ডা. মনোজ সিনহা','Dr. Manoj Sinha','med','MBBS, MCPS (Medicine)',XF,500],
['ডা. জেমস রবার্ট গোমেজ','Dr. James Robert Gomez','ski','MBBS, PGT',XF,600],
['ডা. মোহসেনা খাতুন','Dr. Mohsena Khatun','ski','MBBS, BCS (Health), DDV',[5],600],
['ডা. দেলোয়ার হোসেন','Dr. Delwar Hossain','ped','MBBS, MPH, DCH',XF,500],
['ডা. আমজাদ হোসেন খান','Dr. Amjad Hossain Khan','ped','MBBS, BCS (Health), DCH, FRSH, MD (Pediatrics)',ALL,600],
['ডা. ফাহিমা আফরোজ','Dr. Fahima Afroz','gyn','MBBS, MRCOG',XF,600],
['ডা. লুৎফর রহমান','Dr. Lutfar Rahman','ped','MBBS, BCS (Health), DCH, MD (Pediatric Hematology & Cancer)',ALL,700],
['ডা. আতিউর রহমান','Dr. Atiur Rahman','ent','MBBS, DLO',ALL,600],
['ডা. মোস্তাক আহমেদ','Dr. Mostak Ahmed','gas med','MBBS, BCS, MD (Resident)',[6,5],600],
['ডা. নূর-ই-আলম','Dr. Noor e Alam','ort','MBBS, BCS (Health)',ALL,600],
['ডা. ক্যাপ্টেন এম. আসাদুজ্জামান','Dr. Capt. M. Asaduzzaman','ent','MBBS, DLO (DU), MCPS (ENT), FCPS (ENT)',[5],600],
['ডা. মোস্তাফিজুর রহমান আকাশ','Dr. Mostafizur Rahman Akash','icu med','MBBS, DA, MPH',ALL,500],
['ডা. শহিদুল হক','Dr. Shahidul Haque','dia med ski','MBBS, CCD',ALL,500],
['ডা. শরিফুল হাসান','Dr. Shariful Hasan','ort','MBBS, MS',[0,1,3],600],
['ডা. হারুনুর রশিদ','Dr. Harunur Rashid','ski','MBBS, DDV',[3,5],700],
['সঞ্জীব আহমেদ (তনয়)','Shanjib Ahammed (Tonoy)','nut','BSc (Hons), MSc (Nutrition & Food Science)',[1,3],600],
['ডা. শিফাত খানম শুভ্রা','Dr. Shifat Khanom Shuvra','den','BDS, PGT (OMS)',XF,600],
['ডা. সৈয়দ মোহাম্মদ রিজভী','Dr. Sayed Mohammad Rijvee','che','MBBS (BMC), CCD (BIRDEM), DTCD (NIDCH), MACP (USA)',[5,1,3],0,'বিকেল ৫টা–রাত ৯টা','5pm–9pm']
].map((a,i)=>({i,n:[a[0],a[1]],d:a[2].split(' '),q:a[3],w:a[4],f:a[5],h:a[6]?[a[6],a[7]]:null}));
const nm=d=>t(...d.n),dp=k=>t(DEP[k][0],DEP[k][1]),deps=d=>d.d.map(dp).join(', ');
const fee=d=>d.f?'৳'+num(d.f):t('ফোনে জানুন','Ask by phone');
const dn=i=>t(DAY[i][0],DAY[i][1]);

const I={home:'<path d="M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6"/>',bars:'<path d="M4 7h16M4 12h16M4 17h16"/>',doc:'<circle cx="12" cy="7" r="4"/><path d="M4 21c0-5 3-8 8-8s8 3 8 8M12 15v4M10 17h4"/>',cal:'<rect x="4" y="5" width="16" height="16" rx="1"/><path d="M8 3v4M16 3v4M4 10h16M12 13v5M9.500 15.500h5"/>',amb:'<path d="M2 7h12v10H2zM14 10h4l4 4v3h-8M8 9v5M5.500 11.500h5"/><circle cx="6.500" cy="18" r="2"/><circle cx="17.500" cy="18" r="2"/>',lab:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.500 15h9"/>',heart:'<path d="M12 20S3 14.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 14.500 12 20 12 20zM5 12h4l2-3 2 5 1.500-2H19"/>',scan:'<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4M7 12c2-5 8-5 10 0M10 12c1-2 3-2 4 0"/>',pill:'<path d="M5 13l8-8a4.200 4.200 0 0 1 6 6l-8 8a4.200 4.200 0 0 1-6-6zM9 9l6 6"/>',walk:'<circle cx="13" cy="4" r="2"/><path d="M8 21l3-6 3 3v3M11 15l1-6-4 2-1 3M12 9l3 3h3"/>',tooth:'<path d="M7 3c2 0 3 1 5 1s3-1 5-1c3 0 4 3 3 6s-1 11-3 12-2-6-5-6-3 7-5 6S5 12 4 9s0-6 3-6z"/>',baby:'<circle cx="12" cy="8" r="5"/><path d="M10 8h.01M14 8h.01M10.500 10.500c1 .7 2 .7 3 0M6 21c0-4 2.500-7 6-7s6 3 6 7"/>',pin:'<path d="M12 21s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>',tel:'<path d="M5 3h4l2 5-2.500 2a12 12 0 0 0 5.500 5.500L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 7l9 6 9-6"/>',find:'<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>',bed:'<path d="M3 6v13M3 15h18v4M21 15v-2a3 3 0 0 0-3-3h-8v5"/><circle cx="6.500" cy="11.500" r="1.500"/>'};
// ছবি: একই ছবির ৪৮০, ৯৬০ ও ১৬০০ পিক্সেলের কপি থাকে; ফোন নিজের মাপেরটা নামায়
const pic=(n,alt='',sizes='(max-width:820px) 100vw, 50vw',first)=>`<img src="images/${n}-960.webp" srcset="images/${n}-480.webp 480w, images/${n}-960.webp 960w, images/${n}-1600.webp 1600w" sizes="${sizes}" alt="${alt}" decoding="async" ${first?'fetchpriority="high"':'loading="lazy"'}>`;
const small=()=>matchMedia('(max-width:820px)').matches;
const ic=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
const PAGES=[['home','হোম','Home'],['about','আমাদের কথা','About us',[['about','হাসপাতাল পরিচিতি','The hospital'],['news','খবর','News'],['careers','ক্যারিয়ার','Careers']]],['doctors','ডাক্তার','Doctors'],['departments','বিভাগ','Departments',Object.keys(DEP).map(k=>['doctors-'+k,DEP[k][0],DEP[k][1]])],['units','ইউনিট ও সেবা','Units & services',[['units','আমাদের ইউনিট','Our units'],['services','অন্যান্য সেবা','Other services'],['reports','অনলাইন রিপোর্ট','Online report']]],['packages','প্যাকেজ','Packages',[['packages-h','স্বাস্থ্য পরীক্ষা','Health check-ups'],['packages-o','অপারেশন ও ডেলিভারি','Surgery & delivery'],['packages-hajj','হজ্জ প্যাকেজ','Hajj package']]],['prices','মূল্যতালিকা','Price list'],['contact','যোগাযোগ','Contact']];
function route(){const [p,q]=(location.hash.slice(1)||'home').split('-');return [V[p]?p:'home',q]}
const addr=()=>t('হোল্ডিং ০৫, ওয়ার্ড ৫৪, ময়মনসিংহ রোড, হোসেন মার্কেট, টঙ্গী, গাজীপুর','Holding 05, Ward 54, Mymensingh Road, Hossain Market, Tongi, Gazipur');
const FB='https://www.facebook.com/dhakaimperialhospitalplc/',MAIL='dimperialhltd@gmail.com';
const NAME=()=>t('ঢাকা ইম্পেরিয়াল হাসপাতাল পিএলসি','Dhaka Imperial Hospital PLC');

function chrome(p){
$('#top').innerHTML=`${DEMO?`<div class="demo">${t('ডেমো ডিজাইন, Artisan Tech। তথ্য হাসপাতাল এখনো যাচাই করেনি।','Demo design by Artisan Tech. The hospital has not yet verified the details.')}</div>`:''}
<div class="strip"><div class="wrap"><a href="${FB}" target="_blank" rel="noopener">Facebook</a><a class="hide" href="mailto:${MAIL}">${ic('mail')}${MAIL}</a><a href="tel:${TEL}">${ic('amb')}${t('অ্যাম্বুলেন্স','Ambulance')} ${num(TEL)}</a><button data-lang lang="${t('en','bn')}">${t('English','বাংলা')}</button></div></div>`;
let h=$('header');if(!h){h=document.createElement('header');$('#top').after(h)}
h.innerHTML=`<div class="wrap bar"><a class="brand" href="#home"><img src="images/logo.webp" width="94" height="77" alt=""><span><b>${NAME()}</b><i>${t('আমরা সেবা করি, আল্লাহ রক্ষা করেন','We serve, Allah saves')}</i></span></a>
<form class="search" role="search"><input id="hs" type="search" aria-label="${t('ডাক্তার খুঁজুন','Find a doctor')}" placeholder="${t('ডাক্তারের নাম লিখুন','Search a doctor by name')}"><button aria-label="${t('খুঁজুন','Search')}">${ic('find')}</button></form>
<a class="pill red" href="tel:${TEL}"><small>${t('জরুরি','Emergency')}</small>${num(TEL)}</a><button class="pill" data-book=""><small>${t('ডাক্তার দেখাতে','See a doctor')}</small>${t('সিরিয়াল নিন','Book a visit')}</button>
<a class="mcall" href="tel:${TEL}" aria-label="${t('হাসপাতালে কল করুন','Call the hospital')}">${ic('tel')}</a><button class="menu" data-menu aria-expanded="false" aria-controls="nav">${t('মেনু','Menu')}</button></div>
<nav id="nav"><ul>${PAGES.map(x=>`<li${x[3]?' class="sub"':''}><a href="#${x[0]}" ${x[0]===p?'aria-current="page"':''}>${t(x[1],x[2])}</a>${x[3]?`<button class="tg" data-sub aria-expanded="false" aria-label="${t(x[1],x[2])}: ${t('আরও দেখুন','show more')}"></button><ul class="${x[3].length>6?'wide':''}">${x[3].map(y=>`<li><a href="#${y[0]}">${t(y[1],y[2])}</a></li>`).join('')}</ul>`:''}</li>`).join('')}</ul><p class="nx"><a class="btn gold" href="tel:${TEL}">${t('জরুরি কল','Emergency call')} ${num(TEL)}</a><button class="btn line" data-lang>${t('Read in English','বাংলায় পড়ুন')}</button></p></nav>`;
document.onsubmit=e=>{if(!e.target.matches('.search'))return;e.preventDefault();const v=e.target.elements[0].value;location.hash='#doctors';setTimeout(()=>{$('#fq').value=v;list()},60)};
const col=(h,a)=>`<div><h3>${h}</h3><ul>${a.map(x=>`<li><a href="#${x[0]}">${t(x[1],x[2])}</a></li>`).join('')}</ul></div>`;
$('#foot').innerHTML=`<section class="reach"><div class="wrap"><a href="tel:${TEL}">${ic('tel')}<b>${num(TEL)}</b>${t('সার্বক্ষণিক হটলাইন','24-hour hotline')}</a><a href="tel:${TEL}">${ic('amb')}<b>${t('অ্যাম্বুলেন্স','Ambulance')}</b>${t('প্রয়োজনে কল করুন','Call when you need one')}</a><a href="mailto:${MAIL}">${ic('mail')}<b>${t('ইমেইল','Email')}</b>${MAIL}</a><a href="${MAP}" target="_blank" rel="noopener">${ic('pin')}<b>${t('পথনির্দেশ','Directions')}</b>${t('গুগল ম্যাপে খুলুন','Open in Google Maps')}</a></div></section>
<footer><div class="wrap"><div class="fb"><img src="images/logo.webp" width="146" height="120" alt=""><b>${NAME()}</b><p>${addr()}</p><p class="cta"><button class="btn line" data-book="">${t('সিরিয়াল নিন','Book a visit')}</button><a class="btn line" href="#reports">${t('অনলাইন রিপোর্ট','Online report')}</a></p></div>
<div class="fc">${col(t('রোগীদের জন্য','For patients'),[PAGES[2],PAGES[3],PAGES[4],PAGES[5],PAGES[6]])}${col(t('হাসপাতাল','The hospital'),[['about','হাসপাতাল পরিচিতি','The hospital'],['news','খবর','News'],['careers','ক্যারিয়ার','Careers'],['contact','যোগাযোগ','Contact']])}</div></div><p class="copy">© ${num(now.getUTCFullYear())} ${NAME()}</p></footer>
<div class="tab" role="navigation" aria-label="${t('দ্রুত মেনু','Quick menu')}"><a href="#home" ${p==='home'?'aria-current="page"':''}>${ic('home')}${t('হোম','Home')}</a><a href="#doctors" ${p==='doctors'?'aria-current="page"':''}>${ic('doc')}${t('ডাক্তার','Doctors')}</a><button class="big" data-book="">${ic('cal')}${t('সিরিয়াল','Book')}</button><a href="tel:${TEL}">${ic('tel')}${t('কল','Call')}</a><button data-menu aria-controls="nav" aria-expanded="false">${ic('bars')}${t('মেনু','Menu')}</button></div>`;
document.documentElement.lang=L;
}
const H=(a,b,tag='h2')=>`<div class="ttl"><${tag}>${a}</${tag}>${b?`<p>${b}</p>`:''}</div>`;
const warn=()=>`<p class="warn">${t(`বুকে তীব্র ব্যথা, শ্বাসকষ্ট, হঠাৎ মুখ বেঁকে যাওয়া বা হাত-পা অবশ হওয়া, অথবা বেশি রক্তপাত হলে সিরিয়ালের জন্য অপেক্ষা করবেন না। এখনই <a href="tel:999">৯৯৯</a> নম্বরে কল করুন বা কাছের জরুরি বিভাগে যান।`,`For severe chest pain, trouble breathing, sudden face drooping or limb weakness, or heavy bleeding, do not wait for an appointment. Call <a href="tel:999">999</a> now or go to the nearest emergency department.`)}</p>`;
const TESTS=[['সিবিসি','CBC'],['এস ক্রিয়েটিনিন','S. creatinine'],['ইউরিন আর/ই','Urine R/E'],['আরবিএস','RBS'],['চেস্ট এক্স-রে','Chest X-ray'],['ইসিজি','ECG']];
const SVC=[['amb','জরুরি বিভাগ','Emergency','২৪ ঘণ্টা, আলাদা প্রবেশপথ','24 hours, separate entrance'],['tel','অ্যাম্বুলেন্স','Ambulance','প্রয়োজনে কল করুন','Call when you need one'],['bed','অপারেশন ও ভর্তি','Surgery & admission','জেনারেল ও ল্যাপারোস্কোপিক সার্জারি','General and laparoscopic surgery'],['tooth','ইম্পেরিয়াল ডেন্টাল কেয়ার','Imperial Dental Care','দাঁত ও মাড়ির চিকিৎসা','Teeth and gum treatment'],['baby','ইম্পেরিয়াল ফার্টিলিটি সেন্টার','Imperial Fertility Centre','সন্তান নিতে সমস্যায় পরামর্শ','Advice for couples trying to conceive'],['walk','ফিজিওথেরাপি সেন্টার','Physiotherapy centre','ব্যথা ও চলাফেরার থেরাপি','Therapy for pain and movement'],['pill','ফার্মেসি','Pharmacy','হাসপাতাল ভবনেই','Inside the hospital building'],['heart','মাতৃদুগ্ধ বুথ','Breastfeeding booth','মা ও শিশুর জন্য আলাদা জায়গা','A private space for mothers and babies']];
const money=n=>n?'৳'+num(n.toLocaleString('en-US')):t('ফোনে জানুন','Ask by phone');
const est=()=>PRICE_FINAL?'':`<small class="est">${t('আনুমানিক','Estimated')}</small>`;
const pnote=()=>`<p class="pnote">${PRICE_FINAL?'':t('দামগুলো আনুমানিক, হাসপাতাল এখনো চূড়ান্ত করেনি। ','These prices are estimates and the hospital has not confirmed them yet. ')}${t('রোগীর অবস্থা, ওষুধ ও ভর্তির দিন অনুযায়ী খরচ বদলাতে পারে। আসার আগে ফোনে জেনে নিন:','Cost can change with the patient’s condition, medicines and days admitted. Please call first:')} <a href="tel:${TEL}">${num(TEL)}</a></p>`;
const units=a=>`<div class="units">${a.map(u=>`<div class="unit"><img src="images/unit-${u[0]}.webp" width="840" height="560" loading="lazy" decoding="async" alt="${t(u[1],u[2])}"><div><h3>${t(u[1],u[2])}</h3><p>${t(u[3],u[4])}</p><p class="amt"><b>${money(u[5])}</b> ${u[5]?t(u[6],u[7]):''}${u[5]?est():''}</p><a class="btn line" href="tel:${TEL}">${t('কল করুন','Call')}</a></div></div>`).join('')}</div>`;
const packs=a=>`<div class="packs">${a.map(p=>`<div class="pk">${ic(p[1])}<h3>${t(p[2],p[3])}</h3><ul>${t(p[5],p[6]).map(x=>`<li>${x}</li>`).join('')}</ul><p class="amt"><b>${money(p[4])}</b>${p[4]?est():''}</p><a class="btn" href="tel:${TEL}">${t('কল করুন','Call')} ${num(TEL)}</a></div>`).join('')}</div>`;
const plist=()=>`<label class="pf">${t('পরীক্ষা বা সেবার নাম লিখুন','Search a test or service')}<input id="pq" type="search" placeholder="${t('যেমন: আল্ট্রাসনোগ্রাম','e.g. ultrasound')}"></label><div class="pls" id="pls"></div>`;
function drawPrices(){const q=$('#pq').value.trim().toLowerCase(),f=[Math.min(...D.map(d=>d.f||1e9)),Math.max(...D.map(d=>d.f))];
const G=[[...['ডাক্তারের ফি','Doctor fees'],Object.keys(DEP).map(k=>{const v=D.filter(d=>d.d.includes(k)&&d.f).map(d=>d.f);return [DEP[k][0],DEP[k][1],v.length?Math.min(...v):0,v.length?Math.max(...v):0]})],...PRICES];
const h=G.map(g=>{const hit=(g[0]+' '+g[1]).toLowerCase().includes(q),x=g[2].filter(i=>!q||hit||(i[0]+' '+i[1]).toLowerCase().includes(q));return x.length?`<section class="pl"><h2>${t(g[0],g[1])}</h2><dl>${x.map(i=>`<div><dt>${t(i[0],i[1])}</dt><dd>${money(i[2])}${i[3]>i[2]?t(' থেকে ',' to ')+money(i[3]):''}</dd></div>`).join('')}</dl></section>`:''}).join('');
$('#pls').innerHTML=h||`<p class="pnote">${t('এই নামে কিছু পাওয়া যায়নি। অন্য নামে খুঁজুন বা ফোন করুন।','Nothing found. Try another name, or call us.')}</p>`}
const svc=()=>`<div class="svcs">${SVC.map(x=>`<div>${ic(x[0])}<h3>${t(x[1],x[2])}</h3><p>${t(x[3],x[4])}</p></div>`).join('')}</div>`;
const pack=()=>`<div class="pack"><div class="p1"><h2>${t('হজ্জ যাত্রীদের স্বাস্থ্য পরীক্ষা','Health check for Hajj pilgrims')}</h2><p>${t('যাত্রার আগে ছয়টি প্রাথমিক পরীক্ষা একসঙ্গে করিয়ে নিন। আসার আগে ফোনে বর্তমান মূল্য জেনে নিন।','Have six basic tests done together before you travel. Please call to confirm the current price.')}</p><a class="btn" href="tel:${TEL}">${t('প্যাকেজ নিতে কল করুন','Call about this package')}</a></div><div class="p2"><p class="price">${t('৳১১০০','৳1,100')}</p><ul>${TESTS.map(x=>`<li>${t(...x)}</li>`).join('')}</ul></div></div>`;
const NEWS=[['team','বার্ষিক আয়োজনে হাসপাতাল পরিবার','The hospital family at its annual gathering','জানুয়ারি ২০২৫','January 2025'],['eid-gift','কর্মীদের মধ্যে ঈদ উপহার বিতরণ','Eid gifts for hospital staff','মার্চ ২০২৫','March 2025'],['reception','অনুষ্ঠানে অতিথিদের নিবন্ধন','Guests registering at the event','জানুয়ারি ২০২৫','January 2025']];
const news=()=>`<div class="news">${NEWS.map(x=>`<figure>${pic(x[0],t(x[1],x[2]),'(max-width:820px) 80vw, 400px')}<figcaption><b>${t(x[1],x[2])}</b>${t(x[3],x[4])}</figcaption></figure>`).join('')}</div>`;
const facts=()=>`<dl class="facts"><div><dt>${t('ফোন','Phone')}</dt><dd>${[TEL,'01999017002','01707778801','01707778802'].map(x=>`<a href="tel:${x}">${num(x)}</a>`).join(', ')}</dd></div><div><dt>${t('ল্যান্ডফোন','Landline')}</dt><dd><a href="tel:+88029814171">${num('02-9814171')}</a></dd></div><div><dt>${t('ঠিকানা','Address')}</dt><dd>${addr()}</dd></div><div><dt>${t('খোলা','Open')}</dt><dd>${t('প্রতিদিন ২৪ ঘণ্টা','24 hours, every day')}</dd></div><div><dt>${t('ইমেইল','Email')}</dt><dd><a href="mailto:${MAIL}">${MAIL}</a></dd></div><div><dt>${t('সুবিধা','Access')}</dt><dd>${t('হুইলচেয়ারে প্রবেশ ও পার্কিং; কার্ডে বিল দেওয়া যায়','Wheelchair entrance and parking; cards accepted')}</dd></div></dl>`;
const page=(a,b,body)=>`<div class="ph">${H(a,b,'h1')}</div><section><div class="wrap">${body}</div></section>`;

let all=false;
function paintDay(){
const on=D.filter(d=>d.w.includes(day)),c=on.length;
$('#hl').textContent=day===TODAY?t(`আজ ${dn(day)}, ${num(c)} জন ডাক্তার বসছেন`,`${c} doctors are in today, ${dn(day)}`):t(`${dn(day)} ${num(c)} জন ডাক্তার বসেন`,`${c} doctors are in on ${dn(day)}`);
document.querySelectorAll('.days button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.day===day));
$('#cards').innerHTML=(all||small()?on:on.slice(0,8)).map(d=>`<div class="card"><span class="av">${ic('doc')}</span><h3>${nm(d)}</h3><p class="dp">${dp(d.d[0])}</p><p class="q" lang="en">${d.q}</p><button class="btn line" data-book="${d.i}">${t('সিরিয়াল নিন','Book a visit')}</button></div>`).join('');
$('#more').hidden=all||small()||c<=8;
$('#cards').scrollLeft=0;const dy=$('.days'),sb=$('.days [aria-pressed=true]');dy.scrollLeft=sb.offsetLeft-dy.offsetLeft-(dy.clientWidth-sb.clientWidth)/2;
}
let timer,cur=0,paused=matchMedia('(prefers-reduced-motion:reduce)').matches;
function slide(i){const s=[...document.querySelectorAll('.sl')];if(!s.length)return;cur=(i+s.length)%s.length;
s.forEach((x,j)=>{x.classList.toggle('on',j===cur);x.inert=j!==cur});document.querySelectorAll('.dots [data-to]').forEach((x,j)=>x.setAttribute('aria-current',j===cur))}
function run(){clearInterval(timer);if(!paused)timer=setInterval(()=>{if(!$('.slider:hover')&&!$('.slider:focus-within'))slide(cur+1)},6000);const b=$('[data-pause]');if(b)b.textContent=paused?t('চালু','Play'):t('থামান','Pause')}

const V={
home(){return `<div class="slider" role="region" aria-label="${t('ব্যানার','Banners')}">
<div class="sl">${pic('building',t('ঢাকা ইম্পেরিয়াল হাসপাতাল ভবন','Dhaka Imperial Hospital building'),'100vw',1)}<div class="cap"><h1>${t('সেবায় আন্তরিক, চিকিৎসায় নির্ভরযোগ্য','Sincere in service, dependable in care')}</h1><p>${t('বিশেষজ্ঞ ডাক্তার, জরুরি সেবা, পরীক্ষা ও ভর্তি এক ভবনে, দিনে-রাতে ২৪ ঘণ্টা।','Specialists, emergency care, tests and admission in one building, 24 hours a day.')}</p><button class="btn gold" data-book="">${t('সিরিয়াল নিন','Book a visit')}</button></div></div>
<div class="sl split">${pic('team',t('হাসপাতালের কর্মী ও অতিথিরা','Hospital staff and guests'))}<div class="cap"><h2>${t(`${num(28)} জন ডাক্তার ও বিশেষজ্ঞ, ${num(15)}টি বিভাগ`,'28 doctors and specialists, 15 departments')}</h2><p>${t('কোন ডাক্তার কোন দিন বসেন, দেখে নিন এখনই।','See which doctor is in on which day.')}</p><a class="btn gold" href="#doctors">${t('ডাক্তার খুঁজুন','Find a doctor')}</a></div></div>
<div class="sl split">${pic('reception',t('হাসপাতালের অভ্যর্থনা টেবিল','The hospital reception table'))}<div class="cap"><h2>${t('হজ্জ যাত্রীদের ছয় পরীক্ষা, ৳১১০০','Six tests for Hajj pilgrims, ৳1,100')}</h2><p>${t('সিবিসি, ক্রিয়েটিনিন, ইউরিন, আরবিএস, এক্স-রে ও ইসিজি।','CBC, creatinine, urine, RBS, X-ray and ECG.')}</p><a class="btn gold" href="#packages-hajj">${t('প্যাকেজ দেখুন','See the package')}</a></div></div>
<button class="ar l" data-to="-1" aria-label="${t('আগেরটি','Previous')}">‹</button><button class="ar r" data-to="+1" aria-label="${t('পরেরটি','Next')}">›</button>
<div class="dots">${[0,1,2].map(i=>`<button data-to="${i}" aria-label="${t('ব্যানার','Banner')} ${num(i+1)}"></button>`).join('')}<button class="pz" data-pause></button></div></div>
<div class="quick wrap"><a href="#doctors">${ic('doc')}<b>${t('ডাক্তার খুঁজুন','Find a doctor')}</b><span>${t('নাম, বিভাগ বা দিন দিয়ে','By name, department or day')}</span></a><button data-book="">${ic('cal')}<b>${t('সিরিয়াল নিন','Book a visit')}</b><span>${t('ডাক্তার ও দিন বেছে','Choose a doctor and day')}</span></button><a href="tel:${TEL}">${ic('amb')}<b>${t('জরুরি সেবা','Emergency')}</b><span>${num(TEL)}</span></a><a href="#packages">${ic('lab')}<b>${t('প্যাকেজ ও দাম','Packages & prices')}</b><span>${t('চেকআপ, ডেলিভারি, অপারেশন','Check-up, delivery, surgery')}</span></a></div>
<form class="search msearch wrap" role="search"><input type="search" enterkeyhint="search" aria-label="${t('ডাক্তার খুঁজুন','Find a doctor')}" placeholder="${t('ডাক্তারের নাম লিখুন','Search a doctor by name')}"><button aria-label="${t('খুঁজুন','Search')}">${ic('find')}</button></form>
<section><div class="wrap why"><div><h2>${t('কেন ঢাকা ইম্পেরিয়াল হাসপাতাল?','Why Dhaka Imperial Hospital?')}</h2><p>${t('২০১১ সাল থেকে টঙ্গী ও আশপাশের মানুষকে সেবা দিচ্ছে ঢাকা ইম্পেরিয়াল হাসপাতাল। চিকিৎসার মান, রোগীর নিরাপত্তা আর যত্ন ক্রমাগত উন্নত করাই আমাদের লক্ষ্য।','Dhaka Imperial Hospital has served the people of Tongi and nearby areas since 2011. We work to keep improving quality, safety and patient care.')}</p><p>${t('ঢাকা–ময়মনসিংহ মহাসড়কের ঠিক পাশে হওয়ায় জরুরি সময়ে পৌঁছানো সহজ। ডাক্তার দেখানো, পরীক্ষা, ওষুধ ও ভর্তি, সব একই ভবনে।','We are right beside the Dhaka–Mymensingh highway, so we are easy to reach in an emergency. Consultation, tests, medicine and admission are all in one building.')}</p><a class="btn" href="#about">${t('হাসপাতাল সম্পর্কে জানুন','About the hospital')}</a></div>
<div class="mos">${['building','reception','eid-gift','team'].map(x=>`${pic(x,'','(max-width:820px) 46vw, 290px')}`).join('')}</div></div></section>
<section class="fig">${H(t('একনজরে হাসপাতাল','The hospital at a glance'))}<div class="wrap"><div><b>${num(2011)}</b>${t('প্রতিষ্ঠার বছর','Year established')}</div><div><b>${num(28)}</b>${t('ডাক্তার ও বিশেষজ্ঞ','Doctors and specialists')}</div><div><b>${num(15)}</b>${t('বিভাগ','Departments')}</div><div><b>${num(24)}</b>${t('ঘণ্টা খোলা','Hours open')}</div></div></section>
<section><div class="wrap">${H(t('আমাদের বিশেষ ইউনিট','Our special units'))}${units(UNITS)}<p class="mid"><a class="btn" href="#units">${t('সব ইউনিট দেখুন','See all units')}</a></p></div></section>
<section class="tint"><div class="wrap"><div class="ttl"><h2 id="hl" aria-live="polite"></h2><p>${t('দিন বেছে নিলে ওই দিনের ডাক্তারদের দেখাবে।','Pick a day to see who is in.')}</p></div><div class="days" role="group" aria-label="${t('দিন','Day')}">${ORDER.map(i=>`<button data-day="${i}">${dn(i)}</button>`).join('')}</div><div class="cards" id="cards"></div><p class="mid"><button class="btn" id="more" data-all>${t('সবাইকে দেখুন','Show everyone')}</button></p></div></section>
<section class="gate"><a href="#departments">${pic('reception')}<span><b>${t('কোন বিভাগে যাবেন?','Which department do you need?')}</b><i class="btn gold">${t('বিভাগ দেখুন','See departments')}</i></span></a><a href="#contact">${pic('building')}<span><b>${t('হাসপাতালে আসার পথ','How to reach us')}</b><i class="btn gold">${t('ঠিকানা দেখুন','See location')}</i></span></a></section>
<section><div class="wrap">${H(t('সাশ্রয়ী প্যাকেজ','Affordable packages'))}${packs([0,1,2,8,9,10,11,5].map(i=>PACKS[i]))}${pnote()}<p class="mid"><a class="btn" href="#packages">${t('সব প্যাকেজ দেখুন','See all packages')}</a></p></div></section>
<section class="tint"><div class="wrap">${H(t('অন্যান্য সেবা','Other services'))}${svc()}</div></section>
<section><div class="wrap">${H(t('হাসপাতালের খবর','Hospital news'))}${news()}</div></section>`},
doctors(q){return page(t('ডাক্তার খুঁজুন','Find a doctor'),t('সময়সূচি ও ফি বদলাতে পারে। আসার আগে ফোনে নিশ্চিত করুন।','Schedules and fees can change. Please confirm by phone before you come.'),`<div class="filters"><label>${t('নাম','Name')}<input id="fq" type="search" placeholder="${t('যেমন: রহমান','e.g. Rahman')}"></label><label>${t('বিভাগ','Department')}<select id="fd"><option value="">${t('সব বিভাগ','All departments')}</option>${Object.keys(DEP).map(k=>`<option value="${k}" ${k===q?'selected':''}>${dp(k)}</option>`).join('')}</select></label><label>${t('দিন','Day')}<select id="fw"><option value="">${t('যেকোনো দিন','Any day')}</option>${ORDER.map(i=>`<option value="${i}">${dn(i)}</option>`).join('')}</select></label></div><p id="cnt" aria-live="polite"></p><div id="list"></div>`)},
departments(){return page(t('আমাদের বিভাগ','Our departments'),t('সমস্যার সঙ্গে মিলিয়ে বিভাগ বেছে নিন। এটি রোগ নির্ণয় নয়।','Match your problem to a department. This is not a diagnosis.'),`<div class="deps">${Object.keys(DEP).map(k=>`<a href="#doctors-${k}"><h2>${dp(k)}</h2><p>${t(DEP[k][2],DEP[k][3])}</p>${(v=>v.length?`<p class="dfee">${t('ডাক্তারের ফি','Doctor fee')} ৳${num(Math.min(...v))} ${t('থেকে','up')}</p>`:'')(D.filter(d=>d.d.includes(k)&&d.f).map(d=>d.f))}<b>${t(`${num(D.filter(d=>d.d.includes(k)).length)} জন ডাক্তার`,`Doctors: ${D.filter(d=>d.d.includes(k)).length}`)}</b></a>`).join('')}</div>${warn()}`)},
services(){return page(t('আমাদের সেবা','Our services'),t('আউটডোর, ইনডোর, পরীক্ষা ও ভর্তির সেবা সার্বক্ষণিক।','Outpatient, inpatient, testing and admission around the clock.'),svc()+warn())},
units(){return page(t('আমাদের ইউনিট','Our units'),t('জরুরি ও বিশেষ চিকিৎসার আধুনিক ব্যবস্থা, এক ভবনে।','Critical and specialised care in one building.'),units(UNITS)+pnote()+warn())},
packages(q){const o=q==='o',hj=q==='hajj',P=k=>PACKS.filter(p=>p[0]===k),A=H(t('স্বাস্থ্য পরীক্ষার প্যাকেজ','Health check-up packages'))+packs(P('h')),B=H(t('অপারেশন ও ডেলিভারি প্যাকেজ','Surgery and delivery packages'))+packs(P('o')),C=pack();
return page(t('আমাদের প্যাকেজ','Our packages'),t('নিয়মিত চেকআপ থেকে ডেলিভারি ও অপারেশন, সাধ্যের মধ্যে।','From regular check-ups to delivery and surgery, kept affordable.'),pnote()+`<div class="stack3">${(hj?[C,A,B]:o?[B,A,C]:[A,B,C]).map(x=>`<div>${x}</div>`).join('')}</div>`)},
prices(){return page(t('মূল্যতালিকা','Price list'),t('বিভাগ অনুযায়ী সেবা ও পরীক্ষার খরচ।','Cost of services and tests by department.'),pnote()+plist())},
reports(){return page(t('অনলাইন রিপোর্ট','Online report'),t('ঘরে বসে পরীক্ষার রিপোর্ট দেখার সেবা।','See your test reports from home.'),`<div class="todo">${t('হাসপাতালের রিপোর্ট সফটওয়্যার যুক্ত হলে এখানে রোগীর আইডি দিয়ে রিপোর্ট দেখা যাবে। এখন রিপোর্ট জানতে ফোন করুন।','Once the hospital’s report software is connected, patients can open reports here with their ID. For now, please call.')}<br><a class="btn" style="margin-top:20px" href="tel:${TEL}">${t('কল করুন','Call')} ${num(TEL)}</a></div>`)},
about(){return page(t('হাসপাতাল পরিচিতি','About the hospital'),t('আমরা সেবা করি, আল্লাহ রক্ষা করেন।','We serve, Allah saves.'),`<div class="why"><div class="frame">${pic('building',t('হাসপাতাল ভবন','The hospital building'))}</div><div><h2>${t('২০১১ থেকে টঙ্গীর মানুষের পাশে','Serving Tongi since 2011')}</h2><p>${t(`ঢাকা ইম্পেরিয়াল হাসপাতাল পিএলসি একটি বেসরকারি হাসপাতাল ও ডায়াগনস্টিক সেন্টার। এখানে ${num(15)}টি বিভাগে ${num(28)} জন ডাক্তার ও বিশেষজ্ঞ রোগী দেখেন।`,'Dhaka Imperial Hospital PLC is a private hospital and diagnostic centre, where 28 doctors and specialists see patients across 15 departments.')}</p><p>${t('চিকিৎসার মান, রোগীর নিরাপত্তা ও যত্ন ক্রমাগত উন্নত করাই আমাদের লক্ষ্য।','We work to keep improving quality, safety and patient care.')}</p></div></div><div class="todo"><b>${t('ডা. হাসমত আলী, চেয়ারম্যান','Dr. Hasmat Ali, Chairman')}</b><br>${t('চেয়ারম্যানের ছবি ও বার্তা এখানে বসবে।','The chairman’s photo and message go here.')}</div>`)},
news(){return page(t('হাসপাতালের খবর','Hospital news'),'',news())},
careers(){
// নতুন বিজ্ঞপ্তি: ['পদ','Position','যোগ্যতা','Qualification','শেষ তারিখ','Deadline']
const JOBS=[];
return page(t('আমাদের সঙ্গে কাজ করুন','Work with us'),t('নতুন বিজ্ঞপ্তি এলে এই পাতায় দেখতে পাবেন।','New circulars will appear on this page.'),`<dl class="facts narrow">${JOBS.map(x=>`<div><dt>${t(x[0],x[1])}</dt><dd>${t(x[2],x[3])}. ${t('শেষ তারিখ','Deadline')}: ${t(x[4],x[5])}</dd></div>`).join('')}<div><dt>${t('কাগজপত্র','Documents')}</dt><dd>${t('হালনাগাদ সিভি, শিক্ষাগত সনদের সত্যায়িত কপি, এনআইডি, অভিজ্ঞতার সনদ ও এক কপি রঙিন পাসপোর্ট সাইজ ছবি','Updated CV, attested academic certificates, NID, experience certificates and one passport-size colour photo')}</dd></div><div><dt>${t('কোথায় পাঠাবেন','Where to send')}</dt><dd>${t('হেড অব এইচআর বরাবর হাসপাতালের ঠিকানায়, অথবা','To the Head of HR at the hospital address, or')} <a href="mailto:${MAIL}">${MAIL}</a></dd></div><div><dt>${t('মনে রাখুন','Remember')}</dt><dd>${t('খামের ওপর বা ইমেইলের বিষয়ে পদের নাম লিখুন','Write the position on the envelope or in the email subject')}</dd></div></dl>`)},
contact(){return page(t('যোগাযোগ ও ঠিকানা','Contact and location'),t('ঢাকা–ময়মনসিংহ মহাসড়কে হোসেন মার্কেটে নামলে রাস্তার পাশেই নীল কাচের ভবন।','Get off at Hossain Market on the Dhaka–Mymensingh highway. The blue glass building is right beside the road.'),`<div class="why"><div class="frame">${pic('building',t('হাসপাতাল ভবন','The hospital building'))}</div><div>${facts()}<p class="cta" style="margin-top:24px"><a class="btn" href="${MAP}" target="_blank" rel="noopener">${t('গুগল ম্যাপে খুলুন','Open in Google Maps')}</a><button class="btn line" data-book="">${t('সিরিয়াল নিন','Book a visit')}</button></p></div></div>`)}
};

function list(){
const q=$('#fq').value.trim().toLowerCase(),k=$('#fd').value,w=$('#fw').value;
const r=D.filter(d=>(!q||d.n.join(' ').toLowerCase().includes(q))&&(!k||d.d.includes(k))&&(w===''||d.w.includes(+w)));
$('#cnt').textContent=r.length?t(`${num(r.length)} জন পাওয়া গেছে`,`${r.length} found`):t('কেউ পাওয়া যায়নি। বিভাগ বা দিন বদলে দেখুন।','No match. Try another department or day.');
$('#list').innerHTML=r.map(d=>`<div class="row"><div class="who"><h3>${nm(d)}</h3><p lang="en">${d.q}</p>${d.h?`<p>${t(...d.h)}</p>`:''}</div><p class="sp" style="color:var(--ink);font-size:17px">${deps(d)}</p>
<div class="week" role="img" aria-label="${t('বসেন: ','In on: ')}${ORDER.filter(i=>d.w.includes(i)).map(dn).join(', ')}">${ORDER.map(i=>`<span class="${d.w.includes(i)?'y':''}">${t(DAY[i][2],DAY[i][3])}</span>`).join('')}</div><span class="fee">${fee(d)}</span><button class="btn line" data-book="${d.i}">${t('সিরিয়াল নিন','Book')}</button></div>`).join('')}

const MB=['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'],ME=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const dates=d=>Array.from({length:14},(_,i)=>new Date(now.getTime()+i*864e5)).filter(x=>d.w.includes(x.getUTCDay())).slice(0,6).map(x=>`${dn(x.getUTCDay())}, ${num(x.getUTCDate())} ${t(MB,ME)[x.getUTCMonth()]}`);
function dateHtml(d){return d?dates(d).map((x,i)=>`<label><input type="radio" name="dt" value="${x}" ${i?'':'checked'}><span>${x}</span></label>`).join(''):`<p>${t('আগে ডাক্তার বেছে নিন।','Choose a doctor first.')}</p>`}
function info(d){return d?`${deps(d)}. ${d.h?t(...d.h)+'. ':''}${t('ফি','Fee')}: ${fee(d)}`:''}
function book(i){const d=i===''?null:D[i],g=$('#dlg');
g.innerHTML=`<div class="dlg"><button class="x" data-close aria-label="${t('বন্ধ করুন','Close')}">×</button><h2 id="dt">${t('সিরিয়াল নিন','Book a visit')}</h2><form novalidate>
<label>${t('ডাক্তার','Doctor')}<select id="bd"><option value="">${t('বেছে নিন','Choose')}</option>${D.map(x=>`<option value="${x.i}" ${d===x?'selected':''}>${nm(x)} (${dp(x.d[0])})</option>`).join('')}</select><span id="bi" style="font-weight:450">${info(d)}</span></label>
<fieldset><legend>${t('কবে আসবেন','Which day')}</legend><div class="dates" id="bt">${dateHtml(d)}</div></fieldset>
<label>${t('রোগীর নাম','Patient name')}<input id="bn" autocomplete="name" enterkeyhint="next"></label><label>${t('মোবাইল নম্বর','Mobile number')}<input id="bp" inputmode="tel" autocomplete="tel" placeholder="${num('01')}…"></label>
<p class="err" id="be" role="alert"></p><button class="btn">${t('সিরিয়াল নিন','Book a visit')}</button></form></div>`;
if(!g.open)g.showModal();
$('#bd').onchange=e=>{const v=e.target.value,x=v===''?null:D[v];$('#bt').innerHTML=dateHtml(x);$('#bi').textContent=info(x)};
g.querySelector('form').onsubmit=e=>{e.preventDefault();
const v=$('#bd').value,n=$('#bn').value.trim(),p=$('#bp').value.replace(/[০-৯]/g,c=>'০১২৩৪৫৬৭৮৯'.indexOf(c)).replace(/[\s-]/g,'').replace(/^\+?88/,'');
const bad=v===''?['#bd',t('ডাক্তার বেছে নিন।','Choose a doctor.')]:!n?['#bn',t('রোগীর নাম লিখুন।','Enter the patient’s name.')]:!/^01[3-9]\d{8}$/.test(p)?['#bp',t('১১ সংখ্যার মোবাইল নম্বর লিখুন, যেমন ০১৭…','Enter an 11-digit mobile number, such as 017…')]:null;
if(bad){$('#be').textContent=bad[1];$(bad[0]).focus();return}
const dt=g.querySelector('[name=dt]:checked').value;
g.innerHTML=`<div class="dlg"><button class="x" data-close aria-label="${t('বন্ধ করুন','Close')}">×</button><h2 id="dt" tabindex="-1">${t('এভাবেই অনুরোধ তৈরি হবে','This is how a request will look')}</h2><dl class="facts" style="margin:14px 0"><div><dt>${t('ডাক্তার','Doctor')}</dt><dd>${nm(D[v])}</dd></div><div><dt>${t('দিন','Day')}</dt><dd>${dt}</dd></div><div><dt>${t('রোগী','Patient')}</dt><dd>${esc(n)}, ${num(p)}</dd></div></dl><p class="warn" style="margin:0 0 18px">${t('এটি ডেমো, তাই হাসপাতালে কিছু পাঠানো হয়নি। আসল সিরিয়ালের জন্য ফোন করুন।','This is a demo, so nothing was sent to the hospital. To book for real, please call.')}</p><a class="btn" href="tel:${TEL}">${t('কল করুন','Call')} ${num(TEL)}</a></div>`;$('#dt').focus()};
}
function render(){document.body.classList.remove('lock');const [p,q]=route();chrome(p);$('#app').innerHTML=V[p](q);
clearInterval(timer);if(p==='home'){paintDay();slide(0);run()}
if(p==='prices'){$('#pq').oninput=drawPrices;drawPrices()}
if(p==='doctors'){['fq','fd','fw'].forEach(i=>$('#'+i).oninput=list);list()}}
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(e.target===$('#dlg'))return $('#dlg').close();if(!b)return;
if('day' in b.dataset){day=+b.dataset.day;all=false;paintDay()}
else if('all' in b.dataset){all=true;paintDay()}
else if('to' in b.dataset){const v=b.dataset.to;slide(/[+-]/.test(v)?cur+ +v:+v);run()}
else if('pause' in b.dataset){paused=!paused;run()}
else if('book' in b.dataset)book(b.dataset.book);
else if('close' in b.dataset)$('#dlg').close();
else if('lang' in b.dataset){L=t('en','bn');try{localStorage.lang=L}catch(e){}render()}
else if('sub' in b.dataset)b.setAttribute('aria-expanded',b.parentNode.classList.toggle('exp'))
else if('menu' in b.dataset)menu(!$('#nav').classList.contains('open'))
else if(b.closest('#nav'))menu(false)});
function menu(o){if(o)document.documentElement.style.setProperty('--hh',$('.bar').getBoundingClientRect().bottom+'px');$('#nav').classList.toggle('open',o);document.body.classList.toggle('lock',o);document.querySelectorAll('[data-menu]').forEach(x=>x.setAttribute('aria-expanded',o))}
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
// স্লাইডার আঙুলে টেনে বদলানো
let sx=null,sy;document.addEventListener('touchstart',e=>{const s=e.target.closest('.slider');sx=s?e.touches[0].clientX:null;sy=e.touches[0].clientY},{passive:true});
document.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5){slide(cur+(dx<0?1:-1));run()}sx=null},{passive:true});
addEventListener('hashchange',()=>{render();scrollTo(0,0)});
render();
