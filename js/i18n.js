/* ============================================================
   Noor — Internationalisation (FR / AR)
   ============================================================ */
const I18N = (() => {
  const dict = {
    fr: {
      home: 'Accueil', quran: 'Coran', sunnah: 'Sunnah', about: 'À propos',
      tagline: 'La lumière du Coran et de la Sunnah, à portée de main.',
      quote: 'وَقُلْ رَبِّ زِدْنِي عِلْمًا',
      startQuran: 'Lire le Coran', browseSunnah: 'Parcourir la Sunnah',
      feat1_t: 'Coran complet', feat1_d: 'Toutes les sourates en arabe avec traduction française et récitations audio.',
      feat2_t: 'Sunnah authentique', feat2_d: 'Hadiths sélectionnés (An-Nawawi, Riyad as-Salihin) en arabe et français.',
      feat3_t: 'Recherche', feat3_d: 'Trouvez instantanément un verset ou un hadith par mot-clé.',
      feat4_t: 'Compatible Pi', feat4_d: 'Connectez-vous avec Pi et soutenez le projet en π.',
      quranTitle: 'Le Coran', searchPlaceholder: 'Rechercher un mot dans le Coran…',
      surah: 'Sourate', verses: 'versets', mecque: 'La Mecque', medine: 'Médine',
      back: 'Retour', loading: 'Chargement…', noResult: 'Aucun résultat.',
      sunnahTitle: 'La Sunnah', categories: 'Catégories',
      aboutTitle: 'À propos de Noor',
      login: 'Se connecter (Pi)', logout: 'Déconnecté',
      donate: 'Soutenir le projet en π', donateTitle: 'Faire un don en Pi',
      donateMsg: 'Un don aide à héberger et améliorer Noor. Montant en π :',
      send: 'Envoyer', cancel: 'Annuler',
      connected: 'Connecté', searchResults: 'Résultats',
    },
    ar: {
      home: 'الرئيسية', quran: 'القرآن', sunnah: 'السنة', about: 'حول',
      tagline: 'نور القرآن والسنة في متناول يدك.',
      quote: 'وَقُلْ رَبِّ زِدْنِي عِلْمًا',
      startQuran: 'اقرأ القرآن', browseSunnah: 'تصفح السنة',
      feat1_t: 'القرآن الكامل', feat1_d: 'جميع السور بالعربية مع الترجمة الفرنسية والتلاوات الصوتية.',
      feat2_t: 'السنة الصحيحة', feat2_d: 'أحاديث مختارة (النووي، رياض الصالحين) بالعربية والفرنسية.',
      feat3_t: 'البحث', feat3_d: 'اعثر فورًا على آية أو حديث بكلمة مفتاحية.',
      feat4_t: 'متوافق مع باي', feat4_d: 'سجّل الدخول عبر باي وادعم المشروع بعملة π.',
      quranTitle: 'القرآن الكريم', searchPlaceholder: 'ابحث عن كلمة في القرآن…',
      surah: 'سورة', verses: 'آيات', mecque: 'مكة', medine: 'المدينة',
      back: 'رجوع', loading: 'جارٍ التحميل…', noResult: 'لا توجد نتائج.',
      sunnahTitle: 'السنة النبوية', categories: 'الفئات',
      aboutTitle: 'حول نور',
      login: 'تسجيل الدخول (Pi)', logout: 'تم تسجيل الخروج',
      donate: 'ادعم المشروع بـ π', donateTitle: 'تبرع بعملة باي',
      donateMsg: 'التبرع يساعد في استضافة وتطوير نور. المبلغ بعملة π :',
      send: 'إرسال', cancel: 'إلغاء',
      connected: 'متصل', searchResults: 'النتائج',
    },
  };

  let lang = 'fr';

  function get() { return lang; }
  function set(l) { lang = l; }
  function t(key) { return (dict[lang] && dict[lang][key]) || (dict.fr[key]) || key; }
  function apply() {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  return { get, set, t, apply };
})();
