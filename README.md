# ঢাকা ইম্পেরিয়াল হাসপাতাল পিএলসি: ওয়েবসাইট (ডেমো)

সাধারণ HTML, CSS ও JavaScript। কোনো build লাগে না।

| ফাইল | কী আছে |
|---|---|
| `js/prices.js` | **সব দাম, প্যাকেজ ও ইউনিট** (দাম বদলাতে শুধু এটাই) |
| `js/app.js` | ডাক্তার, দিন, ফি, বিভাগ, ফোন, লেখা |
| `css/style.css` | ডিজাইন |
| `images/` | প্রতিটি ছবির তিন মাপ: `-480`, `-960`, `-1600` (webp)। ছবি বদলালে তিনটিই একই নামে দিন |
| `manifest.json` | ফোনের হোম স্ক্রিনে অ্যাপের মতো রাখার জন্য |

## Vercel-এ তোলা

1. এই ফোল্ডারের সব ফাইল একটি GitHub repository-তে তুলুন (`index.html` যেন একদম ওপরের স্তরে থাকে)।
2. Vercel-এ Add New > Project থেকে repository বেছে নিন। Framework Preset: **Other**। Build command খালি রাখুন।
3. Deploy হলে Project Settings > Domains-এ `dhakaimperialhospitalplc.com` যোগ করুন এবং Vercel যে DNS রেকর্ড দেখাবে তা ডোমেইনে বসান।

## লাইভ করার আগে

- `index.html`-এ `og:image`-এর ঠিকানা পুরো দিন, যেমন `https://dhakaimperialhospitalplc.com/images/share.jpg`।
- `js/prices.js`-এর দাম চূড়ান্ত করে `PRICE_FINAL = true` করুন।
- হাসপাতাল থেকে ডাক্তার, দিন, ফি, ওয়ার্ড নম্বর ও প্যাকেজের দাম যাচাই করান।
- ছবিতে থাকা কর্মীদের অনুমতি নিন।
- সিরিয়াল ফর্ম এখন কিছু পাঠায় না। আসল বুকিংয়ের জন্য ব্যাকএন্ড যুক্ত করতে হবে।
- `js/app.js`-এ `DEMO = false` করুন এবং `index.html` থেকে `noindex` লাইন ও শিরোনামের "(ডেমো)" মুছুন।
