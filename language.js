/* ATELIER BARBER - ENGLISH / ARABIC / FRENCH LANGUAGE SWITCHER */
(() => {
  const translations = {
    en: {
      headerLabel: "PREMIUM GROOMING", languageLabel: "Language", welcomeSubtitle: "A MODERN BARBERING EXPERIENCE",
      homeTitle: "ATELIER<br><span>BARBER</span>", homeSlogan: "STYLE. PRECISION. CONFIDENCE.", homeDescription: "Modern haircuts, clean fades and thoughtful grooming. Find the style that feels like you.",
      discoverButton: "DISCOVER YOUR STYLE", homeBottom: "YOUR STYLE • YOUR IDENTITY", brandShort: "ATELIER BARBER", footerSlogan: "STYLE. PRECISION. CONFIDENCE.",
      navHome: "HOME", navCollection: "COLLECTION", navMore: "MORE STYLES", navStyles: "STYLES", bookVisit: "BOOK AN APPOINTMENT",
      galleryKicker: "THE ATELIER BARBER STYLE EDIT", galleryTitle: "FIND YOUR<br><em>OWN LOOK.</em>", galleryIntro: "Fresh curls. Clean tapers. Creative details.<br>Choose the style that speaks for you.",
      exploreStyles: "EXPLORE THE STYLES", styleCollection: "STYLE COLLECTION", handpicked: "HANDPICKED INSPIRATION", collectionTitle: "THE CURL <em>COLLECTION</em>",
      collectionIntro: "Real haircut inspiration, selected to help you explain the look you want to your barber.", filterAll: "ALL LOOKS", filterCurly: "CURLY", filterFade: "FADE & TAPER", filterDesign: "HAIR DESIGN", viewStyle: "VIEW STYLE ↗",
      tagCurly: "CURLY TEXTURE", tagDesign: "CREATIVE DETAIL", tagFade: "CURLY FADE", tagCustom: "CUSTOM DESIGN",
      style1: "Curly Low Taper", style2: "Curly Taper · Double Line", style3: "Highlighted Curly Fade", style4: "Curly Fade · Back Design",
      desc1: "Defined curls on top with a soft, clean taper around the sides and back.", desc2: "A full curly top finished with a neat taper and a subtle double-line detail.", desc3: "Statement curls with lighter accents, a fade and a sharp side detail.", desc4: "Natural curls paired with a tapered back and a creative curved design.",
      moreKicker: "YOUR STYLE DOESN'T STOP HERE", moreTitle: "THESE ARE JUST A <em>FEW IDEAS.</em>", moreText: "There are many more styles beyond this collection. Ask our barber for more inspiration, bring a reference photo, or let us help you find a look that suits what you have in mind.", findLook: "LET'S FIND YOUR LOOK",
      bookingKicker: "THE NEXT STEP", bookingTitle: "BOOK AN <em>APPOINTMENT.</em>", bookingIntro: "Choose your service and preferred time. The salon will confirm appointment availability with you.", salonExperience: "THE ATELIER BARBER EXPERIENCE", bookingSideTitle: "YOUR LOOK.<br><em>YOUR MOMENT.</em>", bookingSideText: "Share your preferred appointment details and the style you have in mind.", bookingConfirmNote: "Your appointment is confirmed only after the salon replies and confirms the date and time.",
      appointmentDetails: "APPOINTMENT DETAILS", requestVisit: "REQUEST AN APPOINTMENT", nameLabel: "YOUR NAME", namePlaceholder: "Enter your name", serviceLabel: "CHOOSE A SERVICE", servicePlaceholder: "Select a service", serviceHaircut: "Haircut", serviceBeard: "Haircut + Beard Trim", serviceDesign: "Haircut + Hair Design", serviceConsult: "Consultation / Not sure yet", styleLabel: "SELECTED HAIRSTYLE", styleNone: "Not selected — ask the barber", styleOther: "Another style / bring a reference", styleHelp: "The hairstyle you selected on the previous page will appear here automatically.",
      dateLabel: "PREFERRED DATE", timeLabel: "PREFERRED TIME", notesLabel: "EXTRA NOTES", optionalLabel: "(OPTIONAL)", notesPlaceholder: "Any extra details?", prepareRequest: "PREVIEW APPOINTMENT REQUEST", privacyNote: "This page does not send or store your details. Review the appointment preview; online submission will be added later.", requestReady: "APPOINTMENT PREVIEW", requestReadyText: "This is a preview only. Your appointment has not been submitted or confirmed.", finishPreview: "FINISH PREVIEW →", editDetails: "EDIT MY DETAILS", summaryName: "Name", summaryService: "Service", summaryStyle: "Hairstyle", summaryDate: "Date", summaryTime: "Time", summaryNotes: "Notes",
      thanksKicker: "WE APPRECIATE YOU", thanksTitle: "THANK YOU FOR<br><em>CHOOSING US.</em>", thanksLead: "Your style journey starts here.", thanksCopy: "Thank you for choosing ATELIER BARBER. This was an appointment preview only; no request was sent and no appointment has been booked or confirmed. Online contact and booking options will be added later.", backHome: "BACK TO HOME", exploreMore: "EXPLORE MORE HAIRSTYLES", thanksSignoff: "STAY FRESH. SEE YOU NEXT TIME.",
      errorRequired: "Please complete your name, service, date and time.", errorPast: "Please choose today or a future date."
    },
    ar: {
      headerLabel: "حلاقة وعناية باحترافية", languageLabel: "اللغة", welcomeSubtitle: "تجربة حلاقة عصرية واحترافية",
      homeTitle: "أتيلييه<br><span>باربر</span>", homeSlogan: "أناقة. دقة. ثقة.", homeDescription: "قصّات عصرية، تدرّجات متقنة واهتمام بالتفاصيل. اختار الستايل اللي كيعبر عليك.",
      discoverButton: "اكتشف التسريحات", homeBottom: "ستايلك • هويتك • اختيارك", brandShort: "أتيلييه باربر", footerSlogan: "أناقة. دقة. ثقة.",
      navHome: "الرئيسية", navCollection: "التسريحات", navMore: "تسريحات أخرى", navStyles: "التسريحات", bookVisit: "احجز موعداً",
      galleryKicker: "اختيارات أتيلييه باربر", galleryTitle: "اختار<br><em>الستايل ديالك.</em>", galleryIntro: "كيرلي عصري، تابر نقي، وتفاصيل مميزة.<br>اختار التسريحة اللي عجباتك.",
      exploreStyles: "شوف التسريحات", styleCollection: "مجموعة التسريحات", handpicked: "اقتراحات مختارة", collectionTitle: "مجموعة <em>الكيرلي</em>",
      collectionIntro: "صور وأفكار للتسريحات باش تقدر تشرح للحلاق اللوك اللي بغيتي.", filterAll: "جميع التسريحات", filterCurly: "كيرلي", filterFade: "فايد وتابر", filterDesign: "رسومات الشعر", viewStyle: "شوف التسريحة ↗",
      tagCurly: "شعر كيرلي", tagDesign: "تفاصيل إبداعية", tagFade: "كيرلي فايد", tagCustom: "رسمة خاصة",
      style1: "كيرلي لو تابر", style2: "كيرلي تابر بخطين", style3: "كيرلي فايد بخصلات فاتحة", style4: "كيرلي فايد برسمة خلفية",
      desc1: "كيرلي واضح من الفوق مع تابر خفيف ونقي من الجوانب واللور.", desc2: "شعر كيرلي كثيف مع تابر وخطين خفيفين كيعطيو لمسة مميزة.", desc3: "كيرلي بخصلات فاتحة مع فايد وتفصيل جانبي واضح.", desc4: "كيرلي طبيعي مع تابر من اللور ورسمة منحنية.",
      moreKicker: "كاين أكثر من هاد الاختيارات", moreTitle: "هادشي غير <em>بعض الأفكار.</em>", moreText: "كاينين بزاف ديال التسريحات الأخرى. سول الحلاق على اقتراحات إضافية، أو وريه صورة للتسريحة اللي بغيتي، وغادي يعاونك تختار اللوك المناسب.", findLook: "نلقاو الستايل ديالك",
      bookingKicker: "الخطوة الموالية", bookingTitle: "احجز <em>موعدك.</em>", bookingIntro: "اختار الخدمة والوقت المناسب ليك. الصالون غادي يأكد معاك واش الموعد متوفر.", salonExperience: "تجربة أتيلييه باربر", bookingSideTitle: "الستايل ديالك.<br><em>واللمسة ديالك.</em>", bookingSideText: "دخل تفاصيل الموعد اللي مناسب ليك، واختار التسريحة اللي فبالك.", bookingConfirmNote: "الموعد كيتأكد غير من بعد ما يجاوبك الصالون ويأكد التاريخ والوقت.",
      appointmentDetails: "تفاصيل الموعد", requestVisit: "طلب موعد", nameLabel: "الاسم الكامل", namePlaceholder: "دخل الاسم ديالك", serviceLabel: "اختار الخدمة", servicePlaceholder: "اختار الخدمة", serviceHaircut: "حلاقة الشعر", serviceBeard: "حلاقة الشعر واللحية", serviceDesign: "حلاقة مع رسمة للشعر", serviceConsult: "استشارة / مازال ما قررتش", styleLabel: "التسريحة المختارة", styleNone: "ما اخترتش — سول الحلاق", styleOther: "تسريحة أخرى / جيب صورة مرجعية", styleHelp: "التسريحة اللي اخترتي فالصفحة السابقة غادي تبان هنا تلقائياً.",
      dateLabel: "التاريخ المناسب", timeLabel: "الوقت المناسب", notesLabel: "ملاحظات إضافية", optionalLabel: "(اختياري)", notesPlaceholder: "واش كاين شي توضيح آخر؟", prepareRequest: "راجع تفاصيل الموعد", privacyNote: "هاد الصفحة ما كتصيفطش وما كتخزنش المعلومات ديالك. راجع معاينة الموعد؛ إرسال الطلب غادي نضيفوه من بعد.", requestReady: "معاينة الموعد", requestReadyText: "هاد غير معاينة. ما تصيفط حتى طلب وما تأكد حتى موعد.", finishPreview: "إنهاء المعاينة ←", editDetails: "بدل المعلومات ديالي", summaryName: "الاسم", summaryService: "الخدمة", summaryStyle: "التسريحة", summaryDate: "التاريخ", summaryTime: "الوقت", summaryNotes: "ملاحظات",
      thanksKicker: "شكراً على ثقتك", thanksTitle: "شكراً على<br><em>اختيارك لينا.</em>", thanksLead: "رحلة الستايل ديالك كتبدا من هنا.", thanksCopy: "شكراً لاختيارك أتيلييه باربر. هادي غير معاينة للموعد؛ ما تصيفط حتى طلب وما تحجز حتى موعد وما تأكد. غادي نضيفو وسائل التواصل والحجز الإلكتروني من بعد.", backHome: "رجوع للرئيسية", exploreMore: "اكتشف تسريحات أخرى", thanksSignoff: "بقا ديما أنيق. نشوفوك المرة الجاية.",
      errorRequired: "عمر الاسم والخدمة والتاريخ والوقت.", errorPast: "اختار تاريخ اليوم أو تاريخ من بعد."
    },
    fr: {
      headerLabel: "COIFFURE & SOIN PREMIUM", languageLabel: "Langue", welcomeSubtitle: "UNE EXPÉRIENCE DE BARBIER MODERNE",
      homeTitle: "ATELIER<br><span>BARBER</span>", homeSlogan: "STYLE. PRÉCISION. CONFIANCE.", homeDescription: "Coupes modernes, dégradés soignés et attention aux détails. Trouvez le style qui vous ressemble.",
      discoverButton: "DÉCOUVRIR LES STYLES", homeBottom: "VOTRE STYLE • VOTRE IDENTITÉ", brandShort: "ATELIER BARBER", footerSlogan: "STYLE. PRÉCISION. CONFIANCE.",
      navHome: "ACCUEIL", navCollection: "COLLECTION", navMore: "AUTRES STYLES", navStyles: "STYLES", bookVisit: "RÉSERVER UN RENDEZ-VOUS",
      galleryKicker: "LA SÉLECTION ATELIER BARBER", galleryTitle: "TROUVEZ<br><em>VOTRE STYLE.</em>", galleryIntro: "Boucles fraîches. Tapers nets. Détails créatifs.<br>Choisissez le style qui vous ressemble.",
      exploreStyles: "VOIR LES STYLES", styleCollection: "COLLECTION DE STYLES", handpicked: "INSPIRATIONS SÉLECTIONNÉES", collectionTitle: "LA COLLECTION <em>BOUCLES</em>",
      collectionIntro: "Des inspirations de coupes pour montrer à votre barbier le résultat que vous souhaitez.", filterAll: "TOUS LES STYLES", filterCurly: "BOUCLÉS", filterFade: "FADE & TAPER", filterDesign: "DESSINS", viewStyle: "VOIR LE STYLE ↗",
      tagCurly: "TEXTURE BOUCLÉE", tagDesign: "DÉTAIL CRÉATIF", tagFade: "FADE BOUCLÉ", tagCustom: "DESSIN PERSONNALISÉ",
      style1: "Curly Low Taper", style2: "Curly Taper · Double Line", style3: "Highlighted Curly Fade", style4: "Curly Fade · Back Design",
      desc1: "Boucles définies sur le dessus avec un taper doux et net sur les côtés et la nuque.", desc2: "Un dessus bouclé avec un taper soigné et deux lignes discrètes.", desc3: "Des boucles marquées, des reflets plus clairs et un fade précis.", desc4: "Des boucles naturelles, une nuque dégradée et un dessin courbé.",
      moreKicker: "VOTRE STYLE NE S'ARRÊTE PAS ICI", moreTitle: "CE NE SONT QUE <em>QUELQUES IDÉES.</em>", moreText: "Il existe beaucoup d'autres styles. Demandez conseil à notre barbier, apportez une photo de référence ou laissez-nous vous aider à trouver le look qui vous convient.", findLook: "TROUVONS VOTRE STYLE",
      bookingKicker: "L'ÉTAPE SUIVANTE", bookingTitle: "RÉSERVER UN <em>RENDEZ-VOUS.</em>", bookingIntro: "Choisissez le service et l'horaire souhaités. Le salon vous confirmera ses disponibilités.", salonExperience: "L'EXPÉRIENCE ATELIER BARBER", bookingSideTitle: "VOTRE STYLE.<br><em>VOTRE MOMENT.</em>", bookingSideText: "Indiquez vos préférences de rendez-vous et le style que vous souhaitez.", bookingConfirmNote: "Votre rendez-vous est confirmé uniquement après la réponse du salon et la confirmation de la date et de l'heure.",
      appointmentDetails: "DÉTAILS DU RENDEZ-VOUS", requestVisit: "DEMANDER UN RENDEZ-VOUS", nameLabel: "VOTRE NOM", namePlaceholder: "Saisissez votre nom", serviceLabel: "CHOISIR UN SERVICE", servicePlaceholder: "Sélectionnez un service", serviceHaircut: "Coupe de cheveux", serviceBeard: "Coupe + taille de barbe", serviceDesign: "Coupe + dessin capillaire", serviceConsult: "Conseil / Pas encore décidé", styleLabel: "COUPE CHOISIE", styleNone: "Aucun choix — demander au barbier", styleOther: "Autre style / apporter une photo", styleHelp: "Le style choisi sur la page précédente apparaîtra automatiquement ici.",
      dateLabel: "DATE SOUHAITÉE", timeLabel: "HEURE SOUHAITÉE", notesLabel: "NOTES COMPLÉMENTAIRES", optionalLabel: "(FACULTATIF)", notesPlaceholder: "Autres précisions ?", prepareRequest: "APERÇU DU RENDEZ-VOUS", privacyNote: "Cette page n'envoie ni ne stocke vos informations. Vérifiez l'aperçu; l'envoi en ligne sera ajouté plus tard.", requestReady: "APERÇU DU RENDEZ-VOUS", requestReadyText: "Ceci est uniquement un aperçu. Aucun rendez-vous n'a été envoyé ni confirmé.", finishPreview: "TERMINER L'APERÇU →", editDetails: "MODIFIER MES INFORMATIONS", summaryName: "Nom", summaryService: "Service", summaryStyle: "Style", summaryDate: "Date", summaryTime: "Heure", summaryNotes: "Notes",
      thanksKicker: "MERCI POUR VOTRE CONFIANCE", thanksTitle: "MERCI DE<br><em>NOUS AVOIR CHOISIS.</em>", thanksLead: "Votre expérience style commence ici.", thanksCopy: "Merci d'avoir choisi ATELIER BARBER. Ceci était uniquement un aperçu de rendez-vous; aucune demande n'a été envoyée et aucun rendez-vous n'a été réservé ou confirmé. Les options de contact et de réservation en ligne seront ajoutées plus tard.", backHome: "RETOUR À L'ACCUEIL", exploreMore: "DÉCOUVRIR D'AUTRES STYLES", thanksSignoff: "RESTEZ ÉLÉGANT. À BIENTÔT.",
      errorRequired: "Veuillez renseigner votre nom, le service, la date et l'heure.", errorPast: "Veuillez choisir aujourd'hui ou une date future."
    }
  };

  const brandMarkup = {
    en: 'ATELIER<small>BARBER</small>',
    ar: 'أتيلييه<small>للحلاقة</small>',
    fr: 'ATELIER<small>BARBER</small>'
  };

  function applyLanguage(lang) {
    const selected = translations[lang] ? lang : 'en';
    const dict = translations[selected];
    document.documentElement.lang = selected;
    document.documentElement.dir = selected === 'ar' ? 'rtl' : 'ltr';
    document.body.dataset.language = selected;

    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(dict, key)) element.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(element => {
      const key = element.dataset.i18nHtml;
      if (Object.prototype.hasOwnProperty.call(dict, key)) element.innerHTML = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
      const key = element.dataset.i18nPlaceholder;
      if (Object.prototype.hasOwnProperty.call(dict, key)) element.placeholder = dict[key];
    });
    document.querySelectorAll('[data-brand]').forEach(element => {
      element.innerHTML = brandMarkup[selected];
    });
    document.querySelectorAll('.language-select').forEach(select => {
      select.value = selected;
    });

    const page = location.pathname.split('/').pop() || 'index.html';
    const titles = {
      en: { 'index.html': 'ATELIER BARBER | Premium Grooming', 'styles.html': 'Hairstyle Collection | ATELIER BARBER', 'booking.html': 'Book an Appointment | ATELIER BARBER', 'thanks.html': 'Thank You | ATELIER BARBER' },
      ar: { 'index.html': 'أتيلييه باربر | حلاقة وعناية', 'styles.html': 'مجموعة التسريحات | أتيلييه باربر', 'booking.html': 'حجز موعد | أتيلييه باربر', 'thanks.html': 'شكراً لاختيارك | أتيلييه باربر' },
      fr: { 'index.html': 'ATELIER BARBER | Coiffure & soin', 'styles.html': 'Collection de styles | ATELIER BARBER', 'booking.html': 'Réserver un rendez-vous | ATELIER BARBER', 'thanks.html': 'Merci | ATELIER BARBER' }
    };
    document.title = (titles[selected] && titles[selected][page]) || titles.en['index.html'];
    try { localStorage.setItem('atelierBarberLanguage', selected); } catch (_) {}
  }

  let saved = 'en';
  try { saved = localStorage.getItem('atelierBarberLanguage') || 'en'; } catch (_) {}
  applyLanguage(saved);
  document.querySelectorAll('.language-select').forEach(select => {
    select.addEventListener('change', () => applyLanguage(select.value));
  });

  window.AtelierBarberI18n = {
    getLanguage: () => document.documentElement.lang || 'en',
    t: key => (translations[document.documentElement.lang] || translations.en)[key] || translations.en[key] || key
  };
})();
