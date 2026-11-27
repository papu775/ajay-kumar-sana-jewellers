# অজয় কুমার সানা জুয়েলার্স — অনলাইন ক্যাটালগ ও বুকিং

রাজবলহাট, হুগলির সোনার গয়নার দোকানের জন্য তৈরি একটি দ্বিভাষিক (বাংলা-প্রধান)
ক্যাটালগ, পছন্দের তালিকা (shortlist) ও WhatsApp বুকিং ওয়েবসাইট। কোনো অনলাইন
পেমেন্ট নেই—গ্রাহক গয়না পছন্দ করে সরাসরি WhatsApp-এ বুকিংয়ের অনুরোধ পাঠান।

## প্রযুক্তি

- Next.js 16 (App Router, React 19, Cache Components)
- TypeScript, Tailwind CSS v4
- Supabase (Postgres, Auth, Storage)
- Zod, Zustand (localStorage shortlist)
- `browser-image-compression` + Supabase Storage

## প্রধান ফিচার

**গ্রাহকদের জন্য**

- বাংলা টাইপোগ্রাফি ও মোবাইল-ফার্স্ট লাক্সারি ডিজাইন
- লাইভ সার্চ (নাম/কোড), ক্যাটাগরি ফিল্টার, সর্টিং
- “হালকা ওজন (Daily Wear)” ফিল্টার—হালকা নকশা ও আনুমানিক ১৮ গ্রাম পর্যন্ত গয়না
- পছন্দের তালিকা localStorage-এ সংরক্ষিত; একসাথে একাধিক গয়নার WhatsApp ইনকোয়ারি
- একক পণ্যের WhatsApp বুকিং, ফোন কল, ছবি জুম ও লাইটবক্স
- বিয়ে ও পূজা কালেকশন, নতুন সংগ্রহ, বিশেষ গয়না
- দোকানের কাউন্টারের জন্য প্রিন্ট-ফ্রেন্ডলি QR স্ট্যান্ড (`/qr`)
- SEO: মেটাডেটা, Open Graph, JSON-LD, sitemap, robots

**অ্যাডমিনদের জন্য (`/admin`)**

- Supabase Auth দিয়ে সুরক্ষিত লগইন (proxy + layout + server action-এ যাচাই)
- পণ্য যোগ/সম্পাদনা/মুছে ফেলা, স্টক টগল, বিশেষ গয়না চিহ্নিত করা
- পণ্যের নাম, বিবরণ, স্পেসিফিকেশন ও মূল্য—**বাংলা ও ইংরেজি দুই ভাষাতেই**
- একই পণ্যের **একাধিক কোণের ছবি** (গ্যালারি) আপলোড; গ্রাহক বিস্তারিত পাতায় থাম্বনেইল দিয়ে দেখতে পারে
- ক্যাটাগরি যোগ/সম্পাদনা **বাংলা ও ইংরেজি নামে**; লুকানো/দেখানো, ক্রম পরিবর্তন, নিরাপদ ডিলিট
- **অফার ব্যবস্থাপনা** (`/admin/offers`)—অফারের শিরোনাম, বিবরণ, ছবি ও লিংক; হোমপেজে দেখায়
- **কনটেন্ট পেজ** (`/admin/pages`)—প্রতিটি পেজের জন্য আলাদা এডিটর স্ক্রিন (`/admin/pages/[id]`); CKEditor-এ বাংলা ও ইংরেজি বিষয়বস্তু, প্রকাশ/অপ্রকাশ, ফুটার লিংক, SEO ও ক্রম নিয়ন্ত্রণ
- **সাধারণ প্রশ্ন (FAQ)** (`/admin/faqs`)—প্রতিটি প্রশ্ন-উত্তর আলাদা এন্ট্রি হিসেবে বাংলা ও ইংরেজিতে; সক্রিয়/নিষ্ক্রিয় ও ক্রম নিয়ন্ত্রণ করে পাবলিক `/faq` পেজে সার্চসহ অ্যাকর্ডিয়নে দেখায়
- ছবি আপলোডের আগে ব্রাউজারে ৩০০ KB-এর মধ্যে WebP কম্প্রেশন
- পণ্য মুছলে বা ছবি বদলালে পুরনো Storage ফাইল পরিষ্কার
- হোমপেজ হিরো স্লাইডার সম্পাদনা—প্রতিটি স্লাইডের ছবি, বাংলা/ইংরেজি লেখা ও লিংক
- দোকানের নাম, WhatsApp, ঠিকানা, সময়, অফার ও লোগো সম্পাদনা

## শুরু করুন

### ১. প্রয়োজনীয়তা

- Node.js 20+
- Docker (লোকাল Supabase-এর জন্য) অথবা একটি Supabase ক্লাউড প্রজেক্ট
- Supabase CLI

### ২. ইনস্টল

```bash
npm install
cp .env.example .env.local
```

`.env.local`-এ Supabase URL ও publishable key দিন:

