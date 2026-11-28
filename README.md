# ইসলামিক জ্ঞান — Islamic Knowledge

কুরআন, হাদিস, আকিদা, ফিকহ, সীরাত ও ইসলামী ইতিহাসভিত্তিক বাংলা জ্ঞানচর্চার জন্য তৈরি একটি আধুনিক, responsive ওয়েব অ্যাপ্লিকেশন।

## বৈশিষ্ট্য
- Premium, mobile-first এবং সম্পূর্ণ responsive UI
- বাংলা typography (Hind Siliguri) ও আরবি টাইপফেস (Amiri)
- বিষয়ভিত্তিক জ্ঞানভান্ডার ও category filter
- প্রবন্ধ অনুসন্ধান
- প্রবন্ধ bookmark/save করার সুবিধা (বর্তমান সেশনের state)
- Light/Dark theme toggle
- Mobile navigation menu
- প্রবন্ধের আলাদা reading view
- তথ্য যাচাই ও শরয়ি বিষয়ে বিশেষজ্ঞ পর্যালোচনার সতর্কতা

## প্রযুক্তি
- React 18
- Vite 6
- CSS
- Lucide React icons

## Local development
প্রথমে Node.js ইনস্টল থাকতে হবে।

```bash
npm install
npm run dev
```

Production build:
```bash
npm run build
npm run preview
```

## Project structure
```
.
├── index.html
├── package.json
├── README.md
└── src
    ├── App.jsx
    ├── main.jsx
    └── styles.css
```

## গুরুত্বপূর্ণ সম্পাদকীয় নোট
এই repository-তে থাকা নিবন্ধের লেখা প্রাথমিক demo content। বিশেষ করে হাদিস, ফিকহি মাসআলা, আকিদা ও উদ্ধৃতি প্রকাশের আগে আরবি মূল পাঠ, নির্ভরযোগ্য সংস্করণ/গ্রন্থ, সুনির্দিষ্ট সূত্র এবং যোগ্য আলেমের পর্যালোচনা যুক্ত করতে হবে। এই সাইটের কোনো নমুনা লেখা ফতোয়া বা ব্যক্তিগত শরয়ি পরামর্শের বিকল্প নয়।

## ভবিষ্যৎ উন্নয়নের ধারণা
- Admin dashboard ও CMS
- Verified article publishing workflow
- Arabic source references and footnotes
- User accounts, cloud bookmarks and reading history
- SEO metadata and sitemap
- Multilingual interface

## License
ব্যবহার ও বিতরণের শর্ত নির্ধারণের আগে repository owner-এর পছন্দ অনুযায়ী একটি license যোগ করুন।
