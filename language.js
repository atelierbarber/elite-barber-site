/* MOBILE BARBER - ENGLISH / ARABIC / FRENCH LANGUAGE SWITCHER */
(() => {
  const translations = {
    en: {
      headerLabel: "AT YOUR DOOR", languageLabel: "Language", welcomeSubtitle: "PROFESSIONAL GROOMING, WHERE YOU ARE",
      homeTitle: "MOBILE<br><span>BARBER</span>", homeSlogan: "YOUR STYLE. YOUR PLACE. YOUR TIME.", homeDescription: "Fresh cuts and modern styles, brought to the location that works for you.",
      discoverButton: "DISCOVER YOUR STYLE", homeBottom: "AT HOME • AT WORK • ON YOUR SCHEDULE", brandShort: "MOBILE BARBER", footerSlogan: "STYLE THAT COMES TO YOU",
      navHome: "HOME", navCollection: "COLLECTION", navMore: "MORE STYLES", navStyles: "STYLES", bookVisit: "BOOK A VISIT",
      galleryKicker: "THE MOBILE BARBER STYLE EDIT", galleryTitle: "FIND YOUR<br><em>OWN LOOK.</em>", galleryIntro: "Fresh curls. Clean tapers. Creative details.<br>Choose the style that speaks for you.",
      exploreStyles: "EXPLORE THE STYLES", styleCollection: "STYLE COLLECTION", handpicked: "HANDPICKED INSPIRATION", collectionTitle: "THE CURL <em>COLLECTION</em>",
      collectionIntro: "Real haircut inspiration, selected to help you explain the look you want to your barber.", filterAll: "ALL LOOKS", filterCurly: "CURLY", filterFade: "FADE & TAPER", filterDesign: "HAIR DESIGN", viewStyle: "VIEW STYLE ↗",
      tagCurly: "CURLY TEXTURE", tagDesign: "CREATIVE DETAIL", tagFade: "CURLY FADE", tagCustom: "CUSTOM DESIGN",
      style1: "Curly Low Taper", style2: "Curly Taper · Double Line", style3: "Highlighted Curly Fade", style4: "Curly Fade · Back Design",
      desc1: "Defined curls on top with a soft, clean taper around the sides and back.", desc2: "A full curly top finished with a neat taper and a subtle double-line detail.", desc3: "Statement curls with lighter accents, a fade and a sharp side detail.", desc4: "Natural curls paired with a tapered back and a creative curved design.",
      moreKicker: "YOUR STYLE DOESN'T STOP HERE", moreTitle: "THESE ARE JUST A <em>FEW IDEAS.</em>", moreText: "There are many more styles beyond this collection. Ask your mobile barber for more inspiration, bring a reference photo, or let us help you find a look that suits what you have in mind.", findLook: "LET'S FIND YOUR LOOK",
      bookingKicker: "THE NEXT STEP", bookingTitle: "BOOK A <em>VISIT.</em>", bookingIntro: "Choose your service and preferred time. The barber will confirm availability with you.", mobileExperience: "MOBILE BARBER EXPERIENCE", bookingSideTitle: "YOUR LOOK.<br><em>YOUR LOCATION.</em>", bookingSideText: "Tell us where you would like the barber to visit and share your preferred appointment details.", bookingConfirmNote: "Your visit is confirmed only after the barber replies and confirms the date, time and location.",
      appointmentDetails: "APPOINTMENT DETAILS", requestVisit: "REQUEST A VISIT", nameLabel: "YOUR NAME", namePlaceholder: "Enter your name", serviceLabel: "CHOOSE A SERVICE", servicePlaceholder: "Select a service", serviceHaircut: "Haircut", serviceBeard: "Haircut + Beard Trim", serviceDesign: "Haircut + Hair Design", serviceConsult: "Consultation / Not sure yet", styleLabel: "SELECTED HAIRSTYLE", styleNone: "Not selected — ask the barber", styleOther: "Another style / bring a reference", styleHelp: "The hairstyle you selected on the previous page will appear here automatically.",
      areaLabel: "CITY / AREA", areaPlaceholder: "City or neighbourhood", addressLabel: "ADDRESS / LANDMARK", addressPlaceholder: "Street, building or nearby landmark", dateLabel: "PREFERRED DATE", timeLabel: "PREFERRED TIME", notesLabel: "EXTRA NOTES", optionalLabel: "(OPTIONAL)", notesPlaceholder: "Any extra details?", prepareRequest: "PREPARE WHATSAPP REQUEST", privacyNote: "Your details are not stored on this website. Review your request before sending it in WhatsApp.", requestReady: "YOUR REQUEST IS READY", requestReadyText: "Open WhatsApp and press Send to send your visit request. Then return here.", openWhatsapp: "OPEN WHATSAPP", sentMessage: "I SENT MY WHATSAPP MESSAGE →", editDetails: "EDIT MY DETAILS",
      thanksKicker: "WE APPRECIATE YOU", thanksTitle: "THANK YOU FOR<br><em>CHOOSING US.</em>", thanksLead: "Your style journey starts here.", thanksCopy: "Thank you for choosing Mobile Barber. If you sent a WhatsApp request, the barber will review it and reply to confirm availability. Your visit is confirmed only when you receive confirmation.", backHome: "BACK TO HOME", exploreMore: "EXPLORE MORE HAIRSTYLES", thanksSignoff: "STAY FRESH. SEE YOU NEXT TIME.",
      errorRequired: "Please complete your name, service, city/area, date and time.", errorPast: "Please choose today or a future date.", errorNoNumber: "WhatsApp booking is not active yet. The barber's contact number will be added before launch.", errorOpenWhatsApp: "The WhatsApp link is not ready yet. Please try again later."
    },
    ar: {
      headerLabel: "الحلاق حتى لباب دارك", languageLabel: "اللغة", welcomeSubtitle: "حلاقة احترافية في المكان اللي تختار",
      homeTitle: "حلاق<br><span>متنقل</span>", homeSlogan: "ستايلك. مكانك. وقتك.", homeDescription: "قصّات عصرية وتسريحات جديدة، في المكان اللي يناسبك.",
      discoverButton: "اكتشف التسريحات", homeBottom: "في الدار • فالخدمة • فالوقت اللي يناسبك", brandShort: "حلاق متنقل", footerSlogan: "الستايل حتى لعندك",
      navHome: "الرئيسية", navCollection: "التسريحات", navMore: "تسريحات أخرى", navStyles: "التسريحات", bookVisit: "احجز زيارة",
      galleryKicker: "اختيارات الحلاق المتنقل", galleryTitle: "اختار<br><em>الستايل ديالك.</em>", galleryIntro: "كيرلي عصري، تابر نقي، وتفاصيل مميزة.<br>اختار التسريحة اللي عجباتك.",
      exploreStyles: "شوف التسريحات", styleCollection: "مجموعة التسريحات", handpicked: "اقتراحات مختارة", collectionTitle: "مجموعة <em>الكيرلي</em>",
      collectionIntro: "صور حقيقية للتسريحات باش تقدر تورّي للحلاق اللوك اللي بغيتي.", filterAll: "جميع التسريحات", filterCurly: "كيرلي", filterFade: "فايد وتابر", filterDesign: "رسومات الشعر", viewStyle: "شوف التسريحة ↗",
      tagCurly: "شعر كيرلي", tagDesign: "تفاصيل إبداعية", tagFade: "كيرلي فايد", tagCustom: "رسمة خاصة",
      style1: "كيرلي لو تابر", style2: "كيرلي تابر بخطين", style3: "كيرلي فايد بخصلات فاتحة", style4: "كيرلي فايد برسمة خلفية",
      desc1: "كيرلي واضح من الفوق مع تابر خفيف ونقي من الجوانب واللور.", desc2: "شعر كيرلي كثيف مع تابر وخطين خفيفين كيعطيو لمسة مميزة.", desc3: "كيرلي بخصلات فاتحة مع فايد وتفصيل جانبي واضح.", desc4: "كيرلي طبيعي مع تابر من اللور ورسمة منحنية.",
      moreKicker: "كاين أكثر من هاد الاختيارات", moreTitle: "هادشي غير <em>بعض الأفكار.</em>", moreText: "كاينين بزاف ديال التسريحات الأخرى. سول الحلاق المتنقل على اقتراحات أخرى، أو وريه صورة للتسريحة اللي بغيتي، وغادي يعاونك تختار اللوك المناسب.", findLook: "نلقاو الستايل ديالك",
      bookingKicker: "الخطوة الموالية", bookingTitle: "احجز <em>زيارة.</em>", bookingIntro: "اختار الخدمة والوقت المناسب ليك. الحلاق غادي يأكد معاك واش الموعد متوفر.", mobileExperience: "تجربة الحلاق المتنقل", bookingSideTitle: "الستايل ديالك.<br><em>والمكان ديالك.</em>", bookingSideText: "قول لينا فين بغيتي الحلاق يجي، وزيد تفاصيل الموعد اللي مناسب ليك.", bookingConfirmNote: "الزيارة كتتأكد غير من بعد ما يجاوبك الحلاق ويأكد التاريخ والوقت والمكان.",
      appointmentDetails: "تفاصيل الموعد", requestVisit: "طلب زيارة", nameLabel: "الاسم الكامل", namePlaceholder: "دخل الاسم ديالك", serviceLabel: "اختار الخدمة", servicePlaceholder: "اختار الخدمة", serviceHaircut: "حلاقة الشعر", serviceBeard: "حلاقة الشعر واللحية", serviceDesign: "حلاقة مع رسمة للشعر", serviceConsult: "استشارة / مازال ما قررتش", styleLabel: "التسريحة المختارة", styleNone: "ما اخترتش — سول الحلاق", styleOther: "تسريحة أخرى / جيب صورة مرجعية", styleHelp: "التسريحة اللي اخترتي فالصفحة السابقة غادي تبان هنا تلقائياً.",
      areaLabel: "المدينة / الحي", areaPlaceholder: "المدينة أو الحي", addressLabel: "العنوان / علامة قريبة", addressPlaceholder: "الزنقة أو البناية أو شي مكان معروف قريب", dateLabel: "التاريخ المناسب", timeLabel: "الوقت المناسب", notesLabel: "ملاحظات إضافية", optionalLabel: "(اختياري)", notesPlaceholder: "واش كاين شي توضيح آخر؟", prepareRequest: "وجد طلب الحجز", privacyNote: "الموقع ما كيخزنش المعلومات ديالك. راجع طلبك قبل ما تصيفطو عبر واتساب.", requestReady: "طلبك واجد", requestReadyText: "حل واتساب واضغط على إرسال باش تصيفط طلب الزيارة، ومن بعد رجع لهنا.", openWhatsapp: "فتح واتساب", sentMessage: "صيفطت رسالة واتساب ←", editDetails: "بدل المعلومات ديالي",
      thanksKicker: "شكراً على ثقتك", thanksTitle: "شكراً على<br><em>اختيارك لينا.</em>", thanksLead: "رحلة الستايل ديالك كتبدا من هنا.", thanksCopy: "شكراً لاختيارك الحلاق المتنقل. إلا صيفطتي طلب عبر واتساب، الحلاق غادي يراجعو ويتواصل معاك لتأكيد التوفر. الزيارة كتتأكد غير ملي توصلك رسالة التأكيد.", backHome: "رجوع للرئيسية", exploreMore: "اكتشف تسريحات أخرى", thanksSignoff: "بقا ديما أنيق. نشوفوك المرة الجاية.",
      errorRequired: "عمر الاسم والخدمة والمدينة أو الحي والتاريخ والوقت.", errorPast: "اختار تاريخ اليوم أو تاريخ من بعد.", errorNoNumber: "الحجز عبر واتساب مازال ما تفعلش. غادي نضيفو رقم الحلاق قبل إطلاق الخدمة.", errorOpenWhatsApp: "رابط واتساب مازال ما واجدش. عاود المحاولة من بعد."
    },
    fr: {
      headerLabel: "LE BARBIER CHEZ VOUS", languageLabel: "Langue", welcomeSubtitle: "UN SERVICE DE BARBIER LÀ OÙ VOUS ÊTES",
      homeTitle: "BARBIER<br><span>MOBILE</span>", homeSlogan: "VOTRE STYLE. VOTRE LIEU. VOTRE TEMPS.", homeDescription: "Des coupes fraîches et des styles modernes, à l'endroit qui vous convient.",
      discoverButton: "DÉCOUVRIR LES STYLES", homeBottom: "À LA MAISON • AU TRAVAIL • À VOTRE RYTHME", brandShort: "BARBIER MOBILE", footerSlogan: "LE STYLE VIENT À VOUS",
      navHome: "ACCUEIL", navCollection: "COLLECTION", navMore: "AUTRES STYLES", navStyles: "STYLES", bookVisit: "RÉSERVER UNE VISITE",
      galleryKicker: "LA SÉLECTION DU BARBIER MOBILE", galleryTitle: "TROUVEZ<br><em>VOTRE STYLE.</em>", galleryIntro: "Boucles fraîches. Tapers nets. Détails créatifs.<br>Choisissez le style qui vous ressemble.",
      exploreStyles: "VOIR LES STYLES", styleCollection: "COLLECTION DE STYLES", handpicked: "INSPIRATIONS SÉLECTIONNÉES", collectionTitle: "LA COLLECTION <em>BOUCLES</em>",
      collectionIntro: "Des inspirations réelles pour montrer à votre barbier le résultat que vous souhaitez.", filterAll: "TOUS LES STYLES", filterCurly: "BOUCLÉS", filterFade: "FADE & TAPER", filterDesign: "DESSINS", viewStyle: "VOIR LE STYLE ↗",
      tagCurly: "TEXTURE BOUCLÉE", tagDesign: "DÉTAIL CRÉATIF", tagFade: "FADE BOUCLÉ", tagCustom: "DESSIN PERSONNALISÉ",
      style1: "Curly Low Taper", style2: "Curly Taper · Double Line", style3: "Highlighted Curly Fade", style4: "Curly Fade · Back Design",
      desc1: "Boucles définies sur le dessus avec un taper doux et net sur les côtés et la nuque.", desc2: "Un dessus bouclé avec un taper soigné et deux lignes discrètes.", desc3: "Des boucles marquées, des reflets plus clairs et un fade précis.", desc4: "Des boucles naturelles, une nuque dégradée et un dessin courbé.",
      moreKicker: "VOTRE STYLE NE S'ARRÊTE PAS ICI", moreTitle: "CE NE SONT QUE <em>QUELQUES IDÉES.</em>", moreText: "Il existe beaucoup d'autres styles. Demandez conseil à votre barbier mobile, apportez une photo de référence ou laissez-nous vous aider à trouver le look qui vous convient.", findLook: "TROUVONS VOTRE STYLE",
      bookingKicker: "L'ÉTAPE SUIVANTE", bookingTitle: "RÉSERVER UNE <em>VISITE.</em>", bookingIntro: "Choisissez le service et l'horaire souhaités. Le barbier vous confirmera ses disponibilités.", mobileExperience: "L'EXPÉRIENCE DU BARBIER MOBILE", bookingSideTitle: "VOTRE STYLE.<br><em>VOTRE ADRESSE.</em>", bookingSideText: "Indiquez où vous souhaitez recevoir le barbier et vos préférences de rendez-vous.", bookingConfirmNote: "La visite est confirmée uniquement après la réponse du barbier et la confirmation de la date, de l'heure et du lieu.",
      appointmentDetails: "DÉTAILS DU RENDEZ-VOUS", requestVisit: "DEMANDER UNE VISITE", nameLabel: "VOTRE NOM", namePlaceholder: "Saisissez votre nom", serviceLabel: "CHOISIR UN SERVICE", servicePlaceholder: "Sélectionnez un service", serviceHaircut: "Coupe de cheveux", serviceBeard: "Coupe + taille de barbe", serviceDesign: "Coupe + dessin capillaire", serviceConsult: "Conseil / Pas encore décidé", styleLabel: "COUPE CHOISIE", styleNone: "Aucun choix — demander au barbier", styleOther: "Autre style / apporter une photo", styleHelp: "Le style choisi sur la page précédente apparaîtra automatiquement ici.",
      areaLabel: "VILLE / QUARTIER", areaPlaceholder: "Ville ou quartier", addressLabel: "ADRESSE / REPÈRE", addressPlaceholder: "Rue, bâtiment ou lieu connu à proximité", dateLabel: "DATE SOUHAITÉE", timeLabel: "HEURE SOUHAITÉE", notesLabel: "NOTES COMPLÉMENTAIRES", optionalLabel: "(FACULTATIF)", notesPlaceholder: "Autres précisions ?", prepareRequest: "PRÉPARER LA DEMANDE WHATSAPP", privacyNote: "Le site ne stocke pas vos informations. Vérifiez votre demande avant de l'envoyer sur WhatsApp.", requestReady: "VOTRE DEMANDE EST PRÊTE", requestReadyText: "Ouvrez WhatsApp et appuyez sur Envoyer pour transmettre votre demande, puis revenez ici.", openWhatsapp: "OUVRIR WHATSAPP", sentMessage: "J'AI ENVOYÉ MON MESSAGE →", editDetails: "MODIFIER MES INFORMATIONS",
      thanksKicker: "MERCI POUR VOTRE CONFIANCE", thanksTitle: "MERCI DE<br><em>NOUS AVOIR CHOISIS.</em>", thanksLead: "Votre expérience style commence ici.", thanksCopy: "Merci d'avoir choisi le barbier mobile. Si vous avez envoyé une demande WhatsApp, le barbier la vérifiera et vous répondra pour confirmer ses disponibilités. La visite est confirmée uniquement après réception d'une confirmation.", backHome: "RETOUR À L'ACCUEIL", exploreMore: "DÉCOUVRIR D'AUTRES STYLES", thanksSignoff: "RESTEZ ÉLÉGANT. À BIENTÔT.",
      errorRequired: "Veuillez renseigner votre nom, le service, la ville ou le quartier, la date et l'heure.", errorPast: "Veuillez choisir aujourd'hui ou une date future.", errorNoNumber: "La réservation WhatsApp n'est pas encore activée. Le numéro du barbier sera ajouté avant le lancement.", errorOpenWhatsApp: "Le lien WhatsApp n'est pas encore prêt. Veuillez réessayer plus tard."
    }
  };

  const brandMarkup = {
    en: 'MOBILE<small>BARBER</small>',
    ar: 'حلاق<small>متنقل</small>',
    fr: 'BARBIER<small>À DOMICILE</small>'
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
    document.title = selected === 'ar' ? 'حلاق متنقل | Mobile Barber' :
      selected === 'fr' ? 'Barbier à domicile | Mobile Barber' :
      (location.pathname.includes('styles') ? 'Hairstyle Collection | Mobile Barber' :
       location.pathname.includes('booking') ? 'Book a Visit | Mobile Barber' :
       location.pathname.includes('thanks') ? 'Thank You | Mobile Barber' : 'Mobile Barber | حلاق متنقل');
    try { localStorage.setItem('mobileBarberLanguage', selected); } catch (_) {}
  }

  let saved = 'en';
  try { saved = localStorage.getItem('mobileBarberLanguage') || 'en'; } catch (_) {}
  applyLanguage(saved);
  document.querySelectorAll('.language-select').forEach(select => {
    select.addEventListener('change', () => applyLanguage(select.value));
  });

  window.MobileBarberI18n = {
    getLanguage: () => document.documentElement.lang || 'en',
    t: key => (translations[document.documentElement.lang] || translations.en)[key] || translations.en[key] || key
  };
})();
