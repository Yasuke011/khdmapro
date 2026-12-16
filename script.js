let currentLang = localStorage.getItem('khadma-lang') || 'ar';
const translations = {
  ar: {
    site_title:"KhedmaPro — لقى خدمتك", logo_sub:"لقى خدمتك",
    nav_home:"الرئيسية", nav_jobs:"المناصب", nav_how:"كيفاش كنخدمو", nav_about:"علينا",
    nav_all:"الكل", my_apps:"طلباتي", menu_title:"ابحث عن فرصة", lang_label:"اللغة", btn_post_job:"انشر منصب", btn_company:"انشر منصب",
    hero_label:"لقى فرصتك الجاية", hero_title:"المستقبل ديالك كيبدا هنا.",
    hero_sub:"شركات مغربية كتنشر مناصب شاغرة بالصالير والشهادات المطلوبة. قلب، قارن، ودفع الـCV ديالك فدقيقة — بلا وسيط.",
    btn_find_jobs:"شوف المناصب", btn_for_employers:"أنا شركة", btn_see:"شوف المناصب",
    search_label:"بحث سريع", search_ph:"قلب: محاسب، مصمم، سائق، ممرض...",
    all_cities:"جميع المدن", btn_search:"بحث",
    hero_note_t:"صاليرات واضحة من الأول", hero_note_d:"كل منصب كيبيّن الصالير، نوع العقد، والشهادة المطلوبة قبل ما تدفع.",
    popular_label:"رائج:", jobs_sub:"تصفح المناصب المتاحة وقارن بالصالير والشهادة المطلوبة.", btn_reset_short:"إعادة تعيين",
    f_mode_all:"جميع الأنماط", view_details:"شوف التفاصيل",
    stat_jobs:"منصب شاغر حالياً", stat_companies:"شركة كتنشر هنا", stat_cities:"مدينة مشمولة",
    cat_label:"تصفح حسب المجال", cat_title:"استكشف المجالات", view_all_cats:"عرض جميع المجالات",
    cat_sub:"ربعة مجالات، مناصب محدثة من الشركات مباشرة — اختر واحد باش تشوف غير المناصب ديالو.",
    cat_info:"معلوميات", cat_com:"تجارة / بيع", cat_health:"صحة", cat_other:"أخرى",
    browse_label:"المناصب الشاغرة", all_jobs:"جميع المناصب الشاغرة", jobs_count:"منصب شاغر", total_jobs:"في المجموع",
    free_note:"التقديم مجاني — بلا وسيط. الشركة كتوصل بطلبك مباشرة.",
    filters_title:"الفلاتر", filters_sub:"ضيّق النتائج باش تلقى المناسب ليك.",
    f_category:"المجال", all_cats:"جميع المجالات", f_city:"المدينة", f_salary:"الصالير",
    all_salaries:"جميع الصاليرات", sal1:"أقل من 4000 درهم", sal2:"4000 - 8000 درهم", sal3:"8000 - 15000 درهم", sal4:"أكثر من 15000 درهم",
    f_contract:"نوع العقد", all_types:"كل الأنواع", btn_reset:"إعادة تعيين الفلاتر",
    saved:"المحفوظة", sort_featured:"المميزة أولاً", sort_salary_desc:"الصالير: من الأعلى", sort_salary_asc:"الصالير: من الأقل", sort_newest:"الأحدث",
    empty_title:"لم نجد أي منصب", empty_sub:"جرّب مدينة أخرى أو صالير آخر، ولا عاود تعيين الفلاتر.",
    how_label:"كيفاش كنخدمو", how_title:"ثلاث خطوات بسيطة",
    how1_t:"لقى فرصتك", how1_d:"قلّب بالمدينة، الصالير، والمجال. شوف الشهادات والمستوى المطلوب قبل ما تدفع.",
    how2_t:"جهّز طلبك", how2_d:"عمّر سميتك، نمرتك، وطلّع الـCV ديالك PDF ولا صورة. كتوصل للشركة مباشرة عبر واتساب والإيميل.",
    how3_t:"تواصل مع الشركات", how3_d:"إلا عجبهم البروفايل ديالك، الشركة كتعيّط ليك فواتساب ولا إيميل للمقابلة.",
    about_label:"علينا", about_title:"توظيف مغربي، بلا تعقيدات.",
    about_d:"KhedmaPro كيجمع المناصب الشاغرة من شركات مغربية فبلاصة وحدة — بالصالير، نوع العقد، والشهادة المطلوبة واضحين من الأول. بلا وسطاء، بلا رسوم على الباحثين عن عمل.",
    about_p1:"صاليرات ونوع العقد معروضين فكل منصب", about_p2:"الطلب كيوصل الشركة عبر واتساب والإيميل", about_p3:"النشر للشركات مجاني",
    emp_label:"للشركات", emp_title:"لقى المرشح الجاي ديالك.",
    emp_d:"انشر منصبك بالصالير والشهادة المطلوبة، واستقبل الطلبات بالـCV مباشرة فواتساب والإيميل ديالك.",
    emp_p1:"النشر مجاني وكياخد دقيقة وحدة", emp_p2:"المرشحون كيوصلوك بالشهادة والتجربة ديالهم", emp_p3:"بلا وسطاء وبلا عمولات",
    foot_seekers:"الباحثون عن عمل", foot_employers:"الشركات", foot_platform:"المنصة",
    footer_desc:"مناصب شاغرة من شركات مغربية، بالصالير والشهادات المطلوبة — ودفع الـCV فدقيقة.",
    footer_slogan:"خدمتك كتسناك", footer_rights:"© 2026 KhedmaPro المغرب. جميع الحقوق محفوظة.",
    salary_label:"الصالير الشهري", deadline_label:"آخر أجل", desc_title:"وصف المنصب", req_title:"الشهادات والمستوى المطلوب", skills_title:"المهارات",
    contact_phone:"واتساب", contact_email:"الإيميل",
    btn_apply:"دفع الـCV ديالي لهاد المنصب", warn:"نصيحة: عمرك ما تخلّص باش تخدم. أي شركة طلبات منك فلوس قبل المقابلة راه نصّابة.",
    apply_title:"دفع الطلب", f_name:"الاسم الكامل *", f_name_ph:"مثال: سارة العلوي", f_phone:"رقم واتساب *", f_email:"الإيميل", f_level:"المستوى الدراسي / الشهادة ديالك *", f_exp:"سنوات التجربة", f_cv:"الـCV ديالك (PDF ولا صورة) *", f_msg:"رسالة للشركة", f_msg_ph:"أنا متحمس(ة) لهاد المنصب حيت...", btn_send:"صيفط الطلب ديالي",
    pub_title:"انشر منصب شاغر — للشركات", p_company:"اسم الشركة *", p_job:"اسم المنصب *", p_job_ph:"مثال: محاسب", p_field:"المجال *", p_city:"المدينة *", p_salary:"الصالير (درهم/شهر) *", p_type:"نوع العقد *", p_mode:"طريقة العمل", p_diploma:"الشهادة المطلوبة *", p_level:"المستوى المطلوب", p_skills:"المهارات المطلوبة", p_desc:"وصف المنصب *", p_phone:"رقم واتساب الشركة *", p_email:"إيميل الشركة *", p_deadline:"آخر أجل", p_logo:"لوغو الشركة (رابط)", p_submit:"نشر المنصب الآن",
    my_apps_title:"طلباتي", currency:"درهم", per_month:"/ شهر", diploma_label:"الشهادة", level_label:"المستوى",
    view_position:"شوف المنصب", details:"شوف المنصب", premium:"مميز", waiting:"في انتظار الرد",
    no_apps:"مازال ما دفعتي حتى طلب. قلب على خدمة ودفع الـCV ديالك!",
    open_label:"مفتوح", published_success:"تم نشر المنصب بنجاح!", application_sent:"تم تسجيل طلبك! تحقق من واتساب والإيميل لإرساله للشركة."
  },
  fr: {
    site_title:"KhedmaPro — Trouvez votre emploi", logo_sub:"Trouvez votre emploi",
    nav_home:"Accueil", nav_jobs:"Postes", nav_how:"Comment ça marche", nav_about:"À propos",
    nav_all:"Tous", my_apps:"Mes candidatures", menu_title:"Rechercher un poste", lang_label:"Langue", btn_post_job:"Publier un poste", btn_company:"Publier un poste",
    hero_label:"Trouvez votre prochaine opportunité", hero_title:"Votre avenir commence ici.",
    hero_sub:"Des entreprises marocaines publient leurs postes avec le salaire et les diplômes requis. Cherchez, comparez et envoyez votre CV en une minute — sans intermédiaire.",
    btn_find_jobs:"Voir les postes", btn_for_employers:"Je suis une entreprise", btn_see:"Voir les postes",
    search_label:"Recherche rapide", search_ph:"Chercher : comptable, designer, chauffeur, infirmier...",
    all_cities:"Toutes les villes", btn_search:"Rechercher",
    hero_note_t:"Des salaires clairs dès le départ", hero_note_d:"Chaque poste indique le salaire, le type de contrat et le diplôme requis avant de postuler.",
    popular_label:"Populaire :", jobs_sub:"Parcourez les postes disponibles et comparez salaire et diplôme requis.", btn_reset_short:"Réinitialiser",
    f_mode_all:"Tous les modes", view_details:"Voir les détails",
    stat_jobs:"Postes vacants actuels", stat_companies:"Entreprises qui publient ici", stat_cities:"Villes couvertes",
    cat_label:"Parcourir par domaine", cat_title:"Explorez les domaines", view_all_cats:"Voir tous les domaines",
    cat_sub:"Quatre domaines, des postes publiés directement par les entreprises — choisissez-en un pour ne voir que ses postes.",
    cat_info:"Informatique", cat_com:"Commerce / Vente", cat_health:"Santé", cat_other:"Autres",
    browse_label:"Postes vacants", all_jobs:"Tous les postes vacants", jobs_count:"postes vacants", total_jobs:"au total",
    free_note:"Candidature gratuite — sans intermédiaire. L'entreprise reçoit votre demande directement.",
    filters_title:"Filtres", filters_sub:"Affinez les résultats pour trouver le poste qu'il vous faut.",
    f_category:"Domaine", all_cats:"Tous les domaines", f_city:"Ville", f_salary:"Salaire",
    all_salaries:"Tous les salaires", sal1:"Moins de 4000 MAD", sal2:"4000 - 8000 MAD", sal3:"8000 - 15000 MAD", sal4:"Plus de 15000 MAD",
    f_contract:"Type de contrat", all_types:"Tous les types", btn_reset:"Réinitialiser les filtres",
    saved:"Enregistrés", sort_featured:"À la une d'abord", sort_salary_desc:"Salaire : le plus élevé", sort_salary_asc:"Salaire : le plus bas", sort_newest:"Les plus récents",
    empty_title:"Aucun poste trouvé", empty_sub:"Essayez une autre ville ou un autre salaire, ou réinitialisez les filtres.",
    how_label:"Comment ça marche", how_title:"Trois étapes simples",
    how1_t:"Trouvez votre opportunité", how1_d:"Cherchez par ville, salaire et domaine. Voyez les diplômes et le niveau requis avant de postuler.",
    how2_t:"Préparez votre candidature", how2_d:"Remplissez votre nom, votre téléphone et téléchargez votre CV en PDF ou en photo. Il arrive directement à l'entreprise par WhatsApp et email.",
    how3_t:"Contactez les employeurs", how3_d:"Si votre profil leur plaît, l'entreprise vous appelle sur WhatsApp ou par email pour l'entretien.",
    about_label:"À propos", about_title:"Le recrutement marocain, sans complications.",
    about_d:"KhedmaPro réunit les postes vacants d'entreprises marocaines au même endroit — avec le salaire, le type de contrat et le diplôme requis affichés dès le départ. Sans intermédiaires, sans frais pour les candidats.",
    about_p1:"Salaire et type de contrat affichés sur chaque poste", about_p2:"Votre candidature arrive à l'entreprise par WhatsApp et email", about_p3:"La publication est gratuite pour les entreprises",
    emp_label:"Entreprises", emp_title:"Trouvez votre prochain collaborateur.",
    emp_d:"Publiez votre poste avec le salaire et le diplôme requis, et recevez les candidatures avec CV directement sur votre WhatsApp et votre email.",
    emp_p1:"Publication gratuite en une minute", emp_p2:"Des candidats avec leur diplôme et leur expérience", emp_p3:"Sans intermédiaires ni commissions",
    foot_seekers:"Candidats", foot_employers:"Entreprises", foot_platform:"Plateforme",
    footer_desc:"Des postes vacants d'entreprises marocaines, avec salaire et diplômes requis — et un CV envoyé en une minute.",
    footer_slogan:"Votre emploi vous attend", footer_rights:"© 2026 KhedmaPro Maroc. Tous droits réservés.",
    salary_label:"Salaire mensuel", deadline_label:"Date limite", desc_title:"Description du poste", req_title:"Diplômes et niveau requis", skills_title:"Compétences",
    contact_phone:"WhatsApp", contact_email:"Email",
    btn_apply:"Envoyer mon CV pour ce poste", warn:"Conseil : ne payez jamais pour travailler. Toute entreprise qui vous demande de l'argent avant l'entretien est une arnaque.",
    apply_title:"Postuler", f_name:"Nom complet *", f_name_ph:"Ex : Sara Alaoui", f_phone:"WhatsApp *", f_email:"Email", f_level:"Niveau d'études / Diplôme *", f_exp:"Années d'expérience", f_cv:"Votre CV (PDF ou photo) *", f_msg:"Message pour l'entreprise", f_msg_ph:"Je suis motivé(e) pour ce poste car...", btn_send:"Envoyer ma candidature",
    pub_title:"Publier un poste — Entreprises", p_company:"Nom de l'entreprise *", p_job:"Nom du poste *", p_job_ph:"Ex : Comptable", p_field:"Domaine *", p_city:"Ville *", p_salary:"Salaire (MAD/mois) *", p_type:"Type de contrat *", p_mode:"Mode de travail", p_diploma:"Diplôme requis *", p_level:"Niveau requis", p_skills:"Compétences requises", p_desc:"Description du poste *", p_phone:"WhatsApp de l'entreprise *", p_email:"Email de l'entreprise *", p_deadline:"Date limite", p_logo:"Logo de l'entreprise (lien)", p_submit:"Publier le poste maintenant",
    my_apps_title:"Mes candidatures", currency:"MAD", per_month:"/ mois", diploma_label:"Diplôme", level_label:"Niveau",
    view_position:"Voir le poste", details:"Voir le poste", premium:"À la une", waiting:"En attente de réponse",
    no_apps:"Vous n'avez pas encore postulé. Cherchez un emploi et envoyez votre CV !",
    open_label:"Ouvert", published_success:"Le poste a été publié avec succès !", application_sent:"Votre candidature est enregistrée ! Vérifiez WhatsApp et votre email pour l'envoyer à l'entreprise."
  },
  en: {
    site_title:"KhedmaPro — Find your job", logo_sub:"Find your job",
    nav_home:"Home", nav_jobs:"Find Jobs", nav_how:"How It Works", nav_about:"About",
    nav_all:"All", my_apps:"My applications", menu_title:"Search jobs", lang_label:"Language", btn_post_job:"Post a Job", btn_company:"Post a Job",
    hero_label:"Find your next opportunity", hero_title:"Your future starts here.",
    hero_sub:"Moroccan companies publish open positions with salary and required diplomas. Search, compare, and send your CV in a minute — no middleman.",
    btn_find_jobs:"Find Jobs", btn_for_employers:"For Employers", btn_see:"See jobs",
    search_label:"Quick search", search_ph:"Search: accountant, designer, driver, nurse...",
    all_cities:"All cities", btn_search:"Search",
    hero_note_t:"Clear salaries from the start", hero_note_d:"Every listing shows the salary, contract type and required diploma before you apply.",
    popular_label:"Popular:", jobs_sub:"Browse available positions and compare salary and required diploma.", btn_reset_short:"Reset",
    f_mode_all:"All modes", view_details:"View Details",
    stat_jobs:"Open positions", stat_companies:"Companies hiring here", stat_cities:"Cities covered",
    cat_label:"Browse by field", cat_title:"Explore fields", view_all_cats:"View all fields",
    cat_sub:"Four fields, positions published directly by companies — pick one to see only its openings.",
    cat_info:"IT", cat_com:"Commerce / Sales", cat_health:"Health", cat_other:"Others",
    browse_label:"Open positions", all_jobs:"All open positions", jobs_count:"vacant jobs", total_jobs:"in total",
    free_note:"Applying is free — no middleman. Your application goes straight to the company.",
    filters_title:"Filters", filters_sub:"Narrow the results to find the right fit.",
    f_category:"Field", all_cats:"All fields", f_city:"City", f_salary:"Salary",
    all_salaries:"All salaries", sal1:"Less than 4000 MAD", sal2:"4000 - 8000 MAD", sal3:"8000 - 15000 MAD", sal4:"More than 15000 MAD",
    f_contract:"Contract type", all_types:"All types", btn_reset:"Reset filters",
    saved:"Saved", sort_featured:"Featured first", sort_salary_desc:"Salary: high to low", sort_salary_asc:"Salary: low to high", sort_newest:"Newest first",
    empty_title:"No job found", empty_sub:"Try another city or salary range, or reset the filters.",
    how_label:"How it works", how_title:"Three simple steps",
    how1_t:"Find your opportunity", how1_d:"Search by city, salary and field. See the required diplomas and level before you apply.",
    how2_t:"Prepare your application", how2_d:"Enter your name and phone, and upload your CV as a PDF or image. It goes straight to the company via WhatsApp and email.",
    how3_t:"Connect with employers", how3_d:"If they like your profile, the company will call you on WhatsApp or email you to arrange an interview.",
    about_label:"About us", about_title:"Moroccan hiring, without the hassle.",
    about_d:"KhedmaPro brings together open positions from Moroccan companies in one place — with salary, contract type and required diploma shown up front. No middlemen, and no fees for job seekers.",
    about_p1:"Salary and contract type shown on every listing", about_p2:"Your application reaches the company via WhatsApp and email", about_p3:"Publishing is free for companies",
    emp_label:"For employers", emp_title:"Find your next hire.",
    emp_d:"Publish your position with the salary and required diploma, and receive applications with CVs directly on your WhatsApp and email.",
    emp_p1:"Free to publish in about a minute", emp_p2:"Candidates arrive with their diploma and experience", emp_p3:"No middlemen, no commissions",
    foot_seekers:"Job seekers", foot_employers:"Employers", foot_platform:"Platform",
    footer_desc:"Open positions from Moroccan companies, with salary and required diplomas — and a CV sent in a minute.",
    footer_slogan:"Your job is waiting for you", footer_rights:"© 2026 KhedmaPro Morocco. All rights reserved.",
    salary_label:"Monthly salary", deadline_label:"Deadline", desc_title:"Job description", req_title:"Required diplomas and level", skills_title:"Skills",
    contact_phone:"WhatsApp", contact_email:"Email",
    btn_apply:"Send my CV for this job", warn:"Tip: never pay to get a job. Any company asking for money before an interview is a scam.",
    apply_title:"Apply", f_name:"Full name *", f_name_ph:"E.g. Sara Alaoui", f_phone:"WhatsApp number *", f_email:"Email", f_level:"Education / Diploma *", f_exp:"Years of experience", f_cv:"Your CV (PDF or image) *", f_msg:"Message to the company", f_msg_ph:"I am motivated for this job because...", btn_send:"Send my application",
    pub_title:"Post a job — For companies", p_company:"Company name *", p_job:"Job title *", p_job_ph:"E.g. Accountant", p_field:"Field *", p_city:"City *", p_salary:"Salary (MAD/month) *", p_type:"Contract type *", p_mode:"Work mode", p_diploma:"Required diploma *", p_level:"Required level", p_skills:"Required skills", p_desc:"Job description *", p_phone:"Company WhatsApp *", p_email:"Company email *", p_deadline:"Deadline", p_logo:"Company logo (link)", p_submit:"Publish the job now",
    my_apps_title:"My applications", currency:"MAD", per_month:"/ month", diploma_label:"Diploma", level_label:"Level",
    view_position:"View Position", details:"View Position", premium:"Featured", waiting:"Awaiting response",
    no_apps:"You haven't applied yet. Find a job and send your CV!",
    open_label:"Open", published_success:"Job published successfully!", application_sent:"Your application is saved! Check WhatsApp and email to send it to the company."
  }
};

