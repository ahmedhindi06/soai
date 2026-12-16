/* =========================================================
   SOAI WEBSITE CONTENT & INTERACTIONS
   Add/edit people and sponsors in the arrays below.
   Images: place files in assets/ and set image: "assets/name.jpg".
   LinkedIn profile images cannot be fetched automatically.
   ========================================================= */

const CONTACT_EMAIL = "soai@scs.org.sy";
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

const translations = {
  en: {
    recognitionKicker:"INTERNATIONAL ACHIEVEMENTS", recognitionTitle:'Recognized on <em>international stages.</em>', recognitionText:"Five international medals and accreditation by international olympiad organizations.", accreditedBy:"ACCREDITED BY", navAbout:"About", navIOAI:"International Path", navTeam:"Our Team", navScientific:"Scientific Committee", navCoaches:"Coaches", navExperts:"Experts", backHome:"Back to homepage", navSponsors:"Sponsors", navContact:"Contact", navJoin:"Get involved",
    heroEyebrow:"SYRIA'S NATIONAL AI COMPETITION", heroTitle:'Building Syria\'s <em>AI future.</em>', heroDescription:"A national platform that discovers, develops, and connects exceptional young talent in artificial intelligence — preparing a new generation to shape the future.", heroLearn:"Explore the Olympiad", heroTeam:"Meet our team", heroNote:"Knowledge. Opportunity. Impact.", heroArtCaption:"Talent meets possibility", heroScroll:"SCROLL TO DISCOVER",
    aboutKicker:"01 / THE OLYMPIAD", aboutTitle:'A platform for <em>future builders.</em>', aboutIntro:"The Syrian AI Olympiad is a national initiative designed to make artificial intelligence education accessible, identify promising students, and create meaningful pathways into the global AI community.", visionTitle:"Our vision", visionText:"To nurture a generation of Syrian innovators equipped with the knowledge, skills, and confidence to contribute to the development of artificial intelligence locally and globally.", visionLabel:"LEARN · BUILD · REPRESENT", objectivesTitle:"Key objectives", objective1:"Discover and support talented school students with an interest in AI.", objective2:"Provide structured learning in mathematics, programming, and machine learning.", objective3:"Build a fair, transparent, and merit-based national selection pathway.", objective4:"Connect Syrian talent with international opportunities and communities.", focusKicker:"WHAT WE EXPLORE", focusTitle:"Core areas of focus", focusML:"Learning from data, discovering patterns, and building predictive systems.", focusNN:"Understanding the models behind modern intelligent systems.", focusNLP:"Enabling machines to process, understand, and generate language.", focusCV:"Teaching machines to interpret and reason about visual information.",
    ioaiCaption:"A global community of young AI talent", ioaiKicker:"02 / THE INTERNATIONAL PATH", ioaiTitle:'From national talent<br>to <em>global stages.</em>', ioaiText:"The International Olympiad in Artificial Intelligence (IOAI) brings together talented students from around the world. Through the Syrian AI Olympiad, students can pursue a structured path toward representing Syria in international AI competitions.", ioaiLink:"Discover IOAI",
    teamKicker:"03 / THE PEOPLE BEHIND IT", teamTitle:'Behind the <em>Olympiad.</em>', teamIntro:"A team bringing together leadership, coordination, and a shared commitment to creating opportunities for young Syrian talent.", scientificKicker:"04 / ACADEMIC EXCELLENCE", scientificTitle:'Scientific <em>Committee.</em>', scientificIntro:"The scientific committee contributes to the academic quality, technical direction, and integrity of the Olympiad.", coachesKicker:"05 / LEARNING & MENTORSHIP", coachesTitle:'Meet our <em>coaches.</em>', coachesIntro:"Dedicated mentors who support students as they build strong foundations and explore advanced AI concepts.", expertsKicker:"06 / OUR EXTENDED COMMUNITY", expertsTitle:'Past collaborating <em>experts.</em>', expertsIntro:"We are grateful to the experts and collaborators whose contributions have supported the Olympiad and its students.",
    sponsorsKicker:"07 / PARTNERS IN IMPACT", sponsorsTitle:'Our <em>sponsors.</em>', sponsorsIntro:"Our partners help make accessible AI education, meaningful training, and national opportunities possible.", becomeKicker:"BUILD THE FUTURE WITH US", becomeTitle:'Become a <em>SOAI partner.</em>', becomeText:"Support young talent and help expand access to artificial intelligence education across Syria.", becomeButton:"Explore sponsorship", sponsorFormKicker:"SPONSORSHIP INQUIRY", sponsorFormTitle:"Let's create impact together.", formName:"Your name", formOrganization:"Organization / Company", formEmail:"Email address", formTier:"Sponsorship category", formMessage:"Your message", formSend:"Send message", formDisclaimer:"Your message will be sent to the SOAI team. FormSubmit may request a one-time email activation.",
    contactKicker:"08 / START A CONVERSATION", contactTitle:'Have a question?<br><em>Let\'s talk.</em>', contactText:"Whether you're a student, educator, partner, or simply curious about the Olympiad, we'd love to hear from you.", contactFormKicker:"GENERAL CONTACT", contactFormTitle:"Send us a message.", footerDescription:"Discovering talent. Building knowledge. Representing Syria.", footerExplore:"Explore", footerConnect:"Connect", footerRights:"All rights reserved.", backTop:"Back to top ↑", footerMade:"Made with purpose in Syria.",
    cardTap:"Open LinkedIn profile", cardOpen:"Open LinkedIn profile", linkedin:"View LinkedIn profile", formSuccess:"Thank you! Your message has been sent.", formError:"We couldn't submit the form automatically. You can send it using your email app.", formFallback:"Open email", formSending:"Sending…", formTierNational:"National", formTierPlatinum:"Platinum", formTierGold:"Gold", formTierSilver:"Silver", noSponsors:"Sponsor information will be announced soon."
  },
  ar: {
    recognitionKicker:"إنجازات دولية", recognitionTitle:'إنجازاتنا على <em>المنصات الدولية.</em>', recognitionText:"خمس ميداليات دولية واعتمادات من منظمات أولمبياد دولية.", accreditedBy:"الاعتمادات الدولية", navAbout:"عن الأولمبياد", navIOAI:"المسار الدولي", navTeam:"فريقنا", navScientific:"اللجنة العلمية", navCoaches:"المدربون", navExperts:"الخبراء", backHome:"العودة إلى الصفحة الرئيسية", navSponsors:"الرعاة", navContact:"تواصل معنا", navJoin:"ساهم معنا",
    heroEyebrow:"الأولمبياد الوطني السوري للذكاء الاصطناعي", heroTitle:'نبني مستقبل <em>الذكاء الاصطناعي في سوريا.</em>', heroDescription:"منصة وطنية لاكتشاف المواهب الشابة في الذكاء الاصطناعي وتطويرها وربطها بالفرص، لإعداد جيل جديد قادر على صناعة المستقبل.", heroLearn:"اكتشف الأولمبياد", heroTeam:"تعرّف على فريقنا", heroNote:"المعرفة. الفرص. الأثر.", heroArtCaption:"حيث تلتقي الموهبة بالفرصة", heroScroll:"تابع لاكتشاف المزيد",
    aboutKicker:"01 / عن الأولمبياد", aboutTitle:'منصة لصنّاع <em>المستقبل.</em>', aboutIntro:"الأولمبياد السوري للذكاء الاصطناعي مبادرة وطنية تهدف إلى إتاحة تعليم الذكاء الاصطناعي، واكتشاف الطلاب الواعدين، وفتح مسارات حقيقية أمامهم للوصول إلى مجتمع الذكاء الاصطناعي العالمي.", visionTitle:"رؤيتنا", visionText:"نسعى إلى تنشئة جيل من المبتكرين السوريين يمتلك المعرفة والمهارات والثقة للمساهمة في تطوير الذكاء الاصطناعي محلياً وعالمياً.", visionLabel:"نتعلّم · نبني · نمثّل", objectivesTitle:"أهدافنا الأساسية", objective1:"اكتشاف الطلاب الموهوبين المهتمين بمجال الذكاء الاصطناعي ودعمهم.", objective2:"توفير مسار تعليمي منظم في الرياضيات والبرمجة وتعلّم الآلة.", objective3:"بناء مسار وطني للاختيار قائم على النزاهة والشفافية والاستحقاق.", objective4:"ربط المواهب السورية بالفرص والمجتمعات الدولية.", focusKicker:"مجالات التركيز", focusTitle:"المجالات العلمية الأساسية", focusML:"التعلّم من البيانات واكتشاف الأنماط وبناء الأنظمة التنبؤية.", focusNN:"فهم النماذج التي تقوم عليها الأنظمة الذكية الحديثة.", focusNLP:"تمكين الحواسيب من معالجة اللغة وفهمها وتوليدها.", focusCV:"تعليم الحواسيب تفسير المعلومات المرئية والاستدلال منها.",
    ioaiCaption:"مجتمع عالمي للمواهب الشابة في الذكاء الاصطناعي", ioaiKicker:"02 / المسار الدولي", ioaiTitle:'من المواهب الوطنية<br>إلى <em>المنصات العالمية.</em>', ioaiText:"يجمع الأولمبياد الدولي للذكاء الاصطناعي (IOAI) الطلاب المتميزين من مختلف أنحاء العالم. ومن خلال الأولمبياد السوري للذكاء الاصطناعي، يمكن للطلاب خوض مسار منظم نحو تمثيل سوريا في المنافسات الدولية.", ioaiLink:"تعرّف على IOAI",
    teamKicker:"03 / الأشخاص وراء الأولمبياد", teamTitle:'من وراء <em>الأولمبياد.</em>', teamIntro:"فريق يجمع بين القيادة والتنسيق والإيمان المشترك بأهمية صناعة الفرص للمواهب السورية الشابة.", scientificKicker:"04 / التميّز الأكاديمي", scientificTitle:'اللجنة <em>العلمية.</em>', scientificIntro:"تسهم اللجنة العلمية في ضمان الجودة الأكاديمية والتوجه التقني والنزاهة العلمية للأولمبياد.", coachesKicker:"05 / التعليم والإرشاد", coachesTitle:'تعرّف على <em>مدربينا.</em>', coachesIntro:"مدربون وموجّهون يدعمون الطلاب في بناء أساس معرفي متين واستكشاف مفاهيم الذكاء الاصطناعي المتقدمة.", expertsKicker:"06 / مجتمعنا الأوسع", expertsTitle:'خبراء تعاونوا معنا <em>سابقاً.</em>', expertsIntro:"نثمّن الخبراء والمتعاونين الذين أسهمت جهودهم وخبراتهم في دعم الأولمبياد وطلابه.",
    sponsorsKicker:"07 / شركاء صناعة الأثر", sponsorsTitle:'<em>رعاتنا.</em>', sponsorsIntro:"يساعدنا شركاؤنا على إتاحة تعليم الذكاء الاصطناعي والتدريب النوعي والفرص الوطنية أمام الطلاب.", becomeKicker:"ساهموا في بناء المستقبل", becomeTitle:'كن شريكاً <em>للأولمبياد.</em>', becomeText:"ادعموا المواهب الشابة وساهموا في توسيع الوصول إلى تعليم الذكاء الاصطناعي في مختلف أنحاء سوريا.", becomeButton:"استكشف فرص الرعاية", sponsorFormKicker:"طلب رعاية", sponsorFormTitle:"لنعمل معاً لصناعة أثر حقيقي.", formName:"الاسم الكامل", formOrganization:"الجهة / الشركة", formEmail:"البريد الإلكتروني", formTier:"فئة الرعاية", formMessage:"رسالتك", formSend:"إرسال الرسالة", formDisclaimer:"ستُرسل رسالتك إلى فريق الأولمبياد. قد تطلب FormSubmit تفعيل البريد مرة واحدة.",
    contactKicker:"08 / لنبدأ حواراً", contactTitle:'لديك سؤال؟<br><em>يسعدنا التواصل.</em>', contactText:"سواء كنت طالباً أو معلماً أو شريكاً أو مهتماً بالأولمبياد، يسعدنا أن نسمع منك.", contactFormKicker:"تواصل عام", contactFormTitle:"أرسل لنا رسالة.", footerDescription:"نكتشف المواهب. نبني المعرفة. نمثّل سوريا.", footerExplore:"استكشف", footerConnect:"تواصل", footerRights:"جميع الحقوق محفوظة.", backTop:"العودة إلى الأعلى ↑", footerMade:"صُنع بهدف في سوريا.",
    cardTap:"افتح الملف الشخصي على LinkedIn", cardOpen:"افتح الملف الشخصي على LinkedIn", linkedin:"عرض الملف الشخصي على LinkedIn", formSuccess:"شكراً لك! تم إرسال رسالتك بنجاح.", formError:"تعذّر إرسال النموذج تلقائياً. يمكنك إرساله عبر تطبيق البريد الإلكتروني.", formFallback:"فتح البريد الإلكتروني", formSending:"جارٍ الإرسال…", formTierNational:"وطني", formTierPlatinum:"بلاتيني", formTierGold:"ذهبي", formTierSilver:"فضي", noSponsors:"سيتم الإعلان عن معلومات الرعاة قريباً."
  }
};

