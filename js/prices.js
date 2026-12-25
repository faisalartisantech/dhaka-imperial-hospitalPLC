/* ============================================================
   দাম ও প্যাকেজ: শুধু এই ফাইল বদলালেই সাইটের সব দাম বদলে যাবে।
   - দাম শুধু সংখ্যায় লিখুন (কমা বা ৳ ছাড়া)। দাম না দিতে চাইলে 0 লিখুন, "ফোনে জানুন" দেখাবে।
   - PRICE_FINAL = true করলে "আনুমানিক" লেখা চলে যাবে। হাসপাতাল দাম চূড়ান্ত করার পরই করবেন।
   ============================================================ */
const PRICE_FINAL = false;

/* প্যাকেজ: [ধরন, আইকন, বাংলা নাম, English name, দাম, [বাংলায় কী কী আছে], [What is included]]
   ধরন: 'h' = স্বাস্থ্য পরীক্ষা, 'o' = অপারেশন ও ডেলিভারি */
const PACKS = [
 ['h','lab','সাশ্রয়ী চেকআপ','Budget check-up',1200,['সিবিসি ও আরবিএস','ক্রিয়েটিনিন','ইউরিন আর/ই','ইসিজি'],['CBC and RBS','Creatinine','Urine R/E','ECG']],
 ['h','doc','পূর্ণ শরীর চেকআপ','Full body check-up',3500,['রক্ত, সুগার, কিডনি ও লিভার','লিপিড প্রোফাইল ও ইউরিন','চেস্ট এক্স-রে ও ইসিজি','পেটের আল্ট্রাসনোগ্রাম'],['Blood, sugar, kidney and liver','Lipid profile and urine','Chest X-ray and ECG','Abdominal ultrasound']],
 ['h','cal','এক্সিকিউটিভ চেকআপ (পুরুষ)','Executive check-up (men)',6000,['পূর্ণ শরীর চেকআপের সব','থাইরয়েড ও ইউরিক অ্যাসিড','পিএসএ (প্রোস্টেট)','ডাক্তারের পরামর্শ'],['Everything in full body','Thyroid and uric acid','PSA (prostate)','Doctor consultation']],
 ['h','cal','এক্সিকিউটিভ চেকআপ (নারী)','Executive check-up (women)',6500,['পূর্ণ শরীর চেকআপের সব','থাইরয়েড ও ক্যালসিয়াম','স্তনের আল্ট্রাসনোগ্রাম','গাইনি পরামর্শ'],['Everything in full body','Thyroid and calcium','Breast ultrasound','Gynaecology consultation']],
 ['h','heart','হার্ট চেকআপ','Heart check-up',4000,['ইসিজি ও ইকো','লিপিড প্রোফাইল','সুগার ও ক্রিয়েটিনিন','ডাক্তারের পরামর্শ'],['ECG and echo','Lipid profile','Sugar and creatinine','Doctor consultation']],
 ['h','pill','ডায়াবেটিস চেকআপ','Diabetes check-up',1800,['খালি পেটে ও খাওয়ার পর সুগার','HbA1c','ক্রিয়েটিনিন ও ইউরিন','পুষ্টি পরামর্শ'],['Fasting and after-meal sugar','HbA1c','Creatinine and urine','Diet advice']],
 ['h','lab','কিডনি চেকআপ','Kidney check-up',2500,['ক্রিয়েটিনিন ও ইউরিয়া','ইলেকট্রোলাইট','ইউরিন আর/ই','কিডনির আল্ট্রাসনোগ্রাম'],['Creatinine and urea','Electrolytes','Urine R/E','Kidney ultrasound']],
 ['h','baby','গর্ভকালীন চেকআপ','Pregnancy check-up',2200,['রক্তের গ্রুপ ও সিবিসি','সুগার ও ইউরিন','প্রেগন্যান্সি আল্ট্রাসনোগ্রাম','গাইনি পরামর্শ'],['Blood group and CBC','Sugar and urine','Pregnancy ultrasound','Gynaecology consultation']],
 ['o','baby','নরমাল ডেলিভারি','Normal delivery',12000,['ডাক্তার ও ডেলিভারি রুম','ওয়ার্ডে ১ দিন','নবজাতকের প্রাথমিক পরীক্ষা'],['Doctor and delivery room','1 day in the ward','First newborn check']],
 ['o','baby','সিজারিয়ান ডেলিভারি','Caesarean delivery',28000,['সার্জন, অ্যানেসথেসিয়া ও ওটি','ওয়ার্ডে ৩ দিন','নবজাতকের প্রাথমিক পরীক্ষা'],['Surgeon, anaesthesia and theatre','3 days in the ward','First newborn check']],
 ['o','doc','খতনা','Circumcision',5000,['সার্জন ও লোকাল অ্যানেসথেসিয়া','ড্রেসিং','একবার ফলোআপ'],['Surgeon and local anaesthesia','Dressing','One follow-up visit']],
 ['o','bed','হার্নিয়া অপারেশন','Hernia operation',28000,['সার্জন, অ্যানেসথেসিয়া ও ওটি','ওয়ার্ডে ২ দিন','একবার ফলোআপ'],['Surgeon, anaesthesia and theatre','2 days in the ward','One follow-up visit']],
 ['o','bed','অ্যাপেন্ডিক্স অপারেশন','Appendix operation',25000,['সার্জন, অ্যানেসথেসিয়া ও ওটি','ওয়ার্ডে ২ দিন','একবার ফলোআপ'],['Surgeon, anaesthesia and theatre','2 days in the ward','One follow-up visit']],
 ['o','bed','পিত্তথলির পাথর (ল্যাপারোস্কোপি)','Gallstones (laparoscopy)',38000,['সার্জন, অ্যানেসথেসিয়া ও ওটি','ওয়ার্ডে ২ দিন','একবার ফলোআপ'],['Surgeon, anaesthesia and theatre','2 days in the ward','One follow-up visit']]
];