const LANG_LABELS = {ar:'AR', fr:'FR', en:'EN'};
function t(key){ return (translations[currentLang] && translations[currentLang][key]) || key; }
const CAT_KEYS = {informatique:'cat_info', commerce:'cat_com', sante:'cat_health', autre:'cat_other'};
function catName(c){ return t(CAT_KEYS[c] || 'cat_other'); }
function setLang(lang){
  currentLang = lang;
  localStorage.setItem('khadma-lang', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('site_title');
  document.querySelectorAll('.lang-option').forEach(o=>{
    const act=o.dataset.lang===lang;
    o.classList.toggle('active', act);
    o.setAttribute('aria-selected', act?'true':'false');
  });
  document.querySelectorAll('.lang-current').forEach(el=>{ el.textContent=LANG_LABELS[lang]||lang; });
  document.querySelectorAll('[data-i18n]').forEach(el=>{ let k=el.dataset.i18n; if(translations[lang][k]) el.textContent=translations[lang][k]; });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{ let k=el.dataset.i18nPlaceholder; if(translations[lang][k]) el.placeholder=translations[lang][k]; });
  if(!showOnlyFav){
    const lt=document.getElementById('listTitle');
    if(lt) lt.textContent = currentCat==='all' ? t('all_jobs') : catName(currentCat);
  }
  document.querySelectorAll('select[data-cd-init]').forEach(syncCustomDropdown);
  render();
}

