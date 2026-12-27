/* ============================================================
   Noor — Données Sunnah
   Source : 40 Hadith An-Nawawi & Riyad as-Salihin (authentiques)
   Textes en arabe (original) + traduction française.
   ============================================================ */

const HADITH_CATEGORIES = [
  { id: 'iman',     fr: 'Foi',        ar: 'الإيمان',      icon: '🌟' },
  { id: 'ibadah',   fr: 'Adoration',  ar: 'العبادة',     icon: '🕌' },
  { id: 'akhlaq',   fr: 'Caractère',  ar: 'الأخلاق',     icon: '💎' },
  { id: 'ilm',      fr: 'Science',    ar: 'العلم',       icon: '📚' },
  { id: 'social',   fr: 'Social',     ar: 'المعاملات',   icon: '🤝' },
];

const HADITHS = [
  {
    cat: 'iman',
    ar: 'إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى، فمن كانت هجرته إلى الله ورسوله فهجرته إلى الله ورسوله، ومن كانت هجرته لدنيا يصيبها أو امرأة ينكحها فهجرته إلى ما هاجر إليه',
    fr: 'Les actions ne valent que par les intentions, et chacun n\'obtient que ce qu\'il a eu l\'intention de faire. Ainsi, celui dont l\'émigration est vers Allah et Son Messager, son émigration est vers Allah et Son Messager ; et celui dont l\'émigration est vers un bien de ce monde qu\'il veut acquérir ou vers une femme qu\'il veut épouser, son émigration est vers ce vers quoi il a émigré.',
    src: 'Bukhari & Muslim (An-Nawawi n°1)'
  },
  {
    cat: 'iman',
    ar: 'الإسلام أن تشهد أن لا إله إلا الله وأن محمدا رسول الله، وتقيم الصلاة، وتؤتي الزكاة، وتصوم رمضان، وتحج البيت إن استطعت إليه سبيلا. قال: صدقت. قال: فأخبرني عن الإيمان؟ قال: أن تؤمن بالله وملائكته وكتبه ورسله واليوم الآخر وتؤمن بالقدر خيره وشره. قال: صدقت. قال: فأخبرني عن الإحسان؟ قال: أن تعبد الله كأنك تراه، فإن لم تكن تراه فإنه يراك',
    fr: 'L\'islam consiste à témoigner qu\'il n\'y a de divinité qu\'Allah et que Muhammad est le Messager d\'Allah, à accomplir la prière, à donner la zakat, à jeûner le Ramadan et à faire le pèlerinage de la Maison si tu en as les moyens. […] La foi consiste à croire en Allah, en Ses anges, en Ses Livres, en Ses messagers, au Jour dernier et à croire au destin, son bien comme son mal. […] L\'excellence (ihsan) consiste à adorer Allah comme si tu Le voyais ; et si tu ne Le vois pas, Lui te voit.',
    src: 'Bukhari & Muslim (An-Nawawi n°2)'
  },
  {
    cat: 'social',
    ar: 'لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه',
    fr: 'Aucun de vous n\'est croyant tant qu\'il n\'aime pas pour son frère ce qu\'il aime pour lui-même.',
    src: 'Bukhari & Muslim (An-Nawawi n°13)'
  },
  {
    cat: 'akhlaq',
    ar: 'المؤمن القوي خير وأحب إلى الله من المؤمن الضعيف، وفي كل خير. احرص على ما ينفعك، واستعن بالله ولا تعجز، وإن أصابك شيء فلا تقل: لو أني فعلت كان كذا، ولكن قل: قدر الله وما شاء فعل، فإن لو تفتح عمل الشيطان',
    fr: 'Le croyant fort est meilleur et plus aimé d\'Allah que le croyant faible, bien qu\'il y ait du bien dans les deux. Cherche ce qui t\'est profitable, aide-toi d\'Allah et ne faiblis pas. Si quelque chose t\'arrive, ne dis pas : « Si j\'avais fait cela, il en serait ainsi », mais dis : « Allah a prédestiné et Il a fait ce qu\'Il a voulu », car « si » ouvre l\'œuvre de Satan.',
    src: 'Muslim (An-Nawawi n°32)'
  },
  {
    cat: 'akhlaq',
    ar: 'الحلال بين والحرام بين، وبينهما أمور مشتبهات لا يعلمهن كثير من الناس، فمن اتقى الشبهات فقد استبرأ لدينه وعرضه، ومن وقع في الشبهات وقع في الحرام، كالراعي يرعى حول الحمى يوشك أن يرتع فيه',
    fr: 'Le licite est clair et l\'illicite est clair, et entre eux il y a des choses ambiguës que peu de gens connaissent. Quiconque se garde des ambiguïtés préserve sa religion et son honneur ; quiconque s\'adonne aux ambiguïtés s\'adonne à l\'illicite, tel le berger qui fait paître son troupeau près d\'un enclos réservé et qui risque d\'y entrer.',
    src: 'Bukhari & Muslim (An-Nawawi n°14)'
  },
  {
    cat: 'akhlaq',
    ar: 'الدين النصيحة. قيل: لمن يا رسول الله؟ قال: لله ولكتابه ولرسوله ولأئمة المسلمين وعامتهم',
    fr: 'La religion est le sincère conseil. On demanda : « Pour qui, ô Messager d\'Allah ? » Il répondit : « Envers Allah, Son Livre, Son Messager, les dirigeants des musulmans et leur communauté. »',
    src: 'Muslim (An-Nawawi n°7)'
  },
  {
    cat: 'akhlaq',
    ar: 'من كان يؤمن بالله واليوم الآخر فليقل خيرا أو ليصمت',
    fr: 'Que celui qui croit en Allah et au Jour dernier dise du bien ou qu\'il se taise.',
    src: 'Bukhari & Muslim (An-Nawawi n°18)'
  },
  {
    cat: 'akhlaq',
    ar: 'من حسن إسلام المرء تركه ما لا يعنيه',
    fr: 'Faire partie du bon islam d\'un homme est de laisser ce qui ne le regarde pas.',
    src: 'At-Tirmidhi (An-Nawawi n°12)'
  },
  {
    cat: 'akhlaq',
    ar: 'دع ما يريبك إلى ما لا يريبك',
    fr: 'Abandonne ce qui te fait douter pour ce qui ne te fait pas douter.',
    src: 'At-Tirmidhi (An-Nawawi n°15)'
  },
  {
    cat: 'akhlaq',
    ar: 'لا ضرر ولا ضرار',
    fr: 'Il n\'y a ni préjudice ni représailles.',
    src: 'Ibn Majah (An-Nawawi n°35)'
  },
  {
    cat: 'akhlaq',
    ar: 'تبسمك في وجه أخيك لك صدقة',
    fr: 'Ton sourire au visage de ton frère est une aumône pour toi.',
    src: 'At-Tirmidhi (An-Nawawi n°17)'
  },
  {
    cat: 'akhlaq',
    ar: 'ما نقصت صدقة من مال، وما زاد الله عبدا بعفو إلا عزا',
    fr: 'L\'aumône ne diminue en rien la richesse, et Allah n\'augmente un serviteur par le pardon qu\'en gloire.',
    src: 'Muslim (An-Nawawi n°36)'
  },
  {
    cat: 'akhlaq',
    ar: 'إن الدنيا ملعونة ملعون ما فيها إلا ذكر الله وما والاه، وعالما أو متعلما',
    fr: 'Ce bas-monde est maudit et ce qu\'il contient est maudit, excepté le rappel d\'Allah, ce qui s\'y rattache, le savant et celui qui apprend.',
    src: 'At-Tirmidhi (An-Nawawi n°29)'
  },
  {
    cat: 'ibadah',
    ar: 'إن الله جميل يحب الجمال',
    fr: 'Allah est Beau et Il aime la beauté.',
    src: 'Muslim (An-Nawawi n°33)'
  },
  {
    cat: 'ibadah',
    ar: 'أحب الأعمال إلى الله أدومها وإن قل',
    fr: 'Les actes les plus aimés d\'Allah sont les plus constants, même s\'ils sont peu nombreux.',
    src: 'Bukhari & Muslim (An-Nawawi n°31)'
  },
  {
    cat: 'ibadah',
    ar: 'أفضل الذكر لا إله إلا الله، وأفضل الدعاء الحمد لله',
    fr: 'La meilleure des paroles de rappel est « Il n\'y a de divinité qu\'Allah », et la meilleure des invocations est « Louange à Allah ».',
    src: 'An-Nassai (An-Nawawi n°24)'
  },
  {
    cat: 'ilm',
    ar: 'من سلك طريقا يلتمس فيه علما سهل الله له به طريقا إلى الجنة',
    fr: 'Celui qui emprunte un chemin pour y chercher la science, Allah lui facilite par là même un chemin vers le Paradis.',
    src: 'Muslim (An-Nawawi n°16)'
  },
  {
    cat: 'social',
    ar: 'حق المسلم على المسلم ست: إذا لقيته فسلم عليه، وإذا دعاك فأجب، وإذا استنصحك فانصحه، وإذا عطس فحمد الله فشمته، وإذا مرض فعده، وإذا مات فاتبعه',
    fr: 'Le musulman a six droits sur son frère musulman : quand tu le rencontres, salue-le ; s\'il t\'invite, réponds ; s\'il te demande conseil, conseille-le ; s\'il éternue et loue Allah, souhaite-lui miséricorde ; s\'il tombe malade, rends-lui visite ; s\'il meurt, suis son cortège.',
    src: 'Muslim (An-Nawawi n°26)'
  },
];