const people = {
  organizers: [
    { name:"Ahmed Hindi", nameAr:"أحمد حندي", role:"Founder & Director", roleAr:"مؤسس ومدير الأولمبياد", linkedin:"https://www.linkedin.com/in/ahmed-hindi1", image:"assets/ahmed-hindi.jpg", headline:"", headlineAr:"", summary:"Founder and Director of the Syrian AI Olympiad, leading its national development, strategic direction, and overall organization.", summaryAr:"مؤسس ومدير الأولمبياد السوري للذكاء الاصطناعي، يقود تطويره الوطني وتوجهه الاستراتيجي وعملياته التنظيمية." },
    { name:"Dr. Sinan Hatahet", nameAr:"د. سنان حتاحت", role:"President of the Syrian Computer Society", roleAr:"رئيس الجمعية العلمية السورية للمعلوماتية", linkedin:"https://www.linkedin.com/in/shatahet/", image:"assets/sinan-hatahet.jpg", summary:"President of the Syrian Computer Society, supporting the institutional leadership and development of the Olympiad.", summaryAr:"رئيس الجمعية العلمية السورية للمعلوماتية، ويسهم في دعم القيادة المؤسسية وتطوير الأولمبياد." },
    { name:"Wassim Massad", nameAr:"وسيم مسعد", role:"Public Relations Manager", roleAr:"مدير العلاقات العامة", linkedin:"https://www.linkedin.com/in/wassim-massad-8b2223204", image:"assets/wassim-massad.jpg", summary:"Leads public relations coordination and communications supporting the Olympiad.", summaryAr:"يتولى تنسيق العلاقات العامة والتواصل بما يدعم حضور الأولمبياد وأنشطته." }
  ],
  scientific: [
    { name:"Eyad Alshami", nameAr:"إياد الشامي", role:"Scientific Committee", roleAr:"اللجنة العلمية", linkedin:"https://www.linkedin.com/in/eyad-alshami", image:"assets/eyad-alshami.jpg", summary:"Contributes to the scientific work and academic direction of the Syrian AI Olympiad.", summaryAr:"يسهم في العمل العلمي والتوجه الأكاديمي للأولمبياد السوري للذكاء الاصطناعي." },
    { name:"Nazir Nayal", nameAr:"نزير نيال", role:"Scientific Committee", roleAr:"اللجنة العلمية", linkedin:"https://www.linkedin.com/in/nazirnayal", image:"assets/nazir-nayal.jpg", summary:"Contributes to the scientific work and academic direction of the Syrian AI Olympiad.", summaryAr:"يسهم في العمل العلمي والتوجه الأكاديمي للأولمبياد السوري للذكاء الاصطناعي." }
  ],
  coaches: [
    { name:"Farah Boustati", nameAr:"فرح بسطاطي", role:"Coach", roleAr:"مدربة", linkedin:"https://www.linkedin.com/in/farahboustati/", image:"assets/farah-boustati.jpg", summary:"Supports students through training and guidance in artificial intelligence.", summaryAr:"تسهم في تدريب الطلاب ومرافقتهم خلال رحلتهم في تعلّم الذكاء الاصطناعي." },
    { name:"Fadila Zidan", nameAr:"فضيلة زيدان", role:"Coach", roleAr:"مدربة", linkedin:"https://www.linkedin.com/in/fadelazidan/", image:"assets/fadila-zidan.jpg", summary:"Supports students through training and guidance in artificial intelligence.", summaryAr:"تسهم في تدريب الطلاب ومرافقتهم خلال رحلتهم في تعلّم الذكاء الاصطناعي." },
    { name:"Rahaf Dayoub", nameAr:"رهف ديوب", role:"Coach", roleAr:"مدربة", linkedin:"https://www.linkedin.com/in/rahaf-dayoub-375353240/", image:"assets/rahaf-dayoub.jpg", summary:"Supports students through training and guidance in artificial intelligence.", summaryAr:"تسهم في تدريب الطلاب ومرافقتهم خلال رحلتهم في تعلّم الذكاء الاصطناعي." },
    { name:"Ghassan Al-Khatib", nameAr:"غسان الخطيب", role:"Coach", roleAr:"مدرب", linkedin:"https://www.linkedin.com/in/mohammad-khair-alshaabani/", image:"assets/ghassan-khatib.jpg", summary:"Supports students through training and guidance in artificial intelligence.", summaryAr:"يسهم في تدريب الطلاب ومرافقتهم خلال رحلتهم في تعلّم الذكاء الاصطناعي." },
    { name:"Bisher Tello", nameAr:"بشر تللو", role:"Coach", roleAr:"مدرب", linkedin:"https://www.linkedin.com/in/bishertello/", image:"assets/bisher-tello.jpg", summary:"Supports students through training and guidance in artificial intelligence.", summaryAr:"يسهم في تدريب الطلاب ومرافقتهم خلال رحلتهم في تعلّم الذكاء الاصطناعي." },
    { name:"Alaa Al-Deen Kaadan", nameAr:"علاء كعدان", role:"Coach", roleAr:"مدرب", linkedin:"https://www.linkedin.com/in/alaa-aldeen-kaadan-795kh/", image:"assets/alaa-kaadan.jpg", summary:"Supports students through training and guidance in artificial intelligence.", summaryAr:"يسهم في تدريب الطلاب ومرافقتهم خلال رحلتهم في تعلّم الذكاء الاصطناعي." },
    { name:"Arwa Zoukar", nameAr:"أروى زوكار", role:"Coach", roleAr:"مدربة", linkedin:"https://www.linkedin.com/in/arwa-zoukar/", image:"assets/arwa-zoukar.jpg", summary:"Supports students through training and guidance in artificial intelligence.", summaryAr:"تسهم في تدريب الطلاب ومرافقتهم خلال رحلتهم في تعلّم الذكاء الاصطناعي." },
    { name:"Moaz Talab", nameAr:"معاذ طلب", role:"Coach", roleAr:"مدرب", linkedin:"https://www.linkedin.com/in/moaaztalab/", image:"assets/moaz-talab.jpg", summary:"Supports students through training and guidance in artificial intelligence.", summaryAr:"يسهم في تدريب الطلاب ومرافقتهم خلال رحلتهم في تعلّم الذكاء الاصطناعي." },
    { name:"Sana Mahsarani", nameAr:"سنا معصراني", role:"Coach", roleAr:"مدربة", linkedin:"https://www.linkedin.com/in/sana-mahsarani-019a11279/", image:"assets/sana-mahsarani.jpg", summary:"Supports students through training and guidance in artificial intelligence.", summaryAr:"تسهم في تدريب الطلاب ومرافقتهم خلال رحلتهم في تعلّم الذكاء الاصطناعي." }
  ],
  experts: [
    { name:"Massa Baali", nameAr:"ماسة البعلي", role:"Scientific Committee · 2025", roleAr:"اللجنة العلمية · 2025", linkedin:"https://www.linkedin.com/in/massa-baali-37ba9386/", image:"assets/massa-baali.jpg", summary:"A past scientific committee collaborator who supported the Olympiad in 2025.", summaryAr:"عضوة سابقة في اللجنة العلمية، ساهمت في دعم الأولمبياد خلال عام 2025." },
    { name:"Bhiksha Raj", nameAr:"بيكشا راج", role:"Scientific Committee Chair · 2025", roleAr:"رئيس اللجنة العلمية · 2025", linkedin:"https://www.linkedin.com/in/bhiksha-raj-0531b0/", image:"assets/bhiksha-raj.jpg", summary:"Served as Scientific Committee Chair in 2025 and supported the Olympiad's scientific work.", summaryAr:"تولى رئاسة اللجنة العلمية في عام 2025 وأسهم في دعم العمل العلمي للأولمبياد." },
    { name:"Mark Jabbour", nameAr:"مارك جبور", role:"Past Collaborating Expert", roleAr:"خبير متعاون سابقاً", linkedin:"https://www.linkedin.com/in/mark-jabbour-4a743b1a6/", image:"assets/mark-jabbour.jpg", summary:"A member of the wider expert community that has collaborated with the Olympiad.", summaryAr:"من الخبراء الذين تعاونوا مع الأولمبياد ضمن مجتمعه العلمي والتقني." },
    { name:"Majd Al-Kawaas", nameAr:"مجد قواص", role:"Past Collaborating Expert", roleAr:"خبير متعاون سابقاً", linkedin:"https://www.linkedin.com/in/majdalkawaas/", image:"assets/majd-kawaas.jpg", summary:"A member of the wider expert community that has collaborated with the Olympiad.", summaryAr:"من الخبراء الذين تعاونوا مع الأولمبياد ضمن مجتمعه العلمي والتقني." },
    { name:"Sarah Albarri", nameAr:"سارة البري", role:"Past Collaborating Expert", roleAr:"خبيرة متعاونة سابقاً", linkedin:"https://www.linkedin.com/in/sarah-albarri/", image:"assets/sarah-albarri.jpg", summary:"A member of the wider expert community that has collaborated with the Olympiad.", summaryAr:"من الخبراء الذين تعاونوا مع الأولمبياد ضمن مجتمعه العلمي والتقني." }
  ]
};