let jobs = JSON.parse(localStorage.getItem('khadma-jobs')||'null') || [
  {id:1,cat:'informatique',company:'Atlas Tech',title:'مطور ويب Front-End',city:'الدار البيضاء',salary:8000,type:'CDI',mode:'مختلط',diploma:'Licence - Bac+3',level:'متوسط - 1-3 سنوات',skills:['HTML','CSS','JavaScript','React'],desc:'كنقلبو على مطور ويب كيعرف React و Tailwind.',phone:'212612345678',email:'contact@atlastech.ma',deadline:'2026-12-30',logo:'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80',premium:true},
  {id:2,cat:'commerce',company:'Maroc Market',title:'بائع / بائعة في متجر',city:'طنجة',salary:4000,type:'CDI',mode:'حضوري',diploma:'Bac',level:'مبتدئ - بدون تجربة',skills:['التواصل','البيع','الفرنسية'],desc:'متجر كبير في طنجة كيقلب على بائع. ماشي ضروري تكون عندك تجربة.',phone:'212612345678',email:'recrutement@marocmarket.ma',deadline:'2026-12-25',logo:'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=200&q=80',premium:true},
  {id:3,cat:'sante',company:'Clinique Al Amal',title:'ممرضة / ممرض',city:'الرباط',salary:7000,type:'CDI',mode:'حضوري',diploma:'دبلوم OFPPT',level:'متوسط - 1-3 سنوات',skills:['تمريض','إسعافات','الفرنسية'],desc:'مصحة خاصة كتقلب على ممرض(ة) للعمل بنظام المناوبة.',phone:'212612345678',email:'rh@cliniquealamal.ma',deadline:'2027-01-10',logo:'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=200&q=80',premium:false},
  {id:4,cat:'informatique',company:'DesignPro',title:'مصمم غرافيك - عن بعد',city:'مراكش',salary:5500,type:'Freelance',mode:'عن بعد',diploma:'Bac+2',level:'متوسط - 1-3 سنوات',skills:['Photoshop','Illustrator','Canva'],desc:'خدمة عن بعد 100%. كتصايب تصاميم للسوشيال ميديا.',phone:'212612345678',email:'hello@designpro.ma',deadline:'2026-12-28',logo:'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200&q=80',premium:false},
  {id:5,cat:'commerce',company:'Banque Populaire',title:'محاسب مبتدئ - Stage',city:'أكادير',salary:3000,type:'Stage',mode:'حضوري',diploma:'Licence - Bac+3',level:'مبتدئ - بدون تجربة',skills:['Excel','المحاسبة'],desc:'ستاج 6 شهور مع إمكانية التوظيف.',phone:'212612345678',email:'stage@banquepopulaire.ma',deadline:'2027-01-05',logo:'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=200&q=80',premium:false},
  {id:6,cat:'autre',company:'TransLog Maroc',title:'سائق توصيل - رخصة B',city:'فاس',salary:4500,type:'CDD',mode:'حضوري',diploma:'بدون شهادة',level:'متوسط - 1-3 سنوات',skills:['رخصة B','معرفة المدينة'],desc:'كنقلبو على سائق توصيل. خاصك تكون عندك رخصة B.',phone:'212612345678',email:'contact@translog.ma',deadline:'2026-12-31',logo:'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=200&q=80',premium:false},
];

