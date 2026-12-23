// Central translation dictionary. Add a key once, reference it everywhere
// with t('key'). Every key below exists in all three languages.
//
// Scope note: this file covers all site chrome — navigation, headings,
// buttons, labels, forms, legal page titles. Product names, model numbers
// and placeholder project entries in data/products.js stay in English/
// technical notation for now (model numbers and kW values are identical
// in every language anyway) — see README for how to extend that layer.

export const languages = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'mk', label: 'Македонски', flag: '🇲🇰' },
  { code: 'sq', label: 'Shqip', flag: '🇦🇱' },
];

const en = {
  nav_home: 'Home',
  nav_products: 'Products',
  nav_projects: 'Projects',
  nav_about: 'About',
  nav_contact: 'Contact',

  cta_explore: 'Explore Products',
  cta_quote: 'Request a Quote',

  hero_kicker: 'Mitsubishi Heavy Industries Inverter Systems',
  hero_title_1: 'Engineering the climate',
  hero_title_2: 'inside your building.',
  hero_body:
    'PowerTech designs, supplies and installs residential, heat-pump and commercial climate systems across North Macedonia — built on Mitsubishi Heavy Industries inverter technology.',
  hero_stat_a_value: 'A+++',
  hero_stat_a_label: 'Top efficiency class available',
  hero_stat_r32_value: 'R32',
  hero_stat_r32_label: 'Lower-impact refrigerant',
  hero_stat_mk_value: 'MK',
  hero_stat_mk_label: 'Installation across North Macedonia',
  hero_scroll: 'Scroll',

  products_eyebrow: 'Product range',
  products_heading: 'Find your system',
  products_sub: "Four inverter lines, one goal: the right balance of price, efficiency and comfort for your space.",
  view_catalog: 'View full catalog →',

  finder_eyebrow: 'System finder',
  finder_title: 'Find the right system',
  finder_sub:
    'Answer a few questions and we will point you to a suitable PowerTech range. A PowerTech engineer confirms the final sizing on site.',

  home_cta_heading: 'Ready to talk about your space?',
  home_cta_body:
    "Tell us about the room, office or building you need to heat and cool — we'll help you find the right system.",

  tab_all: 'All',
  cat_residential: 'Air Conditioners',
  cat_heatpump: 'Heat Pumps',
  cat_commercial: 'Commercial Systems',

  heatpump_heading: 'Heat Pumps',
  heatpump_sub: "Sized and priced per project after a site assessment — every building's heat loss is different.",
  price_on_request: 'Price on request',
  capacity_label: 'Capacity',

  commercial_heading: 'Commercial Systems',
  commercial_sub: 'Multi-unit and large-capacity systems for offices, retail and large-space projects.',

  multisplit_heading: 'Multi-Split Outdoor Units',
  multisplit_sub: 'One outdoor unit running two or more indoor units — for homes with several rooms to condition.',
  floorstanding_heading: 'Floor-Standing Units',
  floorstanding_sub: "A console-style alternative for rooms where a wall position isn't practical.",

  card_energy_class: 'Energy class',
  card_from: 'From',

  compare_eyebrow: 'Compare',
  compare_title: 'Compare systems side by side',
  compare_select_prompt: 'Select up to three lines above to compare them.',
  compare_spec_header: 'Specification',

  spec_cooling: 'Cooling capacity',
  spec_heating: 'Heating capacity',
  spec_energy_class: 'Energy class',
  spec_eer_cop: 'EER / COP',
  spec_seer_scop: 'SEER / SCOP',
  spec_refrigerant: 'Refrigerant',
  spec_cooling_consumption: 'Cooling consumption',
  spec_heating_consumption: 'Heating consumption',
  spec_noise_cooling: 'Noise, cooling',
  spec_noise_heating: 'Noise, heating',
  spec_dim_indoor: 'Indoor unit (h×d×w)',
  spec_dim_outdoor: 'Outdoor unit (h×d×w)',
  spec_price: 'Price',
  spec_tbc: 'Information to be confirmed',
  spec_tbc_full: 'Detailed specifications for this size have not been entered yet.',

  finder_q1: 'What type of space do you need to heat or cool?',
  finder_q1_opt1: 'Home',
  finder_q1_opt2: 'Apartment',
  finder_q1_opt3: 'Office',
  finder_q1_opt4: 'Restaurant',
  finder_q1_opt5: 'Gym',
  finder_q1_opt6: 'Commercial building',

  finder_q2: 'What is the approximate room or space size?',
  finder_q2_opt1: '0–30 m²',
  finder_q2_opt2: '30–50 m²',
  finder_q2_opt3: '50–80 m²',
  finder_q2_opt4: '80–120 m²',
  finder_q2_opt5: '120+ m²',

  finder_q3: 'What matters most to you?',
  finder_q3_opt1: 'Lowest upfront price',
  finder_q3_opt2: 'Lowest running cost',
  finder_q3_opt3: 'Quietest operation',
  finder_q3_opt4: 'Strong heating in cold winters',

  finder_step_prefix: 'Step',
  finder_step_of: 'of',
  finder_result_label: 'Suggested direction',
  finder_result_commercial_title: 'Commercial system',
  finder_result_commercial_text:
    'Your space likely needs a commercial or multi-unit system rather than a single residential unit.',
  finder_view_range: 'View this range',
  finder_view_commercial: 'View commercial systems',
  finder_disclaimer:
    'This is a starting suggestion, not a guarantee — a PowerTech engineer confirms final system sizing after reviewing your space.',
  finder_restart: 'Start over',

  services_eyebrow: 'Services',
  services_heading: 'From site visit to switch-on.',
  service_1_title: 'Air Conditioner Installation',
  service_1_body: 'Professional sizing and mounting of residential inverter systems, indoors and out.',
  service_2_title: 'Heat Pump Installation',
  service_2_body: 'Site assessment, sizing and installation of air-to-water and air-to-air heat pumps.',
  service_3_title: 'Maintenance',
  service_3_body: 'Scheduled servicing to keep efficiency high and breakdowns rare.',
  service_4_title: 'Repair & Diagnostics',
  service_4_body: 'Fault-finding and repair for existing Mitsubishi Heavy Industries systems.',
  service_5_title: 'Commercial HVAC',
  service_5_body: 'Ducted, cassette and multi-zone systems for offices, retail and hospitality.',
  service_6_title: 'System Consultation',
  service_6_body: 'Independent advice on the right category and capacity before you commit.',

  why_eyebrow: 'Why PowerTech',
  why_heading: "Comfort you don't have to think about.",
  why_1_title: 'Professional installation',
  why_1_body: 'Systems fitted following manufacturer installation standards.',
  why_2_title: 'Mitsubishi Heavy Industries equipment',
  why_2_body: 'Inverter systems sourced through proper distribution channels.',
  why_3_title: 'Warranty support',
  why_3_body: 'Manufacturer warranty terms tracked for every installed system.',
  why_4_title: 'Ongoing maintenance',
  why_4_body: 'Scheduled servicing keeps your system running at its rated efficiency for longer.',

  energy_eyebrow: 'Energy efficiency',
  energy_heading: 'Inverter technology, less energy spent.',
  energy_body:
    'An inverter compressor adjusts its speed continuously instead of switching fully on and off. It reaches your set temperature and then holds it using a fraction of the energy a fixed-speed system needs — which is why Mitsubishi Heavy Industries rates its best units up to A+++.',
  energy_stat1_value: 'A+++',
  energy_stat1_label: 'Top efficiency class in the Diamond ZSX line',
  energy_stat2_value: 'R32',
  energy_stat2_label: 'Lower global-warming-potential refrigerant',
  energy_bar1_label: 'Fixed-speed system',
  energy_bar1_sub: 'Reference',
  energy_bar2_label: 'Standard inverter (A++)',
  energy_bar2_sub: 'Typical saving',
  energy_bar3_label: 'Diamond ZSX inverter (A+++)',
  energy_bar3_sub: 'Best-in-range saving',
  energy_disclaimer:
    'Illustrative relative energy use based on manufacturer efficiency ratings, not a guaranteed bill saving — actual consumption depends on the building, climate control settings and usage pattern.',

  projects_eyebrow: 'Projects',
  projects_heading: 'Recent installations',
  projects_note: "Placeholder data — swap in PowerTech's own completed projects and photography here.",

  about_eyebrow: 'About PowerTech',
  about_heading: 'About PowerTech',
  about_p1:
    'PowerTech supplies, installs and services Mitsubishi Heavy Industries climate systems across North Macedonia — residential air conditioners, heat pumps and commercial installations built on inverter technology.',
  about_p2:
    "Our approach centers on getting the size and specification right before anything is installed. A system that is too small will never keep up on the hottest or coldest days; one that is oversized runs inefficiently and cycles more than it should. We size every installation to the space it's serving.",
  about_placeholder_note:
    "Information to be confirmed: founding date, team size, service area details, and company history. Replace this placeholder copy with PowerTech's own information.",
  about_card1_title: 'Technical expertise',
  about_card1_body: 'Working with Mitsubishi Heavy Industries inverter systems.',
  about_card2_title: 'Energy efficiency focus',
  about_card2_body: 'We size and specify for real running costs, not just sticker price.',
  about_card3_title: 'Customer support',
  about_card3_body: 'Maintenance and repair after installation, not just on install day.',

  contact_eyebrow: 'Contact',
  contact_heading: 'Contact PowerTech',
  contact_sub: 'The details below will be confirmed and kept up to date by PowerTech.',
  contact_phone: 'Phone',
  contact_whatsapp: 'WhatsApp / Viber',
  contact_email: 'Email',
  contact_address: 'Address',
  contact_hours: 'Hours',
  contact_tbc: 'Information to be confirmed',
  contact_address_tbc: 'North Macedonia — to be confirmed',

  pd_breadcrumb_products: 'Products',
  pd_size_label: 'Size / capacity',
  pd_price_label: 'Price',
  pd_model_label: 'Model',
  pd_specs_heading: 'Technical specifications',
  pd_specs_disclaimer:
    "Specifications sourced from the manufacturer's regional distributor listing. Warranty terms: information to be confirmed.",
  pd_pricing_note:
    'Prices shown are equipment prices. Installation and materials are quoted separately after a site visit.',

  products_page_eyebrow: 'Catalog',
  products_page_heading: 'Every PowerTech system, in one place.',
  products_page_sub:
    'Air conditioners, heat pumps and commercial systems built on Mitsubishi Heavy Industries inverter technology.',

  footer_rights: 'All rights reserved.',
  footer_description: 'Heating, cooling and climate engineering for homes and businesses across North Macedonia.',
  footer_nav_heading: 'Navigate',
  footer_products_heading: 'Products',
  footer_contact_heading: 'Contact',
  footer_privacy: 'Privacy Policy',
  footer_cookies: 'Cookie Policy',
  footer_compare: 'Compare Systems',
  footer_terms: 'Terms of Service',

  legal_privacy_title: 'Privacy Policy',
  legal_cookie_title: 'Cookie Policy',
  legal_terms_title: 'Terms of Service',
  legal_last_updated: 'Last updated',
};

