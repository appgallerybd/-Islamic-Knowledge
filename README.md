# তাযকিয়াহ — Islamic Knowledge Platform

বাংলা ভাষাভিত্তিক একটি multi-page ইসলামিক জ্ঞানচর্চার ওয়েবসাইট। HTML5, CSS3 এবং Vanilla JavaScript দিয়ে তৈরি; কোনো frontend framework বা build step নেই।

## প্রধান বিভাগ

- `index.html` — হোমপেজ ও বিষয়ভিত্তিক প্রবেশপথ
- `masala.html` — মাসআলা / ফিকহ পাঠাগার
- `dua.html` — আরবি পাঠ, বাংলা উচ্চারণ, অর্থ ও সূত্রসহ দোয়া পাঠাগার
- `library.html` — প্রবন্ধ অনুসন্ধান ও বিভাগভিত্তিক পাঠ
- `questions.html` — সাধারণ প্রশ্নোত্তর ও frontend-only প্রশ্ন ফর্ম
- `about.html` — পরিচিতি ও সম্পাদকীয় নীতিমালা
- `contact.html` — যোগাযোগের ডেমো ফর্ম
- `article.html?id=...` — বিস্তারিত প্রবন্ধ
- `masala-details.html?id=...` — বিস্তারিত মাসআলা
- `dua-details.html?id=...` — বিস্তারিত দোয়া
- `saved.html` — ব্রাউজারে সংরক্ষিত পাঠ
- `404.html` — কাস্টম not-found পেজ

বিভাগ, লেখক ও আর্কাইভের জন্য অতিরিক্ত পেজও রাখা হয়েছে।

## প্রযুক্তি

- HTML5 semantic markup
- CSS3 responsive design ও light/dark theme
- Vanilla JavaScript (ES6+)
- LocalStorage for browser-local bookmarks and theme preference
- SolaimanLipi (Bangla) ও Amiri (Arabic) typography
- Inline SVG iconography

## স্থানীয়ভাবে চালানো

প্রজেক্ট ফোল্ডারে টার্মিনাল খুলে চালান:

```bash
python -m http.server 8000
```

তারপর ব্রাউজারে `http://localhost:8000` খুলুন। সরাসরি file:// দিয়ে খোলার বদলে static server ব্যবহার করুন।

## GitHub Pages deployment

1. Repository-এর **Settings → Pages** খুলুন।
2. **Deploy from a branch** নির্বাচন করুন।
3. Branch হিসেবে `main` এবং folder হিসেবে `/(root)` নির্বাচন করুন।
4. Save করে Pages deployment সম্পন্ন হওয়ার পর প্রকাশিত URL খুলে প্রতিটি পেজ পরীক্ষা করুন।

সব internal asset ও page link relative path ব্যবহার করে, তাই project repository path-এ deploy করা যায়।

`sitemap.xml` ও `robots.txt`-এ বর্তমানে default GitHub Pages URL `https://appgallerybd.github.io/-Islamic-Knowledge/` দেওয়া আছে। Custom domain বা অন্য Pages URL ব্যবহার করলে দুই ফাইলেই URL বদলে দিন।

## কনটেন্ট সম্পাদনা

- `data/site-data.js` — প্রবন্ধ, বিভাগ, লেখক ও আর্কাইভ ডেটা
- `data/questions-data.js` — সাধারণ প্রশ্নোত্তরের নমুনা ডেটা
- `data/masala-data.js` — মাসআলা ডেটা ও verification status
- `data/dua-data.js` — দোয়ার আরবি পাঠ, উচ্চারণ, অর্থ, সূত্র ও status
- `js/knowledge.js` — মাসআলা/দোয়া অনুসন্ধান, render, details, copy ও bookmark আচরণ
- `script.js` — নেভিগেশন, theme, search, article rendering ও bookmark logic

নতুন কনটেন্টে স্থায়ী unique `id`, category, source এবং verification status যোগ করুন। UI-তে content injection করার সময় escaping বজায় রাখুন।

## Bookmark ও theme storage

- `tazkiyah-saved` — প্রবন্ধের bookmark IDs
- `tazkiyah-saved-dua` — দোয়ার bookmark IDs
- `tazkiyah-saved-masala` — মাসআলার bookmark IDs
- `tazkiyah-theme` — light/dark preference

সব storage access try/catch-এর মধ্যে রাখা হয়েছে, যাতে browser storage unavailable বা corrupted হলেও পেজ সম্পূর্ণ ভেঙে না পড়ে।

## Frontend-only সীমাবদ্ধতা

- প্রশ্ন জমা ও যোগাযোগ ফর্ম শুধু input যাচাই করে; সার্ভারে কিছু পাঠায় না।
- Newsletter, authentication, admin panel, database বা API সংযোগ নেই।
- Supabase SDK, project, credentials বা schema এই পর্যায়ে যোগ করা হয়নি।
- Bookmark ও theme preference কেবল বর্তমান browser-এ থাকে; অন্য device-এ sync হয় না।

## ইসলামী কনটেন্ট যাচাই নীতি

প্রদর্শিত বিষয়বস্তু নমুনা / সম্পাদকীয় ডেমো হিসেবে বিবেচনা করুন। কোনো নমুনা মাসআলা ব্যক্তিগত ফতোয়া নয়। প্রকাশের আগে:

1. কুরআনের আরবি পাঠ, আয়াত নম্বর ও অনুবাদ মুসহাফ/নির্ভরযোগ্য সংস্করণে মিলিয়ে নিন।
2. হাদিসের আরবি মতন, গ্রন্থ, নম্বর, অধ্যায় ও মান যাচাই করুন।
3. ফিকহি মতভেদে মাযহাব ও প্রেক্ষাপট স্পষ্ট করুন।
4. যোগ্য আলেম/মুফতির পর্যালোচনা ছাড়া মাসআলাকে verified বা ফতোয়া হিসেবে প্রকাশ করবেন না।
5. যাচাই অসম্পূর্ণ হলে `Draft`, `Under Review` বা `Reference Required` রাখুন।

কোনো কাল্পনিক আলেম, লেখক, প্রাতিষ্ঠানিক পরিচয়, হাদিস নম্বর বা গ্রন্থসূত্র যোগ করবেন না।

## QA

প্রাথমিক static checks চালাতে:

```bash
python scripts/check_static.py
```

JavaScript syntax check:

```bash
find . -name '*.js' -not -path './.git/*' -print0 | xargs -0 -n1 node --check
```

GitHub Actions-এ static structure, local references, XML ও JavaScript syntax check স্বয়ংক্রিয়ভাবে চালানোর workflow রাখা হয়েছে। Browser-based visual testing সব target viewport-এ আলাদা করে করতে হবে; automated static check সেই পরীক্ষা প্রতিস্থাপন করে না।

## Future Supabase integration

পরবর্তী ধাপে Supabase যুক্ত করার আগে:

- content data ও presentation layer পৃথক রাখুন;
- `getMasala()`, `getDuas()`, `getArticles()`, `getQuestions()`, `getArticleById()`, `searchContent()` এবং `submitQuestion()`-এর repository/service boundary নির্ধারণ করুন;
- server-side validation, Row Level Security, authentication ও admin permissions ডিজাইন করুন;
- frontend-only demo status কখনো database submission বা authentication হিসেবে দেখাবেন না।

এই পর্যায়ে Supabase integration ইচ্ছাকৃতভাবে বাস্তবায়ন করা হয়নি।