/* Verified achievements supplied by the SOAI team. */
const achievements = [
  { medal:"Silver", event:"IOAI", count:1, medalAr:"فضية", eventAr:"IOAI" },
  { medal:"Bronze", event:"IOAI", count:1, medalAr:"برونزية", eventAr:"IOAI" },
  { medal:"Bronze", event:"APOAI", count:3, medalAr:"برونزيات", eventAr:"APOAI" }
];
const accreditations = ["IOAI", "IAIO", "APOAI", "ICO", "ICOA"];

/* Add sponsors here. Each sponsor needs a tier, name, and optional local logo path. */
const sponsors = [
  // Example: { tier: "National", name: "Sponsor Name", logo: "assets/sponsors/sponsor-name.png", website: "https://example.com" }
];

let currentLanguage = "en";

function t(key) {
  return translations[currentLanguage][key] || translations.en[key] || key;
}

function applyTranslations() {
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  document.body.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[currentLanguage][key]) element.innerHTML = translations[currentLanguage][key];
  });
  const toggle = document.getElementById("languageToggle");
  if (toggle) {
    toggle.textContent = currentLanguage === "en" ? "AR" : "EN";
    toggle.setAttribute("aria-label", currentLanguage === "en" ? "التبديل إلى العربية" : "Switch to English");
  }
  renderPeople();
  renderAchievements();
  renderSponsors();
  renderSectionContactBars();
}