const mk = {
  nav_home: 'Почетна',
  nav_products: 'Производи',
  nav_projects: 'Проекти',
  nav_about: 'За нас',
  nav_contact: 'Контакт',

  cta_explore: 'Разгледај производи',
  cta_quote: 'Побарај понуда',

  hero_kicker: 'Mitsubishi Heavy Industries инвертер системи',
  hero_title_1: 'Инженерство на климата',
  hero_title_2: 'во вашиот простор.',
  hero_body:
    'PowerTech проектира, набавува и монтира резиденцијални, топлински пумпи и комерцијални климатски системи низ Северна Македонија — базирани на Mitsubishi Heavy Industries инвертер технологија.',
  hero_stat_a_value: 'A+++',
  hero_stat_a_label: 'Највисока достапна класа на ефикасност',
  hero_stat_r32_value: 'R32',
  hero_stat_r32_label: 'Разладно средство со помал еколошки отпечаток',
  hero_stat_mk_value: 'МК',
  hero_stat_mk_label: 'Монтажа низ Северна Македонија',
  hero_scroll: 'Скролувај',

  products_eyebrow: 'Опсег на производи',
  products_heading: 'Најдете го вашиот систем',
  products_sub: 'Четири инвертер линии, една цел: вистински баланс помеѓу цена, ефикасност и комфор за вашиот простор.',
  view_catalog: 'Целосен каталог →',

  finder_eyebrow: 'Пронаоѓач на систем',
  finder_title: 'Најдете го вистинскиот систем',
  finder_sub:
    'Одговорете на неколку прашања и ќе ве насочиме кон соодветна PowerTech серија. Инженер на PowerTech ја потврдува конечната димензија на лице место.',

  home_cta_heading: 'Подготвени да разговараме за вашиот простор?',
  home_cta_body:
    'Кажете ни повеќе за просторијата, канцеларијата или зградата што треба да се загрева и лади — ќе ви помогнеме да го најдете вистинскиот систем.',

  tab_all: 'Сите',
  cat_residential: 'Клима уреди',
  cat_heatpump: 'Топлински пумпи',
  cat_commercial: 'Комерцијални системи',

  heatpump_heading: 'Топлински пумпи',
  heatpump_sub: 'Димензионирани и ценети по проект, по проценка на лице место — секоја зграда има различни топлински загуби.',
  price_on_request: 'Цена по барање',
  capacity_label: 'Капацитет',

  commercial_heading: 'Комерцијални системи',
  commercial_sub: 'Мулти-единечни системи со голем капацитет за канцеларии, малопродажба и големи простории.',

  multisplit_heading: 'Мулти-сплит надворешни единици',
  multisplit_sub: 'Една надворешна единица која напојува две или повеќе внатрешни единици — за домови со повеќе простории.',
  floorstanding_heading: 'Подни единици',
  floorstanding_sub: 'Алтернатива во конзолен стил за простории каде монтирање на ѕид не е практично.',

  card_energy_class: 'Енергетска класа',
  card_from: 'Од',

  compare_eyebrow: 'Спореди',
  compare_title: 'Споредете системи еден до друг',
  compare_select_prompt: 'Изберете до три линии погоре за да ги споредите.',
  compare_spec_header: 'Спецификација',

  spec_cooling: 'Капацитет за ладење',
  spec_heating: 'Капацитет за греење',
  spec_energy_class: 'Енергетска класа',
  spec_eer_cop: 'EER / COP',
  spec_seer_scop: 'SEER / SCOP',
  spec_refrigerant: 'Разладно средство',
  spec_cooling_consumption: 'Потрошувачка при ладење',
  spec_heating_consumption: 'Потрошувачка при греење',
  spec_noise_cooling: 'Бучност, ладење',
  spec_noise_heating: 'Бучност, греење',
  spec_dim_indoor: 'Внатрешна единица (в×д×ш)',
  spec_dim_outdoor: 'Надворешна единица (в×д×ш)',
  spec_price: 'Цена',
  spec_tbc: 'Информацијата ќе биде потврдена',
  spec_tbc_full: 'Деталните спецификации за оваа големина сè уште не се внесени.',

  finder_q1: 'Каков вид простор треба да загревате или ладите?',
  finder_q1_opt1: 'Дом',
  finder_q1_opt2: 'Стан',
  finder_q1_opt3: 'Канцеларија',
  finder_q1_opt4: 'Ресторан',
  finder_q1_opt5: 'Фитнес сала',
  finder_q1_opt6: 'Комерцијален објект',

  finder_q2: 'Која е приближната големина на просторот?',
  finder_q2_opt1: '0–30 m²',
  finder_q2_opt2: '30–50 m²',
  finder_q2_opt3: '50–80 m²',
  finder_q2_opt4: '80–120 m²',
  finder_q2_opt5: '120+ m²',

  finder_q3: 'Што ви е најважно?',
  finder_q3_opt1: 'Најниска почетна цена',
  finder_q3_opt2: 'Најниски трошоци за работа',
  finder_q3_opt3: 'Најтивка работа',
  finder_q3_opt4: 'Силно греење во студени зими',

  finder_step_prefix: 'Чекор',
  finder_step_of: 'од',
  finder_result_label: 'Предложена насока',
  finder_result_commercial_title: 'Комерцијален систем',
  finder_result_commercial_text:
    'На вашиот простор веројатно му треба комерцијален или мулти-единечен систем, наместо еден резиденцијален уред.',
  finder_view_range: 'Погледнете ја серијата',
  finder_view_commercial: 'Погледнете комерцијални системи',
  finder_disclaimer:
    'Ова е почетен предлог, не гаранција — инженер на PowerTech ја потврдува конечната димензија откако ќе го процени просторот.',
  finder_restart: 'Почни одново',

  services_eyebrow: 'Услуги',
  services_heading: 'Од посета на лице место до вклучување.',
  service_1_title: 'Монтажа на клима уред',
  service_1_body: 'Професионално димензионирање и монтажа на резиденцијални инвертер системи, внатре и надвор.',
  service_2_title: 'Монтажа на топлинска пумпа',
  service_2_body: 'Проценка на лице место, димензионирање и монтажа на воздух-вода и воздух-воздух топлински пумпи.',
  service_3_title: 'Одржување',
  service_3_body: 'Редовен сервис за одржување висока ефикасност и ретки дефекти.',
  service_4_title: 'Поправка и дијагностика',
  service_4_body: 'Откривање дефекти и поправка на постојни Mitsubishi Heavy Industries системи.',
  service_5_title: 'Комерцијален HVAC',
  service_5_body: 'Канален, касетен и мулти-зонски системи за канцеларии, малопродажба и угостителство.',
  service_6_title: 'Консултација за системи',
  service_6_body: 'Независен совет за вистинската категорија и капацитет пред да се одлучите.',

  why_eyebrow: 'Зошто PowerTech',
  why_heading: 'Комфор за кој не треба да размислувате.',
  why_1_title: 'Професионална монтажа',
  why_1_body: 'Системи монтирани според стандардите за монтажа на производителот.',
  why_2_title: 'Mitsubishi Heavy Industries опрема',
  why_2_body: 'Инвертер системи набавени преку соодветни дистрибутивни канали.',
  why_3_title: 'Поддршка за гаранција',
  why_3_body: 'Условите за гаранција на производителот се следат за секој монтиран систем.',
  why_4_title: 'Континуирано одржување',
  why_4_body: 'Редовниот сервис го одржува вашиот систем на номиналната ефикасност подолго време.',

  energy_eyebrow: 'Енергетска ефикасност',
  energy_heading: 'Инвертер технологија, помалку потрошена енергија.',
  energy_body:
    'Инвертер компресорот постојано ја прилагодува својата брзина наместо целосно да се вклучува и исклучува. Ја достигнува поставената температура и потоа ја одржува користејќи дел од енергијата што ја бара систем со фиксна брзина — затоа Mitsubishi Heavy Industries ги оценува своите најдобри единици до A+++.',
  energy_stat1_value: 'A+++',
  energy_stat1_label: 'Највисока класа на ефикасност во серијата Diamond ZSX',
  energy_stat2_value: 'R32',
  energy_stat2_label: 'Разладно средство со помал еколошки отпечаток',
  energy_bar1_label: 'Систем со фиксна брзина',
  energy_bar1_sub: 'Референца',
  energy_bar2_label: 'Стандарден инвертер (A++)',
  energy_bar2_sub: 'Типична заштеда',
  energy_bar3_label: 'Diamond ZSX инвертер (A+++)',
  energy_bar3_sub: 'Најдобра заштеда во серијата',
  energy_disclaimer:
    'Илустративна релативна потрошувачка на енергија базирана на рејтинзите на ефикасност на производителот, а не гарантирана заштеда на сметка — вистинската потрошувачка зависи од зградата, поставките за климатизација и начинот на употреба.',

  projects_eyebrow: 'Проекти',
  projects_heading: 'Неодамнешни монтажи',
  projects_note: 'Примерни податоци — заменете ги со реални завршени проекти и фотографии на PowerTech.',

  about_eyebrow: 'За PowerTech',
  about_heading: 'За PowerTech',
  about_p1:
    'PowerTech набавува, монтира и сервисира Mitsubishi Heavy Industries климатски системи низ Северна Македонија — резиденцијални клима уреди, топлински пумпи и комерцијални инсталации базирани на инвертер технологија.',
  about_p2:
    'Нашиот пристап се фокусира на правилно димензионирање и спецификација пред да се изврши монтажа. Премал систем никогаш нема да издржи во најтоплите или најстудените денови; преголем систем работи неефикасно и почесто се вклучува и исклучува. Секоја монтажа ја димензионираме според просторот на кој му служи.',
  about_placeholder_note:
    'Информацијата ќе биде потврдена: датум на основање, големина на тимот, детали за подрачјето на услуга и историјат на компанијата. Заменете го овој примерен текст со реалните информации на PowerTech.',
  about_card1_title: 'Техничка експертиза',
  about_card1_body: 'Работиме со Mitsubishi Heavy Industries инвертер системи.',
  about_card2_title: 'Фокус на енергетска ефикасност',
  about_card2_body: 'Димензионираме и спецификираме според реалните трошоци за работа, не само според почетната цена.',
  about_card3_title: 'Корисничка поддршка',
  about_card3_body: 'Одржување и поправки по монтажата, не само на денот на монтажата.',

  contact_eyebrow: 'Контакт',
  contact_heading: 'Контактирајте нè',
  contact_sub: 'Деталите подолу ќе бидат потврдени и ажурирани од страна на PowerTech.',
  contact_phone: 'Телефон',
  contact_whatsapp: 'WhatsApp / Viber',
  contact_email: 'Е-пошта',
  contact_address: 'Адреса',
  contact_hours: 'Работно време',
  contact_tbc: 'Информацијата ќе биде потврдена',
  contact_address_tbc: 'Северна Македонија — ќе биде потврдено',

  pd_breadcrumb_products: 'Производи',
  pd_size_label: 'Големина / капацитет',
  pd_price_label: 'Цена',
  pd_model_label: 'Модел',
  pd_specs_heading: 'Технички спецификации',
  pd_specs_disclaimer:
    'Спецификациите се преземени од регионалниот дистрибутер на производителот. Услови за гаранција: информацијата ќе биде потврдена.',
  pd_pricing_note:
    'Прикажаните цени се цени на опремата. Монтажата и материјалот се понудуваат посебно, по посета на лице место.',

  products_page_eyebrow: 'Каталог',
  products_page_heading: 'Секој PowerTech систем, на едно место.',
  products_page_sub: 'Клима уреди, топлински пумпи и комерцијални системи базирани на Mitsubishi Heavy Industries инвертер технологија.',

  footer_rights: 'Сите права задржани.',
  footer_description: 'Греење, ладење и климатско инженерство за домови и бизниси низ Северна Македонија.',
  footer_nav_heading: 'Навигација',
  footer_products_heading: 'Производи',
  footer_contact_heading: 'Контакт',
  footer_privacy: 'Политика за приватност',
  footer_cookies: 'Политика за колачиња',
  footer_compare: 'Спореди системи',
  footer_terms: 'Услови за користење',

  legal_privacy_title: 'Политика за приватност',
  legal_cookie_title: 'Политика за колачиња',
  legal_terms_title: 'Услови за користење',
  legal_last_updated: 'Последно ажурирано',
};