```env
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_DEFAULT_WHATSAPP=919732457348
```

> `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` না থাকলে
> `NEXT_PUBLIC_SUPABASE_ANON_KEY` ফলব্যাক হিসেবে ব্যবহৃত হয়।

### ৩. ডেটাবেস ও সিড

```bash
supabase start          # লোকাল স্ট্যাক চালু
supabase db reset       # মাইগ্রেশন + supabase/seed.sql প্রয়োগ
```

ক্লাউড প্রজেক্টে:

```bash
supabase link --project-ref <your-project-ref>
supabase db push
# চাইলে Studio → SQL Editor-এ supabase/seed.sql চালান
```

সিডে ৮টি ক্যাটাগরি, ১৮টি ডেমো পণ্য ও দোকানের সেটিংস রয়েছে। পুনরায় চালালেও
ডুপ্লিকেট হবে না (slug/code ভিত্তিক upsert)।

### ৪. অ্যাডমিন অ্যাকাউন্ট তৈরি

Supabase Dashboard → **Authentication → Users → Add user** থেকে ইমেইল ও
পাসওয়ার্ড দিয়ে অ্যাডমিন তৈরি করুন। লোকাল স্টুডিও: `http://127.0.0.1:54323`।

CLI/Admin API দিয়ে:

```bash
curl -X POST "$NEXT_PUBLIC_SUPABASE_URL/auth/v1/admin/users" \
  -H "apikey: $SUPABASE_SERVICE_ROLE_KEY" \
  -H "Authorization: Bearer $SUPABASE_SERVICE_ROLE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"<strong-password>","email_confirm":true}'
```

`SUPABASE_SERVICE_ROLE_KEY` শুধু নিজের টার্মিনালে ব্যবহার করুন—কখনো
`NEXT_PUBLIC_` ভেরিয়েবল বা Git-এ রাখবেন না।

### ৫. চালু করুন

```bash
npm run dev
```

- ওয়েবসাইট: <http://localhost:3000>
- অ্যাডমিন: <http://localhost:3000/admin>
- দোকানের QR স্ট্যান্ড: <http://localhost:3000/qr>

### ৬. দোকানের QR স্ট্যান্ড

`/qr` পেজটি ওয়েবসাইটের লাইভ ঠিকানার একটি QR কোড, দোকানের নাম, ঠিকানা ও
সময়সহ প্রিন্ট-রেডি স্ট্যান্ড দেখায়। “প্রিন্ট করুন” চেপে A4 কাগজে প্রিন্ট করে
কাউন্টারে রাখুন। QR কোডটি ব্রাউজারে বর্তমান ডোমেইন থেকে তৈরি হয়, তাই
`NEXT_PUBLIC_SITE_URL` সেট না থাকলেও লাইভ সাইটের ঠিকানা ধরা পড়ে।

### ৭. হালকা ওজন (Daily Wear) ফিল্টার

`/products?daily=1` এবং হোমপেজের “হালকা ওজন” সেকশন একই নিয়মে গয়না বাছাই
করে—কোনো ডাটাবেস কলাম বা স্কিমা পরিবর্তন লাগে না। `lib/lightweight.ts`
`title`, `description` ও `weight_or_spec`-এ “হালকা”, “প্রতিদিন”, “উপহার”,
“daily”, “lightweight”, “gift” ইত্যাদি শব্দ খোঁজে; অথবা `weight_or_spec`
থেকে বাংলা/ইংরেজি সংখ্যায় ওজন পড়ে ১৮ গ্রাম বা তার কম হলে গয়নাটিকে হালকা
ধরে। তাই নতুন পণ্যের বর্ণনা বা স্পেসিফিকেশনে ওজন লিখলেই সেটি স্বয়ংক্রিয়ভাবে
এই ফিল্টারে যুক্ত হবে।

## যাচাই

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## ডেটাবেস স্কিমা

বিদ্যমান স্কিমা অপরিবর্তিত রাখা হয়েছে:

| টেবিল | কাজ |
| --- | --- |
| `categories` | নাম (বাংলা/ইংরেজি), slug, ক্রম, সক্রিয়/নিষ্ক্রিয় |
| `products` | নাম/বিবরণ/স্পেসিফিকেশন/মূল্য (বাংলা ও ইংরেজি), ইউনিক কোড, ক্যাটাগরি, ছবি, স্টক, ফিচার্ড |
| `product_images` | পণ্যের একাধিক কোণের ছবি (গ্যালারি), ক্রমসহ |
| `offers` | হোমপেজের অফার: শিরোনাম/বিবরণ (বাংলা ও ইংরেজি), ছবি, লিংক, সক্রিয়তা |
| `store_settings` | একক সারি (`id = 1`): দোকানের তথ্য ও লোগো |
| `hero_slides` | হোমপেজের হিরো স্লাইডার: ছবি, বাংলা/ইংরেজি লেখা, লিংক, ক্রম, দৃশ্যমানতা |
| Storage bucket `product-images` | পাবলিক রিড, শুধু authenticated রাইট |