function initials(name) {
  return name.split(/\s+/).slice(0, 2).map(part => part.charAt(0)).join("").toUpperCase();
}

function createPersonCard(person, group, index) {
  const name = currentLanguage === "ar" ? person.nameAr : person.name;
  const role = currentLanguage === "ar" ? person.roleAr : person.role;
  const summary = currentLanguage === "ar" ? person.summaryAr : person.summary;
  const card = document.createElement("a");
  card.className = "person-card";
  card.href = person.linkedin;
  card.target = "_blank";
  card.rel = "noopener noreferrer";
  card.setAttribute("aria-label", `${name} — ${role}. ${t("linkedin")}`);
  card.innerHTML = `
    <span class="card-arrow" aria-hidden="true">↗</span>
    <div class="person-top">
      <div class="person-avatar">${person.image ? `<img src="${person.image}" alt="${name}" loading="lazy" onerror="this.remove(); this.parentElement.textContent='${initials(name)}';">` : initials(name)}</div>
      <div><h3 class="person-name"></h3><p class="person-role"></p></div>
    </div>
    <p class="person-summary"></p>
    <div class="person-card-footer"><span class="card-hint"></span><span class="person-action">${t("linkedin")} ↗</span></div>
  `;
  card.querySelector(".person-name").textContent = name;
  card.querySelector(".person-role").textContent = role;
  card.querySelector(".person-summary").textContent = summary;
  card.querySelector(".card-hint").textContent = t("cardTap");
  return card;
}