/* ইউনিট: [ছবি, বাংলা নাম, English name, বাংলা বর্ণনা, English text, দাম, 'প্রতি কীসে', 'per what'] */
const UNITS = [
 ['icu','আইসিইউ','ICU','সংকটাপন্ন রোগীর ২৪ ঘণ্টা নিবিড় পরিচর্যা','Round-the-clock intensive care for critical patients',7000,'প্রতিদিন','per day'],
 ['nicu','এনআইসিইউ','NICU','অপরিণত ও অসুস্থ নবজাতকের ইনকিউবেটর ও ফটোথেরাপি সেবা','Incubator and phototherapy care for premature and sick newborns',4000,'প্রতিদিন','per day'],
 ['hdu','এইচডিইউ','HDU','আইসিইউর আগে ও পরে বাড়তি নজরদারির শয্যা','Close monitoring before or after intensive care',3500,'প্রতিদিন','per day'],
 ['dialysis','ডায়ালাইসিস','Dialysis','কিডনি রোগীর নিয়মিত হেমোডায়ালাইসিস','Regular haemodialysis for kidney patients',3000,'প্রতি সেশন','per session'],
 ['endo','এন্ডোস্কোপি ও কোলনোস্কোপি','Endoscopy & colonoscopy','অলিম্পাস ভিডিও মেশিনে পাকস্থলী ও অন্ত্রের পরীক্ষা','Stomach and bowel examination on an Olympus video system',1800,'থেকে','from'],
 ['usg','৪ডি আল্ট্রাসনোগ্রাফি ও ইকো','4D ultrasound & echo','কালার ডপলারসহ আল্ট্রাসনোগ্রাম ও হার্টের ইকো','Ultrasound with colour Doppler, and heart echo',800,'থেকে','from'],
 ['ct','সিটি স্ক্যান','CT scan','মাথা, বুক ও পেটের সিটি স্ক্যান','CT scans of the head, chest and abdomen',3500,'থেকে','from'],
 ['lab','ডায়াগনস্টিক সেন্টার','Diagnostic centre','রক্ত, প্রস্রাব, এক্স-রে ও ইসিজি, ২৪ ঘণ্টা','Blood, urine, X-ray and ECG, 24 hours',150,'থেকে','from']
];

