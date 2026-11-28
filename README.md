# তাযকিয়াহ — Islamic Knowledge

একটি বাংলা ইসলামী জ্ঞানচর্চার multi-page static website। পত্রিকা ও সম্পাদকীয় পাঠাগারের পরিচ্ছন্ন বিন্যাস থেকে অনুপ্রাণিত নিজস্ব ভিজ্যুয়াল ডিজাইন।

## পেজ
- `index.html` — মূলপাতা, নির্বাচিত ও সাম্প্রতিক প্রবন্ধ
- `categories.html` — বিষয়ভিত্তিক বিভাগ
- `library.html` — সার্চ, বিভাগ ফিল্টার ও প্রবন্ধ পাঠ
- `about.html` — পরিচিতি ও সম্পাদকীয় নীতিমালা

## প্রযুক্তি
HTML5, CSS3, Vanilla JavaScript, SolaimanLipi webfont, Amiri Arabic font. কোনো React, npm বা build step প্রয়োজন নেই।

## GitHub Pages
Repository Settings → Pages → Deploy from a branch → main → /(root) নির্বাচন করুন। Build command নেই। প্রতিটি পেজ ও asset root-relative নয়, relative path ব্যবহার করে; তাই GitHub project Pages path-এও কাজ করবে।

## ফিচার
Responsive desktop/tablet/mobile layouts, category cards, featured articles, article search/filter, bookmark (localStorage), dark mode, article modal.

## সম্পাদকীয় সতর্কতা
বর্তমান নিবন্ধগুলো ডেমো কনটেন্ট। প্রকাশের আগে হাদিসের আরবি মূল পাঠ, নির্ভরযোগ্য সূত্র, তাহকিক এবং যোগ্য আলেমের পর্যালোচনা যুক্ত করতে হবে। ডেমো লেখা ফতোয়া নয়।


## Editorial structure (research-informed)
The information architecture takes inspiration from established Bengali Islamic magazine patterns: monthly issue archives, editorial sections, thematic topics, author listings, reader questions, and an editorial policy. This is an original implementation and visual identity; it does not copy AlKawsar's branding or articles.

### Additional pages
- `issues.html` — issue/archive landing page (sample entries; real publications not yet linked)
- `authors.html` — author directory structure (placeholder profiles pending verified data)
- `questions.html` — reader question categories and responsible fatwa guidance

### Content integrity
Sample article copy and archive entries are explicitly placeholders. Do not publish them as verified fatwas, hadith research, or actual magazine issues. Add verified Arabic source text, takhrij, bibliographic references, named reviewer, publication date and correction history before publication.