let myApps = JSON.parse(localStorage.getItem('khadma-apps')||'[]');
let favs = new Set();
try { favs = new Set(JSON.parse(localStorage.getItem('khadma-favs')||'[]')); } catch(e){ favs = new Set(); }
let currentCat='all', showOnlyFav=false, currentJob=null, tempCVName="";
let statsAnimated=false, statsIOHandledByGsap=false, lastFocused=null, uiInitialized=false;

function escapeHtml(v){
  return String(v==null?'':v).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function safeLogoUrl(url){
  const u = String(url||'').trim();
  return /^https?:\/\/[^\s"'<>]+$/i.test(u) ? u : '';
}
function initials(name){
  const parts = String(name||'?').trim().split(/\s+/).filter(Boolean);
  return (parts.slice(0,2).map(p=>p.charAt(0)).join('') || '?').toUpperCase();
}
const ICON = {
  bookmark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  arrow:'<svg class="flip-rtl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
  briefcase:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="7" rx="2"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'
};

function scrollToJobs(){
  const el=document.getElementById('jobs');
  if(el) el.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
}
function updateListTitle(){
  const lt=document.getElementById('listTitle'); if(!lt) return;
  lt.textContent = showOnlyFav ? t('saved') : (currentCat==='all' ? t('all_jobs') : catName(currentCat));
}
function getFilterValue(name){
  const el=document.getElementById(name);
  return el ? el.value : 'all';
}
function setFilterValue(name,v){
  const el=document.getElementById(name);
  if(el){ el.value=v; if(el.dataset.cdInit) syncCustomDropdown(el); }
}
function filterCat(c, scroll=true){
  currentCat=c; showOnlyFav=false;
  setFilterValue('filterCategory',c);
  updateListTitle(); render();
  if(scroll) scrollToJobs();
}
function setCategoryFilter(c){
  currentCat=c; showOnlyFav=false;
  updateListTitle(); render();
}
function showFav(){ showOnlyFav=true; updateListTitle(); render(); scrollToJobs(); }
function toggleSavedView(){
  if(showOnlyFav){ showOnlyFav=false; updateListTitle(); render(); }
  else showFav();
}
function resetFilters(){
  currentCat='all'; showOnlyFav=false;
  const set=(id,v)=>{const el=document.getElementById(id); if(el){ el.value=v; if(el.dataset.cdInit) syncCustomDropdown(el); }};
  set('searchInput',''); set('navCity','all'); set('navType','all'); set('sortBy','featured');
  setFilterValue('filterCity','all'); setFilterValue('filterSalary','all');
  setFilterValue('filterType','all'); setFilterValue('filterCategory','all'); setFilterValue('filterMode','all');
  updateListTitle(); render();
}
function submitNavSearch(){
  const c=document.getElementById('navCity'); if(c) setFilterValue('filterCity',c.value);
  const t=document.getElementById('navType'); if(t) setFilterValue('filterType',t.value);
  render(); closeNavMenu(); scrollToJobs();
}
/* ---------- Language dropdown (GSAP-enhanced, fallback-safe) ---------- */
function langMenuAnim(menu, opening){
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!window.gsap || reduce){
    menu.hidden = !opening;
    if(opening){ menu.style.opacity='1'; menu.style.transform='none'; }
    return;
  }
  gsap.killTweensOf(menu);
  if(opening){
    menu.hidden=false;
    gsap.fromTo(menu,{opacity:0,y:-6,scale:.98},{opacity:1,y:0,scale:1,duration:.22,ease:'power2.out',clearProps:'transform'});
  }else{
    gsap.to(menu,{opacity:0,y:-4,scale:.99,duration:.16,ease:'power2.in',onComplete:()=>{ menu.hidden=true; menu.style.opacity=''; }});
  }
}
function closeLangMenus(){
  document.querySelectorAll('.lang-select').forEach(w=>{
    const menu=w.querySelector('.lang-menu'), btn=w.querySelector('.lang-toggle');
    if(menu && !menu.hidden){
      w.classList.remove('open');
      if(btn) btn.setAttribute('aria-expanded','false');
      langMenuAnim(menu,false);
    }
  });
}
function toggleLangMenu(event,btn){
  event.stopPropagation();
  const wrap=btn.closest('.lang-select');
  const menu=wrap.querySelector('.lang-menu');
  const wasOpen=wrap.classList.contains('open');
  closeLangMenus();
  if(!wasOpen){
    closeNavMenu();
    wrap.classList.add('open');
    btn.setAttribute('aria-expanded','true');
    langMenuAnim(menu,true);
  }
}
function selectLang(lang){ setLang(lang); closeLangMenus(); }

/* ---------- Expandable navbar menu panel (GSAP-enhanced, fallback-safe) ---------- */
function navMenuOpen(){
  const p=document.getElementById('navPanel');
  return !!(p && p.dataset.open==='1');
}
function openNavMenu(){
  const panel=document.getElementById('navPanel');
  const btn=document.getElementById('menuBtn');
  if(!panel) return;
  closeLangMenus(); closeAllCustomDropdowns();
  const navCity=document.getElementById('navCity');
  const navType=document.getElementById('navType');
  if(navCity){ navCity.value=getFilterValue('filterCity'); if(navCity.dataset.cdInit) syncCustomDropdown(navCity); }
  if(navType){ navType.value=getFilterValue('filterType'); if(navType.dataset.cdInit) syncCustomDropdown(navType); }
  panel.dataset.open='1'; panel.hidden=false;
  if(btn){ btn.classList.add('open'); btn.setAttribute('aria-expanded','true'); }
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(window.gsap && !reduce){
    gsap.killTweensOf(panel);
    gsap.fromTo(panel,{opacity:0,y:-10,scale:.98},{opacity:1,y:0,scale:1,duration:.3,ease:'power2.out',
      onComplete:()=>{ panel.style.opacity=''; panel.style.transform=''; }});
    gsap.fromTo(panel.querySelectorAll('.nav-panel-title, .nav-search-inner > *, .nav-panel-item'),
      {opacity:0,y:8},{opacity:1,y:0,duration:.28,stagger:.04,ease:'power2.out',clearProps:'transform,opacity',delay:.05});
  }else{
    panel.style.opacity='1';
  }
}
function closeNavMenu(){
  const panel=document.getElementById('navPanel');
  const btn=document.getElementById('menuBtn');
  if(!panel || !navMenuOpen()) return;
  panel.dataset.open='';
  if(btn){ btn.classList.remove('open'); btn.setAttribute('aria-expanded','false'); }
  closeAllCustomDropdowns();
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(window.gsap && !reduce){
    gsap.killTweensOf(panel);
    gsap.to(panel,{opacity:0,y:-8,scale:.98,duration:.2,ease:'power2.in',
      onComplete:()=>{ panel.hidden=true; panel.style.opacity=''; panel.style.transform=''; }});
  }else{
    panel.hidden=true; panel.style.opacity=''; panel.style.transform='';
  }
}
function toggleNavMenu(event,btn){
  if(event) event.stopPropagation();
  if(navMenuOpen()) closeNavMenu(); else openNavMenu();
}
function navSearchEnter(e){
  if(e.key==='Enter'){ closeNavMenu(); scrollToJobs(); }
}
function toggleFilters(){
  const panel=document.getElementById('filtersPanel'); if(!panel) return;
  const open=panel.classList.toggle('open');
  const btn=document.getElementById('filterToggleBtn'); if(btn) btn.setAttribute('aria-expanded', open?'true':'false');
}

function updateStats(){
  const companies = new Set(jobs.map(j=>j.company)).size;
  const cities = new Set(jobs.map(j=>j.city)).size;
  const setStat=(id,val)=>{
    const el=document.getElementById(id); if(!el) return;
    el.dataset.count = val;
    if(statsAnimated || window.__kpStatsDone) el.textContent = val;
  };
  setStat('statJobs', jobs.length);
  setStat('statCompanies', companies);
  setStat('statCities', cities);
  Object.keys(CAT_KEYS).forEach(c=>{
    const el=document.getElementById('catCount-'+c);
    if(el) el.textContent = jobs.filter(j=>j.cat===c).length;
  });
}

function render(){
  const qEl=document.getElementById('searchInput');
  const sortEl=document.getElementById('sortBy');
  if(!qEl || !document.getElementById('grid')) return;
  const q=qEl.value.toLowerCase();
  const city=getFilterValue('filterCity');
  const sal=getFilterValue('filterSalary');
  const typ=getFilterValue('filterType');
  const mode=getFilterValue('filterMode');
  const sort=sortEl ? sortEl.value : 'featured';
  let list=jobs.filter(j=>{
    if(currentCat!=='all' && j.cat!==currentCat) return false;
    if(showOnlyFav && !favs.has(j.id)) return false;
    if(city!=='all' && !String(j.city).includes(city)) return false;
    if(typ!=='all' && j.type!==typ) return false;
    if(mode!=='all' && j.mode!==mode) return false;
    if(q && !(String(j.title).toLowerCase().includes(q)||String(j.company).toLowerCase().includes(q)||String(j.city).toLowerCase().includes(q)||(j.skills||[]).join(' ').toLowerCase().includes(q))) return false;
    if(sal!=='all'){let [min,max]=sal.split('-').map(Number); if(j.salary<min||j.salary>max) return false;}
    return true;
  });
  if(sort==='salary-desc') list.sort((a,b)=>b.salary-a.salary);
  else if(sort==='salary-asc') list.sort((a,b)=>a.salary-b.salary);
  else if(sort==='newest') list.sort((a,b)=>b.id-a.id);
  else list.sort((a,b)=>((b.premium?1:0)-(a.premium?1:0)) || (b.id-a.id));

  const setText=(id,val)=>{const el=document.getElementById(id); if(el) el.textContent=val;};
  setText('countTotal', jobs.length);
  setText('listCount', list.length+' '+t('jobs_count'));
  setText('favCount', favs.size);
  const savedBtn=document.getElementById('savedBtn');
  if(savedBtn) savedBtn.classList.toggle('active', showOnlyFav);
  updateStats();

  const emptyEl=document.getElementById('empty');
  if(emptyEl) emptyEl.classList.toggle('hidden', list.length>0);

  document.getElementById('grid').innerHTML = list.map(j=>{
    const logo=safeLogoUrl(j.logo).replace(/([?&])w=200(&|$)/,'$1w=900$2');
    const skills=(j.skills||[]).slice(0,3).map(s=>'<span class="tag">'+escapeHtml(s)+'</span>').join('')
      + ((j.skills||[]).length>3 ? '<span class="tag">+'+((j.skills||[]).length-3)+'</span>' : '');
    const saved=favs.has(j.id);
    return '<article class="card" tabindex="0" onclick="openDetail('+Number(j.id)+')" onkeydown="if(event.key===\'Enter\')openDetail('+Number(j.id)+')">'
      + '<div class="card-media">'
      +   '<span class="media-fallback">'+escapeHtml(initials(j.company))+'</span>'
      +   (logo ? '<img src="'+escapeHtml(logo)+'" alt="" loading="lazy" onerror="this.style.display=\'none\'">' : '')
      +   '<div class="media-shade"></div>'
      +   '<div class="media-tags">'
      +     '<span class="media-tag">'+escapeHtml(j.type)+'</span>'
      +     '<span class="media-tag">'+escapeHtml(j.mode)+'</span>'
      +     (j.premium ? '<span class="media-tag">'+escapeHtml(t('premium'))+'</span>' : '')
      +   '</div>'
      +   '<button class="bookmark-btn media-bookmark'+(saved?' saved':'')+'" aria-pressed="'+saved+'" aria-label="Save job" onclick="event.stopPropagation();toggleFav('+Number(j.id)+')">'+ICON.bookmark+'</button>'
      + '</div>'
      + '<div class="card-body">'
      +   '<div class="card-company">'+escapeHtml(j.company)+'</div>'
      +   '<h3 class="job-title">'+escapeHtml(j.title)+'</h3>'
      +   '<div class="meta-line">'
      +     '<span style="display:inline-flex;align-items:center;gap:5px">'+ICON.pin+escapeHtml(j.city)+'</span><span class="meta-sep">•</span>'
      +     '<span>'+escapeHtml(j.diploma)+'</span>'
      +   '</div>'
      +   '<p class="job-desc">'+escapeHtml(j.desc)+'</p>'
      +   '<div class="req-line">'+escapeHtml(t('level_label'))+': <b>'+escapeHtml(j.level)+'</b></div>'
      +   (skills ? '<div class="skill-row">'+skills+'</div>' : '')
      +   '<div class="card-foot">'
      +     '<div class="salary-stack"><span class="salary">'+Number(j.salary).toLocaleString()+' '+escapeHtml(t('currency'))+'</span><span class="salary-per">'+escapeHtml(t('per_month'))+'</span>'
      +     (j.deadline ? '<span class="deadline-line">'+escapeHtml(t('deadline_label'))+': '+escapeHtml(j.deadline)+'</span>' : '')
      +     '</div>'
      +     '<button class="view-btn" onclick="event.stopPropagation();openDetail('+Number(j.id)+')">'+escapeHtml(t('view_details'))+'<span class="view-arrow">'+ICON.arrow+'</span></button>'
      +   '</div>'
      + '</div>'
      + '</article>';
  }).join('');
  if(typeof window.kpObserveJobCards==='function') window.kpObserveJobCards();
}

function toggleFav(id){
  favs.has(id)?favs.delete(id):favs.add(id);
  try{ localStorage.setItem('khadma-favs', JSON.stringify([...favs])); }catch(e){}
  render();
  syncDetailFav();
}
function syncDetailFav(){
  const btn=document.getElementById('detailFavBtn'); if(!btn || !currentJob) return;
  const saved=favs.has(currentJob.id);
  btn.classList.toggle('saved', saved);
  btn.setAttribute('aria-pressed', saved?'true':'false');
}
function toggleFavFromDetail(){ if(currentJob) toggleFav(currentJob.id); }

/* ---------- Modals (accessible open/close) ---------- */
function openModal(id){
  const m=document.getElementById(id); if(!m) return;
  lastFocused=document.activeElement;
  m.classList.add('open');
  document.body.style.overflow='hidden';
  const focusables=m.querySelectorAll('button,input,select,textarea,a[href]');
  const first=m.querySelector('input,select,textarea') || focusables[0];
  if(first) setTimeout(()=>first.focus(), 30);
}
function closeModal(id){
  const m=document.getElementById(id); if(!m) return;
  m.classList.remove('open');
  if(!document.querySelector('.modal.open')) document.body.style.overflow='';
  if(lastFocused && lastFocused.focus) lastFocused.focus();
}
function openDetail(id){
  let j=jobs.find(x=>x.id===id); if(!j) return; currentJob=j;
  const logo=safeLogoUrl(j.logo);
  const logoImg=document.getElementById('d-logo');
  document.getElementById('d-logo-fallback').textContent=initials(j.company);
  if(logoImg){ logoImg.style.display=''; logoImg.src=logo; if(!logo) logoImg.style.display='none'; }
  document.getElementById('d-title').textContent=j.title;
  document.getElementById('d-company').textContent=j.company;
  document.getElementById('d-type').textContent=j.type;
  document.getElementById('d-mode').textContent=j.mode;
  document.getElementById('d-city').textContent=j.city;
  document.getElementById('d-cat').textContent=catName(j.cat);
  document.getElementById('d-salary').textContent=Number(j.salary).toLocaleString()+' '+t('currency')+' '+t('per_month');
  document.getElementById('d-deadline').textContent=j.deadline||t('open_label');
  document.getElementById('d-desc').textContent=j.desc;
  document.getElementById('d-req').innerHTML=
    '<div style="border:1px solid var(--line);border-radius:var(--radius-m);padding:13px 15px"><div class="text-muted" style="font-size:12px;font-weight:800">'+escapeHtml(t('diploma_label'))+'</div><b>'+escapeHtml(j.diploma)+'</b></div>'
    + '<div style="border:1px solid var(--line);border-radius:var(--radius-m);padding:13px 15px"><div class="text-muted" style="font-size:12px;font-weight:800">'+escapeHtml(t('level_label'))+'</div><b>'+escapeHtml(j.level)+'</b></div>';
  document.getElementById('d-skills').innerHTML=(j.skills||[]).map(s=>'<span class="tag">'+escapeHtml(s)+'</span>').join('');
  const phoneEl=document.getElementById('d-phone'); if(phoneEl) phoneEl.textContent='+'+j.phone;
  const emailEl=document.getElementById('d-email');
  emailEl.textContent=j.email||'—';
  emailEl.href=j.email ? 'mailto:'+j.email : '#';
  syncDetailFav();
  openModal('detailModal');
}
function closeDetail(){ closeModal('detailModal'); }
function openPublish(){ openModal('publishModal'); }
function closePublish(){ closeModal('publishModal'); }
function addJob(e){
  e.preventDefault();
  let phone=document.getElementById('p-phone').value.replace(/[^0-9]/g,'');
  if(phone.startsWith('0')) phone='212'+phone.slice(1);
  let n={id:Date.now(),cat:document.getElementById('p-cat').value,company:document.getElementById('p-company').value,title:document.getElementById('p-title').value,city:document.getElementById('p-city').value,salary:parseInt(document.getElementById('p-salary').value)||0,type:document.getElementById('p-type').value,mode:document.getElementById('p-mode').value,diploma:document.getElementById('p-diploma').value,level:document.getElementById('p-level').value,skills:document.getElementById('p-skills').value.split(',').map(s=>s.trim()).filter(Boolean),desc:document.getElementById('p-desc').value,phone:phone,email:document.getElementById('p-email').value,deadline:document.getElementById('p-deadline').value||t('open_label'),logo:safeLogoUrl(document.getElementById('p-logo').value),premium:false};
  jobs.unshift(n); localStorage.setItem('khadma-jobs', JSON.stringify(jobs));
  closePublish(); e.target.reset();
  currentCat='all'; showOnlyFav=false;
  setFilterValue('filterCategory','all');
  updateListTitle(); render(); openDetail(n.id);
  alert(t('published_success'));
}
function openApply(){
  if(!currentJob) return;
  document.getElementById('applyJobTitle').textContent=currentJob.title;
  closeDetail();
  openModal('applyModal');
}
function closeApply(){ closeModal('applyModal'); }
function previewCV(e){ let f=e.target.files[0]; if(!f) return; tempCVName=f.name; document.getElementById('cvName').textContent=f.name; }
function submitApplication(e){
  e.preventDefault();
  if(!currentJob) return;
  const name=document.getElementById('a-name').value;
  const level=document.getElementById('a-level').value;
  const exp=document.getElementById('a-exp').value;
  const userMsg=document.getElementById('a-msg') ? document.getElementById('a-msg').value : '';
  let phone=document.getElementById('a-phone').value.replace(/[^0-9]/g,'');
  if(phone.startsWith('0')) phone='212'+phone.slice(1);
  let app={jobId:currentJob.id, jobTitle:currentJob.title, company:currentJob.company, name:name, level:level, exp:exp, cv:tempCVName||'CV', date:new Date().toLocaleDateString('fr-MA')};
  myApps.unshift(app); localStorage.setItem('khadma-apps', JSON.stringify(myApps));
  const msg='Bonjour, je suis '+name+', je souhaite postuler pour le poste : '+currentJob.title+' chez '+currentJob.company+'. Niveau : '+level+' - Experience : '+exp+'. CV : '+app.cv+(userMsg ? '. Message : '+userMsg : '');
  closeApply(); e.target.reset(); tempCVName=""; document.getElementById('cvName').textContent=""; render();
  window.open('https://wa.me/'+currentJob.phone+'?text='+encodeURIComponent(msg),'_blank');
  if(currentJob.email){
    setTimeout(()=>{
      window.open('mailto:'+currentJob.email+'?subject='+encodeURIComponent('Candidature - '+currentJob.title)+'&body='+encodeURIComponent(msg),'_blank');
    }, 800);
  }
  alert(t('application_sent'));
}
function openMyApps(){
  const list=document.getElementById('myAppsList');
  list.innerHTML = myApps.length ? myApps.map(a=>
    '<div class="app-item"><div style="font-weight:800">'+escapeHtml(a.jobTitle)+'</div>'
    + '<div class="text-muted" style="font-size:13px">'+escapeHtml(a.company)+' • '+escapeHtml(a.date)+'</div>'
    + '<div style="font-size:12.5px;margin-top:4px">CV: '+escapeHtml(a.cv)+' • '+escapeHtml(a.level)+'</div>'
    + '<span class="status-chip">'+escapeHtml(t('waiting'))+'</span></div>'
  ).join('') : '<p class="text-muted" style="text-align:center;padding:28px 0;font-size:14px">'+escapeHtml(t('no_apps'))+'</p>';
  openModal('myAppsModal');
}
function closeMyApps(){ closeModal('myAppsModal'); }

/* ---------- Motion: reveal, count-up, navbar state ---------- */
function animateCount(el){
  const target=Number(el.dataset.count||0);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){ el.textContent=target; return; }
  const dur=900, start=performance.now();
  function tick(now){
    const p=Math.min(1,(now-start)/dur);
    el.textContent=Math.round(target*(1-Math.pow(1-p,3)));
    if(p<1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
function initObservers(){
  if(uiInitialized || !('IntersectionObserver' in window)) return;
  uiInitialized=true;
  const revealIO=new IntersectionObserver(entries=>{
    entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); revealIO.unobserve(en.target); } });
  },{threshold:.12});
  document.querySelectorAll('.reveal:not(.in)').forEach(el=>revealIO.observe(el));
  const statsEl=document.getElementById('statsGrid');
  if(statsEl && window.gsap && window.ScrollTrigger){
    statsIOHandledByGsap = true;
  }
  if(statsEl && !statsIOHandledByGsap){
    const statsIO=new IntersectionObserver(entries=>{
      entries.forEach(en=>{
        if(en.isIntersecting && !statsAnimated){
          statsAnimated=true;
          ['statJobs','statCompanies','statCities'].forEach(id=>{ const el=document.getElementById(id); if(el) animateCount(el); });
          statsIO.disconnect();
        }
      });
    },{threshold:.35});
    statsIO.observe(statsEl);
  }
}
/* ---------- Custom dropdowns (native selects retained hidden as value holders) ---------- */
const CD_CHEV='<svg class="cd-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
const CD_CHECK='<svg class="cd-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
function syncCustomDropdown(sel){
  if(!sel || !sel.dataset.cdInit) return;
  const wrap=sel.closest('.cd-wrap'); if(!wrap) return;
  const opt=sel.options[sel.selectedIndex];
  const label=wrap.querySelector('.cd-label');
  if(label && opt) label.textContent=opt.textContent;
  wrap.querySelectorAll('.cd-option').forEach(o=>{
    const act=o.dataset.value===sel.value;
    o.classList.toggle('selected', act);
    o.setAttribute('aria-selected', act?'true':'false');
  });
}
function selectCustomOption(sel,value){
  sel.value=value;
  syncCustomDropdown(sel);
  sel.dispatchEvent(new Event('change',{bubbles:true}));
}
function closeCustomDropdown(wrap){
  const menu=wrap.querySelector('.cd-menu');
  const btn=wrap.querySelector('.cd-trigger');
  if(!menu || menu.hidden) return;
  wrap.classList.remove('open');
  if(btn) btn.setAttribute('aria-expanded','false');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(window.gsap && !reduce){
    gsap.killTweensOf(menu);
    gsap.to(menu,{opacity:0,y:-6,scale:.98,duration:.18,ease:'power2.in',onComplete:()=>{ menu.hidden=true; menu.style.opacity=''; menu.style.transform=''; }});
  }else{
    menu.hidden=true; menu.style.opacity='';
  }
}
function closeAllCustomDropdowns(except){
  document.querySelectorAll('.cd-wrap.open').forEach(w=>{ if(w!==except) closeCustomDropdown(w); });
}
function toggleCustomDropdown(wrap){
  const menu=wrap.querySelector('.cd-menu');
  const btn=wrap.querySelector('.cd-trigger');
  const wasOpen=!menu.hidden;
  closeAllCustomDropdowns();
  if(wasOpen) return;
  const sel=wrap.querySelector('select');
  if(sel) syncCustomDropdown(sel);
  wrap.classList.add('open');
  if(btn) btn.setAttribute('aria-expanded','true');
  menu.hidden=false;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(window.gsap && !reduce){
    gsap.killTweensOf(menu);
    gsap.fromTo(menu,{opacity:0,y:-8,scale:.98},{opacity:1,y:0,scale:1,duration:.27,ease:'power2.out',clearProps:'transform'});
    gsap.fromTo(menu.querySelectorAll('.cd-option'),{opacity:0,y:6},{opacity:1,y:0,duration:.22,stagger:.03,ease:'power2.out',clearProps:'transform,opacity'});
  }else{
    menu.style.opacity='1';
  }
}
function initCustomDropdowns(){
  document.querySelectorAll('select').forEach(sel=>{
    if(sel.dataset.cdInit) return;
    sel.dataset.cdInit='1';
    sel.classList.add('cd-native');
    sel.setAttribute('aria-hidden','true');
    sel.tabIndex=-1;
    const wrap=document.createElement('div');
    wrap.className='cd-wrap';
    const btn=document.createElement('button');
    btn.type='button'; btn.className='cd-trigger';
    btn.setAttribute('aria-haspopup','listbox'); btn.setAttribute('aria-expanded','false');
    btn.innerHTML='<span class="cd-label"></span>'+CD_CHEV;
    const menu=document.createElement('div');
    menu.className='cd-menu'; menu.setAttribute('role','listbox'); menu.hidden=true;
    Array.prototype.forEach.call(sel.options, opt=>{
      const o=document.createElement('button');
      o.type='button'; o.className='cd-option'; o.dataset.value=opt.value;
      o.setAttribute('role','option'); o.setAttribute('aria-selected','false');
      o.innerHTML=CD_CHECK+'<span></span>';
      o.querySelector('span').textContent=opt.textContent;
      o.addEventListener('click', ()=>{ selectCustomOption(sel,opt.value); closeCustomDropdown(wrap); btn.focus(); });
      menu.appendChild(o);
    });
    menu.addEventListener('keydown', e=>{
      const opts=Array.prototype.slice.call(menu.querySelectorAll('.cd-option'));
      const idx=opts.indexOf(document.activeElement);
      if(e.key==='ArrowDown'){ e.preventDefault(); const n=opts[Math.min(opts.length-1, idx+1)]; if(n) n.focus(); }
      else if(e.key==='ArrowUp'){ e.preventDefault(); const n=opts[Math.max(0, idx-1)]; if(n) n.focus(); }
    });
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(sel); wrap.appendChild(btn); wrap.appendChild(menu);
    btn.addEventListener('click', e=>{ e.stopPropagation(); toggleCustomDropdown(wrap); });
    syncCustomDropdown(sel);
  });
}