function renderPeople() {
  const groups = [
    ["organizers", "organizersGrid"],
    ["scientific", "scientificGrid"],
    ["coaches", "coachesGrid"],
    ["experts", "expertsGrid"]
  ];
  groups.forEach(([group, elementId]) => {
    const target = document.getElementById(elementId);
    if (!target) return;
    target.innerHTML = "";
    people[group].forEach((person, index) => target.appendChild(createPersonCard(person, group, index)));
  });
}

function renderAchievements() {
  const target = document.getElementById("achievementGrid");
  if (!target) return;
  target.innerHTML = achievements.map(item => `
    <article class="achievement-card">
      <span class="achievement-count">${item.count}</span>
      <span class="achievement-medal">${currentLanguage === "ar" ? item.medalAr : item.medal}</span>
      <strong>${item.event}</strong>
      <small>${currentLanguage === "ar" ? "ميدالية دولية" : "International medal"}</small>
    </article>`).join("");
  const acc = document.getElementById("accreditationList");
  if (acc) acc.innerHTML = accreditations.map(name => `<span class="accreditation-pill">${name}</span>`).join("");
}

function renderSponsors() {
  const target = document.getElementById("sponsorTiers");
  if (!target) return;
  target.innerHTML = "";
  const tiers = ["National", "Platinum", "Gold", "Silver"];
  const tierLabels = currentLanguage === "ar"
    ? { National:"الشريك الوطني", Platinum:"الفئة البلاتينية", Gold:"الفئة الذهبية", Silver:"الفئة الفضية" }
    : { National:"National Partners", Platinum:"Platinum", Gold:"Gold", Silver:"Silver" };
  tiers.forEach(tier => {
    const tierSponsors = sponsors.filter(sponsor => sponsor.tier.toLowerCase() === tier.toLowerCase());
    const section = document.createElement("section");
    section.className = "sponsor-tier";
    const list = tierSponsors.length ? tierSponsors.map(sponsor => {
      const logo = sponsor.logo ? `<img src="${sponsor.logo}" alt="${sponsor.name} logo" loading="lazy">` : "";
      const name = `<span>${sponsor.name}</span>`;
      const content = `${logo}${name}`;
      return sponsor.website
        ? `<a class="sponsor-placeholder" href="${sponsor.website}" target="_blank" rel="noopener noreferrer">${content}</a>`
        : `<div class="sponsor-placeholder">${content}</div>`;
    }).join("") : `<div class="sponsor-placeholder">${t("noSponsors")}</div>`;
    section.innerHTML = `<div class="sponsor-tier-head"><h3>${tierLabels[tier]}</h3><span>${String(tierSponsors.length).padStart(2, "0")} ${currentLanguage === "ar" ? "شريك" : "PARTNERS"}</span></div><div class="sponsor-list">${list}</div>`;
    target.appendChild(section);
  });
}

