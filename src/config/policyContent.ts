import type { LegalPageKey } from "@/config/legalPages";
import type { Language } from "@/i18n/routing";

export type PolicyDocument = {
  intro: string;
  sections: readonly { heading: string; body: string }[];
};

export const policyContent: Record<Language, Partial<Record<LegalPageKey, PolicyDocument>>> = {
  en: {
    privacyPolicy: {
      intro: "This policy explains how Al Yarmouk International Hotel handles your personal information when you use its services.",
      sections: [
        { heading: "Information we collect", body: "When you book or check in, we may collect your name, contact details and passport or ID information. We may collect card details when you pay. You may also share preferences and interests voluntarily." },
        { heading: "How we use your information", body: "We use this information for reservations, payments, guest services and communications about bookings and offers. We may also use it to understand how our services are used and improve them." },
        { heading: "Sharing and protecting information", body: "We may share information with providers that support services such as payment processing and customer support, or with authorities when legally required. We do not share your information for third-party marketing without your permission. We use physical, digital and administrative safeguards to protect information and respond to security incidents." },
        { heading: "Your choices and policy updates", body: "Contact the hotel to request access, correction or deletion, object to certain uses such as marketing, or request a restriction where applicable. We communicate significant changes on the website or by email. Use of the hotel’s services indicates consent to the practices described in this policy." },
      ],
    },
    cookiePolicy: {
      intro: "Cookies are small text files stored on your device by the website or third parties. They may expire at the end of your visit or stay on your device for longer.",
      sections: [
        { heading: "Types of cookies", body: "Essential cookies support navigation, secure features and reservations. Performance cookies help measure visits, navigation and errors. Functional cookies remember choices such as language, currency and room type. Marketing cookies help tailor ads based on browsing across sites, limit how often ads appear and measure campaigns." },
        { heading: "Third-party cookies", body: "The hotel’s published policy lists Google Analytics, Google Ads and Facebook Pixel as third-party services that may set cookies. Their respective websites explain how they handle this data." },
        { heading: "Managing cookies", body: "You can manage, block or delete cookies in your browser settings. Some website features may be limited if you block cookies. Use of the hotel website indicates consent to the use of cookies as described in this policy." },
        { heading: "Updates and questions", body: "We post notice of significant changes on the website. Contact the hotel if you have questions about this policy." },
      ],
    },
  },
  ar: {
    privacyPolicy: {
      intro: "توضح هذه السياسة كيفية تعامل فندق اليرموك العالمي مع معلوماتكم الشخصية عند استخدام خدماته.",
      sections: [
        { heading: "المعلومات التي نجمعها", body: "قد نجمع اسمكم وبيانات الاتصال ومعلومات جواز السفر أو الهوية عند الحجز أو تسجيل الوصول، وبيانات البطاقة عند الدفع. يمكنكم أيضاً مشاركة تفضيلاتكم واهتماماتكم طوعاً." },
        { heading: "كيف نستخدم معلوماتكم", body: "نستخدم هذه المعلومات لإدارة الحجوزات والمدفوعات وتقديم خدمات الضيوف والتواصل بشأن الحجوزات والعروض. وقد نستخدمها لتحليل استخدام خدماتنا وتحسينها." },
        { heading: "مشاركة المعلومات وحمايتها", body: "قد نشارك المعلومات مع مزوّدي خدمات مثل معالجة المدفوعات ودعم العملاء، أو مع الجهات المختصة عند وجود التزام قانوني. لا نشارك معلوماتكم مع أطراف أخرى لأغراضها التسويقية دون موافقتكم. ونستخدم تدابير حماية مادية ورقمية وإدارية لحماية المعلومات والاستجابة للحوادث الأمنية." },
        { heading: "حقوقكم وتحديثات السياسة", body: "يمكنكم التواصل مع الفندق لطلب الاطلاع على معلوماتكم أو تصحيحها أو حذفها، أو الاعتراض على بعض الاستخدامات كالتسويق، أو طلب تقييد المعالجة حيث ينطبق ذلك. نعلن التغييرات الجوهرية على الموقع أو عبر البريد الإلكتروني. ويُعد استخدام خدمات الفندق موافقة على الممارسات الموضحة في هذه السياسة." },
      ],
    },
    cookiePolicy: {
      intro: "ملفات تعريف الارتباط ملفات نصية صغيرة يحفظها الموقع أو أطراف أخرى على جهازكم. قد تنتهي عند انتهاء الزيارة أو تبقى على الجهاز لفترة أطول.",
      sections: [
        { heading: "أنواع ملفات تعريف الارتباط", body: "تدعم الملفات الأساسية التنقل والوظائف الآمنة والحجز. وتساعد ملفات الأداء في قياس الزيارات والتنقل والأخطاء. وتتذكر الملفات الوظيفية اختياراتكم كاللغة والعملة ونوع الغرفة. وتساعد ملفات التسويق في تخصيص الإعلانات بناءً على التصفح بين المواقع، والحد من تكرارها وقياس نتائج الحملات." },
        { heading: "ملفات الأطراف الأخرى", body: "تذكر سياسة الفندق المنشورة Google Analytics وGoogle Ads وFacebook Pixel ضمن الخدمات الخارجية التي قد تستخدم ملفات تعريف الارتباط. وتوضح مواقع هذه الخدمات كيفية التعامل مع هذه البيانات." },
        { heading: "إدارة ملفات تعريف الارتباط", body: "يمكنكم إدارة هذه الملفات أو حظرها أو حذفها من إعدادات المتصفح. وقد يحدّ الحظر من بعض وظائف الموقع. ويُعد استخدام موقع الفندق موافقة على استخدام ملفات تعريف الارتباط كما هو موضح في هذه السياسة." },
        { heading: "التحديثات والاستفسارات", body: "ننشر إشعاراً بالتغييرات الجوهرية على الموقع. يمكنكم التواصل مع الفندق للاستفسار عن هذه السياسة." },
      ],
    },
  },
  ku: {
    privacyPolicy: {
      intro: "ئەم سیاسەتە ڕوون دەکاتەوە کە هۆتێلی نێودەوڵەتی یەرمووک چۆن مامەڵە لەگەڵ زانیارییە کەسییەکانتان دەکات کاتێک خزمەتگوزارییەکانی بەکار دەهێنن.",
      sections: [
        { heading: "زانیارییەکان کە کۆیان دەکەینەوە", body: "لە کاتی حجزکردن یان تۆمارکردنی هاتنتان، لەوانەیە ناو، زانیاریی پەیوەندی و زانیاریی پاسپۆرت یان ناسنامەتان وەربگرین. لە کاتی پارەدانیش لەوانەیە زانیاریی کارت وەربگرین. دەتوانن بە خواستی خۆتان حەز و پەسەندەکانتان لەگەڵمان هاوبەش بکەن." },
        { heading: "چۆنیەتی بەکارهێنانی زانیارییەکان", body: "بۆ بەڕێوەبردنی حجز و پارەدان، پێشکەشکردنی خزمەتگوزاری و پەیوەندیکردن دەربارەی حجز و ئۆفەرەکان، ئەم زانیارییانە بەکار دەهێنین. هەروەها لەوانەیە بۆ تێگەیشتن لە چۆنیەتی بەکارهێنانی خزمەتگوزارییەکان و باشترکردنیان بەکاریان بهێنین." },
        { heading: "هاوبەشکردن و پاراستنی زانیاری", body: "لەوانەیە زانیارییەکان لەگەڵ دابینکەرانی خزمەتگوزاریی وەک پارەدان و پشتیوانیی کڕیاران، یان لەگەڵ دەسەڵاتدارانی پەیوەندیدار ئەگەر یاسا داوای بکات، هاوبەش بکەین. بەبێ ڕەزامەندیی ئێوە زانیارییەکانتان بۆ بازاڕکردنی لایەنی سێیەم هاوبەش ناکەین. بۆ پاراستنی زانیاری و وەڵامدانەوە بە ڕووداوە ئەمنییەکان، ڕێوشوێنی فیزیکی، دیجیتاڵی و کارگێڕی بەکار دەهێنین." },
        { heading: "مافەکانتان و نوێکردنەوەی سیاسەت", body: "بۆ داواکردنی دەستگەیشتن، ڕاستکردنەوە یان سڕینەوەی زانیاری، ناڕەزایی لە هەندێک بەکارهێنان وەک بازاڕکردن، یان سنووردارکردنی پرۆسەکردن لە حاڵەتە پەیوەندیدارەکاندا، پەیوەندی بە هۆتێلەوە بکەن. گۆڕانکارییە گرنگەکان لە ماڵپەڕ یان بە ئیمەیڵ ڕادەگەیەنین. بەکارهێنانی خزمەتگوزارییەکانی هۆتێل بە مانای ڕەزامەندییە بەو ڕێکارانەی لەم سیاسەتەدا باس کراون." },
      ],
    },
    cookiePolicy: {
      intro: "کوکییەکان فایلە دەقییە بچووکەکانن کە ماڵپەڕ یان لایەنی سێیەم لەسەر ئامێرەکەتان هەڵیان دەگرێت. لەوانەیە لە کۆتایی سەردانەکەتان بەسەر بچن یان ماوەیەکی زیاتر بمێننەوە.",
      sections: [
        { heading: "جۆرەکانی کوکی", body: "کوکییە پێویستەکان پشتگیریی گەڕان، کارکردە پارێزراوەکان و حجزکردن دەکەن. کوکییەکانی کارایی بۆ پێوانەکردنی سەردان، گەڕان و هەڵەکان بەکار دێن. کوکییە کارکردییەکان هەڵبژاردەکانتان وەک زمان، دراو و جۆری ژوور لە بیر دەگرن. کوکییەکانی بازاڕکردن بۆ گونجاندنی ڕیکلام لەگەڵ گەڕانتان لە ماڵپەڕە جیاوازەکان، سنووردارکردنی دووبارەبوونەوەی ڕیکلام و پێوانەکردنی کەمپینەکان بەکار دێن." },
        { heading: "کوکییەکانی لایەنی سێیەم", body: "سیاسەتی بڵاوکراوەی هۆتێل Google Analytics و Google Ads و Facebook Pixel وەک خزمەتگوزاریی دەرەکی ناو دەبات کە لەوانەیە کوکی بەکار بهێنن. ماڵپەڕی هەر خزمەتگوزارییەک چۆنیەتی مامەڵەکردن لەگەڵ ئەم زانیارییانە ڕوون دەکاتەوە." },
        { heading: "بەڕێوەبردنی کوکییەکان", body: "لە ڕێکخستنەکانی وێبگەڕەکەتان دەتوانن کوکییەکان بەڕێوە ببەن، بلۆکیان بکەن یان بیان سڕنەوە. بلۆککردنیان لەوانەیە هەندێک کارکردی ماڵپەڕ سنووردار بکات. بەکارهێنانی ماڵپەڕی هۆتێل بە مانای ڕەزامەندییە بە بەکارهێنانی کوکی بەپێی ئەم سیاسەتە." },
        { heading: "نوێکردنەوە و پرسیارەکان", body: "ئاگاداریی گۆڕانکارییە گرنگەکان لە ماڵپەڕ بڵاو دەکەینەوە. ئەگەر پرسیارتان دەربارەی ئەم سیاسەتە هەیە، پەیوەندی بە هۆتێلەوە بکەن." },
      ],
    },
  },
};
