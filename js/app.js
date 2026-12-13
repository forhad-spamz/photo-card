/* RichMedia PhotoCard Studio v2 — runs fully in the browser. Photos and text never leave the device. */
(() => {
'use strict';
const CFG = Object.assign({ gaId: '', counterApi: 'api/count.php', fetchApi: 'api/fetch.php', adsUrl: 'ads.json', siteUrl: 'https://photocard.richmedialtd.com/', abuseEmail: 'jewel@richmedialtd.com', maxUploadMB: 20 }, window.PC_CONFIG || {});

/* ================= i18n ================= */
const T = {
  bn: {
    tagline: 'এক মিনিটে প্রফেশনাল ফটোকার্ড',
    heroSub: 'নিউজ পেজ, ব্যবসা, সাংবাদিক, ইনফ্লুয়েন্সার বা নিজের কথা: ছবি দিন, লিখুন, ডাউনলোড বা সরাসরি শেয়ার করুন। কোনো লগইন নেই, ছবি কোথাও আপলোড হয় না।',
    counter: n => `এ পর্যন্ত ${n}টি কার্ড বানানো হয়েছে`,
    who: 'কার জন্য বানাচ্ছেন?', style: 'ডিজাইন বেছে নিন', content: 'লেখা ও ছবি', brandT: 'ব্র্যান্ড', look: 'রং, ফন্ট ও সাইজ',
    photo: 'মূল ছবি', photo2: 'দ্বিতীয় ছবি', photo3: 'তৃতীয় ছবি', choose: 'ছবি বেছে নিন', dropHint: 'ড্র্যাগ, পেস্ট বা ট্যাপ করে বেছে নিন',
    zoom: 'জুম', dragHint: 'প্রিভিউতে ছবি টেনে সরাতে পারবেন',
    headline: 'শিরোনাম', headlineHint: '*তারকা চিহ্নের ভেতরের* লেখা রঙিন হবে',
    body: 'বিস্তারিত / বার্তা', bodyList: 'প্রতিটি লাইনে একটি করে', kicker: 'ক্যাটাগরি / লেবেল', date: 'তারিখ', source: 'সূত্র', footer: 'ফুটার (ওয়েবসাইট / ফোন)',
    badge: 'অফার ব্যাজ', name: 'নাম', role: 'পদবি / পরিচয়', avatar: 'নিজের / বক্তার ছবি',
    verify: 'যাচাইয়ের লিংক (QR কোড)', verifyHint: 'খবরের আসল লিংক দিন। কার্ডে QR কোড বসবে, স্ক্যান করলে আসল খবর খুলবে।',
    importUrl: 'খবরের লিংক থেকে আনুন', importBtn: 'আনুন', importing: 'আনা হচ্ছে…', importOk: 'শিরোনাম ও ছবি বসানো হয়েছে', importFail: 'এই লিংক থেকে তথ্য আনা যায়নি। নিজে লিখে নিন।',
    brand: 'পেজ / প্রতিষ্ঠানের নাম', logo: 'লোগো', logoWarn: 'শুধু নিজের প্রতিষ্ঠানের লোগো ব্যবহার করুন। ট্রান্সপারেন্ট PNG লোগো দিলে পেছনে সাদা বক্স ছাড়াই ছবির ওপর বসবে।',
    saveBrand: 'ব্র্যান্ড সেভ করুন', clearBrand: 'মুছুন', brandSaved: 'ব্র্যান্ড সেভ হয়েছে, পরের বার নিজে থেকেই বসবে', myBrands: 'সেভ করা ব্র্যান্ড', newBrand: '+ নতুন ব্র্যান্ড',
    teamLink: 'টিমের জন্য লিংক কপি', teamHint: 'এই লিংকে ঢুকলে টিমের সবার কাছে একই নাম, রং ও ফন্ট বসবে (লোগো আলাদা দিতে হবে)।', teamLoaded: 'টিমের ব্র্যান্ড সেটিং বসানো হয়েছে',
    accent: 'মূল রং', fromPhoto: 'ছবি থেকে রং', font: 'ফন্ট', size: 'সাইজ', tscale: 'লেখার সাইজ', digits: 'বাংলা সংখ্যা',
    credit: 'কার্ডে ছোট করে টুলের লিংক রাখুন', creditHint: 'এতে আপনার বন্ধুরাও টুলটা খুঁজে পাবে',
    download: 'ডাউনলোড PNG', jpg: 'JPG', share: 'সরাসরি শেয়ার', caption: 'ক্যাপশন কপি', copied: 'কপি হয়েছে', undo: 'আগের অবস্থা',
    shareTool: 'এই টুলটা বন্ধুদের দিন', reset: 'নমুনা লেখা',
    fbHint: 'ছবি ডাউনলোড হয়েছে। Facebook খুলছে, সেখানে ছবিটা দিয়ে পোস্ট করুন।',
    privacy: 'আপনার ছবি ও লেখা শুধু আপনার ব্রাউজারেই থাকে।', consentA: 'ডাউনলোড বা শেয়ার করলে আপনি ', consentL: 'ব্যবহারের শর্তাবলি', consentB: ' মেনে নিচ্ছেন। কার্ডের বিষয়বস্তুর দায় সম্পূর্ণ আপনার।', tooBig: n => `ছবিটা অনেক বড় (সর্বোচ্চ ${n}MB)।`, badImg: 'এই ফাইলটা ছবি হিসেবে খোলা যায়নি।',
    made: 'RichMedia-র একটি বিনামূল্যের উদ্যোগ', remove: 'সরান', ad: 'বিজ্ঞাপন', advertise: 'বিজ্ঞাপন দিন', policy: 'শর্তাবলি ও দায়মুক্তি', priv: 'প্রাইভেসি', report: 'অপব্যবহার জানান',
    g1: ['কার জন্য বানাচ্ছেন বেছে নিন', 'নিউজ পেজ, ব্যবসা বা নিজের কথা: আপনার কাজের মতো ডিজাইনগুলো সামনে আসবে।'],
    g2: ['ছবি দিন আর লিখুন', '*তারকা চিহ্নের ভেতরের* শব্দ রঙিন হবে। প্রিভিউতে ছবি টেনে সরাতে পারবেন।'],
    g3: ['শেয়ার বা ডাউনলোড করুন', 'মোবাইলে "সরাসরি শেয়ার" চাপলে ফেসবুকে পোস্ট করতে পারবেন। ব্র্যান্ড একবার সেভ করলে পরের বার নিজেই বসবে।'],
    next: 'পরের ধাপ', done: 'শুরু করি', skip: 'বাদ দিন',
    sizes: { p: 'পোস্ট ৪:৫', s: 'স্কয়ার ১:১', st: 'স্টোরি ৯:১৬', l: 'লিংক / থাম্বনেইল' },
    fonts: { modern: 'আধুনিক', classic: 'ক্লাসিক', bold: 'বোল্ড' },
    scan: 'স্ক্যান করে যাচাই করুন',
    howto: 'কীভাবে বানাবেন? ৩ ধাপে দেখুন', toLight: 'লাইট মোড', toDark: 'ডার্ক মোড',
    hiColor: 'হাইলাইট রং (তারকার ভেতরের শব্দ)', hiSame: 'মূল রং', dim: 'ছবি গাঢ় করুন', dimHint: 'উজ্জ্বল ছবিতে লেখা পড়তে সুবিধা হয়',
    demoTag: 'এটা নমুনা ছবি। নিজের ছবি দিতে এখানে চাপুন', demoQ: 'কার্ডে এখনো নমুনা ছবি আছে', demoP: 'নমুনা ছবিগুলো শুধু দেখানোর জন্য, এগুলো ডাউনলোড হয় না। আপনার নিজের ছবি দিন।', demoOwn: 'নিজের ছবি দিন', demoPlain: 'ছবি ছাড়াই ডাউনলোড',
    rateLimited: 'একটু বেশি দ্রুত চেষ্টা হচ্ছে। এক মিনিট পর আবার চেষ্টা করুন।',
    mTitle: 'কার্ড ডাউনলোড হয়েছে!', mCount: n => `আপনিসহ এ পর্যন্ত ${n}টি কার্ড বানানো হয়েছে`, mCap: 'রেডি ক্যাপশন কপি', mShare: 'শেয়ার করুন', mWa: 'হোয়াটসঅ্যাপে পাঠান', mOk: 'ঠিক আছে',
    mCtaT: 'আপনার নিউজ পোর্টাল বা ব্র্যান্ডের জন্য নিজস্ব ফটোকার্ড টুল চান?', mCtaP: 'নিজস্ব ডিজাইন, লোগো আর অটোমেশনসহ টুল বানিয়ে দেয় RichMedia।', mCtaB: 'হোয়াটসঅ্যাপে কথা বলুন',
    sponT: 'স্পন্সর / বিজ্ঞাপন ব্যানার', sponOn: 'কার্ডের নিচে স্পন্সর ব্যানার যোগ করুন', sponHint: 'ব্যানারটা কার্ডের নিচে আলাদা অংশে বসবে, কার্ডের ডিজাইন ঢাকবে না। সেটিং এই ব্রাউজারে সেভ থাকে।',
    sponImg: 'তৈরি ব্যানার দিন', sponMake: 'লোগো ও লেখা দিয়ে বানান', sponFile: 'ব্যানারের ছবি', sponSize: s => `সবচেয়ে ভালো মাপ: ${s} পিক্সেল (অন্য মাপও চলবে)`,
    sponLogo: 'স্পন্সরের লোগো', sponName: 'স্পন্সরের নাম', sponLine: 'এক লাইনের বার্তা / অফার', sponHot: 'হটলাইন / ওয়েবসাইট', sponTag: '"বিজ্ঞাপন" লেবেল দেখান', sponEmpty: 'এখানে স্পন্সরের ব্যানার বসবে', sponWarn: 'শুধু অনুমতি থাকা স্পন্সরের লোগো ও ব্যানার ব্যবহার করুন।', sponNoL: 'লিংক / থাম্বনেইল সাইজে ব্যানার বসে না। পোস্ট, স্কয়ার বা স্টোরি সাইজ বেছে নিন।',
    waMsg: 'আসসালামু আলাইকুম, ফটোকার্ড স্টুডিও দেখে যোগাযোগ করছি। আমাদের জন্য নিজস্ব ফটোকার্ড টুল সম্পর্কে জানতে চাই।',
  },
  en: {
    tagline: 'Professional photo cards in one minute',
    heroSub: 'For news pages, businesses, journalists, creators or your own words: add a photo, type, then download or share directly. No login, and your photos never leave your device.',
    counter: n => `${n} cards made so far`,
    who: 'Who is it for?', style: 'Pick a design', content: 'Text & photo', brandT: 'Brand', look: 'Colour, font & size',
    photo: 'Main photo', photo2: 'Second photo', photo3: 'Third photo', choose: 'Choose photo', dropHint: 'Drag, paste or tap to choose',
    zoom: 'Zoom', dragHint: 'Drag the photo on the preview to reposition',
    headline: 'Headline', headlineHint: 'Text inside *asterisks* gets the accent colour',
    body: 'Details / message', bodyList: 'One item per line', kicker: 'Category / label', date: 'Date', source: 'Source', footer: 'Footer (website / phone)',
    badge: 'Offer badge', name: 'Name', role: 'Title / role', avatar: 'Your / speaker photo',
    verify: 'Verification link (QR code)', verifyHint: 'Paste the original article link. A QR code on the card opens the real story.',
    importUrl: 'Import from a news link', importBtn: 'Import', importing: 'Importing…', importOk: 'Headline and photo added', importFail: 'Could not read that link. Please type it in.',
    brand: 'Page / organisation name', logo: 'Logo', logoWarn: 'Use only your own organisation’s logo. A transparent PNG sits straight on the photo, without a white box.',
    saveBrand: 'Save brand', clearBrand: 'Clear', brandSaved: 'Brand saved. It will load automatically next time', myBrands: 'Saved brands', newBrand: '+ New brand',
    teamLink: 'Copy team link', teamHint: 'Anyone opening this link gets the same name, colour and font (logo added separately).', teamLoaded: 'Team brand settings applied',
    accent: 'Accent colour', fromPhoto: 'Colour from photo', font: 'Font', size: 'Size', tscale: 'Text size', digits: 'Bangla digits',
    credit: 'Show a small tool link on the card', creditHint: 'Helps your friends find the tool',
    download: 'Download PNG', jpg: 'JPG', share: 'Share now', caption: 'Copy caption', copied: 'Copied', undo: 'Undo',
    shareTool: 'Share this tool', reset: 'Sample text',
    fbHint: 'Image downloaded. Facebook is opening, add the image to your post.',
    privacy: 'Your photos and text stay in your browser only.', consentA: 'By downloading or sharing you accept the ', consentL: 'terms of use', consentB: '. You are fully responsible for the card content.', tooBig: n => `That image is too large (max ${n}MB).`, badImg: 'That file could not be opened as an image.',
    made: 'A free initiative by RichMedia', remove: 'Remove', ad: 'Advertisement', advertise: 'Advertise', policy: 'Terms & disclaimer', priv: 'Privacy', report: 'Report misuse',
    g1: ['Choose who it is for', 'News page, business or personal: designs that fit your work come first.'],
    g2: ['Add a photo and type', 'Words inside *asterisks* get the accent colour. Drag the photo on the preview to move it.'],
    g3: ['Share or download', 'On mobile, "Share now" opens Facebook. Save your brand once and it loads next time.'],
    next: 'Next', done: 'Let’s start', skip: 'Skip',
    sizes: { p: 'Post 4:5', s: 'Square 1:1', st: 'Story 9:16', l: 'Link / thumbnail' },
    fonts: { modern: 'Modern', classic: 'Classic', bold: 'Bold' },
    scan: 'Scan to verify',
    howto: 'How it works: 3 quick steps', toLight: 'Light mode', toDark: 'Dark mode',
    hiColor: 'Highlight colour (words in *stars*)', hiSame: 'Accent', dim: 'Darken photo', dimHint: 'Makes text easier to read on bright photos',
    demoTag: 'This is a sample photo. Tap here to add yours', demoQ: 'The card still has a sample photo', demoP: 'Sample photos are only for preview and are not downloaded. Please add your own photo.', demoOwn: 'Add my photo', demoPlain: 'Download without photo',
    rateLimited: 'Too many tries. Please wait a minute and try again.',
    mTitle: 'Your card is downloaded!', mCount: n => `${n} cards made so far, including yours`, mCap: 'Copy ready caption', mShare: 'Share', mWa: 'Send on WhatsApp', mOk: 'Done',
    mCtaT: 'Want a custom photocard tool for your news portal or brand?', mCtaP: 'RichMedia builds tools with your own design, logo and automation.', mCtaB: 'Talk on WhatsApp',
    sponT: 'Sponsor / ad banner', sponOn: 'Add a sponsor banner under the card', sponHint: 'The banner sits in its own strip below the card and never covers your design. Settings are saved in this browser.',
    sponImg: 'Use a ready banner', sponMake: 'Build from logo & text', sponFile: 'Banner image', sponSize: s => `Best size: ${s} px (other sizes also work)`,
    sponLogo: 'Sponsor logo', sponName: 'Sponsor name', sponLine: 'One-line message / offer', sponHot: 'Hotline / website', sponTag: 'Show an "Ad" label', sponEmpty: 'Sponsor banner goes here', sponWarn: 'Only use sponsor logos and banners you have permission for.', sponNoL: 'Banners are not added in the link / thumbnail size. Choose post, square or story.',
    waMsg: 'Hello, I found you through PhotoCard Studio. I would like to know about a custom photocard tool for us.',
  }
};

/* ================= audiences & templates ================= */
const AUD = [
  { id: 'vday', bn: 'বিজয় দিবস স্পেশাল', en: 'Victory Day special', t: ['vCorporate', 'vMemorial', 'vPortrait', 'vPaddy', 'v55', 'victory', 'victory71', 'victoryOffer', 'frame'] },
  { id: 'news', bn: 'নিউজ পেজ', en: 'News page', t: ['breaking', 'classic', 'full', 'collage', 'quote', 'notice'] },
  { id: 'biz', bn: 'ব্যবসা', en: 'Business', t: ['offer', 'notice', 'classic', 'greeting', 'vCorporate', 'victoryOffer'] },
  { id: 'pro', bn: 'সাংবাদিক / ইনফ্লুয়েন্সার', en: 'Journalist / Creator', t: ['quote', 'personal', 'full', 'breaking', 'year'] },
  { id: 'me', bn: 'নিজের কথা', en: 'Personal', t: ['personal', 'year', 'frame', 'quote', 'greeting'] },
  { id: 'occ', bn: 'দিবস, শুভেচ্ছা ও শোক', en: 'Days, greetings & condolence', t: ['vMemorial', 'vPortrait', 'victory', 'greeting', 'frame', 'condolence'] },
];
const NEWS_T = ['breaking', 'classic', 'full', 'collage', 'quote', 'notice'];
const TPL = {
  breaking: { bn: 'সংবাদ সতর্কতা', en: 'News alert', f: ['import', 'photo', 'kicker', 'headline', 'date', 'source', 'verify'] },
  classic: { bn: 'ক্লাসিক নিউজ', en: 'Classic news', f: ['import', 'photo', 'kicker', 'headline', 'date', 'source', 'verify'] },
  full: { bn: 'পূর্ণ ছবি', en: 'Full photo', f: ['import', 'photo', 'kicker', 'headline', 'date', 'source', 'verify'] },
  collage: { bn: 'তিন ছবির কোলাজ', en: '3-photo collage', f: ['import', 'photo', 'photo2', 'photo3', 'kicker', 'headline', 'date', 'source', 'verify'] },
  quote: { bn: 'উক্তি / মন্তব্য', en: 'Quote', f: ['photo', 'avatar', 'body', 'name', 'role', 'date', 'verify'] },
  personal: { bn: 'আমার কথা', en: 'My words', f: ['photo', 'body', 'avatar', 'name', 'role'] },
  year: { bn: 'আমার ২০২৬', en: 'My 2026', f: ['photo', 'avatar', 'name', 'kicker', 'bodyList', 'role'] },
  frame: { bn: 'প্রোফাইল ফ্রেম', en: 'Profile frame', f: ['photo', 'kicker', 'headline'], size: 's' },
  offer: { bn: 'অফার / প্রচার', en: 'Offer / promo', f: ['photo', 'kicker', 'headline', 'body', 'badge', 'footer'] },
  notice: { bn: 'নোটিশ / ঘোষণা', en: 'Notice', f: ['kicker', 'headline', 'body', 'date', 'footer', 'verify'] },
  greeting: { bn: 'শুভেচ্ছা', en: 'Greeting', f: ['photo', 'kicker', 'headline', 'body', 'avatar', 'name', 'role'] },
  victory: { bn: 'বিজয়ের শুভেচ্ছা', en: 'Victory greeting', f: ['photo', 'headline', 'body', 'avatar', 'name', 'role'] },
  victory71: { bn: '১৯৭১ শ্রদ্ধা / উক্তি', en: '1971 tribute', f: ['photo', 'kicker', 'body', 'name', 'role'] },
  victoryOffer: { bn: 'বিজয় দিবস অফার', en: 'Victory Day offer', f: ['photo', 'kicker', 'headline', 'body', 'badge', 'footer', 'verify'] },
  vCorporate: { bn: 'কর্পোরেট শুভেচ্ছা', en: 'Corporate greeting', f: ['kicker', 'headline', 'body', 'footer'] },
  vMemorial: { bn: 'স্মৃতিসৌধ শ্রদ্ধা', en: 'Memorial tribute', f: ['kicker', 'headline', 'body', 'footer'] },
  vPortrait: { bn: 'ব্যক্তিগত শুভেচ্ছা', en: 'Personal greeting', f: ['photo', 'headline', 'body', 'name', 'role'] },
  vPaddy: { bn: 'সোনার বাংলা', en: 'Golden Bengal', f: ['kicker', 'headline', 'body', 'footer'] },
  v55: { bn: 'বিজয়ের ৫৫', en: '55 years', f: ['photo', 'kicker', 'headline', 'body'] },
  condolence: { bn: 'শোকবার্তা', en: 'Condolence', f: ['avatar', 'kicker', 'name', 'role', 'body', 'source'] },
};
const SAMPLE = {
  bn: {
    breaking: { kicker: 'ব্রেকিং নিউজ', headline: 'রাজধানীতে *মেট্রোরেলের নতুন রুট* চালু হচ্ছে আগামী মাসে', source: 'সূত্র: নিজস্ব প্রতিবেদক' },
    classic: { kicker: 'জাতীয়', headline: 'চলতি বছর *রেকর্ড পরিমাণ* ধান উৎপাদনের আশা কৃষি মন্ত্রণালয়ের', source: 'সূত্র: নিজস্ব প্রতিবেদক' },
    full: { kicker: 'পরিবেশ', headline: 'সুন্দরবনে বাঘের সংখ্যা বেড়ে *১২৫টি*', source: 'সূত্র: বন বিভাগ' },
    collage: { kicker: 'সরেজমিন', headline: 'বন্যার পানি নামলেও *দুর্ভোগ কমেনি* উত্তরাঞ্চলে', source: 'সূত্র: নিজস্ব প্রতিবেদক' },
    quote: { body: 'প্রযুক্তি বদলায়, কিন্তু *মূল্য তৈরি করে অভিজ্ঞতা*। সময়ের সাথে শিখতে থাকাই আসল শক্তি।', name: 'শেখ মিজানুর রহমান', role: 'সিইও, রিচমিডিয়া' },
    personal: { body: 'যেখানেই যাই, *বাংলাদেশের সবুজ* আমাকে টানে। আজকের দিনটা প্রকৃতির সাথে কাটালাম।', name: 'আপনার নাম', role: 'ফটোগ্রাফার, ঢাকা' },
    year: { kicker: 'আমার ২০২৬', bodyList: 'নতুন চাকরি শুরু করলাম\nপ্রথমবার সমুদ্র দেখলাম\nনিজের ছোট ব্যবসা দাঁড় করালাম', name: 'আপনার নাম', role: '২০২৭, আমি প্রস্তুত' },
    frame: { kicker: 'আমি গর্বিত বাংলাদেশি', headline: 'বিজয়ের ৫৫ বছর' },
    offer: { kicker: 'শীতের অফার', headline: 'সব পণ্যে *৩০% পর্যন্ত* ছাড়', body: 'অফার চলবে ৩১ ডিসেম্বর পর্যন্ত', badge: '৩০%\nছাড়', footer: 'অর্ডার করুন: ০১৭০০-০০০০০০' },
    notice: { kicker: 'জরুরি নোটিশ', headline: 'আগামীকাল অফিস *বন্ধ* থাকবে', body: 'জরুরি প্রয়োজনে হটলাইনে যোগাযোগ করুন। সাময়িক অসুবিধার জন্য আমরা দুঃখিত।', footer: 'www.example.com' },
    greeting: { kicker: 'শুভেচ্ছা', headline: 'শুভ *নববর্ষ*', body: 'নতুন বছর সবার জন্য সুখ, শান্তি ও সমৃদ্ধি নিয়ে আসুক।', name: 'আপনার নাম', role: 'পদবি / প্রতিষ্ঠান' },
    victory71: { kicker: 'স্মরণে ১৯৭১', body: 'যাঁদের আত্মত্যাগে পেয়েছি স্বাধীন বাংলাদেশ, *তাঁদের আমরা কখনো ভুলব না*।', name: 'আপনার নাম', role: 'পদবি / প্রতিষ্ঠান' },
    victoryOffer: { kicker: 'বিজয় দিবস অফার', headline: 'বিজয়ের মাসে সব পণ্যে *১৬% ছাড়*', body: 'অফার চলবে ১৬ ডিসেম্বর পর্যন্ত', badge: '১৬%\nছাড়', footer: 'অর্ডার করুন: ০১৭০০-০০০০০০' },
    victory: { headline: 'মহান *বিজয় দিবস*', body: 'লাখো শহীদের রক্তে কেনা স্বাধীনতা। সকল বীর মুক্তিযোদ্ধা ও শহীদের প্রতি গভীর শ্রদ্ধা।', name: 'আপনার নাম', role: 'পদবি / প্রতিষ্ঠান' },
    vCorporate: { kicker: '১৬ ডিসেম্বর ২০২৬', headline: 'মহান *বিজয় দিবস*', body: 'লাখো শহীদের আত্মত্যাগে পাওয়া এই বিজয় আমাদের এগিয়ে চলার প্রেরণা।', footer: 'বিজয় দিবসের শুভেচ্ছা' },
    vMemorial: { kicker: '১৬ ডিসেম্বর', headline: 'শ্রদ্ধা ও *ভালোবাসায়*\nস্মরণ করি', body: 'মহান মুক্তিযুদ্ধের সকল বীর শহীদ ও মুক্তিযোদ্ধার প্রতি বিনম্র শ্রদ্ধা।', footer: 'মহান বিজয় দিবস' },
    vPortrait: { headline: 'বিজয়ের *শুভেচ্ছা*', body: 'স্বাধীন দেশে প্রাণ খুলে বাঁচার আনন্দ সবার জীবনে ছড়িয়ে পড়ুক।', name: 'আপনার নাম', role: 'পদবি / প্রতিষ্ঠান' },
    vPaddy: { kicker: '১৬ ডিসেম্বর ২০২৬', headline: 'আমার সোনার *বাংলা*', body: 'বিজয়ের আলোয় উদ্ভাসিত হোক প্রতিটি প্রান্তর।', footer: 'মহান বিজয় দিবসের শুভেচ্ছা' },
    v55: { kicker: '১৯৭১ — ২০২৬', headline: 'বিজয়ের *৫৫ বছর*', body: 'গৌরবের এই পথচলায় আমরা আছি একসাথে।' },
    condolence: { kicker: 'গভীর শোক', name: 'মরহুমের নাম', role: 'জন্ম ১৯৫০ · মৃত্যু ২০২৬', body: 'আমরা তাঁর বিদেহী আত্মার মাগফিরাত কামনা করছি এবং শোকসন্তপ্ত পরিবারের প্রতি গভীর সমবেদনা জানাচ্ছি।', source: 'শোকাহত: আপনার প্রতিষ্ঠান' },
  },
  en: {
    breaking: { kicker: 'BREAKING NEWS', headline: 'New *metro rail route* to open in the capital next month', source: 'Source: Staff Reporter' },
    classic: { kicker: 'National', headline: 'Ministry expects *record rice harvest* this year', source: 'Source: Staff Reporter' },
    full: { kicker: 'Environment', headline: 'Sundarbans tiger count rises to *125*', source: 'Source: Forest Department' },
    collage: { kicker: 'On the ground', headline: 'Floodwater recedes but *hardship remains* in the north', source: 'Source: Staff Reporter' },
    quote: { body: 'Technology changes, but *experience creates value*. Learning every day is the real strength.', name: 'Shaik Mizanur Rahman', role: 'CEO, RichMedia' },
    personal: { body: 'Wherever I go, *the green of Bangladesh* pulls me back. Spent today with nature.', name: 'Your Name', role: 'Photographer, Dhaka' },
    year: { kicker: 'MY 2026', bodyList: 'Started a new job\nSaw the sea for the first time\nBuilt my own small business', name: 'Your Name', role: 'Ready for 2027' },
    frame: { kicker: 'PROUD BANGLADESHI', headline: '55 years of victory' },
    offer: { kicker: 'Winter offer', headline: 'Up to *30% off* on everything', body: 'Offer valid till 31 December', badge: '30%\nOFF', footer: 'Order: +880 1700-000000' },
    notice: { kicker: 'IMPORTANT NOTICE', headline: 'Office will remain *closed* tomorrow', body: 'For emergencies, please call our hotline. We regret the inconvenience.', footer: 'www.example.com' },
    greeting: { kicker: 'Greetings', headline: 'Happy *New Year*', body: 'May the new year bring joy, peace and prosperity to all.', name: 'Your Name', role: 'Title / Organisation' },
    victory71: { kicker: 'REMEMBERING 1971', body: 'Those who gave their lives for our freedom, *we will never forget you*.', name: 'Your Name', role: 'Title / Organisation' },
    victoryOffer: { kicker: 'VICTORY DAY OFFER', headline: '*16% off* on everything this Victory month', body: 'Offer valid till 16 December', badge: '16%\nOFF', footer: 'Order: +880 1700-000000' },
    victory: { headline: 'Happy *Victory Day*', body: 'Freedom earned with the blood of millions. Deep respect to every freedom fighter and martyr.', name: 'Your Name', role: 'Title / Organisation' },
    vCorporate: { kicker: '16 DECEMBER 2026', headline: 'Happy *Victory Day*', body: 'A victory earned by millions inspires us to keep moving forward.', footer: 'Warm wishes on Victory Day' },
    vMemorial: { kicker: '16 DECEMBER', headline: 'We remember with *respect*', body: 'Deep respect to every martyr and freedom fighter of 1971.', footer: 'Victory Day' },
    vPortrait: { headline: 'Victory Day *wishes*', body: 'May the joy of a free country reach every life.', name: 'Your Name', role: 'Title / Organisation' },
    vPaddy: { kicker: '16 DECEMBER 2026', headline: 'My golden *Bengal*', body: 'May the light of victory shine on every field.', footer: 'Happy Victory Day' },
    v55: { kicker: '1971 — 2026', headline: '*55 years* of victory', body: 'Together on this proud journey.' },
    condolence: { kicker: 'IN LOVING MEMORY', name: 'Name of the deceased', role: '1950 – 2026', body: 'We pray for the departed soul and extend our deepest condolences to the bereaved family.', source: 'With grief: Your organisation' },
  }
};
const SIZES = { p: [1080, 1350], s: [1080, 1080], st: [1080, 1920], l: [1200, 630] };
const SPON_H = { p: 200, s: 170, st: 260, l: 0 }; /* link thumbnails stay clean */ /* sponsor strip height per size */
const ACCENTS = ['#ff6a13', '#e11d48', '#16a34a', '#2563eb', '#ca8a04', '#7c3aed', '#0f766e', '#111111'];
const FONTS = { modern: { bn: "'Hind Siliguri'", en: "'Poppins'" }, classic: { bn: "'Noto Serif Bengali'", en: "'Playfair Display'" }, bold: { bn: "'Anek Bangla'", en: "'Montserrat'" } };
const BD_GREEN = '#006a4e', BD_RED = '#f42a41';

/* ================= state & storage ================= */
const S = { lang: 'bn', aud: 'news', tpl: 'breaking', size: 'p', accent: '#ff6a13', font: 'modern', bnDigits: true, ts: 1, credit: false,
  hi: null, dim: 0, photo: null, photo2: null, photo3: null, zoom: 1, ox: 0, oy: 0, avatar: null, logo: null, text: {}, brand: '', date: '', brandId: null,
  spon: { on: false, mode: 'img', img: null, logo: null, name: '', line: '', hot: '', tag: true } };
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem('rmpc_' + k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem('rmpc_' + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  del(k) { try { localStorage.removeItem('rmpc_' + k); } catch (e) {} },
};

/* ================= helpers ================= */
const $ = s => document.querySelector(s);
function el(tag, attrs = {}, kids = []) {
  const e = document.createElement(tag);
  for (const k in attrs) { const v = attrs[k]; if (v == null) continue; if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'style') e.style.cssText = v; else e.setAttribute(k, v); }
  [].concat(kids).forEach(c => c != null && e.append(c)); return e;
}
const t = k => T[S.lang][k];
const BN = '০১২৩৪৫৬৭৮৯';
const toBn = s => String(s).replace(/[0-9]/g, d => BN[d]);
const MONTH_BN = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
const MONTH_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function todayStr() { const d = new Date(); if (S.lang === 'bn') { const s = `${d.getDate()} ${MONTH_BN[d.getMonth()]} ${d.getFullYear()}`; return S.bnDigits ? toBn(s) : s; } return `${d.getDate()} ${MONTH_EN[d.getMonth()]} ${d.getFullYear()}`; }
const font = (w, px) => { const f = FONTS[S.font]; return `${w} ${px}px ${S.lang === 'bn' ? f.bn + ',' + f.en : f.en + ',' + f.bn}, sans-serif`; };
const hexA = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };
const lum = hex => { const n = parseInt(hex.slice(1), 16); const c = [n >> 16 & 255, n >> 8 & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const onAccent = hex => lum(hex) > .45 ? '#111' : '#fff';
const HI = () => S.hi || S.accent;
const hiOnLight = () => (S.hi && lum(S.hi) < .5) ? S.hi : accentOnLight();
const accentOnLight = () => lum(S.accent) > .5 || S.accent === '#111111' ? '#c2410c' : S.accent;
const digits = s => (S.lang === 'bn' && S.bnDigits) ? toBn(s) : s;
const plain = s => (s || '').replace(/\*/g, '');
const val = k => S.text[k] != null ? S.text[k] : '';
const safeUrl = u => { u = String(u || '').trim(); if (!/^https?:\/\//i.test(u)) return ''; try { const x = new URL(u); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch (e) { return ''; } };
function track(name, params = {}) { try { if (window.gtag) window.gtag('event', name, params); } catch (e) {} }
function toast(m) { const tt = $('#toast'); tt.textContent = m; tt.classList.add('on'); clearTimeout(tt._t); tt._t = setTimeout(() => tt.classList.remove('on'), 3800); }

/* ================= canvas text engine ================= */
function tokens(str) {
  const out = []; let hi = false;
  for (const raw of (str || '').replace(/\r/g, '').split(/(\n)/)) {
    if (raw === '\n') { out.push({ br: true }); continue; }
    for (const w of raw.split(/\s+/)) {
      if (!w) continue; const segs = []; let cur = '';
      for (const ch of w) { if (ch === '*') { if (cur) segs.push({ s: cur, hi }); cur = ''; hi = !hi; } else cur += ch; }
      if (cur) segs.push({ s: cur, hi }); if (segs.length) out.push({ segs });
    }
  }
  return out;
}
function measureWord(ctx, tk) { tk.width = 0; for (const g of tk.segs) { g.w = ctx.measureText(g.s).width; tk.width += g.w; } return tk.width; }
function layout(ctx, str, maxW) {
  const lines = [[]]; let lw = 0; const sp = ctx.measureText(' ').width;
  for (const tk of tokens(str)) {
    if (tk.br) { lines.push([]); lw = 0; continue; }
    const w = measureWord(ctx, tk); const cur = lines[lines.length - 1];
    if (cur.length && lw + sp + w > maxW) { lines.push([tk]); lw = w; } else { cur.push(tk); lw += (cur.length > 1 ? sp : 0) + w; }
  }
  return lines.filter((l, i) => l.length || i < lines.length - 1);
}
function textBox(ctx, str, o) {
  const { x, y, w, maxH, weight = 700, color = '#fff', hi = HI(), align = 'left', lh = 1.32, valign = 'top', shadow = 0 } = o;
  const size = o.size * S.ts, min = (o.min || o.size * .55) * Math.min(1, S.ts);
  let px = size, lines;
  const F = p => o.fam ? `${weight} ${p}px ${o.fam}` : font(weight, p);
  for (; px >= min; px -= 2) { ctx.font = F(px); lines = layout(ctx, str, w); if (lines.length * px * lh <= maxH) break; }
  ctx.font = F(px); lines = layout(ctx, str, w);
  const sp = ctx.measureText(' ').width; const H = lines.length * px * lh;
  const top = valign === 'bottom' ? y + maxH - H : valign === 'middle' ? y + (maxH - H) / 2 : y;
  let yy = top; ctx.textBaseline = 'alphabetic';
  if (shadow) { ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = shadow; }
  for (const line of lines) {
    const lw = line.reduce((a, t2, i) => a + t2.width + (i ? sp : 0), 0);
    let xx = align === 'center' ? x + (w - lw) / 2 : align === 'right' ? x + w - lw : x;
    for (const tk of line) { for (const g of tk.segs) { ctx.fillStyle = g.hi ? hi : color; ctx.fillText(g.s, xx, yy + px * (lh - .32) + px * .1); xx += g.w; } xx += sp; }
    yy += px * lh;
  }
  ctx.shadowBlur = 0; ctx.shadowColor = 'transparent';
  return { h: H, px, top };
}
function oneLine(ctx, str, x, y, { size, weight = 600, color = '#fff', align = 'left', maxW = 9999, ls = 0, fam = null }) {
  const F = p => fam ? `${weight} ${p}px ${fam}` : font(weight, p);
  let px = size; ctx.font = F(px);
  while (ctx.measureText(str).width > maxW && px > 10) { px -= 1; ctx.font = F(px); }
  ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle';
  if (ls && S.lang === 'en' && 'letterSpacing' in ctx) ctx.letterSpacing = ls + 'px';
  ctx.fillText(str, x, y);
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  const w = ctx.measureText(str).width; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; return w;
}
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }

/* ================= image drawing ================= */
function cover(ctx, img, x, y, w, h, { zoom = S.zoom, ox = S.ox, oy = S.oy, gray = false, label = true } = {}) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  if (!img) { placeholder(ctx, x, y, w, h, label); ctx.restore(); return; }
  const s = Math.max(w / img.width, h / img.height) * zoom; const iw = img.width * s, ih = img.height * s;
  const dx = x + (w - iw) / 2 - ox * (iw - w) / 2, dy = y + (h - ih) / 2 - oy * (ih - h) / 2;
  if (gray) ctx.filter = 'grayscale(1)';
  ctx.drawImage(img, dx, dy, iw, ih); ctx.filter = 'none';
  if (S.dim > 0) { ctx.fillStyle = `rgba(0,0,0,${S.dim / 100})`; ctx.fillRect(x, y, w, h); }
  ctx.restore();
  if (PREVIEW && DEMO_SET.has(img)) addPhotoHint(ctx, x, y, w, h);
}
function addPhotoHint(ctx, x, y, w, h) {
  const s = Math.max(22, Math.min(w, h) / 15), txt = S.lang === 'bn' ? '+ এখানে ছবি দিন' : '+ Add your photo';
  ctx.font = font(700, s); const tw = ctx.measureText(txt).width, pw = tw + s * 1.6, ph = s * 2.1, cx = x + w / 2, cy = y + Math.min(h * .42, h / 2);
  ctx.fillStyle = 'rgba(0,0,0,.62)'; rr(ctx, cx - pw / 2, cy - ph / 2, pw, ph, ph / 2); ctx.fill();
  ctx.setLineDash([s * .35, s * .25]); ctx.lineWidth = Math.max(2, s / 9); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.stroke(); ctx.setLineDash([]);
  oneLine(ctx, txt, cx, cy + s * .04, { size: s, weight: 700, color: '#fff', align: 'center' });
}
function placeholder(ctx, x, y, w, h, label) {
  const g = ctx.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, '#2a2320'); g.addColorStop(1, '#14110f'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = hexA(S.accent, .35); const st = 26;
  for (let yy = y + st / 2; yy < y + h; yy += st) for (let xx = x + st / 2; xx < x + w; xx += st) { const d = Math.hypot(xx - (x + w), yy - y) / Math.hypot(w, h); const r = 3.2 * (1 - d); if (r > .4) { ctx.beginPath(); ctx.arc(xx, yy, r, 0, 7); ctx.fill(); } }
  if (label && !EXPORT_PLAIN) oneLine(ctx, S.lang === 'bn' ? '+ এখানে ছবি দিন' : '+ Add your photo', x + w / 2, y + h / 2, { size: Math.max(20, Math.min(w, h) / 14), weight: 500, color: 'rgba(255,255,255,.55)', align: 'center' });
}
function circleImg(ctx, img, cx, cy, r, ring, gray) {
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.closePath(); ctx.clip();
  if (img) { const s = Math.max(2 * r / img.width, 2 * r / img.height); if (gray) ctx.filter = 'grayscale(1)'; ctx.drawImage(img, cx - img.width * s / 2, cy - img.height * s / 2, img.width * s, img.height * s); ctx.filter = 'none'; }
  else { ctx.fillStyle = '#3a332e'; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r); ctx.fillStyle = '#6b6259'; ctx.beginPath(); ctx.arc(cx, cy - r * .18, r * .36, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(cx, cy + r * .78, r * .62, 0, 7); ctx.fill(); }
  ctx.restore();
  if (ring) { ctx.lineWidth = ring[1]; ctx.strokeStyle = ring[0]; ctx.beginPath(); ctx.arc(cx, cy, r + ring[1] / 2, 0, 7); ctx.stroke(); }
}
/* true when the logo has real see-through areas (transparent PNG/SVG): then it is drawn without a box */
function hasAlpha(img) {
  if (!img) return false; if (img._alpha !== undefined) return img._alpha; let a = false;
  try { const c = document.createElement('canvas'); const k = Math.min(1, 120 / Math.max(img.width, img.height)); c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
    const x = c.getContext('2d'); x.drawImage(img, 0, 0, c.width, c.height); const d = x.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] < 200) n++; a = n > (d.length / 4) * .03; } catch (e) {}
  try { img._alpha = a; } catch (e) {} return a;
}
function brandMark(ctx, x, y, { h = 64, align = 'left', dark = false } = {}) {
  const name = S.brand || (S.lang === 'bn' ? 'আপনার পেজ' : 'Your Page');
  const bg = dark ? 'rgba(15,12,10,.86)' : 'rgba(255,255,255,.94)';
  const ax = (w) => align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
  if (S.logo) {
    if (hasAlpha(S.logo)) { const hh = h * 1.25, w = Math.min(S.logo.width * hh / S.logo.height, hh * 5);
      ctx.save(); ctx.shadowColor = dark ? 'rgba(255,255,255,.28)' : 'rgba(0,0,0,.38)'; ctx.shadowBlur = h * .22; ctx.drawImage(S.logo, ax(w), y, w, hh); ctx.restore(); return; }
    const w = Math.min(S.logo.width * h / S.logo.height, h * 5); const pad = h * .22; const bx = ax(w + pad * 2);
    ctx.fillStyle = bg; rr(ctx, bx, y, w + pad * 2, h + pad * 2, h * .18); ctx.fill(); ctx.drawImage(S.logo, bx + pad, y + pad, w, h); return;
  }
  ctx.font = font(700, h * .5); const tw = Math.min(ctx.measureText(name).width, h * 7); const pad = h * .35; const bx = ax(tw + pad * 2);
  ctx.fillStyle = bg; rr(ctx, bx, y, tw + pad * 2, h * 1.1, h * .18); ctx.fill();
  oneLine(ctx, name, bx + pad, y + h * .57, { size: h * .5, weight: 700, color: dark ? '#fff' : '#111', maxW: tw });
}
function footerRow(ctx, y, left, right, { color = 'rgba(255,255,255,.75)', size = 26, pad = 64, W } = {}) {
  if (left) oneLine(ctx, left, pad, y, { size, weight: 500, color, maxW: W / 2 - pad });
  if (right) oneLine(ctx, right, W - pad, y, { size, weight: 500, color, align: 'right', maxW: W / 2 - pad });
}
function dots(ctx, W, H, u, light) {
  ctx.fillStyle = hexA(S.accent, light ? .22 : .35); const st = 28 * u;
  for (let y = st / 2; y < H * .45; y += st) for (let x = W * .45; x < W; x += st) { const d = Math.hypot(x - W, y) / (W * .62); const r = 4.2 * u * (1 - d); if (r > .5 * u) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); } }
}