function renderSectionContactBars() {
  document.querySelectorAll(".section-contact").forEach((container, index) => {
    const sectionName = container.dataset.section || `Section ${index + 1}`;
    container.innerHTML = `
      <form class="section-contact-inner" data-form-section="${sectionName}">
        <label>${currentLanguage === "ar" ? "لديك استفسار؟" : "A question about this section?"}</label>
        <input type="text" name="name" required aria-label="${t("formName")}" placeholder="${currentLanguage === "ar" ? "اسمك" : "Your name"}">
        <input type="email" name="email" required aria-label="${t("formEmail")}" placeholder="${currentLanguage === "ar" ? "بريدك الإلكتروني" : "Your email"}">
        <textarea name="message" required aria-label="${t("formMessage")}" placeholder="${currentLanguage === "ar" ? "اكتب رسالتك هنا..." : "Write your message..."}"></textarea>
        <button type="submit">${currentLanguage === "ar" ? "إرسال" : "Send"} ↗</button>
        <span class="contact-status" role="status" aria-live="polite"></span>
      </form>`;
  });
  attachFormHandlers();
}

function mailtoFallback(form, sectionName) {
  const data = new FormData(form);
  const subject = encodeURIComponent(`SOAI Website — ${sectionName}`);
  const body = encodeURIComponent(
    `Section: ${sectionName}\nName: ${data.get("name") || ""}\nEmail: ${data.get("email") || ""}\nOrganization: ${data.get("organization") || ""}\nSponsorship category: ${data.get("sponsorship_category") || ""}\n\nMessage:\n${data.get("message") || ""}`
  );
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

async function submitForm(form) {
  const sectionName = form.dataset.formSection || "Website Contact";
  const status = form.querySelector(".form-status, .contact-status");
  const submitButton = form.querySelector('button[type="submit"]');
  const originalButtonText = submitButton ? submitButton.textContent : "";
  if (status) status.textContent = t("formSending");
  if (submitButton) submitButton.disabled = true;

  const data = new FormData(form);
  data.append("_subject", `SOAI Website — ${sectionName}`);
  data.append("_template", "table");
  data.append("_captcha", "false");

  try {
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      body: data,
      headers: { "Accept": "application/json" }
    });
    const result = await response.json();
    if (!response.ok || result.success === "false" || result.success === false) {
      throw new Error(result.message || "Form submission failed");
    }
    if (status) status.textContent = t("formSuccess");
    form.reset();
  } catch (error) {
    if (status) {
      status.textContent = t("formError");
      const fallback = document.createElement("a");
      fallback.href = mailtoFallback(form, sectionName);
      fallback.className = "form-fallback-link";
      fallback.textContent = t("formFallback");
      fallback.style.cssText = "display:inline-block;margin-inline-start:8px;color:#72e0df;font-weight:700;";
      status.appendChild(fallback);
    }
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      if (originalButtonText) submitButton.textContent = originalButtonText;
    }
  }
}

function attachFormHandlers() {
  document.querySelectorAll("form[data-form-section]").forEach(form => {
    if (form.dataset.handlerAttached === "true") return;
    form.dataset.handlerAttached = "true";
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      submitForm(form);
    });
  });
}

function setupNavigation() {
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("primaryNav");
  if (menuToggle && nav) menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  });
  if (nav && menuToggle) nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));
  const languageToggle = document.getElementById("languageToggle");
  if (languageToggle) languageToggle.addEventListener("click", () => {
    currentLanguage = currentLanguage === "en" ? "ar" : "en";
    applyTranslations();
  });
}

function setupReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => element.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  elements.forEach(element => observer.observe(element));
}

document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();
  setupNavigation();
  renderPeople();
  renderAchievements();
  renderSponsors();
  renderSectionContactBars();
  attachFormHandlers();
  setupReveal();
});
