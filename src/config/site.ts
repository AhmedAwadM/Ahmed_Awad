export interface SocialLink {
  id: 'telegram' | 'linkedin' | 'whatsapp' | 'github';
  labelAr: string;
  labelEn: string;
  href: string;
  handleAr: string;
  handleEn: string;
}

export interface InterestItem {
  icon: 'compass' | 'code' | 'book' | 'mountain';
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
}

export const SITE = {
  /**
   * عند التفعيل (true) يعرض الموقع واجهة «قريباً الانطلاق» فقط بالشعار والصورة الافتتاحية وروابط التواصل
   * دون نشر المقالات أو التطبيقات. غيّره إلى false عند الجاهزية لإطلاق الموقع الكامل.
   */
  launchingSoon: true,
  nameAr: 'أحمد عوض',
  nameEn: 'Ahmed Awad',
  mottoAr: 'مــا سعى',
  mottoEn: "Ma Sa'a",
  verseAr: 'وَأَن لَّيْسَ لِلإِنسَانِ إِلَّا مَا سَعَىٰ',
  verseRefAr: 'سورة النجم — الآية ٣٩',
  verseEn: 'And that there is not for man except that for which he strives',
  verseRefEn: 'Surah An-Najm — 53:39',
  taglineAr:
    'مساحة شخصية هادئة أجمع فيها تطبيقاتي، مقالاتي، وما أتعلمه وأشاركه مع الأصدقاء والمعارف وكل مهتم.',
  taglineEn:
    'A calm personal space bringing together my apps, writings, and interests for friends, peers, and curious visitors.',
  heroImage: '/images/hero-masa3a.webp',
  defaultLocale: 'ar' as const,

  /**
   * روابط التواصل — حدّث الروابط التالية بروابط حساباتك الحقيقية في أي وقت.
   */
  social: [
    {
      id: 'telegram',
      labelAr: 'تيليجرام',
      labelEn: 'Telegram',
      href: 'https://t.me/AhmedM_Awad',
      handleAr: '@AhmedM_Awad — تواصل سريع عبر تيليجرام',
      handleEn: '@AhmedM_Awad — Quick chat on Telegram',
    },
    {
      id: 'linkedin',
      labelAr: 'لينكدإن',
      labelEn: 'LinkedIn',
      href: 'https://www.linkedin.com/in/ahmedmohawad/',
      handleAr: 'الملف المهني والخبرات (ahmedmohawad)',
      handleEn: 'Professional profile (ahmedmohawad)',
    },
    {
      id: 'whatsapp',
      labelAr: 'واتساب',
      labelEn: 'WhatsApp',
      href: 'https://wa.me/Ahmed_Huzien',
      handleAr: '@Ahmed_Huzien — مراسلة مباشرة عبر واتساب',
      handleEn: '@Ahmed_Huzien — Direct message on WhatsApp',
    },
    {
      id: 'github',
      labelAr: 'GitHub',
      labelEn: 'GitHub',
      href: 'https://github.com/AhmedAwadM',
      handleAr: 'المشاريع والتطبيقات المفتوحة (AhmedAwadM)',
      handleEn: 'Open projects & repositories (AhmedAwadM)',
    },
  ] satisfies SocialLink[],

  /**
   * إعدادات تعليقات Cusdis (مجانية، تدعم العربية والوضع الليلي، وتسمح لأي زائر بالتعليق باسمه فقط بعد موافقتك).
   * أنشئ حساباً مجانياً على https://cusdis.com وأضف App ID هنا لتفعيل التعليقات الحية فوراً.
   */
  cusdis: {
    host: 'https://cusdis.com',
    appId: '', // مثال: 'a1b2c3d4-xxxx-xxxx-xxxx-xxxxxxxxxxxx'
  },

  /**
   * إعدادات النشرة البريدية — يدعم أي خدمة مجانية مثل Buttondown أو Brevo أو Substack.
   * اترك actionUrl فارغاً لإظهار وضع التجهيز الهادئ مع رابط RSS الجاهز فوراً، أو أضف رابط نموذج الاشتراك.
   */
  newsletter: {
    actionUrl: '', // مثال لـ Buttondown: 'https://buttondown.com/api/emails/embed-subscribe/your-username'
    emailFieldName: 'email',
  },

  interests: [
    {
      icon: 'code',
      titleAr: 'بناء التطبيقات العملية',
      titleEn: 'Building Practical Apps',
      descriptionAr:
        'تصميم أدوات خفيفة تعمل بسلاسة ودون تعقيد — سواء كتطبيقات أندرويد أو تطبيقات ويب تعمل بدون إنترنت.',
      descriptionEn:
        'Crafting lightweight, reliable tools—both Android apps and offline-first web apps (PWAs) built for everyday usefulness.',
    },
    {
      icon: 'book',
      titleAr: 'الكتابة والتأمل',
      titleEn: 'Writing & Reflection',
      descriptionAr:
        'تدوين الأفكار، الدروس المستفادة، والخواطر الهادئة بلغة عربية بسيطة تبقى نافعة لمن يمر بها.',
      descriptionEn:
        'Documenting lessons learned, calm reflections, and useful notes in clear, approachable Arabic.',
    },
    {
      icon: 'compass',
      titleAr: 'تنظيم السعي والإنتاجية',
      titleEn: 'Mindful Productivity',
      descriptionAr:
        'البحث عن طرق واقعية وهادئة لاستثمار الوقت وبناء العادات النافعة خطوة بعد خطوة.',
      descriptionEn:
        'Exploring realistic, peaceful ways to manage time and cultivate meaningful daily habits step by step.',
    },
    {
      icon: 'mountain',
      titleAr: 'الطبيعة والسكينة',
      titleEn: 'Nature & Stillness',
      descriptionAr:
        'تأمل البحر والسماء والجبال والنجوم — حيث يتجدد الصفاء ويعود للمسير معناه.',
      descriptionEn:
        'Finding clarity in the sea, sky, mountains, and starlight—where pace slows down and perspective returns.',
    },
  ] satisfies InterestItem[],
};
