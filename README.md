# ইসলামিক জ্ঞান — Islamic Knowledge

বাংলা ভাষায় কুরআন, হাদিস, আকিদা, ফিকহ, সীরাত ও ইসলামী ইতিহাসভিত্তিক জ্ঞানচর্চার responsive static website।

## Technology
- HTML5, CSS3, Vanilla JavaScript
- কোনো React, framework, npm dependency বা build step নেই

## Features
- Mobile responsive premium layout ও navigation
- বিষয়ভিত্তিক category filter এবং search
- Bookmark ও theme preference localStorage-এ সংরক্ষণ
- Article details modal
- বাংলা SolaimanLipi webfont (একই webfont mobile ও desktop-এ লোড হয়) এবং আরবি Amiri font

## Typography / Font
- SolaimanLipi webfont CSS CDN থেকে লোড হয়; Android, iPhone, Windows ও macOS browser-এ একই font family ব্যবহারের জন্য সেট করা হয়েছে।
- Font লোড হতে internet connection প্রয়োজন; CDN সাময়িক unavailable হলে browser fallback font দেখাবে।
- Arabic calligraphy/Arabic text-এর জন্য Amiri রাখা হয়েছে।

## Vercel deployment
Project Settings-এ:
- Framework Preset: **Other**
- Build Command: **ফাঁকা / Override disabled**
- Output Directory: **.**
- Install Command: **ফাঁকা / Override disabled**

এরপর নতুন Deploy দিন। এই static site-এর জন্য npm install বা build চালানোর প্রয়োজন নেই।

## Run locally
index.html ফাইলটি browser-এ খুলুন অথবা VS Code Live Server ব্যবহার করুন।

## Files
- index.html
- styles.css
- script.js
- README.md

## Editorial note
এখানে থাকা নিবন্ধগুলো demo content। হাদিস, ফিকহি মাসআলা ও আকিদার বিষয় প্রকাশের আগে আরবি মূল পাঠ, নির্ভরযোগ্য সূত্র এবং যোগ্য আলেমের পর্যালোচনা যুক্ত করা আবশ্যক। নমুনা লেখা ফতোয়া নয়।