const sq = {
  nav_home: 'Ballina',
  nav_products: 'Produktet',
  nav_projects: 'Projektet',
  nav_about: 'Rreth nesh',
  nav_contact: 'Kontakt',

  cta_explore: 'Eksploro produktet',
  cta_quote: 'Kërko ofertë',

  hero_kicker: 'Sisteme inverter Mitsubishi Heavy Industries',
  hero_title_1: 'Inxhinierimi i klimës',
  hero_title_2: 'brenda hapësirës suaj.',
  hero_body:
    'PowerTech projekton, furnizon dhe instalon sisteme klimatike rezidenciale, pompa nxehtësie dhe sisteme komerciale në të gjithë Maqedoninë e Veriut — të bazuara në teknologjinë inverter të Mitsubishi Heavy Industries.',
  hero_stat_a_value: 'A+++',
  hero_stat_a_label: 'Klasa më e lartë e disponueshme e efiçencës',
  hero_stat_r32_value: 'R32',
  hero_stat_r32_label: 'Gaz frigorifik me ndikim më të ulët mjedisor',
  hero_stat_mk_value: 'MV',
  hero_stat_mk_label: 'Instalim në të gjithë Maqedoninë e Veriut',
  hero_scroll: 'Zbrit poshtë',

  products_eyebrow: 'Gama e produkteve',
  products_heading: 'Gjeni sistemin tuaj',
  products_sub: 'Katër linja inverter, një qëllim: balanca e duhur mes çmimit, efiçencës dhe komoditetit për hapësirën tuaj.',
  view_catalog: 'Shiko katalogun e plotë →',

  finder_eyebrow: 'Gjetësi i sistemit',
  finder_title: 'Gjeni sistemin e duhur',
  finder_sub:
    "Përgjigjuni disa pyetjeve dhe ne do t'ju drejtojmë te gama e duhur PowerTech. Një inxhinier i PowerTech e konfirmon madhësinë përfundimtare në terren.",

  home_cta_heading: 'Gati të flisni për hapësirën tuaj?',
  home_cta_body:
    "Na tregoni për dhomën, zyrën ose ndërtesën që keni nevojë të ngrohni dhe ftohni — ne do t'ju ndihmojmë të gjeni sistemin e duhur.",

  tab_all: 'Të gjitha',
  cat_residential: 'Kondicionerë',
  cat_heatpump: 'Pompa nxehtësie',
  cat_commercial: 'Sisteme komerciale',

  heatpump_heading: 'Pompa nxehtësie',
  heatpump_sub: 'Përmasat dhe çmimi caktohen për çdo projekt pas një vlerësimi në terren — çdo ndërtesë ka humbje të ndryshme të nxehtësisë.',
  price_on_request: 'Çmimi sipas kërkesës',
  capacity_label: 'Kapaciteti',

  commercial_heading: 'Sisteme komerciale',
  commercial_sub: 'Sisteme me shumë njësi dhe kapacitet të lartë për zyra, dyqane dhe hapësira të mëdha.',

  multisplit_heading: 'Njësi të jashtme multi-split',
  multisplit_sub: 'Një njësi e jashtme që ushqen dy ose më shumë njësi të brendshme — për shtëpi me disa dhoma.',
  floorstanding_heading: 'Njësi dyshemeje',
  floorstanding_sub: "Një alternativë në stil konsol për dhomat ku pozicionimi në mur nuk është praktik.",

  card_energy_class: 'Klasa energjetike',
  card_from: 'Nga',

  compare_eyebrow: 'Krahaso',
  compare_title: 'Krahasoni sistemet krah për krah',
  compare_select_prompt: "Zgjidhni deri në tre linja më sipër për t'i krahasuar.",
  compare_spec_header: 'Specifikimi',

  spec_cooling: 'Kapaciteti i ftohjes',
  spec_heating: 'Kapaciteti i ngrohjes',
  spec_energy_class: 'Klasa energjetike',
  spec_eer_cop: 'EER / COP',
  spec_seer_scop: 'SEER / SCOP',
  spec_refrigerant: 'Gazi frigorifik',
  spec_cooling_consumption: 'Konsumi gjatë ftohjes',
  spec_heating_consumption: 'Konsumi gjatë ngrohjes',
  spec_noise_cooling: 'Zhurma, ftohje',
  spec_noise_heating: 'Zhurma, ngrohje',
  spec_dim_indoor: 'Njësia e brendshme (l×th×gj)',
  spec_dim_outdoor: 'Njësia e jashtme (l×th×gj)',
  spec_price: 'Çmimi',
  spec_tbc: 'Informacioni do të konfirmohet',
  spec_tbc_full: 'Specifikimet e detajuara për këtë madhësi nuk janë futur ende.',

  finder_q1: 'Çfarë lloj hapësire keni nevojë të ngrohni ose ftohni?',
  finder_q1_opt1: 'Shtëpi',
  finder_q1_opt2: 'Apartament',
  finder_q1_opt3: 'Zyrë',
  finder_q1_opt4: 'Restorant',
  finder_q1_opt5: 'Palestër',
  finder_q1_opt6: 'Ndërtesë komerciale',

  finder_q2: 'Cila është madhësia e përafërt e hapësirës?',
  finder_q2_opt1: '0–30 m²',
  finder_q2_opt2: '30–50 m²',
  finder_q2_opt3: '50–80 m²',
  finder_q2_opt4: '80–120 m²',
  finder_q2_opt5: '120+ m²',

  finder_q3: 'Çfarë ka më shumë rëndësi për ju?',
  finder_q3_opt1: 'Çmimi më i ulët fillestar',
  finder_q3_opt2: 'Kostoja më e ulët e funksionimit',
  finder_q3_opt3: 'Funksionimi më i qetë',
  finder_q3_opt4: 'Ngrohje e fortë në dimra të ftohtë',

  finder_step_prefix: 'Hapi',
  finder_step_of: 'nga',
  finder_result_label: 'Drejtimi i sugjeruar',
  finder_result_commercial_title: 'Sistem komercial',
  finder_result_commercial_text:
    'Hapësira juaj ka gjasa të ketë nevojë për një sistem komercial ose me shumë njësi, në vend të një njësie të vetme rezidenciale.',
  finder_view_range: 'Shiko këtë gamë',
  finder_view_commercial: 'Shiko sistemet komerciale',
  finder_disclaimer:
    "Ky është një sugjerim fillestar, jo një garanci — një inxhinier i PowerTech konfirmon madhësinë përfundimtare të sistemit pas vlerësimit të hapësirës suaj.",
  finder_restart: 'Fillo nga fillimi',

  services_eyebrow: 'Shërbimet',
  services_heading: 'Nga vizita në terren deri te ndezja.',
  service_1_title: 'Instalim kondicioneri',
  service_1_body: 'Përmasosje dhe montim profesional i sistemeve inverter rezidenciale, brenda dhe jashtë.',
  service_2_title: 'Instalim pompe nxehtësie',
  service_2_body: 'Vlerësim në terren, përmasosje dhe instalim i pompave të nxehtësisë ajër-ujë dhe ajër-ajër.',
  service_3_title: 'Mirëmbajtje',
  service_3_body: 'Shërbim i planifikuar për të ruajtur efiçencën e lartë dhe rrallë prishje.',
  service_4_title: 'Riparim dhe diagnostikim',
  service_4_body: 'Gjetja e defekteve dhe riparimi i sistemeve ekzistuese Mitsubishi Heavy Industries.',
  service_5_title: 'HVAC komercial',
  service_5_body: 'Sisteme me kanale, kaseta dhe multi-zonë për zyra, dyqane dhe hotelieri.',
  service_6_title: 'Konsultim për sistemin',
  service_6_body: 'Këshillim i pavarur për kategorinë dhe kapacitetin e duhur para se të vendosni.',

  why_eyebrow: 'Pse PowerTech',
  why_heading: 'Komoditet për të cilin nuk keni nevojë të mendoni.',
  why_1_title: 'Instalim profesional',
  why_1_body: 'Sisteme të montuara sipas standardeve të instalimit të prodhuesit.',
  why_2_title: 'Pajisje Mitsubishi Heavy Industries',
  why_2_body: 'Sisteme inverter të furnizuara përmes kanaleve të duhura të shpërndarjes.',
  why_3_title: 'Mbështetje për garancinë',
  why_3_body: 'Kushtet e garancisë së prodhuesit ndiqen për çdo sistem të instaluar.',
  why_4_title: 'Mirëmbajtje e vazhdueshme',
  why_4_body: 'Shërbimi i planifikuar e mban sistemin tuaj duke funksionuar me efiçencën e vlerësuar për më gjatë.',

  energy_eyebrow: 'Efiçenca energjetike',
  energy_heading: 'Teknologji inverter, më pak energji e shpenzuar.',
  energy_body:
    'Një kompresor inverter e rregullon vazhdimisht shpejtësinë e tij në vend që të ndizet dhe fiket plotësisht. Arrin temperaturën e caktuar dhe më pas e ruan atë duke përdorur një pjesë të vogël të energjisë që kërkon një sistem me shpejtësi fikse — prandaj Mitsubishi Heavy Industries i vlerëson njësitë e saj më të mira deri në A+++.',
  energy_stat1_value: 'A+++',
  energy_stat1_label: 'Klasa më e lartë e efiçencës në linjën Diamond ZSX',
  energy_stat2_value: 'R32',
  energy_stat2_label: 'Gaz frigorifik me ndikim më të ulët mjedisor',
  energy_bar1_label: 'Sistem me shpejtësi fikse',
  energy_bar1_sub: 'Referencë',
  energy_bar2_label: 'Inverter standard (A++)',
  energy_bar2_sub: 'Kursim tipik',
  energy_bar3_label: 'Inverter Diamond ZSX (A+++)',
  energy_bar3_sub: 'Kursimi më i mirë në gamë',
  energy_disclaimer:
    'Përdorim relativ ilustrues i energjisë bazuar në vlerësimet e efiçencës së prodhuesit, jo një kursim i garantuar në faturë — konsumi aktual varet nga ndërtesa, cilësimet e klimatizimit dhe mënyra e përdorimit.',

  projects_eyebrow: 'Projektet',
  projects_heading: 'Instalimet e fundit',
  projects_note: "Të dhëna shembull — zëvendësojini me projektet reale të përfunduara dhe fotografitë e PowerTech.",

  about_eyebrow: 'Rreth PowerTech',
  about_heading: 'Rreth PowerTech',
  about_p1:
    'PowerTech furnizon, instalon dhe shërben sisteme klimatike Mitsubishi Heavy Industries në të gjithë Maqedoninë e Veriut — kondicionerë rezidencialë, pompa nxehtësie dhe instalime komerciale të bazuara në teknologjinë inverter.',
  about_p2:
    'Qasja jonë fokusohet te përcaktimi i saktë i madhësisë dhe specifikimit para se të instalohet çdo gjë. Një sistem shumë i vogël nuk do të mbajë ritmin në ditët më të nxehta ose më të ftohta; një sistem shumë i madh funksionon në mënyrë joefikase dhe ndizet e fiket më shpesh. Ne përmasosim çdo instalim sipas hapësirës që i shërben.',
  about_placeholder_note:
    'Informacioni do të konfirmohet: data e themelimit, madhësia e ekipit, detajet e zonës së shërbimit dhe historia e kompanisë. Zëvendësojeni këtë tekst shembull me informacionin real të PowerTech.',
  about_card1_title: 'Ekspertizë teknike',
  about_card1_body: 'Punojmë me sisteme inverter Mitsubishi Heavy Industries.',
  about_card2_title: 'Fokus në efiçencën energjetike',
  about_card2_body: 'Përmasosim dhe specifikojmë sipas kostove reale të funksionimit, jo vetëm çmimit fillestar.',
  about_card3_title: 'Mbështetje për klientët',
  about_card3_body: 'Mirëmbajtje dhe riparime pas instalimit, jo vetëm ditën e instalimit.',

  contact_eyebrow: 'Kontakt',
  contact_heading: 'Na kontaktoni',
  contact_sub: 'Detajet më poshtë do të konfirmohen dhe mbahen të përditësuara nga PowerTech.',
  contact_phone: 'Telefoni',
  contact_whatsapp: 'WhatsApp / Viber',
  contact_email: 'Email',
  contact_address: 'Adresa',
  contact_hours: 'Orari',
  contact_tbc: 'Informacioni do të konfirmohet',
  contact_address_tbc: 'Maqedonia e Veriut — do të konfirmohet',

  pd_breadcrumb_products: 'Produktet',
  pd_size_label: 'Madhësia / kapaciteti',
  pd_price_label: 'Çmimi',
  pd_model_label: 'Modeli',
  pd_specs_heading: 'Specifikimet teknike',
  pd_specs_disclaimer:
    'Specifikimet janë marrë nga lista e shpërndarësit rajonal të prodhuesit. Kushtet e garancisë: informacioni do të konfirmohet.',
  pd_pricing_note:
    'Çmimet e treguara janë çmime të pajisjes. Instalimi dhe materialet ofrohen veçmas, pas një vizite në terren.',

  products_page_eyebrow: 'Katalogu',
  products_page_heading: 'Çdo sistem PowerTech, në një vend.',
  products_page_sub: 'Kondicionerë, pompa nxehtësie dhe sisteme komerciale të bazuara në teknologjinë inverter Mitsubishi Heavy Industries.',

  footer_rights: 'Të gjitha të drejtat e rezervuara.',
  footer_description: 'Ngrohje, ftohje dhe inxhinieri klimatike për shtëpi dhe biznese në të gjithë Maqedoninë e Veriut.',
  footer_nav_heading: 'Navigimi',
  footer_products_heading: 'Produktet',
  footer_contact_heading: 'Kontakt',
  footer_privacy: 'Politika e privatësisë',
  footer_cookies: 'Politika e cookies',
  footer_compare: 'Krahaso sistemet',
  footer_terms: 'Kushtet e shërbimit',

  legal_privacy_title: 'Politika e privatësisë',
  legal_cookie_title: 'Politika e cookies',
  legal_terms_title: 'Kushtet e shërbimit',
  legal_last_updated: 'Përditësuar së fundmi',
};

export const dictionaries = { en, mk, sq };

export function translate(lang, key) {
  return dictionaries[lang]?.[key] ?? dictionaries.en[key] ?? key;
}
