export type Locale = 'ar' | 'en';

export const ui = {
  ar: {
    dir: 'rtl' as const,
    htmlLang: 'ar',
    nav: {
      home: 'الرئيسية',
      apps: 'التطبيقات',
      articles: 'المقالات',
      about: 'عني',
      search: 'بحث',
      searchShortcut: 'ابحث في المقالات والتطبيقات...',
      langSwitch: 'EN',
      langSwitchLabel: 'التبديل إلى الإنجليزية',
      themeLight: 'الوضع النهاري',
      themeDark: 'الوضع الليلي',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
    },
    home: {
      eyebrow: 'مساحة شخصية · مــا سعى',
      exploreApps: 'تصفّح التطبيقات',
      readArticles: 'اقرأ المقالات',
      featuredAppsTitle: 'تطبيقاتي ومشاريعي',
      featuredAppsSubtitle: 'تطبيقات عملية خفيفة جاهزة للاستخدام المباشر أو التحميل',
      viewAllApps: 'عرض كل التطبيقات',
      latestArticlesTitle: 'أحدث المقالات',
      latestArticlesSubtitle: 'خواطر وتجارب وملاحظات مكتوبة بلغة هادئة',
      viewAllArticles: 'عرض كل المقالات',
      aboutTeaserTitle: 'عن أحمد عوض و«مــا سعى»',
      aboutTeaserText:
        'هذا الموقع هو منزلي الرقمي الشخصي؛ أجمع فيه ما أصنعه من تطبيقات، وما أكتبه من مقالات، وما يشغلني من اهتمامات، ليكون مرجعاً هادئاً للأصدقاء والمعارف وكل من يمر من هنا.',
      aboutTeaserLink: 'تعرّف على اهتماماتي وتواصل معي',
    },
    apps: {
      pageTitle: 'التطبيقات',
      pageDescription: 'مجموعة التطبيقات والأدوات التي أطورها للويب (PWA) والأندرويد (APK) وصفحات GitHub.',
      allFilter: 'الكل',
      filterApk: 'أندرويد APK',
      filterPwa: 'ويب PWA',
      filterGithub: 'GitHub',
      filterPlay: 'Google Play',
      quickSummary: 'ملخص سريع',
      keyFeatures: 'أبرز المميزات',
      downloadAndOpen: 'التحميل والتشغيل المباشر',
      downloadApk: 'تحميل APK للأندرويد',
      openPwa: 'افتح التطبيق (PWA)',
      viewGithub: 'المشروع على GitHub',
      googlePlay: 'على Google Play',
      googlePlaySoon: 'قريباً على Google Play',
      version: 'الإصدار',
      updated: 'آخر تحديث',
      offlineReady: 'يعمل بدون إنترنت',
      installGuide: 'طريقة التثبيت والاستخدام',
      screenshots: 'لمحة من التطبيق',
      detailsLink: 'التفاصيل والتحميل',
      privacyPolicy: 'سياسة الخصوصية',
      privacyTitlePrefix: 'سياسة الخصوصية —',
      backToApp: 'العودة إلى صفحة التطبيق',
      backToApps: 'العودة إلى كل التطبيقات',
      noAppsMatch: 'لا توجد تطبيقات تطابق هذا التصنيف حالياً.',
    },
    articles: {
      pageTitle: 'المقالات',
      pageDescription: 'مقالات وتجارب وخواطر شخصية مكتوبة بالعربية الهادئة.',
      allTags: 'كل المواضيع',
      readingTime: 'دقائق قراءة',
      readingTimeOne: 'دقيقة قراءة',
      publishedOn: 'نُشر في',
      updatedOn: 'حُدّث في',
      tocTitle: 'محتويات المقال',
      shareTitle: 'شارك المقال',
      shareWhatsapp: 'واتساب',
      shareX: 'منصة X',
      copyLink: 'نسخ الرابط',
      copied: 'تم النسخ',
      commentsTitle: 'التعليقات',
      commentsSubtitle: 'يسعدني قراءة رأيك أو ملاحظتك — لا يلزم تسجيل حساب، يكفي كتابة اسمك وتعليقك.',
      commentsSetupNotice:
        'قسم التعليقات جاهز عبر Cusdis — أضف معرّف الموقع (appId) في ملف src/config/site.ts لتفعيل ظهور التعليقات الحية مباشرة.',
      prevArticle: 'المقال السابق',
      nextArticle: 'المقال التالي',
      backToArticles: 'العودة إلى المقالات',
      arabicOnlyNotice: '',
      readMore: 'اقرأ المقال',
    },
    about: {
      pageTitle: 'عني واهتماماتي',
      pageDescription: 'نبذة عن أحمد عوض، معنى شعار «مــا سعى»، أبرز الاهتمامات، وروابط التواصل.',
      storyTitle: 'حكاية «مــا سعى»',
      storyParagraphs: [
        'أهلاً بك في مساحتي الشخصية. أنا أحمد عوض، جمعت هنا كل ما أعمل عليه من تطبيقات ومشاريع ومقالات في مكان واحد هادئ ومنظم، ليكون قريباً من الأصدقاء والمعارف ولكل من يشاركونني نفس الاهتمامات.',
        'اخترت شعار «مــا سعى» استلهاماً من قوله تعالى: ﴿وَأَن لَّيْسَ لِلإِنسَانِ إِلَّا مَا سَعَىٰ﴾؛ تذكيراً دائماً بأن الأثر الحقيقي يبدأ بخطوة صادقة، وسعيٍ هادئٍ مستمر، وأن كل عمل نافع مهما بدا بسيطاً يترك أثراً طيباً.',
        'أحب بناء التطبيقات البسيطة التي تخدم الناس فعلاً وتعمل بسلاسة دون تعقيد، وأستمتع بتدوين التجارب والخواطر بلغة عربية صافية وهادئة.',
      ],
      interestsTitle: 'اهتماماتي',
      interestsSubtitle: 'المجالات التي أقضي فيها وقتي وأحب مشاركتها',
      contactTitle: 'تواصل معي',
      contactSubtitle: 'يسعدني دائماً التواصل مع الأصدقاء والمعارف، أو تلقي أي اقتراح لتطوير التطبيقات.',
    },
    newsletter: {
      title: 'النشرة البريدية الهادئة',
      description: 'رسالة خفيفة حين يصدر مقال جديد أو تطبيق جديد — بلا إزعاج ولا رسائل متكررة.',
      placeholder: 'بريدك الإلكتروني...',
      submit: 'اشترك',
      rssLabel: 'أو تابع عبر خلاصة RSS',
      successMessage: 'شكراً لاهتمامك! يمكنك المتابعة الآن عبر خلاصة RSS، وعند ربط خدمة النشرة في site.ts سيعمل الاشتراك البريدي مباشرة.',
    },
    search: {
      title: 'ابحث في الموقع',
      placeholder: 'اكتب كلمة للبحث في المقالات والتطبيقات...',
      hint: 'تلميح: استخدم Ctrl+K لفتح البحث من أي صفحة',
      devFallback: 'فهرس البحث الفوري (Pagefind) يتولّد تلقائياً عند بناء الموقع بـ npm run build. يمكنك تجربة البحث هنا بعد البناء أو عبر npm run preview.',
      empty: 'اكتب للبحث الفوري في العناوين والمحتوى...',
      noResults: 'لم نعثر على نتائج مطابقة لعبارة البحث.',
      close: 'إغلاق',
      badgeApp: 'تطبيق',
      badgeArticle: 'مقال',
    },
    footer: {
      rights: 'جميع الحقوق محفوظة',
      builtWith: 'صُنع بهدوء وإتقان',
      rss: 'خلاصة RSS',
    },
  },
  en: {
    dir: 'ltr' as const,
    htmlLang: 'en',
    nav: {
      home: 'Home',
      apps: 'Apps',
      articles: 'Articles',
      about: 'About',
      search: 'Search',
      searchShortcut: 'Search articles & apps...',
      langSwitch: 'عربي',
      langSwitchLabel: 'Switch to Arabic',
      themeLight: 'Light mode',
      themeDark: 'Dark mode',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    home: {
      eyebrow: "Personal Space · Ma Sa'a",
      exploreApps: 'Explore Apps',
      readArticles: 'Read Articles',
      featuredAppsTitle: 'Apps & Projects',
      featuredAppsSubtitle: 'Lightweight, practical apps ready to use online or install directly',
      viewAllApps: 'View all apps',
      latestArticlesTitle: 'Latest Articles',
      latestArticlesSubtitle: 'Calm personal writings and reflections (written in Arabic)',
      viewAllArticles: 'View all articles',
      aboutTeaserTitle: "About Ahmed Awad & Ma Sa'a",
      aboutTeaserText:
        'This is my personal home on the web—bringing together the apps I build, the articles I write, and the interests I love sharing with friends, peers, and anyone passing by.',
      aboutTeaserLink: 'Explore my interests & get in touch',
    },
    apps: {
      pageTitle: 'Apps',
      pageDescription: 'Practical apps and tools built for Android (APK), Web (PWA), and GitHub Pages.',
      allFilter: 'All',
      filterApk: 'Android APK',
      filterPwa: 'Web PWA',
      filterGithub: 'GitHub',
      filterPlay: 'Google Play',
      quickSummary: 'Quick Summary',
      keyFeatures: 'Key Features',
      downloadAndOpen: 'Download & Launch',
      downloadApk: 'Download Android APK',
      openPwa: 'Launch Web App (PWA)',
      viewGithub: 'View on GitHub',
      googlePlay: 'Get on Google Play',
      googlePlaySoon: 'Coming soon to Google Play',
      version: 'Version',
      updated: 'Last updated',
      offlineReady: 'Works 100% offline',
      installGuide: 'How to Install & Use',
      screenshots: 'App Preview',
      detailsLink: 'Details & Download',
      privacyPolicy: 'Privacy Policy',
      privacyTitlePrefix: 'Privacy Policy —',
      backToApp: 'Back to App Page',
      backToApps: 'Back to All Apps',
      noAppsMatch: 'No apps match this filter right now.',
    },
    articles: {
      pageTitle: 'Articles',
      pageDescription: 'Personal articles, lessons, and calm reflections—written in Arabic.',
      allTags: 'All Topics',
      readingTime: 'min read',
      readingTimeOne: 'min read',
      publishedOn: 'Published on',
      updatedOn: 'Updated on',
      tocTitle: 'Table of Contents',
      shareTitle: 'Share this article',
      shareWhatsapp: 'WhatsApp',
      shareX: 'X',
      copyLink: 'Copy link',
      copied: 'Copied!',
      commentsTitle: 'Comments',
      commentsSubtitle: 'Feel free to leave a comment with just your name—no account required.',
      commentsSetupNotice:
        'Cusdis comments are pre-wired—add your Cusdis appId in src/config/site.ts to activate live comments.',
      prevArticle: 'Previous Article',
      nextArticle: 'Next Article',
      backToArticles: 'Back to Articles',
      arabicOnlyNotice:
        'Articles on this site are written exclusively in Arabic. You can browse all posts below and read any article in its native Arabic layout.',
      readMore: 'Read article',
    },
    about: {
      pageTitle: 'About & Interests',
      pageDescription: "About Ahmed Awad, the meaning behind Ma Sa'a, personal interests, and contact links.",
      storyTitle: "The Story of Ma Sa'a",
      storyParagraphs: [
        "Welcome to my personal space. I'm Ahmed Awad—I built this site as a calm, organized home for my apps, writings, and interests so friends, colleagues, and curious visitors can explore everything in one place.",
        "The motto «Ma Sa'a» (مــا سعى) is inspired by the Quranic verse: \"And that there is not for man except that for which he strives\" (53:39). It's a quiet reminder that meaningful impact begins with sincere, steady effort.",
        'I enjoy crafting clean, practical applications that genuinely help people without clutter, alongside writing calm reflections in clear Arabic.',
      ],
      interestsTitle: 'My Interests',
      interestsSubtitle: 'Areas I spend time exploring and love sharing',
      contactTitle: 'Get in Touch',
      contactSubtitle: 'Always happy to hear from friends, peers, or anyone with feedback on my apps.',
    },
    newsletter: {
      title: 'Quiet Newsletter',
      description: 'An occasional note whenever a new article or app launches—calm, thoughtful, and spam-free.',
      placeholder: 'Your email address...',
      submit: 'Subscribe',
      rssLabel: 'Or follow via RSS feed',
      successMessage:
        'Thanks for your interest! You can follow immediately via RSS, and once you connect your provider URL in site.ts, email signups will submit directly.',
    },
    search: {
      title: 'Search the site',
      placeholder: 'Search articles and apps...',
      hint: 'Tip: Press Ctrl+K anytime to search',
      devFallback:
        'Instant search (Pagefind) is generated automatically on `npm run build`. Run a build and preview to test live full-text search.',
      empty: 'Start typing to search articles and apps...',
      noResults: 'No matching results found.',
      close: 'Close',
      badgeApp: 'App',
      badgeArticle: 'Article',
    },
    footer: {
      rights: 'All rights reserved',
      builtWith: 'Crafted calmly with purpose',
      rss: 'RSS Feed',
    },
  },
} as const;

export function getTranslations(locale: Locale) {
  return ui[locale];
}

const BASE_PREFIX = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

export function withBase(path: string): string {
  if (!path || /^(https?:)?\/\//.test(path) || path.startsWith('mailto:') || path.startsWith('tel:')) {
    return path;
  }
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (BASE_PREFIX && (clean === BASE_PREFIX || clean.startsWith(`${BASE_PREFIX}/`))) {
    return clean;
  }
  return `${BASE_PREFIX}${clean}` || '/';
}

export function stripBase(pathname: string): string {
  if (BASE_PREFIX && (pathname === BASE_PREFIX || pathname.startsWith(`${BASE_PREFIX}/`))) {
    return pathname.slice(BASE_PREFIX.length) || '/';
  }
  return pathname || '/';
}

export function getLocalizedPath(path: string, locale: Locale): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'ar') {
    return withBase(cleanPath);
  }
  return withBase(cleanPath === '/' ? '/en/' : `/en${cleanPath}`);
}

export function getAlternateLocalePath(currentPathname: string, currentLocale: Locale): string {
  const normalized = stripBase(currentPathname);
  // Articles are Arabic-only: switching from an individual Arabic article to EN leads to /en/articles
  if (currentLocale === 'ar') {
    if (normalized.startsWith('/articles/') && normalized !== '/articles/') {
      return withBase('/en/articles');
    }
    if (normalized === '/' || normalized === '') {
      return withBase('/en/');
    }
    return withBase(`/en${normalized.startsWith('/') ? normalized : `/${normalized}`}`);
  } else {
    const stripped = normalized.replace(/^\/en(?=\/|$)/, '') || '/';
    return withBase(stripped);
  }
}

export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function calculateReadingTime(content: string): number {
  const cleanText = content
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`[\]()\-]/g, ' ')
    .trim();
  const words = cleanText ? cleanText.split(/\s+/).length : 0;
  return Math.max(1, Math.ceil(words / 180));
}
