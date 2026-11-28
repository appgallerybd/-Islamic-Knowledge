# তাযকিয়াহ — Islamic Knowledge

বাংলা ইসলামী জ্ঞানচর্চার একটি multi-page static website। ইসলামী সাময়িকী ও সম্পাদকীয় পাঠাগারের প্রচলিত তথ্য-স্থাপত্য থেকে অনুপ্রাণিত: সংখ্যা/আর্কাইভ, বিষয়ভিত্তিক বিভাগ, লেখক/সম্পাদকীয় বিভাগ, প্রশ্নোত্তর, নির্বাচিত ও সাম্প্রতিক প্রবন্ধ। নাম, লেখা ও ভিজ্যুয়াল পরিচয় স্বতন্ত্র।

## পেজ
- `index.html` — মূলপাতা: নির্বাচিত ও সাম্প্রতিক প্রবন্ধ, বিভাগ, প্রশ্নোত্তর ও পাঠসংকলন
- `issues.html` — সকল সংখ্যা ও বিশেষ সংকলন
- `categories.html` — বিষয়ভিত্তিক বিভাগ
- `library.html` — সকল প্রবন্ধ, অনুসন্ধান ও ফিল্টার
- `authors.html` — লেখক ও সম্পাদকীয় বিভাগ
- `questions.html` — আপনার জিজ্ঞাসা
- `article.html?id=...` — বিস্তারিত প্রবন্ধ ও সংরক্ষণ বাটন
- `saved.html` — ব্রাউজারে সংরক্ষিত ব্যক্তিগত পাঠতালিকা
- `about.html` — পরিচিতি ও সম্পাদকীয় নীতিমালা
- `contact.html` — যোগাযোগের নমুনা ফর্ম

## প্রযুক্তি
HTML5, CSS3, Vanilla JavaScript. কোনো React, npm package বা build step নেই। বাংলা টাইপোগ্রাফির জন্য SolaimanLipi webfont এবং আরবি লেখার জন্য Amiri ব্যবহৃত।

## GitHub Pages
Settings → Pages → Deploy from a branch → `main` → `/(root)` নির্বাচন করুন। এই সাইটে CSS, JavaScript ও পেজ লিংকগুলো relative path ব্যবহার করে; তাই repository project path-এও কাজ করবে।

## ফিচার
- Desktop-first responsive editorial layout
- Responsive navigation ও active page state
- বিষয়ভিত্তিক বিভাগ, সার্চ ও ফিল্টার
- Bookmark ও Dark/Light mode (localStorage)
- প্রবন্ধের আলাদা detail page
- প্রশ্নোত্তর, আর্কাইভ, লেখক বিভাগ ও যোগাযোগ পেজ

## Editorial note
বর্তমান প্রবন্ধ, প্রশ্নোত্তর ও সংকলনগুলো demo content। হাদিস, ফিকহি মাসআলা, আকিদা ও ইতিহাসের বিষয় প্রকাশের আগে আরবি মূল পাঠ, নির্ভরযোগ্য সূত্র, সংস্করণ/পৃষ্ঠা/হাদিস নম্বর এবং যোগ্য আলেমের পর্যালোচনা যুক্ত করতে হবে। ডেমো লেখা ফতোয়া নয়।