/* মূল্যতালিকা, বিভাগ অনুযায়ী: [বাংলা বিভাগ, English, [[বাংলা সেবা, English, দাম], ...]] */
const PRICES = [
 ['আইসিইউ, এনআইসিইউ ও এইচডিইউ','ICU, NICU & HDU',[['আইসিইউ শয্যা (প্রতিদিন)','ICU bed (per day)',7000],['ভেন্টিলেটর (প্রতিদিন)','Ventilator (per day)',3000],['এনআইসিইউ (প্রতিদিন)','NICU (per day)',4000],['ফটোথেরাপি (প্রতিদিন)','Phototherapy (per day)',800],['এইচডিইউ শয্যা (প্রতিদিন)','HDU bed (per day)',3500]]],
 ['কিডনি ও ডায়ালাইসিস','Kidney & dialysis',[['ডায়ালাইসিস (প্রতি সেশন)','Dialysis (per session)',3000],['ক্রিয়েটিনিন','Creatinine',350],['ইলেকট্রোলাইট','Electrolytes',800]]],
 ['গাইনি ও প্রসূতি','Gynaecology & obstetrics',[['নরমাল ডেলিভারি','Normal delivery',12000],['সিজারিয়ান ডেলিভারি','Caesarean delivery',28000],['প্রেগন্যান্সি আল্ট্রাসনোগ্রাম','Pregnancy ultrasound',800],['৪ডি আল্ট্রাসনোগ্রাম','4D ultrasound',2000]]],
 ['সার্জারি','Surgery',[['খতনা','Circumcision',5000],['হার্নিয়া','Hernia',28000],['অ্যাপেন্ডিক্স','Appendix',25000],['পিত্তথলির পাথর (ল্যাপারোস্কোপি)','Gallstones (laparoscopy)',38000]]],
 ['গ্যাস্ট্রোএন্টারোলজি','Gastroenterology',[['এন্ডোস্কোপি','Endoscopy',1800],['কোলনোস্কোপি','Colonoscopy',5000]]],
 ['হৃদরোগ','Cardiology',[['ইসিজি','ECG',300],['ইকো (কালার ডপলার)','Echo (colour Doppler)',2200],['লিপিড প্রোফাইল','Lipid profile',900]]],
 ['ইমেজিং','Imaging',[['চেস্ট এক্স-রে','Chest X-ray',500],['পুরো পেটের আল্ট্রাসনোগ্রাম','Whole abdomen ultrasound',1000],['সিটি স্ক্যান, মাথা','CT scan, head',3500],['সিটি স্ক্যান, বুক','CT scan, chest',5000],['সিটি স্ক্যান, পেট','CT scan, abdomen',7000]]],
 ['প্যাথলজি','Pathology',[['সিবিসি','CBC',350],['রক্তে শর্করা (আরবিএস)','Blood sugar (RBS)',150],['HbA1c','HbA1c',800],['ইউরিন আর/ই','Urine R/E',200],['টিএসএইচ (থাইরয়েড)','TSH (thyroid)',700],['HBsAg (হেপাটাইটিস বি)','HBsAg (hepatitis B)',400]]],
 ['দন্ত','Dentistry',[['দাঁত তোলা','Tooth extraction',500],['ফিলিং','Filling',800],['স্কেলিং','Scaling',1000],['রুট ক্যানেল','Root canal',3500]]],
 ['ফিজিওথেরাপি ও ওয়ার্ড','Physiotherapy & ward',[['ফিজিওথেরাপি (প্রতি সেশন)','Physiotherapy (per session)',400],['সাধারণ ওয়ার্ড শয্যা (প্রতিদিন)','General ward bed (per day)',800]]]
];
