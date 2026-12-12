# أحمد عوض — مــا سعى (Ahmed Awad — Ma Sa'a)

الموقع الشخصي لأحمد عوض، مبني باستخدام **Astro 5** و**Tailwind CSS v4** و**Pagefind** للبحث الفوري، ومنشور على GitHub Pages عبر الرابط: https://ahmedawadm.github.io/Ahmed_Awad/

## التشغيل والبناء محلياً

```powershell
# تثبيت الحزم
npm install

# تشغيل خادم التطوير
npm run dev

# بناء الموقع + توليد فهرس البحث الفوري (Pagefind)
npm run build

# معاينة النسخة النهائية
npm run preview
```

## وضع «قريباً الانطلاق» وكيفية إطلاق الموقع الكامل لاحقاً

الموقع مضبوط حالياً على وضع **«قريباً الانطلاق»** (`launchingSoon: true`)، وملفات المقالات والتطبيقات (`src/content/**/*.md` و`public/images/apps/`) محفوظة على جهازك محلياً فقط ولا تُرفع إلى GitHub أثناء التعديل.

عندما تكون جاهزاً لإطلاق الموقع الكامل بالمقالات والتطبيقات:
1. افتح `src/config/site.ts` وغيّر `launchingSoon: true` إلى `launchingSoon: false`.
2. افتح `.gitignore` واحذف السطرين `src/content/**/*.md` و`public/images/apps/`.
3. نفّذ `git add .` ثم `git commit -m "Launch full site"` ثم `git push` — وسيتم النشر تلقائياً عبر GitHub Actions.

## تخصيص الإعدادات والمحتوى

- **الإعدادات والروابط والتعليقات والنشرة:** كلها في ملف واحد `src/config/site.ts`.
- **إضافة مقال جديد (عربي):** أضف ملف `.md` داخل `src/content/articles/`.
- **إضافة تطبيق جديد (عربي + إنجليزي + سياسة خصوصية):** أضف ملف `.md` داخل `src/content/apps/`.