function initChrome(){
  const header=document.getElementById('siteHeader');
  const onScroll=()=>{
    if(!header) return;
    const hero=document.getElementById('home');
    const threshold=hero ? Math.max(40, hero.offsetHeight-110) : 8;
    header.classList.toggle('scrolled', window.scrollY>threshold);
  };
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  ['detailModal','applyModal','publishModal','myAppsModal'].forEach(id=>{
    const m=document.getElementById(id); if(!m) return;
    m.addEventListener('mousedown', e=>{ if(e.target===m) closeModal(id); });
  });
  document.addEventListener('click', e=>{
    if(!e.target.closest('.lang-select')) closeLangMenus();
    if(!e.target.closest('.cd-wrap')) closeAllCustomDropdowns();
    if(navMenuOpen() && !e.target.closest('#navPanel') && !e.target.closest('#menuBtn')) closeNavMenu();
  });
  document.addEventListener('keydown', e=>{
    if(e.key==='Escape'){
      if(document.querySelector('.cd-wrap.open')){ closeAllCustomDropdowns(); return; }
      if(navMenuOpen()){ closeNavMenu(); return; }
      if(document.querySelector('.lang-select.open')){ closeLangMenus(); return; }
      const open=document.querySelector('.modal.open:last-of-type') || document.querySelector('.modal.open');
      if(open) closeModal(open.id);
    }
    if(e.key==='Tab'){
      const open=document.querySelector('.modal.open'); if(!open) return;
      const f=[...open.querySelectorAll('button:not([disabled]),input,select,textarea,a[href]')].filter(el=>el.offsetParent!==null);
      if(!f.length) return;
      const first=f[0], last=f[f.length-1];
      if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); }
    }
  });
}

initChrome();
initCustomDropdowns();
setLang(currentLang);
render();
initObservers();