RLS চালু আছে: পাবলিক শুধু সক্রিয় ক্যাটাগরি, স্টকে থাকা পণ্য, দৃশ্যমান
হিরো স্লাইড, সক্রিয় অফার ও পণ্যের ছবি পড়তে পারে; সব লেখা authenticated
অ্যাডমিনের জন্য।

**ভাষা:** বাংলা ও ইংরেজি—দুই ভাষার লেখা ডেটাবেসে আলাদা কলামে থাকে। গ্রাহক
যে ভাষা বেছে নেন, সেই ভাষার লেখা দেখানো হয়; ইংরেজি লেখা খালি থাকলে বাংলা
লেখাই ফলব্যাক হিসেবে দেখায়। সার্চ দুই ভাষার নামেই কাজ করে—গ্রাহক যে
ভাষায় লিখুন, পণ্য খুঁজে পাবেন।

> **Next.js 16 ও লোকাল ছবি:** Next 16 ডিফল্টে লোকাল/প্রাইভেট IP থেকে ছবি
> অপ্টিমাইজ করে না (`dangerouslyAllowLocalIP`)। তাই Storage-এ আপলোড করা
> (আগেই ≤৩০০ KB WebP-তে কম্প্রেসড) ছবিগুলো `unoptimized` দিয়ে সরাসরি
> দেখানো হয়—`skipImageOptimization` (`lib/image.ts`) এই কাজটি করে।

## ছবি

- হিরো স্লাইডার/ক্যাটাগরি ডেমো ছবি `public/images/`-এ রাখা আছে; অ্যাডমিন
  থেকে বদলানো স্লাইডের ছবি Storage-এ যায়।
- অ্যাডমিন প্যানেল থেকে আপলোড করা ছবি Supabase Storage-এর
  `product-images` বাকেটে যায়।
- `next.config.ts`-এ লোকাল Supabase (`127.0.0.1:54321`, `localhost:54321`) ও
  `*.supabase.co` স্টোরেজ হোস্ট অনুমোদিত। অন্য ডোমেইন ব্যবহার করলে
  `images.remotePatterns`-এ যোগ করুন।

## নিরাপত্তা নোট

- `proxy.ts` শুধু session রিফ্রেশ ও প্রাথমিক রিডাইরেক্ট করে; প্রতিটি
  প্রশাসনিক server action-এ `getAdminUser()` দিয়ে পুনরায় যাচাই হয়।
- পাবলিক পেজ ক্যাশড (`use cache`, `cacheTag`); অ্যাডমিন পরিবর্তনের পরে
  `updateTag`/`revalidatePath` দিয়ে ক্যাশ পরিষ্কার হয়।
- সার্চ ইনপুট PostgREST ফিল্টার-সিনট্যাক্স থেকে পরিষ্কার করা হয়।
- কোনো গোপন key ক্লায়েন্ট বান্ডলে যায় না।

## ডিপ্লয়মেন্ট (Vercel)

1. GitHub-এ পুশ করুন।
2. Vercel-এ ইমপোর্ট করে environment variables দিন:
   `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`,
   `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_DEFAULT_WHATSAPP`।
3. Supabase-এ Hosted project চালু রেখে `supabase db push` ও সিড চালান।
4. অ্যাডমিন ব্যবহারকারী তৈরি করুন এবং `/admin`-এ লগইন করে তথ্য যাচাই করুন।

## ফোল্ডার কাঠামো

```
app/
  (site)/               পাবলিক স্টোরফ্রন্ট (হোম, পণ্য, বিস্তারিত, সম্পর্কে, যোগাযোগ)
  (site)/[slug]/        অ্যাডমিন-তৈরি কনটেন্ট পেজ
  (site)/faq/           সাধারণ প্রশ্ন ও উত্তর (আলাদা সেকশন)
  admin/login/          অ্যাডমিন লগইন
  admin/(dashboard)/    সুরক্ষিত ড্যাশবোর্ড (পণ্য, ক্যাটাগরি, অফার, পেজ, FAQ, সেটিংস)
  sitemap.ts, robots.ts
components/
  admin/  brand/  catalog/  contact/  home/  layout/
lib/
  data/          cached public + live admin queries
  supabase/      browser/server/public clients ও middleware helper
  validations.ts zod স্কিমা
  whatsapp.ts    বাংলা WhatsApp বার্তা বিল্ডার
store/           Zustand shortlist
supabase/        migration + seed
proxy.ts         Next.js 16 admin route guard
```

## লাইসেন্স

ব্যক্তিগত/বাণিজ্যিক ব্যবহারের জন্য তৈরি। ডেমো ছবিগুলো AI-জেনারেটেড এবং
প্রতীকী; বাস্তব পণ্যের ছবি দিয়ে প্রতিস্থাপন করুন।