/* ---- Victory Day helpers (refined, corporate look) ---- */
const DISP = () => S.lang === 'bn' ? "'Abu Sayed','Anek Bangla',sans-serif" : "'Playfair Display',serif";
const SERIF = () => S.lang === 'bn' ? "'Tiro Bangla','Noto Serif Bengali',serif" : "'Playfair Display',serif";
const VD_GREEN = '#0b5d43', VD_DEEP = '#073a2a', VD_RED = '#e6283c', VD_GOLD = '#d8b25c', VD_CREAM = '#f7f1e6';
function vdDate() { return S.lang === 'bn' ? digits('১৬ ডিসেম্বর ২০২৬') : '16 December 2026'; }
function sun(ctx, cx, cy, r, a = 1) { const g = ctx.createRadialGradient(cx - r * .25, cy - r * .25, r * .1, cx, cy, r); g.addColorStop(0, `rgba(246,72,86,${a})`); g.addColorStop(1, `rgba(214,30,50,${a})`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); }
function hills(ctx, W, H, y0, cols, amp, u) {
  cols.forEach((c, i) => { const y = y0 + i * (H - y0) / (cols.length + .4); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, y);
    const ph = i * 1.7; for (let x = 0; x <= W + 20 * u; x += 20 * u) ctx.lineTo(x, y + Math.sin(x / W * Math.PI * (1.4 + i * .35) + ph) * amp * (1 - i * .12) - Math.cos(x / W * 5 + i) * amp * .25);
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill(); });
}
function memorial(ctx, cx, by, Hm, Bw, stroke, lw, fillA) {
  for (let k = 6; k >= 0; k--) { const hh = Hm * (1 - k * .115), hb = Bw * (.1 + k * .145);
    ctx.beginPath(); ctx.moveTo(cx - hb, by); ctx.lineTo(cx, by - hh); ctx.lineTo(cx + hb, by); ctx.closePath();
    const gr = ctx.createLinearGradient(cx - hb, 0, cx + hb, 0); gr.addColorStop(0, `rgba(216,178,92,${fillA * .4})`); gr.addColorStop(.5, `rgba(240,214,150,${fillA * (1.6 - k * .15)})`); gr.addColorStop(1, `rgba(216,178,92,${fillA * .25})`);
    ctx.fillStyle = gr; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  ctx.fillStyle = stroke; ctx.fillRect(cx - Bw * 1.2, by, Bw * 2.4, lw * 1.6);
}

/* ================= templates =================
   Each returns { light:bool } so overlays (credit, QR) pick a readable colour, and qr:'tl'|'tr' for QR placement. */
const DRAW = {
  breaking(ctx, W, H) {
    const u = W / 1080, ph = Math.round(H * (H > W ? .58 : .62));
    cover(ctx, S.photo, 0, 0, W, ph);
    ctx.fillStyle = '#121010'; ctx.fillRect(0, ph, W, H - ph);
    const g = ctx.createLinearGradient(0, ph - 160 * u, 0, ph); g.addColorStop(0, 'rgba(18,16,16,0)'); g.addColorStop(1, 'rgba(18,16,16,.9)'); ctx.fillStyle = g; ctx.fillRect(0, ph - 160 * u, W, 160 * u);
    brandMark(ctx, 48 * u, 44 * u, { h: 58 * u });
    const k = val('kicker'); if (k) { ctx.font = font(700, 34 * u); const kw = ctx.measureText(k).width + 56 * u; ctx.fillStyle = S.accent; rr(ctx, 64 * u, ph - 34 * u, kw, 68 * u, 8 * u); ctx.fill(); oneLine(ctx, k, 64 * u + 28 * u, ph, { size: 34 * u, weight: 700, color: onAccent(S.accent) }); }
    const fy = H - 64 * u;
    textBox(ctx, val('headline'), { x: 64 * u, y: ph + 62 * u, w: W - 128 * u, maxH: fy - (ph + 62 * u) - 50 * u, size: (H > W ? 74 : 60) * u, color: '#fff', valign: 'middle' });
    ctx.fillStyle = hexA(S.accent, .9); ctx.fillRect(64 * u, fy - 34 * u, 70 * u, 4 * u);
    footerRow(ctx, fy, digits(S.date), val('source'), { W, size: 26 * u, pad: 64 * u });
    return { light: false, qr: 'tr' };
  },
  classic(ctx, W, H) {
    const u = W / 1080, ph = Math.round(H * (H > W ? .56 : .6));
    ctx.fillStyle = '#fbf7f2'; ctx.fillRect(0, 0, W, H); cover(ctx, S.photo, 0, 0, W, ph);
    brandMark(ctx, W - 48 * u, 44 * u, { h: 58 * u, align: 'right' });
    ctx.fillStyle = S.accent; ctx.fillRect(0, ph, W, 10 * u);
    const k = val('kicker'); let top = ph + 58 * u;
    if (k) { oneLine(ctx, k, 64 * u, top, { size: 30 * u, weight: 700, color: accentOnLight() }); top += 34 * u; }
    const fy = H - 64 * u;
    ctx.fillStyle = S.accent; ctx.fillRect(64 * u, top + 6 * u, 8 * u, fy - top - 70 * u);
    textBox(ctx, val('headline'), { x: 96 * u, y: top, w: W - 160 * u, maxH: fy - top - 60 * u, size: (H > W ? 66 : 56) * u, color: '#161311', hi: hiOnLight(), valign: 'middle' });
    ctx.fillStyle = '#e6ddd3'; ctx.fillRect(64 * u, fy - 32 * u, W - 128 * u, 2 * u);
    footerRow(ctx, fy, digits(S.date), val('source'), { W, size: 26 * u, pad: 64 * u, color: '#5b534c' });
    return { light: true, qr: 'tl' };
  },
  full(ctx, W, H) {
    const u = W / 1080; cover(ctx, S.photo, 0, 0, W, H);
    const g = ctx.createLinearGradient(0, H * .3, 0, H); g.addColorStop(0, 'rgba(10,8,7,0)'); g.addColorStop(.55, 'rgba(10,8,7,.78)'); g.addColorStop(1, 'rgba(10,8,7,.96)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    brandMark(ctx, 48 * u, 44 * u, { h: 58 * u });
    const fy = H - 64 * u; const r = textBox(ctx, val('headline'), { x: 64 * u, y: H * .42, w: W - 128 * u, maxH: fy - H * .42 - 70 * u, size: (H > W ? 78 : 64) * u, color: '#fff', valign: 'bottom', shadow: 12 * u });
    const k = val('kicker'); if (k) { ctx.font = font(700, 30 * u); const kw = ctx.measureText(k).width + 44 * u; ctx.fillStyle = S.accent; rr(ctx, 64 * u, r.top - 78 * u, kw, 56 * u, 28 * u); ctx.fill(); oneLine(ctx, k, 64 * u + 22 * u, r.top - 50 * u, { size: 30 * u, weight: 700, color: onAccent(S.accent) }); }
    ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(64 * u, fy - 32 * u, W - 128 * u, 2 * u);
    footerRow(ctx, fy, digits(S.date), val('source'), { W, size: 26 * u, pad: 64 * u });
    return { light: false, qr: 'tr' };
  },
  collage(ctx, W, H) {
    const u = W / 1080, ph = Math.round(H * (H > W ? .58 : .62)), gap = 8 * u, sw = Math.round(W * .36);
    ctx.fillStyle = '#121010'; ctx.fillRect(0, 0, W, H);
    cover(ctx, S.photo, 0, 0, W - sw - gap, ph);
    const sh = (ph - gap) / 2;
    cover(ctx, S.photo2, W - sw, 0, sw, sh, { zoom: 1, ox: 0, oy: 0 }); cover(ctx, S.photo3, W - sw, sh + gap, sw, sh, { zoom: 1, ox: 0, oy: 0 });
    brandMark(ctx, 48 * u, 44 * u, { h: 56 * u });
    const k = val('kicker'); if (k) { ctx.font = font(700, 32 * u); const kw = ctx.measureText(k).width + 52 * u; ctx.fillStyle = S.accent; rr(ctx, 64 * u, ph - 32 * u, kw, 64 * u, 8 * u); ctx.fill(); oneLine(ctx, k, 64 * u + 26 * u, ph, { size: 32 * u, weight: 700, color: onAccent(S.accent) }); }
    const fy = H - 64 * u;
    textBox(ctx, val('headline'), { x: 64 * u, y: ph + 58 * u, w: W - 128 * u, maxH: fy - (ph + 58 * u) - 50 * u, size: (H > W ? 70 : 56) * u, color: '#fff', valign: 'middle' });
    ctx.fillStyle = hexA(S.accent, .9); ctx.fillRect(64 * u, fy - 34 * u, 70 * u, 4 * u);
    footerRow(ctx, fy, digits(S.date), val('source'), { W, size: 26 * u, pad: 64 * u });
    return { light: false, qr: 'none' };
  },
  quote(ctx, W, H) {
    const u = W / 1080;
    if (S.photo) { cover(ctx, S.photo, 0, 0, W, H); ctx.fillStyle = 'rgba(14,11,9,.82)'; ctx.fillRect(0, 0, W, H); } else { ctx.fillStyle = '#14110f'; ctx.fillRect(0, 0, W, H); dots(ctx, W, H, u); }
    ctx.fillStyle = S.accent; ctx.font = `700 ${300 * u}px 'Playfair Display', serif`; ctx.fillText('“', 48 * u, 300 * u);
    brandMark(ctx, W - 48 * u, 48 * u, { h: 56 * u, align: 'right' });
    const ar = (H > W ? 92 : 70) * u, fy = H - 64 * u, ay = fy - 70 * u - ar;
    textBox(ctx, val('body'), { x: 72 * u, y: 250 * u, w: W - 144 * u, maxH: ay - ar - 60 * u - 250 * u, size: (H > W ? 64 : 52) * u, color: '#fff', weight: 600, valign: 'middle' });
    circleImg(ctx, S.avatar, 72 * u + ar, ay, ar, [S.accent, 6 * u]);
    const nx = 72 * u + ar * 2 + 36 * u;
    oneLine(ctx, val('name'), nx, ay - 20 * u, { size: 40 * u, weight: 700, color: '#fff', maxW: W - nx - 64 * u });
    oneLine(ctx, val('role'), nx, ay + 30 * u, { size: 28 * u, weight: 500, color: 'rgba(255,255,255,.72)', maxW: W - nx - 64 * u });
    oneLine(ctx, digits(S.date), W - 64 * u, fy, { size: 24 * u, weight: 500, color: 'rgba(255,255,255,.55)', align: 'right' });
    return { light: false, qr: 'mid-r' };
  },
  personal(ctx, W, H) {
    const u = W / 1080; cover(ctx, S.photo, 0, 0, W, H);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(8,6,5,.15)'); g.addColorStop(.45, 'rgba(8,6,5,.35)'); g.addColorStop(1, 'rgba(8,6,5,.92)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const ar = 74 * u, by = H - 84 * u - ar;
    ctx.fillStyle = 'rgba(255,255,255,.12)'; rr(ctx, 48 * u, by - ar - 26 * u, W - 96 * u, ar * 2 + 52 * u, 999); ctx.fill();
    circleImg(ctx, S.avatar, 48 * u + 26 * u + ar, by, ar, ['#fff', 5 * u]);
    const nx = 48 * u + 26 * u + ar * 2 + 30 * u;
    oneLine(ctx, val('name'), nx, by - 20 * u, { size: 38 * u, weight: 700, color: '#fff', maxW: W - nx - 80 * u });
    oneLine(ctx, val('role'), nx, by + 26 * u, { size: 27 * u, weight: 500, color: 'rgba(255,255,255,.8)', maxW: W - nx - 80 * u });
    ctx.fillStyle = S.accent; ctx.fillRect(64 * u, by - ar - 26 * u - 64 * u, 90 * u, 7 * u);
    textBox(ctx, val('body'), { x: 64 * u, y: H * .2, w: W - 128 * u, maxH: by - ar - 26 * u - 100 * u - H * .2, size: (H > W ? 66 : 54) * u, color: '#fff', valign: 'bottom', shadow: 14 * u });
    return { light: false };
  },
  year(ctx, W, H) {
    const u = W / 1080;
    if (S.photo) { cover(ctx, S.photo, 0, 0, W, H); ctx.fillStyle = 'rgba(12,9,7,.78)'; ctx.fillRect(0, 0, W, H); } else { ctx.fillStyle = '#120f0d'; ctx.fillRect(0, 0, W, H); }
    // giant year
    const yr = digits(String(new Date().getFullYear() + (new Date().getMonth() === 11 || new Date().getMonth() === 10 ? 0 : 0)));
    ctx.save(); ctx.font = `800 ${H > W ? 330 * u : 250 * u}px 'Montserrat','Anek Bangla',sans-serif`; ctx.textAlign = 'right'; ctx.lineWidth = 4 * u; ctx.strokeStyle = hexA(S.accent, .5); ctx.strokeText(yr, W - 40 * u, (H > W ? 330 : 250) * u); ctx.restore();
    const k = val('kicker'); if (k) oneLine(ctx, k, 64 * u, 90 * u, { size: 36 * u, weight: 700, color: S.accent, ls: 4 * u });
    const ar = (H > W ? 110 : 80) * u, ay = (H > W ? 520 : 400) * u;
    circleImg(ctx, S.avatar, 64 * u + ar, ay, ar, [S.accent, 6 * u]);
    oneLine(ctx, val('name'), 64 * u + ar * 2 + 36 * u, ay - 10 * u, { size: 48 * u, weight: 700, color: '#fff', maxW: W - (64 * u + ar * 2 + 36 * u) - 64 * u });
    const items = (val('bodyList') || '').split('\n').map(s => s.trim()).filter(Boolean).slice(0, 5);
    let y = ay + ar + 70 * u; const avail = H - 150 * u - y; const step = Math.min(avail / Math.max(items.length, 1), 150 * u);
    items.forEach((it, i) => {
      ctx.fillStyle = S.accent; rr(ctx, 64 * u, y + 6 * u, 64 * u, 64 * u, 16 * u); ctx.fill();
      oneLine(ctx, digits(String(i + 1)), 96 * u, y + 38 * u, { size: 36 * u, weight: 800, color: onAccent(S.accent), align: 'center' });
      textBox(ctx, it, { x: 156 * u, y: y, w: W - 220 * u, maxH: step - 20 * u, size: 42 * u, color: '#fff', weight: 600, lh: 1.25, valign: 'top' });
      y += step;
    });
    oneLine(ctx, val('role'), W - 64 * u, H - 70 * u, { size: 30 * u, weight: 600, color: 'rgba(255,255,255,.8)', align: 'right', maxW: W - 128 * u });
    return { light: false };
  },
  frame(ctx, W, H) {
    const u = W / 1080; cover(ctx, S.photo, 0, 0, W, H);
    // inner ring + bottom arc band
    const cx = W / 2, cy = H / 2, R = Math.min(W, H) / 2;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.moveTo(cx + R - 4 * u, cy); ctx.arc(cx, cy, R - 4 * u, 0, Math.PI * 2, true); ctx.fillStyle = S.accent; ctx.fill('evenodd'); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R - 4 * u, 0, 7); ctx.clip();
    ctx.fillStyle = S.accent; ctx.fillRect(0, H * .72, W, H * .28);
    ctx.fillStyle = hexA('#000000', .18); ctx.fillRect(0, H * .72, W, 6 * u);
    ctx.restore();
    ctx.lineWidth = 14 * u; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, R - 18 * u, 0, 7); ctx.stroke();
    const k = val('kicker'), h = val('headline');
    if (k) oneLine(ctx, k, cx, H * .79, { size: 46 * u, weight: 800, color: onAccent(S.accent), align: 'center', maxW: W * .62, ls: 3 * u });
    if (h) oneLine(ctx, plain(h), cx, H * .865, { size: 34 * u, weight: 600, color: onAccent(S.accent), align: 'center', maxW: W * .5 });
    return { light: false, noCredit: false };
  },
  offer(ctx, W, H) {
    const u = W / 1080, ph = Math.round(H * .56);
    ctx.fillStyle = '#14110f'; ctx.fillRect(0, 0, W, H); cover(ctx, S.photo, 0, 0, W, ph);
    ctx.fillStyle = S.accent; ctx.beginPath(); ctx.moveTo(0, ph - 40 * u); ctx.lineTo(W, ph - 110 * u); ctx.lineTo(W, ph + 4 * u); ctx.lineTo(0, ph + 4 * u); ctx.fill();
    ctx.fillStyle = '#14110f'; ctx.beginPath(); ctx.moveTo(0, ph); ctx.lineTo(W, ph - 70 * u); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
    brandMark(ctx, 48 * u, 44 * u, { h: 58 * u });
    /* badge sits on the band: half over the photo, half over the text panel */
    const b = val('badge'); if (b) { const r = Math.min(118 * u, H * .095), cx = W - 64 * u - r, cy = ph - 20 * u - 70 * u * cx / W; ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 24 * u; ctx.fillStyle = S.accent; ctx.beginPath(); for (let i = 0; i < 32; i++) { const a = i * Math.PI / 16, r2 = i % 2 ? r * .9 : r; ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2); } ctx.fill(); ctx.restore(); ctx.lineWidth = 5 * u; ctx.strokeStyle = '#14110f'; ctx.stroke(); textBox(ctx, b, { x: cx - r * .78, y: cy - r * .7, w: r * 1.56, maxH: r * 1.4, size: 58 * u, color: onAccent(S.accent), hi: onAccent(S.accent), align: 'center', valign: 'middle', lh: 1.05, weight: 800 }); }
    let top = ph + 58 * u; const k = val('kicker'); const bw = b ? Math.min(118 * u, H * .095) * 2 + 48 * u : 0;
    if (k) { oneLine(ctx, k, 64 * u, top, { size: 32 * u, weight: 700, color: S.accent, maxW: W - 128 * u - bw }); top += 34 * u; }
    const fy = H - 74 * u;
    const r1 = textBox(ctx, val('headline'), { x: 64 * u, y: top, w: W - 128 * u, maxH: (fy - 80 * u - top) * .68, size: 76 * u, color: '#fff', weight: 800 });
    textBox(ctx, val('body'), { x: 64 * u, y: top + r1.h + 14 * u, w: W - 128 * u, maxH: fy - 80 * u - (top + r1.h + 14 * u), size: 34 * u, color: 'rgba(255,255,255,.8)', weight: 500 });
    const f = val('footer'); if (f) { ctx.font = font(700, 32 * u); const fw = Math.min(W - 128 * u, ctx.measureText(f).width + 64 * u); ctx.fillStyle = S.accent; rr(ctx, 64 * u, fy - 38 * u, fw, 76 * u, 38 * u); ctx.fill(); oneLine(ctx, f, 64 * u + 32 * u, fy, { size: 32 * u, weight: 700, color: onAccent(S.accent), maxW: fw - 64 * u }); }
    return { light: false };
  },
  notice(ctx, W, H) {
    const u = W / 1080; ctx.fillStyle = '#fbf7f2'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = S.accent; ctx.fillRect(0, 0, 22 * u, H); dots(ctx, W, H, u, true);
    brandMark(ctx, 72 * u, 60 * u, { h: 60 * u, dark: true });
    let top = H * .26; const k = val('kicker');
    if (k) { ctx.font = font(800, 34 * u); const kw = ctx.measureText(k).width + 56 * u; ctx.fillStyle = S.accent; rr(ctx, 72 * u, top, kw, 70 * u, 10 * u); ctx.fill(); oneLine(ctx, k, 72 * u + 28 * u, top + 35 * u, { size: 34 * u, weight: 800, color: onAccent(S.accent) }); top += 110 * u; }
    const fy = H - 74 * u;
    const r1 = textBox(ctx, val('headline'), { x: 72 * u, y: top, w: W - 150 * u, maxH: (fy - top - 80 * u) * .6, size: (H > W ? 96 : 76) * u, color: '#161311', hi: hiOnLight(), weight: 800, lh: 1.22 });
    ctx.fillStyle = '#161311'; ctx.fillRect(72 * u, top + r1.h + 24 * u, 80 * u, 5 * u);
    textBox(ctx, val('body'), { x: 72 * u, y: top + r1.h + 58 * u, w: W - 150 * u, maxH: fy - 80 * u - (top + r1.h + 58 * u), size: 38 * u, color: '#3f3832', weight: 500, lh: 1.5 });
    ctx.fillStyle = '#e6ddd3'; ctx.fillRect(72 * u, fy - 34 * u, W - 144 * u, 2 * u);
    footerRow(ctx, fy, digits(S.date), val('footer'), { W, size: 26 * u, pad: 72 * u, color: '#5b534c' });
    return { light: true, qr: 'tr' };
  },
  greeting(ctx, W, H) {
    const u = W / 1080; cover(ctx, S.photo, 0, 0, W, H);
    ctx.fillStyle = 'rgba(12,9,7,.55)'; ctx.fillRect(0, 0, W, H);
    const g = ctx.createRadialGradient(W / 2, H * .42, 50 * u, W / 2, H * .42, W * .8); g.addColorStop(0, 'rgba(12,9,7,.2)'); g.addColorStop(1, 'rgba(12,9,7,.75)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = hexA(S.accent, .95); ctx.lineWidth = 3 * u; ctx.strokeRect(36 * u, 36 * u, W - 72 * u, H - 72 * u);
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1.5 * u; ctx.strokeRect(50 * u, 50 * u, W - 100 * u, H - 100 * u);
    brandMark(ctx, 76 * u, 76 * u, { h: 46 * u });
    const k = val('kicker'); if (k) oneLine(ctx, k, W / 2, H * .2, { size: 32 * u, weight: 600, color: S.accent, align: 'center', ls: 4 * u });
    const ar = 62 * u, by = H - 150 * u;
    const r1 = textBox(ctx, val('headline'), { x: 90 * u, y: H * .24, w: W - 180 * u, maxH: H * .3, size: (H > W ? 104 : 84) * u, color: '#fff', align: 'center', valign: 'middle', weight: 700, lh: 1.18, shadow: 16 * u });
    textBox(ctx, val('body'), { x: 110 * u, y: r1.top + r1.h + 40 * u, w: W - 220 * u, maxH: by - ar - 60 * u - (r1.top + r1.h + 40 * u), size: 40 * u, color: 'rgba(255,255,255,.92)', align: 'center', weight: 500, lh: 1.5 });
    nameBlock(ctx, W, by, ar, u);
    return { light: false };
  },
  victory(ctx, W, H) {
    const u = W / 1080;
    ctx.fillStyle = BD_GREEN; ctx.fillRect(0, 0, W, H);
    if (S.photo) { cover(ctx, S.photo, 0, 0, W, H); ctx.fillStyle = hexA(BD_GREEN, .78); ctx.fillRect(0, 0, W, H); }
    const sr = (H > W ? 230 : 190) * u, scx = W * .5, scy = H * .3;
    const rg = ctx.createRadialGradient(scx, scy, sr * .2, scx, scy, sr); rg.addColorStop(0, '#ff4b5f'); rg.addColorStop(1, BD_RED); ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(scx, scy, sr, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2 * u; ctx.strokeRect(36 * u, 36 * u, W - 72 * u, H - 72 * u);
    brandMark(ctx, 70 * u, 70 * u, { h: 46 * u });
    oneLine(ctx, S.lang === 'bn' ? digits('১৬ ডিসেম্বর') : '16 December', scx, scy, { size: 54 * u, weight: 800, color: '#fff', align: 'center', maxW: sr * 1.7 });
    const ar = 62 * u, by = H - 150 * u;
    const r1 = textBox(ctx, val('headline'), { x: 90 * u, y: scy + sr + 40 * u, w: W - 180 * u, maxH: H * .2, size: (H > W ? 96 : 76) * u, color: '#fff', hi: S.hi || '#ffd166', align: 'center', valign: 'middle', weight: 800, lh: 1.15, shadow: 10 * u });
    textBox(ctx, val('body'), { x: 110 * u, y: r1.top + r1.h + 30 * u, w: W - 220 * u, maxH: by - ar - 50 * u - (r1.top + r1.h + 30 * u), size: 38 * u, color: 'rgba(255,255,255,.95)', hi: S.hi || '#ffd166', align: 'center', weight: 500, lh: 1.5 });
    nameBlock(ctx, W, by, ar, u, '#ffffff');
    return { light: false };
  },
  victory71(ctx, W, H) {
    const u = W / 1080;
    ctx.fillStyle = '#0d0c0b'; ctx.fillRect(0, 0, W, H);
    if (S.photo) { cover(ctx, S.photo, 0, 0, W, H, { gray: true }); ctx.fillStyle = 'rgba(10,9,8,.8)'; ctx.fillRect(0, 0, W, H); }
    const sr = W * .34; const rg = ctx.createRadialGradient(W * .86, H * .16, sr * .1, W * .86, H * .16, sr); rg.addColorStop(0, 'rgba(244,42,65,.95)'); rg.addColorStop(1, 'rgba(244,42,65,.55)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(W * .86, H * .16, sr, 0, 7); ctx.fill();
    ctx.save(); ctx.font = `800 ${(H > W ? 300 : 230) * u}px 'Montserrat','Anek Bangla',sans-serif`; ctx.lineWidth = 3 * u; ctx.strokeStyle = 'rgba(255,255,255,.11)'; ctx.strokeText(S.lang === 'bn' ? '১৯৭১' : '1971', 40 * u, H - 120 * u); ctx.restore();
    ctx.fillStyle = BD_GREEN; ctx.fillRect(0, H - 22 * u, W, 22 * u);
    brandMark(ctx, 56 * u, 56 * u, { h: 48 * u });
    const k = val('kicker'); if (k) oneLine(ctx, k, 72 * u, H * .3, { size: 34 * u, weight: 700, color: BD_RED, ls: 5 * u });
    ctx.fillStyle = '#fff'; ctx.fillRect(72 * u, H * .3 + 40 * u, 70 * u, 5 * u);
    const r = textBox(ctx, val('body'), { x: 72 * u, y: H * .3 + 80 * u, w: W - 144 * u, maxH: H * .42, size: (H > W ? 62 : 50) * u, color: '#fff', hi: S.hi || '#ffd166', weight: 600, lh: 1.45, valign: 'middle' });
    const ny = Math.min(r.top + r.h + 90 * u, H - 120 * u);
    if (val('name')) oneLine(ctx, '— ' + val('name'), 72 * u, ny, { size: 38 * u, weight: 700, color: '#fff', maxW: W - 144 * u });
    if (val('role')) oneLine(ctx, val('role'), 112 * u, ny + 46 * u, { size: 27 * u, weight: 500, color: 'rgba(255,255,255,.7)', maxW: W - 184 * u });
    return { light: false, qr: 'none' };
  },
  victoryOffer(ctx, W, H) {
    const u = W / 1080, ph = Math.round(H * .52);
    ctx.fillStyle = BD_GREEN; ctx.fillRect(0, 0, W, H); cover(ctx, S.photo, 0, 0, W, ph);
    ctx.fillStyle = BD_RED; ctx.beginPath(); ctx.moveTo(0, ph - 30 * u); ctx.lineTo(W, ph - 100 * u); ctx.lineTo(W, ph + 4 * u); ctx.lineTo(0, ph + 4 * u); ctx.fill();
    ctx.fillStyle = BD_GREEN; ctx.beginPath(); ctx.moveTo(0, ph + 6 * u); ctx.lineTo(W, ph - 64 * u); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
    brandMark(ctx, 48 * u, 44 * u, { h: 56 * u });
    const b = val('badge'); if (b) { const r = Math.min(122 * u, H * .095), cx = W - 64 * u - r, cy = ph - 12 * u - 70 * u * cx / W; ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 24 * u; ctx.fillStyle = BD_RED; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); ctx.restore(); ctx.lineWidth = 8 * u; ctx.strokeStyle = '#fff'; ctx.stroke(); textBox(ctx, b, { x: cx - r * .8, y: cy - r * .7, w: r * 1.6, maxH: r * 1.4, size: 64 * u, color: '#ffd166', hi: '#ffd166', align: 'center', valign: 'middle', lh: 1.05, weight: 800 }); }
    let top = ph + 58 * u; const k = val('kicker'); const bw = b ? Math.min(122 * u, H * .095) * 2 + 48 * u : 0;
    if (k) { oneLine(ctx, k, 64 * u, top, { size: 32 * u, weight: 700, color: '#ffd166', maxW: W - 128 * u - bw }); top += 34 * u; }
    const fy = H - 74 * u;
    const r1 = textBox(ctx, val('headline'), { x: 64 * u, y: top, w: W - 128 * u, maxH: (fy - 80 * u - top) * .7, size: 76 * u, color: '#fff', hi: S.hi || '#ffd166', weight: 800 });
    textBox(ctx, val('body'), { x: 64 * u, y: top + r1.h + 14 * u, w: W - 128 * u, maxH: fy - 80 * u - (top + r1.h + 14 * u), size: 34 * u, color: 'rgba(255,255,255,.88)', weight: 500 });
    const f = val('footer'); if (f) { ctx.font = font(700, 32 * u); const fw = Math.min(W - 128 * u, ctx.measureText(f).width + 64 * u); ctx.fillStyle = '#fff'; rr(ctx, 64 * u, fy - 38 * u, fw, 76 * u, 38 * u); ctx.fill(); oneLine(ctx, f, 96 * u, fy, { size: 32 * u, weight: 700, color: BD_GREEN, maxW: fw - 64 * u }); }
    return { light: false, qr: 'tr' };
  },

  vCorporate(ctx, W, H) {
    const u = W / 1080, port = H > W;
    ctx.fillStyle = VD_CREAM; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(11,93,67,.05)'; for (let i = 0; i < 60; i++) { ctx.fillRect(0, i * H / 60, W, 1 * u); }
    sun(ctx, W * .8, H * (port ? .17 : .2), W * (port ? .17 : .14));
    hills(ctx, W, H, H * (port ? .62 : .64), ['#8fbf7a', '#3f8f5f', VD_GREEN, VD_DEEP], 34 * u, u);
    brandMark(ctx, 64 * u, 60 * u, { h: 52 * u, dark: true });
    oneLine(ctx, val('kicker') || vdDate(), 64 * u, H * (port ? .2 : .19), { size: 30 * u, weight: 600, color: VD_GREEN, ls: 4 * u, maxW: W * .5 });
    ctx.fillStyle = VD_RED; ctx.fillRect(64 * u, H * (port ? .2 : .19) + 34 * u, 70 * u, 5 * u);
    const r1 = textBox(ctx, val('headline'), { x: 64 * u, y: H * (port ? .24 : .245), w: W * .6, maxH: H * (port ? .24 : .22), size: (port ? 124 : 104) * u, color: '#15231c', hi: VD_RED, weight: 400, lh: 1.08, fam: DISP() });
    textBox(ctx, val('body'), { x: 64 * u, y: r1.top + r1.h + 22 * u, w: W * .56, maxH: H * (port ? .62 : .64) - (r1.top + r1.h + 22 * u) - 30 * u, size: 34 * u, color: '#3b4a41', hi: VD_RED, weight: 500, lh: 1.5 });
    oneLine(ctx, val('footer'), W / 2, H - 62 * u, { size: 28 * u, weight: 600, color: 'rgba(255,255,255,.88)', align: 'center', maxW: W - 128 * u });
    return { light: false, qr: 'none' };
  },
  vMemorial(ctx, W, H) {
    const u = W / 1080, port = H > W;
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0d4a35'); g.addColorStop(1, '#04251a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const by = H - (port ? 150 : 110) * u, Hm = H * (port ? .38 : .4);
    sun(ctx, W / 2, by - Hm * .62, Hm * .36, .9);
    memorial(ctx, W / 2, by, Hm, W * .26, VD_GOLD, 2.6 * u, .32);
    ctx.strokeStyle = 'rgba(216,178,92,.45)'; ctx.lineWidth = 1.5 * u; ctx.strokeRect(40 * u, 40 * u, W - 80 * u, H - 80 * u);
    brandMark(ctx, W / 2, 70 * u, { h: 48 * u, align: 'center' });
    const ky = H * (port ? .16 : .19);
    oneLine(ctx, val('kicker') || vdDate(), W / 2, ky, { size: 30 * u, weight: 600, color: VD_GOLD, align: 'center', ls: 5 * u, maxW: W - 200 * u });
    const r1 = textBox(ctx, val('headline'), { x: 100 * u, y: ky + 34 * u, w: W - 200 * u, maxH: H * (port ? .2 : .17), size: (port ? 90 : 76) * u, color: '#fff', hi: VD_GOLD, weight: 400, align: 'center', valign: 'middle', lh: 1.12, fam: DISP() });
    textBox(ctx, val('body'), { x: 140 * u, y: r1.top + r1.h + 14 * u, w: W - 280 * u, maxH: (by - Hm) - (r1.top + r1.h + 14 * u) - 10 * u, size: 34 * u, color: 'rgba(255,255,255,.86)', hi: VD_GOLD, weight: 400, align: 'center', lh: 1.5, fam: SERIF() });
    oneLine(ctx, val('footer'), W / 2, H - 78 * u, { size: 26 * u, weight: 600, color: VD_GOLD, align: 'center', maxW: W - 200 * u });
    return { light: false, qr: 'none' };
  },
  vPortrait(ctx, W, H) {
    const u = W / 1080, port = H > W;
    ctx.fillStyle = VD_CREAM; ctx.fillRect(0, 0, W, H);
    const aw = W * (port ? .56 : .4), ah = H * (port ? .46 : .5), ax = (W - aw) / 2, ay = H * (port ? .1 : .08);
    sun(ctx, W / 2 + aw * .42, ay + aw * .22, aw * .3);
    ctx.save(); ctx.beginPath(); ctx.moveTo(ax, ay + ah); ctx.lineTo(ax, ay + aw / 2); ctx.arc(ax + aw / 2, ay + aw / 2, aw / 2, Math.PI, 0); ctx.lineTo(ax + aw, ay + ah); ctx.closePath(); ctx.clip();
    cover(ctx, S.photo, ax, ay, aw, ah); ctx.restore();
    ctx.strokeStyle = VD_GREEN; ctx.lineWidth = 6 * u; ctx.beginPath(); ctx.moveTo(ax - 14 * u, ay + ah + 14 * u); ctx.lineTo(ax - 14 * u, ay + aw / 2); ctx.arc(ax + aw / 2, ay + aw / 2, aw / 2 + 14 * u, Math.PI, 0); ctx.lineTo(ax + aw + 14 * u, ay + ah + 14 * u); ctx.stroke();
    brandMark(ctx, 56 * u, 56 * u, { h: 44 * u, dark: true });
    let y = ay + ah + (port ? 70 : 50) * u;
    const r1 = textBox(ctx, val('headline'), { x: 80 * u, y, w: W - 160 * u, maxH: H * (port ? .13 : .12), size: (port ? 88 : 70) * u, color: '#15231c', hi: VD_RED, weight: 400, align: 'center', valign: 'middle', lh: 1.1, fam: DISP() });
    const ny = H - (port ? 120 : 90) * u;
    textBox(ctx, val('body'), { x: 120 * u, y: r1.top + r1.h + 14 * u, w: W - 240 * u, maxH: ny - 60 * u - (r1.top + r1.h + 14 * u), size: 32 * u, color: '#3b4a41', hi: VD_RED, weight: 400, align: 'center', lh: 1.5, fam: SERIF() });
    ctx.fillStyle = VD_RED; ctx.fillRect(W / 2 - 30 * u, ny - 46 * u, 60 * u, 4 * u);
    oneLine(ctx, val('name'), W / 2, ny, { size: 38 * u, weight: 700, color: '#15231c', align: 'center', maxW: W - 160 * u });
    oneLine(ctx, val('role'), W / 2, ny + 42 * u, { size: 26 * u, weight: 500, color: '#5b6b61', align: 'center', maxW: W - 160 * u });
    return { light: true, qr: 'none' };
  },
  vPaddy(ctx, W, H) {
    const u = W / 1080, port = H > W;
    const g = ctx.createLinearGradient(0, 0, 0, H * .7); g.addColorStop(0, '#fbeee0'); g.addColorStop(1, '#f6c9a8'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    sun(ctx, W / 2, H * (port ? .57 : .6), W * (port ? .2 : .17));
    hills(ctx, W, H, H * (port ? .55 : .58), ['#a9cf86', '#6fb36b', '#2f8a58', VD_GREEN, VD_DEEP], 40 * u, u);
    ctx.strokeStyle = 'rgba(255,255,255,.16)'; ctx.lineWidth = 2 * u; for (let i = 0; i < 9; i++) { const yy = H * .86 + i * 16 * u; ctx.beginPath(); ctx.moveTo(0, yy); ctx.quadraticCurveTo(W / 2, yy - 30 * u, W, yy); ctx.stroke(); }
    brandMark(ctx, W / 2, 56 * u, { h: 46 * u, align: 'center', dark: true });
    const ky = H * (port ? .14 : .16);
    oneLine(ctx, val('kicker') || vdDate(), W / 2, ky, { size: 30 * u, weight: 600, color: '#8a3b22', align: 'center', ls: 4 * u, maxW: W - 200 * u });
    const r1 = textBox(ctx, val('headline'), { x: 90 * u, y: ky + 30 * u, w: W - 180 * u, maxH: H * (port ? .2 : .19), size: (port ? 120 : 96) * u, color: '#1d2b22', hi: VD_RED, weight: 400, align: 'center', valign: 'middle', lh: 1.1, fam: DISP() });
    textBox(ctx, val('body'), { x: 150 * u, y: r1.top + r1.h + 10 * u, w: W - 300 * u, maxH: H * .1, size: 32 * u, color: '#5a3a2a', hi: VD_RED, weight: 400, align: 'center', lh: 1.45, fam: SERIF() });
    oneLine(ctx, val('footer'), W / 2, H - 60 * u, { size: 28 * u, weight: 600, color: 'rgba(255,255,255,.9)', align: 'center', maxW: W - 160 * u });
    return { light: false, qr: 'none' };
  },
  v55(ctx, W, H) {
    const u = W / 1080, port = H > W;
    ctx.fillStyle = '#0f1412'; ctx.fillRect(0, 0, W, H);
    const big = S.lang === 'bn' ? '৫৫' : '55', fs = (port ? 640 : 520) * u, by = H * (port ? .56 : .62);
    ctx.save(); ctx.font = `400 ${fs}px ${S.lang === 'bn' ? "'Abu Sayed','Anek Bangla'" : "'Montserrat'"}, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
    const tm = ctx.measureText(big); const tw = tm.width;
    // fill numerals: photo if given, else green with a red sun
    const off = document.createElement('canvas'); off.width = W; off.height = H; const ox = off.getContext('2d');
    if (S.photo) { cover(ox, S.photo, 0, by - fs * .82, W, fs * .95); ox.fillStyle = 'rgba(11,93,67,.35)'; ox.fillRect(0, 0, W, H); }
    else { const gg = ox.createLinearGradient(0, by - fs * .8, 0, by); gg.addColorStop(0, '#169b6a'); gg.addColorStop(1, VD_DEEP); ox.fillStyle = gg; ox.fillRect(0, 0, W, H); sun(ox, W / 2, by - fs * .4, fs * .22); }
    ox.globalCompositeOperation = 'destination-in'; ox.font = ctx.font; ox.textAlign = 'center'; ox.fillStyle = '#000'; ox.fillText(big, W / 2, by);
    ctx.drawImage(off, 0, 0); ctx.lineWidth = 3 * u; ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.strokeText(big, W / 2, by); ctx.restore();
    brandMark(ctx, 64 * u, 60 * u, { h: 50 * u });
    oneLine(ctx, val('kicker') || (S.lang === 'bn' ? digits('১৯৭১ — ২০২৬') : '1971 — 2026'), W / 2, H * (port ? .14 : .16), { size: 32 * u, weight: 600, color: VD_GOLD, align: 'center', ls: 6 * u });
    const r1 = textBox(ctx, val('headline'), { x: 80 * u, y: by + 20 * u, w: W - 160 * u, maxH: H * (port ? .13 : .12), size: (port ? 92 : 72) * u, color: '#fff', hi: VD_RED, weight: 400, align: 'center', valign: 'middle', lh: 1.1, fam: DISP() });
    textBox(ctx, val('body'), { x: 140 * u, y: r1.top + r1.h + 12 * u, w: W - 280 * u, maxH: H - 110 * u - (r1.top + r1.h + 12 * u), size: 32 * u, color: 'rgba(255,255,255,.8)', hi: VD_GOLD, weight: 400, align: 'center', lh: 1.5, fam: SERIF() });
    ctx.fillStyle = BD_GREEN; ctx.fillRect(0, H - 16 * u, W / 2, 16 * u); ctx.fillStyle = BD_RED; ctx.fillRect(W / 2, H - 16 * u, W / 2, 16 * u);
    return { light: false, qr: 'none' };
  },
  condolence(ctx, W, H) {
    const u = W / 1080; ctx.fillStyle = '#0d0d0d'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 2 * u; ctx.strokeRect(44 * u, 44 * u, W - 88 * u, H - 88 * u);
    ctx.fillStyle = '#000'; ctx.beginPath(); ctx.moveTo(W - 200 * u, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 200 * u); ctx.fill();
    ctx.strokeStyle = '#3a3a3a'; ctx.lineWidth = 26 * u; ctx.beginPath(); ctx.moveTo(W - 150 * u, -10 * u); ctx.lineTo(W + 10 * u, 150 * u); ctx.stroke();
    brandMark(ctx, 80 * u, 80 * u, { h: 50 * u, dark: true });
    const k = val('kicker'); if (k) oneLine(ctx, k, W / 2, H * .16, { size: 36 * u, weight: 700, color: '#d6d6d6', align: 'center', ls: 6 * u });
    const r = (H > W ? 190 : 150) * u, cy = H * .16 + 60 * u + r;
    circleImg(ctx, S.avatar, W / 2, cy, r, ['#ffffff', 6 * u], true);
    oneLine(ctx, val('name'), W / 2, cy + r + 70 * u, { size: 56 * u, weight: 700, color: '#fff', align: 'center', maxW: W - 160 * u });
    oneLine(ctx, digits(val('role')), W / 2, cy + r + 128 * u, { size: 30 * u, weight: 500, color: '#bdbdbd', align: 'center', maxW: W - 160 * u });
    const bt = cy + r + 180 * u;
    textBox(ctx, val('body'), { x: 110 * u, y: bt, w: W - 220 * u, maxH: H - 160 * u - bt, size: 36 * u, color: '#e5e5e5', hi: '#fff', align: 'center', weight: 500, lh: 1.55, valign: 'middle' });
    oneLine(ctx, val('source'), W / 2, H - 104 * u, { size: 28 * u, weight: 600, color: '#bdbdbd', align: 'center', maxW: W - 160 * u });
    return { light: false };
  },
};
function nameBlock(ctx, W, by, ar, u, ring) {
  if (!S.avatar && !val('name')) return;
  ctx.font = font(700, 34 * u); const w1 = ctx.measureText(val('name')).width; ctx.font = font(500, 25 * u); const w2 = ctx.measureText(val('role')).width;
  const tw = ar * 2 + 26 * u + Math.max(w1, w2), x0 = (W - tw) / 2;
  circleImg(ctx, S.avatar, x0 + ar, by, ar, [ring || S.accent, 4 * u]);
  oneLine(ctx, val('name'), x0 + ar * 2 + 26 * u, by - 18 * u, { size: 34 * u, weight: 700, color: '#fff' });
  oneLine(ctx, val('role'), x0 + ar * 2 + 26 * u, by + 24 * u, { size: 25 * u, weight: 500, color: 'rgba(255,255,255,.8)' });
}

/* ================= overlays: QR + credit ================= */
function drawQR(ctx, W, H, pos, light) {
  const url = safeUrl(val('verify')); if (!url || !window.qrcode || pos === 'none') return;
  const u = W / 1080; let qr;
  try { qr = window.qrcode(0, 'M'); qr.addData(url); qr.make(); } catch (e) { return; }
  const n = qr.getModuleCount(), size = 128 * u, cell = size / n, pad = 10 * u, lab = 26 * u;
  let x = W - 48 * u - size - pad * 2, y = 44 * u;
  if (pos === 'tl') x = 48 * u; if (pos === 'mid-r') { y = 210 * u; }
  ctx.fillStyle = '#fff'; rr(ctx, x, y, size + pad * 2, size + pad * 2 + lab, 10 * u); ctx.fill();
  ctx.fillStyle = '#111';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) ctx.fillRect(x + pad + c * cell, y + pad + r * cell, Math.ceil(cell), Math.ceil(cell));
  oneLine(ctx, t('scan'), x + pad + size / 2, y + pad * 2 + size + lab / 2 - 4 * u, { size: 15 * u, weight: 600, color: '#111', align: 'center', maxW: size + pad });
}
function drawCredit(ctx, W, H, light) {
  if (!S.credit) return; const u = W / 1080;
  oneLine(ctx, 'photocard.richmedialtd.com', W / 2, H - 20 * u, { size: 17 * u, weight: 500, color: light ? 'rgba(40,34,30,.55)' : 'rgba(255,255,255,.5)', align: 'center' });
}

/* ================= sponsor strip ================= */
const sponFilled = () => { const p = S.spon; return p.mode === 'img' ? !!p.img : !!(p.logo || p.name.trim() || p.line.trim() || p.hot.trim()); };
const sponActive = () => S.spon.on && S.tpl !== 'frame';
function edgeColor(img) { try { const c = document.createElement('canvas'); c.width = 24; c.height = 8; const x = c.getContext('2d'); x.drawImage(img, 0, 0, 24, 8); const d = x.getImageData(0, 0, 24, 8).data; let r = 0, g = 0, b = 0, n = 0; for (let i = 0; i < d.length; i += 4) { const px = (i / 4) % 24; if (px < 2 || px > 21) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; } } return `rgb(${r / n | 0},${g / n | 0},${b / n | 0})`; } catch (e) { return '#fff'; } }
function drawSponsor(x, W, y0, h) {
  const p = S.spon, u = W / 1080;
  x.save(); x.beginPath(); x.rect(0, y0, W, h); x.clip();
  if (p.mode === 'img' && p.img) {
    const im = p.img, s = Math.min(W / im.width, h / im.height), iw = im.width * s, ih = im.height * s;
    if (Math.abs(iw - W) > 2 || Math.abs(ih - h) > 2) { x.fillStyle = edgeColor(im); x.fillRect(0, y0, W, h); }
    x.drawImage(im, (W - iw) / 2, y0 + (h - ih) / 2, iw, ih);
  } else if (p.mode === 'make' && sponFilled()) {
    const g = x.createLinearGradient(0, y0, W, y0 + h); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#f4efe9'); x.fillStyle = g; x.fillRect(0, y0, W, h);
    const pad = 48 * u, cy = y0 + h / 2; let lx = pad;
    if (p.logo) { const lh = h * .56, lw = Math.min(p.logo.width * lh / p.logo.height, W * .26); const lh2 = lw * p.logo.height / p.logo.width; x.drawImage(p.logo, lx, cy - lh2 / 2, lw, lh2); lx += lw + 32 * u; x.fillStyle = 'rgba(0,0,0,.12)'; x.fillRect(lx - 16 * u, y0 + h * .22, 2 * u, h * .56); }
    const hot = p.hot.trim(); let rw = 0;
    if (hot) { x.font = font(700, Math.min(36 * u, h * .2)); const tw = Math.min(x.measureText(hot).width, W * .3); rw = tw + 56 * u; const bh = Math.min(h * .42, 74 * u), bx = W - pad - rw;
      x.fillStyle = S.accent; rr(x, bx, cy - bh / 2, rw, bh, bh / 2); x.fill(); oneLine(x, hot, bx + rw / 2, cy + 1 * u, { size: Math.min(36 * u, h * .2), weight: 700, color: lum(S.accent) > .6 ? '#111' : '#fff', align: 'center', maxW: rw - 40 * u }); rw += 28 * u; }
    const tw = W - lx - pad - rw, nm = p.name.trim(), ln = p.line.trim();
    if (nm && ln) { oneLine(x, nm, lx, cy - h * .15, { size: Math.min(44 * u, h * .24), weight: 800, color: '#1c1714', maxW: tw }); oneLine(x, ln, lx, cy + h * .17, { size: Math.min(30 * u, h * .17), weight: 500, color: '#4a423b', maxW: tw }); }
    else if (nm || ln) oneLine(x, nm || ln, lx, cy, { size: Math.min(44 * u, h * .25), weight: nm ? 800 : 600, color: '#1c1714', maxW: tw });
  } else if (PREVIEW) {
    x.fillStyle = '#f3eee8'; x.fillRect(0, y0, W, h); x.setLineDash([12 * u, 9 * u]); x.lineWidth = 3 * u; x.strokeStyle = 'rgba(0,0,0,.25)'; x.strokeRect(20 * u, y0 + 16 * u, W - 40 * u, h - 32 * u); x.setLineDash([]);
    oneLine(x, '+ ' + t('sponEmpty'), W / 2, y0 + h / 2, { size: Math.min(32 * u, h * .2), weight: 600, color: 'rgba(0,0,0,.45)', align: 'center' });
  }
  if (p.tag && sponFilled()) { const tg = S.lang === 'bn' ? 'বিজ্ঞাপন' : 'Ad'; x.font = font(600, 15 * u); const tw = x.measureText(tg).width + 16 * u; x.fillStyle = 'rgba(0,0,0,.55)'; rr(x, W - tw - 10 * u, y0 + 8 * u, tw, 24 * u, 5 * u); x.fill(); oneLine(x, tg, W - tw / 2 - 10 * u, y0 + 20 * u, { size: 15 * u, weight: 600, color: '#fff', align: 'center' }); }
  x.restore();
  x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(0, y0, W, Math.max(1, 2 * u));
}
function sponData(img, max) { if (!img) return null; const c = document.createElement('canvas'); const s = Math.min(1, max / Math.max(img.width, img.height)); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); return c.toDataURL('image/png'); }
function saveSpon() { const p = S.spon; store.set('spon', { on: p.on, mode: p.mode, name: p.name, line: p.line, hot: p.hot, tag: p.tag, img: sponData(p.img, 1600), logo: sponData(p.logo, 480) }); }
async function loadSpon() { const j = store.get('spon'); if (!j) return; const p = S.spon; p.on = !!j.on; p.mode = j.mode === 'make' ? 'make' : 'img'; p.tag = j.tag !== false;
  for (const k of ['name', 'line', 'hot']) p[k] = typeof j[k] === 'string' ? j[k].slice(0, 120) : '';
  for (const k of ['img', 'logo']) if (j[k] && /^data:image\/png;base64,/.test(j[k])) { try { p[k] = await dataImg(j[k]); } catch (e) {} } }

/* ================= render ================= */
const cv = document.createElement('canvas'); const ctx = cv.getContext('2d');
let raf = 0;
/* ---- sample (demo) photos: shown until the user adds their own, never exported by accident ---- */
const DEMO_MAP = { breaking: { photo: 'metro' }, classic: { photo: 'paddy' }, full: { photo: 'tiger' }, collage: { photo: 'flood', photo2: 'wading', photo3: 'relief' },
  quote: { photo: 'desk', avatar: 'man' }, personal: { photo: 'tea', avatar: 'woman' }, year: { photo: 'night', avatar: 'woman' }, frame: { photo: 'youngman' },
  offer: { photo: 'jackets' }, greeting: { photo: 'fireworks', avatar: 'man' }, victory: { photo: 'flags', avatar: 'man' }, victory71: { photo: 'villageflag' },
  victoryOffer: { photo: 'bags' }, condolence: { avatar: 'elder' }, vPortrait: { photo: 'woman' }, v55: { photo: 'flags' } };
const DEMO = {}; let demoT = 0; const DEMO_SET = new WeakSet(); let PREVIEW = false;
function demoImg(name) {
  if (DEMO[name]) return DEMO[name].ok ? DEMO[name].img : null;
  const img = new Image(); DEMO[name] = { img, ok: false };
  img.onload = () => { DEMO[name].ok = true; DEMO_SET.add(img); clearTimeout(demoT); demoT = setTimeout(() => { render(); document.querySelectorAll('.tp canvas[data-id]').forEach(c => queueMini(c, c.dataset.id)); }, 120); };
  img.src = 'samples/' + name + '.webp'; return null;
}
function demoKeys(tpl = S.tpl) { const m = DEMO_MAP[tpl] || {}; return Object.keys(m).filter(k => TPL[tpl].f.includes(k) && !S[k]); }
function usingDemo() { return demoKeys().some(k => { const i = demoImg(DEMO_MAP[S.tpl][k]); return !!i; }); }
let EXPORT_PLAIN = false;
function paint(c, x, opts = {}) {
  const [W, H] = SIZES[opts.size || S.size]; c.width = W; c.height = H;
  x.clearRect(0, 0, W, H); x.fillStyle = '#111'; x.fillRect(0, 0, W, H);
  const swapped = [];
  if (!opts.noDemo) for (const k of demoKeys()) { const i = demoImg(DEMO_MAP[S.tpl][k]); if (i) { S[k] = i; swapped.push(k); } }
  const savedZ = [S.zoom, S.ox, S.oy]; if (swapped.includes('photo')) { S.zoom = 1; S.ox = 0; S.oy = 0; }
  EXPORT_PLAIN = !!opts.noDemo; PREVIEW = c === cv;
  const sz = opts.size || S.size; const sp = !opts.mini && sponActive() && (PREVIEW || sponFilled()) ? SPON_H[sz] : 0; const Hc = H - sp;
  try { x.save(); if (sp) { x.beginPath(); x.rect(0, 0, W, Hc); x.clip(); }
    const info = DRAW[S.tpl](x, W, Hc) || {};
    if (!opts.mini) { drawQR(x, W, Hc, info.qr || 'tr', info.light); drawCredit(x, W, Hc, info.light); }
    x.restore(); if (sp) drawSponsor(x, W, Hc, sp); }
  finally { swapped.forEach(k => { S[k] = null; }); [S.zoom, S.ox, S.oy] = savedZ; EXPORT_PLAIN = false; PREVIEW = false; }
  if (c === cv) { const tag = $('#demoTag'); if (tag) { tag.hidden = !swapped.length; tag.textContent = t('demoTag'); } }
}
function render() {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => { paint(cv, ctx); const [W, H] = SIZES[S.size]; $('#stage').style.aspectRatio = `${W}/${H}`; });
}

/* ================= undo ================= */
const hist = []; let histT = 0;
function snap() { return JSON.stringify({ text: S.text, tpl: S.tpl, accent: S.accent, font: S.font, size: S.size, ts: S.ts, hi: S.hi, dim: S.dim, zoom: S.zoom, ox: S.ox, oy: S.oy, aud: S.aud }); }
function remember() { clearTimeout(histT); histT = setTimeout(() => { const s = snap(); if (hist[hist.length - 1] !== s) { hist.push(s); if (hist.length > 60) hist.shift(); } }, 500); }
function undo() { if (hist.length < 2) return; hist.pop(); Object.assign(S, JSON.parse(hist[hist.length - 1])); build(); }

/* ================= images ================= */
function loadImg(file, cb, maxSide = 2400) {
  if (!file) return;
  if (!/^image\/(png|jpe?g|webp|gif|bmp|avif|svg\+xml)$/.test(file.type || '')) { toast(t('badImg')); return; }
  if (file.size > CFG.maxUploadMB * 1048576) { toast(t('tooBig')(CFG.maxUploadMB)); return; }
  const url = URL.createObjectURL(file); const img = new Image();
  img.onerror = () => { URL.revokeObjectURL(url); toast(t('badImg')); };
  img.onload = () => {
    let out = img;
    if (!img.width || !img.height) { toast(t('badImg')); return; }
    if (Math.max(img.width, img.height) > maxSide) { const s = maxSide / Math.max(img.width, img.height); const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); out = c; out.src = c.toDataURL('image/jpeg', .9); }
    else { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; c.getContext('2d').drawImage(img, 0, 0); out = c; out.src = c.toDataURL(file.type === 'image/png' || file.type === 'image/svg+xml' ? 'image/png' : 'image/jpeg', .92); }
    URL.revokeObjectURL(url); cb(out);
  };
  img.src = url;
}
function dataImg(src) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; }); }
function vibrant(img) {
  const c = document.createElement('canvas'); c.width = 48; c.height = 48; const x = c.getContext('2d'); x.drawImage(img, 0, 0, 48, 48);
  const d = x.getImageData(0, 0, 48, 48).data; let best = null, score = -1;
  for (let i = 0; i < d.length; i += 4) { const r = d[i], g = d[i + 1], b = d[i + 2]; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); const sat = mx ? (mx - mn) / mx : 0; const v = mx / 255; const sc = sat * (1 - Math.abs(v - .7)); if (sc > score) { score = sc; best = [r, g, b]; } }
  if (!best || score < .15) return null;
  return '#' + best.map(v => v.toString(16).padStart(2, '0')).join('');
}

/* ================= UI ================= */
function fileField(key, label) {
  const inp = el('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/gif,image/svg+xml', class: 'vh', id: 'f_' + key });
  const thumb = el('span', { class: 'thumb' });
  const set = img => { S[key] = img; if (key === 'photo') { S.zoom = 1; S.ox = S.oy = 0; const z = $('#zoom'); if (z) z.value = 1; } thumb.style.backgroundImage = img ? `url(${img.src})` : ''; box.classList.toggle('has', !!img); render(); };
  const rm = el('button', { class: 'ghost sm', type: 'button', onclick: e => { e.preventDefault(); set(null); } }, t('remove'));
  const box = el('label', { class: 'drop', for: 'f_' + key }, [thumb, el('span', { class: 'dz' }, [el('b', {}, t('choose')), el('small', {}, t('dropHint'))]), rm]);
  inp.addEventListener('change', () => { loadImg(inp.files[0], set); inp.value = ''; });
  box.addEventListener('dragover', e => { e.preventDefault(); box.classList.add('over'); });
  box.addEventListener('dragleave', () => box.classList.remove('over'));
  box.addEventListener('drop', e => { e.preventDefault(); box.classList.remove('over'); loadImg(e.dataTransfer.files[0], set); });
  if (S[key]) { thumb.style.backgroundImage = `url(${S[key].src})`; box.classList.add('has'); }
  return el('div', { class: 'field' }, [el('span', { class: 'lab' }, label), inp, box]);
}
function sponFile(key, label) {
  const id = 'f_sp_' + key; const inp = el('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/gif,image/svg+xml', class: 'vh', id });
  const thumb = el('span', { class: 'thumb' });
  const set = img => { S.spon[key] = img; thumb.style.backgroundImage = img ? `url(${img.src})` : ''; box.classList.toggle('has', !!img); saveSpon(); render(); };
  const rm = el('button', { class: 'ghost sm', type: 'button', onclick: e => { e.preventDefault(); set(null); } }, t('remove'));
  const box = el('label', { class: 'drop', for: id }, [thumb, el('span', { class: 'dz' }, [el('b', {}, t('choose')), el('small', {}, t('dropHint'))]), rm]);
  inp.addEventListener('change', () => { loadImg(inp.files[0], set, 2000); inp.value = ''; });
  box.addEventListener('dragover', e => { e.preventDefault(); box.classList.add('over'); });
  box.addEventListener('dragleave', () => box.classList.remove('over'));
  box.addEventListener('drop', e => { e.preventDefault(); box.classList.remove('over'); loadImg(e.dataTransfer.files[0], set, 2000); });
  if (S.spon[key]) { thumb.style.backgroundImage = `url(${S.spon[key].src || ''})`; box.classList.add('has'); }
  return el('div', { class: 'field' }, [el('span', { class: 'lab' }, label), inp, box]);
}
function textField(key, label, multi, hint) {
  const id = 'tx_' + key; const inp = el(multi ? 'textarea' : 'input', { id, rows: multi ? 3 : null, maxlength: multi ? 600 : 160 });
  inp.value = val(key);
  inp.addEventListener('input', () => { S.text[key] = inp.value; render(); remember(); });
  return el('div', { class: 'field' }, [el('label', { class: 'lab', for: id }, label), inp, hint ? el('small', { class: 'hint' }, hint) : null]);
}
function chips(list, cur, on) { return el('div', { class: 'chips', role: 'group' }, list.map(([id, label]) => el('button', { type: 'button', class: 'chip' + (id === cur ? ' on' : ''), 'aria-pressed': id === cur ? 'true' : 'false', onclick: () => on(id) }, label))); }
const stepNo = n => S.lang === 'bn' ? toBn(n) : String(n);
const card = (n, title, kids) => el('section', { class: 'card' }, [el('h3', {}, [el('i', {}, stepNo(n)), title]), ...kids]);

function build() {
  document.documentElement.lang = S.lang;
  $('#tagline').textContent = t('tagline'); $('#heroSub').textContent = t('heroSub');
  $('#privacy').textContent = t('privacy');
  const cs = $('#consent'); if (cs) cs.replaceChildren(t('consentA'), el('a', { href: 'terms.html' }, t('consentL')), t('consentB')); $('#made').textContent = t('made');
  $('#appname').replaceChildren(S.lang === 'bn' ? 'ফটোকার্ড ' : 'PhotoCard ', el('b', {}, S.lang === 'bn' ? 'স্টুডিও' : 'Studio'));
  document.querySelectorAll('.lang button').forEach(b => { b.classList.toggle('on', b.dataset.l === S.lang); b.setAttribute('aria-pressed', b.dataset.l === S.lang); });
  document.querySelectorAll('[data-t]').forEach(n => { n.textContent = t(n.dataset.t); });
  const thb = $('#theme'); if (thb) thb.textContent = document.documentElement.getAttribute('data-theme') === 'light' ? '☾ ' + t('toDark') : '☀ ' + t('toLight');
  const P = $('#panel'); P.replaceChildren();
  // 1 audience
  P.append(card(1, t('who'), [chips(AUD.map(a => [a.id, a[S.lang]]), S.aud, id => { S.aud = id; const a = AUD.find(x => x.id === id); if (!a.t.includes(S.tpl)) setTpl(a.t[0]); track('select_audience', { audience: id }); build(); remember(); })]));
  // 2 templates
  const a = AUD.find(x => x.id === S.aud);
  const gal = el('div', { class: 'gal' }, a.t.map(id => { const c = el('button', { type: 'button', class: 'tp' + (id === S.tpl ? ' on' : ''), 'aria-pressed': id === S.tpl ? 'true' : 'false', onclick: () => { setTpl(id); track('select_template', { template: id }); build(); remember(); } }); const mini = document.createElement('canvas'); mini.dataset.id = id; c.append(mini, el('span', {}, TPL[id][S.lang])); queueMini(mini, id); return c; }));
  P.append(card(2, t('style'), [gal]));
  // 3 content
  const f = TPL[S.tpl].f; const kids = [];
  if (f.includes('import') && CFG.fetchApi) {
    const ui = el('input', { id: 'importUrl', type: 'url', inputmode: 'url', placeholder: 'https://', maxlength: 600 });
    const btn = el('button', { type: 'button', class: 'ghost', onclick: () => importFromUrl(ui.value, btn) }, t('importBtn'));
    kids.push(el('div', { class: 'field' }, [el('label', { class: 'lab', for: 'importUrl' }, t('importUrl')), el('div', { class: 'inrow' }, [ui, btn])]));
  }
  if (f.includes('photo')) {
    kids.push(fileField('photo', t('photo')));
    const zoomI = el('input', { type: 'range', id: 'zoom', min: 1, max: 3, step: .01, value: S.zoom, 'aria-label': t('zoom') }); zoomI.addEventListener('input', () => { S.zoom = +zoomI.value; render(); remember(); });
    kids.push(el('div', { class: 'field row' }, [el('label', { class: 'lab', for: 'zoom' }, t('zoom')), zoomI]), el('small', { class: 'hint' }, t('dragHint')));
  }
  if (f.includes('photo2')) kids.push(fileField('photo2', t('photo2')));
  if (f.includes('photo3')) kids.push(fileField('photo3', t('photo3')));
  if (f.includes('kicker')) kids.push(textField('kicker', t('kicker')));
  if (f.includes('headline')) kids.push(textField('headline', t('headline'), true, t('headlineHint')));
  if (f.includes('body')) kids.push(textField('body', t('body'), true, t('headlineHint')));
  if (f.includes('bodyList')) kids.push(textField('bodyList', t('body'), true, t('bodyList')));
  if (f.includes('badge')) kids.push(textField('badge', t('badge'), true));
  if (f.includes('avatar')) kids.push(fileField('avatar', t('avatar')));
  if (f.includes('name')) kids.push(textField('name', t('name')));
  if (f.includes('role')) kids.push(textField('role', t('role')));
  if (f.includes('source')) kids.push(textField('source', t('source')));
  if (f.includes('footer')) kids.push(textField('footer', t('footer')));
  if (f.includes('date')) { const d = el('input', { id: 'tx_date', maxlength: 60 }); d.value = S.date; d.addEventListener('input', () => { S.date = d.value; render(); }); kids.push(el('div', { class: 'field' }, [el('label', { class: 'lab', for: 'tx_date' }, t('date')), d])); }
  if (f.includes('verify')) kids.push(textField('verify', t('verify'), false, t('verifyHint')));
  kids.push(el('div', { class: 'btnrow' }, [el('button', { type: 'button', class: 'ghost', onclick: () => { S.text = { ...SAMPLE[S.lang][S.tpl] }; build(); remember(); } }, t('reset')), el('button', { type: 'button', class: 'ghost', onclick: undo }, t('undo'))]));
  P.append(card(3, t('content'), kids));
  // 4 brand
  const brands = store.get('brands') || [];
  const bn = el('input', { id: 'brandName', maxlength: 60 }); bn.value = S.brand; bn.addEventListener('input', () => { S.brand = bn.value; render(); });
  const msg = el('small', { class: 'hint ok', role: 'status' });
  const brandKids = [];
  if (brands.length) brandKids.push(el('div', { class: 'field' }, [el('span', { class: 'lab' }, t('myBrands')), chips([...brands.map(b => [b.id, b.name || '—']), ['__new', t('newBrand')]], S.brandId, id => { if (id === '__new') { S.brandId = null; S.brand = ''; S.logo = null; build(); return; } applyBrand(brands.find(b => b.id === id)); })]));
  brandKids.push(el('div', { class: 'field' }, [el('label', { class: 'lab', for: 'brandName' }, t('brand')), bn]), fileField('logo', t('logo')), el('small', { class: 'hint' }, t('logoWarn')),
    el('div', { class: 'btnrow' }, [el('button', { type: 'button', class: 'ghost', onclick: () => { const ok = saveBrand(); msg.textContent = ok ? t('brandSaved') : ''; if (ok) { track('save_brand'); build(); } } }, t('saveBrand')),
      el('button', { type: 'button', class: 'ghost', onclick: () => copyTeamLink() }, t('teamLink')),
      S.brandId ? el('button', { type: 'button', class: 'ghost', onclick: () => { deleteBrand(S.brandId); } }, t('clearBrand')) : null]), el('small', { class: 'hint' }, t('teamHint')), msg);
  P.append(card(4, t('brandT'), brandKids));
  // 5 sponsor strip
  if (S.tpl !== 'frame') {
    const sp = S.spon; const sk = [];
    const stog = el('input', { type: 'checkbox' }); stog.checked = sp.on; stog.addEventListener('change', () => { sp.on = stog.checked; saveSpon(); track('sponsor_toggle', { on: sp.on ? 1 : 0 }); build(); });
    sk.push(el('label', { class: 'tog' }, [stog, el('span', {}, t('sponOn'))]), el('small', { class: 'hint', style: 'display:block;margin:6px 0 10px' }, t('sponHint')));
    if (sp.on) {
      if (!SPON_H[S.size]) sk.push(el('small', { class: 'hint', style: 'display:block;margin:0 0 10px;color:var(--or)' }, t('sponNoL')));
      sk.push(el('div', { style: 'margin-bottom:14px' }, [chips([['img', t('sponImg')], ['make', t('sponMake')]], sp.mode, m => { sp.mode = m; saveSpon(); build(); })]));
      if (sp.mode === 'img') {
        sk.push(sponFile('img', t('sponFile')), el('small', { class: 'hint' }, t('sponSize')(`${SIZES[S.size][0]} × ${SPON_H[S.size] || SPON_H.p}`)));
      } else {
        sk.push(sponFile('logo', t('sponLogo')));
        for (const [k, lab, ph] of [['name', t('sponName'), S.lang === 'bn' ? 'যেমন: এবিসি ব্যাংক' : 'e.g. ABC Bank'], ['line', t('sponLine'), S.lang === 'bn' ? 'যেমন: আকর্ষণীয় মুনাফায় সঞ্চয় স্কিম' : 'e.g. Savings scheme with great returns'], ['hot', t('sponHot'), S.lang === 'bn' ? 'যেমন: হটলাইন ১৬২৫৫' : 'e.g. Hotline 16255']]) {
          const id = 'sp_' + k, i = el('input', { id, maxlength: 80, placeholder: ph }); i.value = sp[k]; i.addEventListener('input', () => { sp[k] = i.value; render(); clearTimeout(sp._t); sp._t = setTimeout(saveSpon, 400); });
          sk.push(el('div', { class: 'field' }, [el('label', { class: 'lab', for: id }, lab), i]));
        }
      }
      const tg = el('input', { type: 'checkbox' }); tg.checked = sp.tag; tg.addEventListener('change', () => { sp.tag = tg.checked; saveSpon(); render(); });
      sk.push(el('label', { class: 'tog', style: 'margin-top:8px' }, [tg, el('span', {}, t('sponTag'))]), el('small', { class: 'hint', style: 'display:block;margin-top:6px' }, t('sponWarn')));
    }
    P.append(card(5, t('sponT'), sk));
  }
  // 5 look
  const acc = el('div', { class: 'sw' }, ACCENTS.map(c => el('button', { type: 'button', class: 'dot' + (c === S.accent ? ' on' : ''), style: `background:${c}`, 'aria-label': c, onclick: () => { S.accent = c; build(); remember(); } })));
  const pick = el('input', { type: 'color', value: S.accent, 'aria-label': t('accent') }); pick.addEventListener('input', () => { S.accent = pick.value; render(); remember(); }); acc.append(pick);
  if (S.photo) acc.append(el('button', { type: 'button', class: 'ghost sm', onclick: () => { const c = vibrant(S.photo); if (c) { S.accent = c; build(); remember(); } } }, t('fromPhoto')));
  const HIS = [[null, t('hiSame')], ['#ffd400', ''], ['#ffd166', ''], ['#e11d48', ''], ['#22c55e', ''], ['#38bdf8', '']];
  const hiRow = el('div', { class: 'sw' }, HIS.map(([c, lab]) => el('button', { type: 'button', class: (c ? 'dot' : 'chip') + (S.hi === c ? ' on' : ''), style: c ? `background:${c}` : null, 'aria-label': c || lab, onclick: () => { S.hi = c; build(); remember(); } }, lab || null)));
  const dimI = el('input', { type: 'range', id: 'dim', min: 0, max: 70, step: 1, value: S.dim }); dimI.addEventListener('input', () => { S.dim = +dimI.value; render(); remember(); });
  const tsI = el('input', { type: 'range', id: 'tscale', min: .75, max: 1.3, step: .01, value: S.ts }); tsI.addEventListener('input', () => { S.ts = +tsI.value; render(); remember(); });
  const tog = (label, checked, on, hint) => { const i = el('input', { type: 'checkbox' }); i.checked = checked; i.addEventListener('change', () => on(i.checked)); return el('label', { class: 'tog' }, [i, el('span', {}, [label, hint ? el('small', { class: 'hint' }, ' · ' + hint) : null])]); };
  const forced = TPL[S.tpl].size;
  P.append(card(S.tpl !== 'frame' ? 6 : 5, t('look'), [
    el('div', { class: 'field' }, [el('span', { class: 'lab' }, t('accent')), acc]),
    el('div', { class: 'field' }, [el('span', { class: 'lab' }, t('hiColor')), hiRow]),
    TPL[S.tpl].f.includes('photo') ? el('div', { class: 'field row' }, [el('label', { class: 'lab', for: 'dim' }, t('dim')), dimI]) : null,
    TPL[S.tpl].f.includes('photo') ? el('small', { class: 'hint', style: 'margin:-8px 0 12px;display:block' }, t('dimHint')) : null,
    el('div', { class: 'field' }, [el('span', { class: 'lab' }, t('font')), chips(Object.keys(FONTS).map(k => [k, t('fonts')[k]]), S.font, k => { S.font = k; build(); remember(); })]),
    el('div', { class: 'field row' }, [el('label', { class: 'lab', for: 'tscale' }, t('tscale')), tsI]),
    forced ? null : el('div', { class: 'field' }, [el('span', { class: 'lab' }, t('size')), chips(Object.keys(SIZES).map(k => [k, t('sizes')[k]]), S.size, k => { S.size = k; build(); remember(); })]),
    S.lang === 'bn' ? tog(t('digits'), S.bnDigits, v => { S.bnDigits = v; S.date = todayStr(); build(); }) : null,
    tog(t('credit'), S.credit, v => { S.credit = v; store.set('credit', v); render(); }, t('creditHint')),
  ]));
  render();
}
function setTpl(id) { S.tpl = id; const keep = { verify: S.text.verify }; S.text = { ...SAMPLE[S.lang][id] }; if (keep.verify && NEWS_T.includes(id)) S.text.verify = keep.verify; if (TPL[id].size) S.size = TPL[id].size; else if (S.size === 's' && SIZES.p && !TPL[id].size && S._prevForced) { S.size = 'p'; } S._prevForced = !!TPL[id].size; }

/* mini previews */
let miniQ = [], miniBusy = false;
function queueMini(c, id) { miniQ.push([c, id]); if (!miniBusy) { miniBusy = true; requestAnimationFrame(drainMini); } }
function drainMini() {
  const save = { tpl: S.tpl, text: S.text, size: S.size, credit: S.credit };
  const tmp = document.createElement('canvas'); const x = tmp.getContext('2d');
  for (const [c, id] of miniQ) { S.tpl = id; S.text = { ...SAMPLE[S.lang][id] }; S.size = TPL[id].size || 'p'; paint(tmp, x, { mini: true }); const [W, H] = SIZES[S.size]; c.width = 216; c.height = Math.round(216 * H / W); c.getContext('2d').drawImage(tmp, 0, 0, c.width, c.height); }
  Object.assign(S, save); miniQ = []; miniBusy = false;
}

/* drag & wheel */
function initDrag() {
  const st = $('#stage'); let d = null;
  st.addEventListener('click', () => { if (!S.photo && TPL[S.tpl].f.includes('photo')) { const i = $('#f_photo'); if (i) i.click(); } });
  st.addEventListener('pointerdown', e => { if (!S.photo) return; d = { x: e.clientX, y: e.clientY, ox: S.ox, oy: S.oy }; st.setPointerCapture(e.pointerId); st.classList.add('drag'); });
  st.addEventListener('pointermove', e => { if (!d) return; const r = st.getBoundingClientRect(); S.ox = Math.max(-1, Math.min(1, d.ox - (e.clientX - d.x) / r.width * 3.2 / S.zoom)); S.oy = Math.max(-1, Math.min(1, d.oy - (e.clientY - d.y) / r.height * 3.2 / S.zoom)); render(); });
  const end = () => { if (d) remember(); d = null; st.classList.remove('drag'); };
  st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
  st.addEventListener('wheel', e => { if (!S.photo) return; e.preventDefault(); S.zoom = Math.max(1, Math.min(3, S.zoom - e.deltaY * .0015)); render(); const z = $('#zoom'); if (z) z.value = S.zoom; }, { passive: false });
}

/* ================= brands ================= */
function logoData() { if (!S.logo) return null; const c = document.createElement('canvas'); const s = Math.min(1, 420 / Math.max(S.logo.width, S.logo.height)); c.width = Math.round(S.logo.width * s); c.height = Math.round(S.logo.height * s); c.getContext('2d').drawImage(S.logo, 0, 0, c.width, c.height); return c.toDataURL('image/png'); }
function saveBrand() {
  const brands = store.get('brands') || []; const id = S.brandId || ('b' + Date.now().toString(36));
  const rec = { id, name: S.brand.slice(0, 60), logo: logoData(), accent: S.accent, font: S.font };
  const i = brands.findIndex(b => b.id === id); if (i >= 0) brands[i] = rec; else brands.push(rec);
  if (brands.length > 8) brands.shift();
  const ok = store.set('brands', brands); if (ok) { S.brandId = id; store.set('activeBrand', id); } return ok;
}
async function applyBrand(b) {
  if (!b) return; S.brandId = b.id; S.brand = b.name || ''; S.accent = /^#[0-9a-f]{6}$/i.test(b.accent) ? b.accent : S.accent; S.font = FONTS[b.font] ? b.font : S.font; S.logo = null;
  if (b.logo && /^data:image\/png;base64,/.test(b.logo)) { try { S.logo = await dataImg(b.logo); } catch (e) {} }
  store.set('activeBrand', b.id); build();
}
function deleteBrand(id) { const brands = (store.get('brands') || []).filter(b => b.id !== id); store.set('brands', brands); S.brandId = null; S.brand = ''; S.logo = null; build(); }
function copyTeamLink() {
  const payload = { n: S.brand.slice(0, 60), c: S.accent, f: S.font };
  const enc = btoa(unescape(encodeURIComponent(JSON.stringify(payload)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const url = location.origin + location.pathname + '?brand=' + enc + '&for=' + S.aud;
  navigator.clipboard.writeText(url).then(() => toast(t('copied')), () => { window.prompt && window.prompt('', url); });
  track('copy_team_link');
}
function readTeamLink(q) {
  const raw = q.get('brand'); if (!raw || raw.length > 400) return false;
  try { const j = JSON.parse(decodeURIComponent(escape(atob(raw.replace(/-/g, '+').replace(/_/g, '/'))))); if (typeof j.n === 'string') S.brand = j.n.slice(0, 60); if (/^#[0-9a-f]{6}$/i.test(j.c)) S.accent = j.c; if (FONTS[j.f]) S.font = j.f; return true; } catch (e) { return false; }
}

/* ================= news link import (server) ================= */
async function importFromUrl(raw, btn) {
  const url = safeUrl((raw || '').trim()); if (!url) { toast(t('importFail')); return; }
  const old = btn.textContent; btn.textContent = t('importing'); btn.disabled = true;
  try {
    const r = await fetch(CFG.fetchApi + '?url=' + encodeURIComponent(url), { headers: { 'X-Requested-With': 'photocard' } });
    if (r.status === 429) { toast(t('rateLimited')); track('import_url', { ok: 0, status: 429 }); return; }
    if (!r.ok) throw new Error('http ' + r.status);
    const j = await r.json(); if (!j || j.ok !== true) throw new Error('bad');
    if (j.title) S.text.headline = String(j.title).slice(0, 300);
    if (j.site) S.text.source = (S.lang === 'bn' ? 'সূত্র: ' : 'Source: ') + String(j.site).slice(0, 80);
    S.text.verify = url;
    if (j.image && /^data:image\/(jpeg|png|webp);base64,/.test(j.image)) { try { S.photo = await dataImg(j.image); S.zoom = 1; S.ox = S.oy = 0; } catch (e) {} }
    track('import_url', { ok: 1 }); toast(t('importOk')); build(); remember();
  } catch (e) { track('import_url', { ok: 0 }); toast(t('importFail')); }
  finally { btn.textContent = old; btn.disabled = false; }
}

/* ================= export, share, counter ================= */
function fileName(ext) { const s = plain(val('headline') || val('name') || 'photocard').replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 40) || 'photocard'; return `photocard-${s}.${ext}`; }
async function blob(type, noDemo) { try { if (document.fonts) await document.fonts.ready; } catch (e) {}
  if (noDemo) { const c = document.createElement('canvas'); paint(c, c.getContext('2d'), { noDemo: true }); return new Promise(r => c.toBlob(r, type, .93)); }
  paint(cv, ctx); return new Promise(r => cv.toBlob(r, type, .93)); }
/* If a sample photo is still on the card, ask before exporting. Resolves 'own' | 'plain' | null */
function demoGuard() {
  if (!usingDemo()) return Promise.resolve('ok');
  return new Promise(res => {
    const close = v => { box.remove(); res(v); };
    const pick = () => { close(null); const k = demoKeys()[0]; const i = $('#f_' + k); if (i) { i.scrollIntoView({ block: 'center' }); i.click(); } };
    const box = el('div', { class: 'guide', role: 'dialog', 'aria-modal': 'true' }, [el('div', { class: 'gcard mcard' }, [
      el('h4', {}, t('demoQ')), el('p', {}, t('demoP')),
      el('div', { class: 'mrow' }, [el('button', { type: 'button', class: 'btn pri', onclick: pick }, t('demoOwn')), el('button', { type: 'button', class: 'btn sec', onclick: () => close('plain') }, t('demoPlain'))]),
      el('div', { class: 'btnrow' }, [el('button', { type: 'button', class: 'ghost', onclick: () => close(null) }, t('mOk'))])])]);
    document.body.append(box); box.querySelector('.btn').focus(); track('demo_guard');
  });
}
async function download(type = 'image/png', pre) {
  const g = pre || await demoGuard(); if (!g) return;
  const b = await blob(type, g === 'plain'); const a = el('a', { href: URL.createObjectURL(b), download: fileName(type === 'image/png' ? 'png' : 'jpg') });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  track('download_card', { template: S.tpl, format: type, lang: S.lang, size: S.size }); bump();
  if (!showModal._done) { showModal._done = 1; setTimeout(() => showModal(b), 500); } else toast(t('mTitle'));
}
const VDAY = ['victory', 'victory71', 'victoryOffer', 'vCorporate', 'vMemorial', 'vPortrait', 'vPaddy', 'v55'];
function readyCaption() { return [caption(), '#PhotoCardStudio #ফটোকার্ড' + (VDAY.includes(S.tpl) || S.aud === 'vday' ? ' #VictoryDay #বিজয়দিবস #১৬ডিসেম্বর' : ''), 'ফ্রি ফটোকার্ড বানান: ' + CFG.siteUrl].filter(Boolean).join('\n\n'); }
let lastCount = 0;
function showModal(b) {
  const close = () => { box.remove(); document.removeEventListener('keydown', esc); };
  const esc = e => { if (e.key === 'Escape') close(); };
  const wa = 'https://wa.me/8801674669610?text=' + encodeURIComponent(t('waMsg'));
  const shareBtn = el('button', { type: 'button', class: 'btn pri', onclick: async () => {
    const file = new File([b], fileName('png'), { type: b.type || 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], text: readyCaption() }); track('share_card', { template: S.tpl, method: 'modal' }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    const w = window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(CFG.siteUrl), '_blank', 'noopener'); if (w) w.opener = null; track('share_card', { template: S.tpl, method: 'modal_fb' });
  } }, t('mShare'));
  const box = el('div', { class: 'guide', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'mT', onclick: e => { if (e.target === box) close(); } }, [el('div', { class: 'gcard mcard' }, [
    el('div', { class: 'mok' }, '✓'), el('h4', { id: 'mT' }, t('mTitle')),
    lastCount >= 50 ? el('p', {}, t('mCount')(lastCount.toLocaleString(S.lang === 'bn' ? 'bn-BD' : 'en-US'))) : null,
    el('div', { class: 'mrow' }, [shareBtn, el('button', { type: 'button', class: 'btn sec', onclick: () => navigator.clipboard.writeText(readyCaption()).then(() => { toast(t('copied')); track('copy_caption', { where: 'modal' }); }, () => {}) }, t('mCap'))]),
    el('a', { class: 'ghost mwa', href: 'https://wa.me/?text=' + encodeURIComponent(readyCaption()), target: '_blank', rel: 'noopener' }, t('mWa')),
    el('div', { class: 'mcta' }, [el('b', {}, t('mCtaT')), el('span', {}, t('mCtaP')), el('a', { href: wa, target: '_blank', rel: 'noopener', class: 'ghost', onclick: () => track('b2b_cta_clicked') }, t('mCtaB'))]),
    el('div', { class: 'btnrow' }, [el('button', { type: 'button', class: 'ghost', onclick: close }, t('mOk'))]),
  ])]);
  document.addEventListener('keydown', esc); document.body.append(box); shareBtn.focus();
}
function caption() { return [plain(val('headline')) || plain(val('body')), plain(val('source')), safeUrl(val('verify')), S.brand].filter(Boolean).join('\n\n'); }
async function share() {
  const g = await demoGuard(); if (!g) return;
  const b = await blob('image/png', g === 'plain'); const file = new File([b], fileName('png'), { type: 'image/png' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], text: caption() }); track('share_card', { template: S.tpl, method: 'native' }); bump(); return; } catch (e) { if (e.name === 'AbortError') return; } }
  await download('image/png', g); toast(t('fbHint')); track('share_card', { template: S.tpl, method: 'fallback' });
  setTimeout(() => { const w = window.open('https://www.facebook.com/', '_blank', 'noopener'); if (w) w.opener = null; }, 900);
}
let bumped = 0;
function bump() { if (!CFG.counterApi || Date.now() - bumped < 8000) return; bumped = Date.now(); fetch(CFG.counterApi, { method: 'POST', headers: { 'X-Requested-With': 'photocard' } }).then(r => r.ok ? r.json() : null).then(j => j && showCount(j.count)).catch(() => {}); }
function showCount(n) { n = +n; lastCount = n || lastCount; if (!n || n < 50) return; const s = n.toLocaleString(S.lang === 'bn' ? 'bn-BD' : 'en-US'); $('#counter').textContent = t('counter')(s); $('#counter').hidden = false; }
function loadCount() { if (!CFG.counterApi) return; fetch(CFG.counterApi, { headers: { 'X-Requested-With': 'photocard' } }).then(r => r.ok ? r.json() : null).then(j => j && showCount(j.count)).catch(() => {}); }

/* ================= ads (image + link only, no third-party scripts) ================= */
async function loadAds() {
  let cfg = null;
  try { const r = await fetch(CFG.adsUrl, { cache: 'no-cache' }); if (r.ok) cfg = await r.json(); } catch (e) {}
  for (const slot of ['top', 'bottom']) {
    const host = $('#ad-' + slot); if (!host) continue;
    const now = Date.now(); const list = ((cfg && cfg[slot]) || []).filter(a => a && (!a.start || Date.parse(a.start) <= now) && (!a.end || Date.parse(a.end) >= now));
    const ad = list.length ? list[Math.floor(Math.random() * list.length)] : (cfg && cfg.house && cfg.house[slot]);
    if (!ad) { host.hidden = true; continue; }
    const href = safeUrl(ad.url); const img = (ad.img || '').trim();
    if (!href || !/^(ads\/|https:\/\/)[^"'<>\s]+\.(png|jpe?g|webp|gif|svg)$/i.test(img)) { host.hidden = true; continue; }
    const a = el('a', { href, target: '_blank', rel: 'sponsored noopener noreferrer', class: 'adlink', onclick: () => track('ad_click', { slot, id: ad.id || href }) }, [
      el('picture', {}, [ad.imgMobile && /^(ads\/|https:\/\/)/.test(ad.imgMobile) ? el('source', { media: '(max-width: 720px)', srcset: ad.imgMobile }) : null, el('img', { src: img, alt: String(ad.alt || t('ad')).slice(0, 120), loading: 'lazy', decoding: 'async' })])]);
    host.replaceChildren(el('span', { class: 'adtag' }, t('ad')), a); host.hidden = false;
    track('ad_view', { slot, id: ad.id || href });
  }
}

/* ================= first-run guide ================= */
function guide(force) {
  if (!force && store.get('guided')) return;
  const steps = ['g1', 'g2', 'g3']; let i = 0;
  const box = el('div', { class: 'guide', role: 'dialog', 'aria-modal': 'true' });
  const draw = () => {
    const [h, p] = t(steps[i]);
    box.replaceChildren(el('div', { class: 'gcard' }, [el('div', { class: 'gstep' }, steps.map((_, j) => el('i', { class: j === i ? 'on' : '' }))), el('h4', {}, h), el('p', {}, p),
      el('div', { class: 'btnrow' }, [el('button', { type: 'button', class: 'ghost', onclick: close }, t('skip')), el('button', { type: 'button', class: 'btn pri', onclick: () => { if (++i >= steps.length) close(); else draw(); } }, i === steps.length - 1 ? t('done') : t('next'))])]));
    const b = box.querySelector('.btn'); if (b) b.focus();
  };
  const close = () => { box.remove(); store.set('guided', 1); };
  box.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.body.append(box); draw();
}

/* ================= boot ================= */
function init() {
  const q = new URLSearchParams(location.search);
  const l = store.get('lang'); if (l === 'bn' || l === 'en') S.lang = l;
  if (q.get('lang') === 'en' || q.get('lang') === 'bn') S.lang = q.get('lang');
  const cr = store.get('credit'); if (cr === true) S.credit = true;
  loadSpon().then(() => { if (S.spon.on || S.spon.img || S.spon.logo) build(); });
  const presets = { vday: ['vday', 'vCorporate'], victory71: ['vday', 'victory71'], victoryoffer: ['vday', 'victoryOffer'], victory: ['vday', 'victory'], year: ['me', 'year'], frame: ['me', 'frame'], news: ['news', 'breaking'], biz: ['biz', 'offer'], quote: ['pro', 'quote'], condolence: ['occ', 'condolence'], greeting: ['occ', 'greeting'] };
  const now = new Date(); if (!q.get('for') && now.getMonth() === 11 && now.getDate() <= 17) { S.aud = 'vday'; S.tpl = 'vCorporate'; }
  const fr = (q.get('for') || '').toLowerCase(); if (fr && presets[fr]) { S.aud = presets[fr][0]; S.tpl = presets[fr][1]; } else if (fr && AUD.find(a => a.id === fr)) { S.aud = fr; S.tpl = AUD.find(a => a.id === fr).t[0]; }
  const tq = q.get('t'); if (tq && TPL[tq] && AUD.find(a => a.id === S.aud).t.includes(tq)) S.tpl = tq;
  if (TPL[S.tpl].size) S.size = TPL[S.tpl].size;
  S.text = { ...SAMPLE[S.lang][S.tpl] }; S.date = todayStr();
  const team = readTeamLink(q);
  if (!team) { const brands = store.get('brands') || []; const act = store.get('activeBrand'); const b = brands.find(x => x.id === act) || brands[0]; if (b) applyBrand(b); }
  $('#stage').append(cv); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Preview');
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => { S.lang = b.dataset.l; store.set('lang', S.lang); S.text = { ...SAMPLE[S.lang][S.tpl], verify: S.text.verify }; S.date = todayStr(); build(); }));
  $('#dl').addEventListener('click', () => download('image/png'));
  $('#jpg').addEventListener('click', () => download('image/jpeg'));
  $('#share').addEventListener('click', share);
  $('#cap').addEventListener('click', () => { navigator.clipboard.writeText(caption()).then(() => toast(t('copied')), () => {}); });
  $('#tool').addEventListener('click', async () => { const url = CFG.siteUrl; track('share_tool'); if (navigator.share) { try { await navigator.share({ url, title: 'PhotoCard Studio' }); return; } catch (e) { if (e.name === 'AbortError') return; } } const w = window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url), '_blank', 'noopener'); if (w) w.opener = null; });
  $('#help').addEventListener('click', () => guide(true));
  const th = $('#theme'); const setTh = v => { document.documentElement.setAttribute('data-theme', v); store.set('theme', v); };
  th.addEventListener('click', () => { const v = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light'; setTh(v); build(); track('theme_toggle', { theme: v }); });
  document.addEventListener('paste', e => { const it = [...((e.clipboardData && e.clipboardData.items) || [])].find(i => i.type.startsWith('image/')); if (it) loadImg(it.getAsFile(), img => { S.photo = img; S.zoom = 1; S.ox = S.oy = 0; build(); }); });
  document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) { e.preventDefault(); undo(); } });
  $('#demoTag').addEventListener('click', () => { const k = demoKeys()[0] || 'photo'; const i = $('#f_' + k); if (i) i.click(); });
  initDrag(); build(); remember();
  if (team) toast(t('teamLoaded'));
  const fonts = ['Hind Siliguri', 'Noto Serif Bengali', 'Anek Bangla', 'Poppins', 'Playfair Display', 'Montserrat'];
  if (document.fonts) Promise.all([...fonts.flatMap(f => [500, 700, 800].map(w => document.fonts.load(`${w} 40px '${f}'`, 'অআকখ Aa'))), document.fonts.load("400 40px 'Abu Sayed'", 'বিজয়'), document.fonts.load("400 40px 'Tiro Bangla'", 'বিজয়')]).catch(() => {}).then(() => build());
  loadAds(); loadCount(); setTimeout(() => guide(false), 700);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
window.RMPC = { S, render, build, DRAW, SIZES, SAMPLE, TPL, cv, paint };
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
