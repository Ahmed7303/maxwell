import type { Localized } from "../i18n/config";
import type { IconName } from "./icons";

export interface Industry {
  slug: "chemical-reagents" | "equipment-tools" | "laboratory-equipment" | "special-clothing";
  /** Picture from /public/industries. */
  image: string;
  name: Localized;
  summary: Localized;
  intro: Localized;
  categories: { icon: IconName; title: Localized; text: Localized }[];
  /** Product pages that belong to this industry (slugs from products.ts). */
  products?: string[];
}

/*
 * Texts for equipment, laboratory and clothing are drafts written to show the
 * structure of the pages. TODO: review the product range with the team.
 */
export const industries: Industry[] = [
  {
    slug: "chemical-reagents",
    image: "/industries/chemical.svg",
    name: { en: "Chemical reagents", ru: "Химические реагенты", lv: "Ķīmiskie reaģenti" },
    summary: {
      en: "Drilling fluid additives and industrial reagents: lignosulfonates, lignin reagents, cellulose derivatives.",
      ru: "Добавки к буровым растворам и промышленные реагенты: лигносульфонаты, лигниновые реагенты, производные целлюлозы.",
      lv: "Urbšanas šķidrumu piedevas un rūpnieciskie reaģenti: lignosulfonāti, lignīna reaģenti, celulozes atvasinājumi.",
    },
    intro: {
      en: "Reagents for water-based drilling fluids and industrial processes, supplied with quality certificates and safety data sheets. Each product is available in bulk with regular deliveries.",
      ru: "Реагенты для буровых растворов на водной основе и промышленных процессов с сертификатами качества и паспортами безопасности. Каждый продукт доступен оптом с регулярными поставками.",
      lv: "Reaģenti ūdens bāzes urbšanas šķidrumiem un rūpnieciskiem procesiem ar kvalitātes sertifikātiem un drošības datu lapām. Katrs produkts pieejams vairumā ar regulārām piegādēm.",
    },
    categories: [],
    products: ["fcls", "la-m", "cmc"],
  },
  {
    slug: "equipment-tools",
    image: "/industries/equipment.svg",
    name: { en: "Equipment and tools", ru: "Оборудование и инструменты", lv: "Iekārtas un instrumenti" },
    summary: {
      en: "Drilling and well-service tools, pumps and valves, measuring instruments and spare parts.",
      ru: "Буровой и сервисный инструмент, насосы и арматура, измерительные приборы и запчасти.",
      lv: "Urbšanas un urbumu servisa instrumenti, sūkņi un vārsti, mēraparāti un rezerves daļas.",
    },
    intro: {
      en: "Equipment for drilling, production and maintenance from manufacturers we know. We match items to your specification, check certificates and deliver complete sets to site.",
      ru: "Оборудование для бурения, добычи и обслуживания от знакомых нам производителей. Подбираем позиции по вашей спецификации, проверяем сертификаты и доставляем комплектно на объект.",
      lv: "Iekārtas urbšanai, ieguvei un apkopei no mums zināmiem ražotājiem. Atlasām pozīcijas pēc jūsu specifikācijas, pārbaudām sertifikātus un piegādājam komplektā uz objektu.",
    },
    categories: [
      {
        icon: "wrench",
        title: { en: "Drilling & well-service tools", ru: "Буровой и сервисный инструмент", lv: "Urbšanas un servisa instrumenti" },
        text: {
          en: "Handling tools, subs, fishing and downhole accessories.",
          ru: "Инструмент для спуско-подъёмных операций, переводники, ловильный и скважинный инструмент.",
          lv: "Celšanas instrumenti, pārejas, zvejas un urbuma piederumi.",
        },
      },
      {
        icon: "cog",
        title: { en: "Pumps & valves", ru: "Насосы и арматура", lv: "Sūkņi un vārsti" },
        text: {
          en: "Mud pumps and parts, centrifugal pumps, gate and ball valves.",
          ru: "Буровые насосы и запчасти к ним, центробежные насосы, задвижки и шаровые краны.",
          lv: "Urbšanas sūkņi un to daļas, centrbēdzes sūkņi, aizbīdņi un lodveida vārsti.",
        },
      },
      {
        icon: "pipe",
        title: { en: "Pipes & fittings", ru: "Трубы и фитинги", lv: "Caurules un veidgabali" },
        text: {
          en: "Line pipe, flanges, couplings and high-pressure fittings.",
          ru: "Трубы, фланцы, муфты и фитинги высокого давления.",
          lv: "Cauruļvadu caurules, atloki, savienojumi un augstspiediena veidgabali.",
        },
      },
      {
        icon: "gauge",
        title: { en: "Measuring instruments", ru: "Измерительные приборы", lv: "Mēraparāti" },
        text: {
          en: "Pressure gauges, flow meters, sensors and control equipment.",
          ru: "Манометры, расходомеры, датчики и контрольное оборудование.",
          lv: "Manometri, plūsmas mērītāji, sensori un kontroles iekārtas.",
        },
      },
      {
        icon: "ruler",
        title: { en: "Hand & power tools", ru: "Ручной и электроинструмент", lv: "Rokas un elektroinstrumenti" },
        text: {
          en: "Professional tools for workshops and field crews.",
          ru: "Профессиональный инструмент для мастерских и полевых бригад.",
          lv: "Profesionāli instrumenti darbnīcām un lauka brigādēm.",
        },
      },
      {
        icon: "cube",
        title: { en: "Spare parts & consumables", ru: "Запчасти и расходники", lv: "Rezerves daļas un izejmateriāli" },
        text: {
          en: "Seals, filters, wear parts — sourced by part number.",
          ru: "Уплотнения, фильтры, быстроизнашивающиеся детали — подбор по каталожному номеру.",
          lv: "Blīves, filtri, dilstošās daļas — atlase pēc kataloga numura.",
        },
      },
    ],
  },
  {
    slug: "laboratory-equipment",
    image: "/industries/laboratory.svg",
    name: { en: "Laboratory equipment", ru: "Лабораторное оборудование", lv: "Laboratorijas aprīkojums" },
    summary: {
      en: "Drilling fluid testing kits, analytical instruments, sample preparation and consumables.",
      ru: "Приборы для испытания буровых растворов, аналитическое оборудование, пробоподготовка и расходные материалы.",
      lv: "Urbšanas šķidrumu testēšanas komplekti, analītiskie instrumenti, paraugu sagatavošana un izejmateriāli.",
    },
    intro: {
      en: "Field and stationary laboratories for drilling fluid control and quality testing. We supply individual instruments or complete laboratory sets, together with consumables.",
      ru: "Полевые и стационарные лаборатории для контроля буровых растворов и испытаний качества. Поставляем отдельные приборы или лаборатории под ключ вместе с расходными материалами.",
      lv: "Lauka un stacionāras laboratorijas urbšanas šķidrumu kontrolei un kvalitātes testēšanai. Piegādājam atsevišķus instrumentus vai pilnus laboratorijas komplektus kopā ar izejmateriāliem.",
    },
    categories: [
      {
        icon: "testTube",
        title: { en: "Drilling fluid testing", ru: "Испытание буровых растворов", lv: "Urbšanas šķidrumu testēšana" },
        text: {
          en: "Viscometers, filter presses, mud balances, retort and sand content kits.",
          ru: "Вискозиметры, фильтр-прессы, рычажные весы, ретортные наборы и наборы для определения песка.",
          lv: "Viskozimetri, filtrpreses, šķidruma svari, retortes un smilšu satura komplekti.",
        },
      },
      {
        icon: "microscope",
        title: { en: "Analytical instruments", ru: "Аналитические приборы", lv: "Analītiskie instrumenti" },
        text: {
          en: "pH and conductivity meters, spectrophotometers, titrators.",
          ru: "pH-метры и кондуктометры, спектрофотометры, титраторы.",
          lv: "pH un vadītspējas mērītāji, spektrofotometri, titratori.",
        },
      },
      {
        icon: "scale",
        title: { en: "Sample preparation", ru: "Пробоподготовка", lv: "Paraugu sagatavošana" },
        text: {
          en: "Analytical balances, drying ovens, mixers and centrifuges.",
          ru: "Аналитические весы, сушильные шкафы, мешалки и центрифуги.",
          lv: "Analītiskie svari, žāvēšanas skapji, maisītāji un centrifūgas.",
        },
      },
      {
        icon: "flask",
        title: { en: "Glassware & consumables", ru: "Посуда и расходники", lv: "Stikla trauki un izejmateriāli" },
        text: {
          en: "Laboratory glassware, filter paper, standard solutions and reagents.",
          ru: "Лабораторная посуда, фильтровальная бумага, стандартные растворы и реактивы.",
          lv: "Laboratorijas stikla trauki, filtrpapīrs, standartšķīdumi un reaģenti.",
        },
      },
      {
        icon: "shield",
        title: { en: "Laboratory safety", ru: "Безопасность лаборатории", lv: "Laboratorijas drošība" },
        text: {
          en: "Fume hoods, safety cabinets, eyewash and spill kits.",
          ru: "Вытяжные шкафы, шкафы безопасности, фонтанчики для глаз и наборы для ликвидации разливов.",
          lv: "Velkmes skapji, drošības skapji, acu skalošanas stacijas un noplūžu savākšanas komplekti.",
        },
      },
      {
        icon: "fileCheck",
        title: { en: "Calibration & service", ru: "Калибровка и сервис", lv: "Kalibrēšana un serviss" },
        text: {
          en: "Calibration standards, spare parts and service coordination.",
          ru: "Калибровочные эталоны, запчасти и организация сервиса.",
          lv: "Kalibrēšanas etaloni, rezerves daļas un servisa koordinēšana.",
        },
      },
    ],
  },
  {
    slug: "special-clothing",
    image: "/industries/special.svg",
    name: { en: "Special clothing", ru: "Спецодежда", lv: "Speciālais apģērbs" },
    summary: {
      en: "Flame-resistant and chemical-protective workwear, safety footwear and personal protective equipment.",
      ru: "Огнестойкая и химзащитная спецодежда, защитная обувь и средства индивидуальной защиты.",
      lv: "Ugunsizturīgs un ķīmiski aizsargājošs darba apģērbs, drošības apavi un individuālie aizsardzības līdzekļi.",
    },
    intro: {
      en: "Workwear and personal protective equipment for drilling sites, plants and laboratories. Sizes, logos and certification (EN ISO standards) are agreed for each order.",
      ru: "Спецодежда и СИЗ для буровых площадок, заводов и лабораторий. Размерный ряд, нанесение логотипов и сертификация (стандарты EN ISO) согласуются для каждого заказа.",
      lv: "Darba apģērbs un individuālie aizsardzības līdzekļi urbšanas laukumiem, rūpnīcām un laboratorijām. Izmēri, logotipi un sertifikācija (EN ISO standarti) tiek saskaņoti katram pasūtījumam.",
    },
    categories: [
      {
        icon: "flame",
        title: { en: "Flame-resistant clothing", ru: "Огнестойкая одежда", lv: "Ugunsizturīgs apģērbs" },
        text: {
          en: "FR coveralls, jackets and trousers for oil & gas sites.",
          ru: "Огнестойкие комбинезоны, куртки и брюки для нефтегазовых объектов.",
          lv: "Ugunsizturīgi kombinezoni, jakas un bikses naftas un gāzes objektiem.",
        },
      },
      {
        icon: "shieldCheck",
        title: { en: "Chemical protection", ru: "Химическая защита", lv: "Ķīmiskā aizsardzība" },
        text: {
          en: "Chemical-resistant suits, aprons and gloves.",
          ru: "Химзащитные костюмы, фартуки и перчатки.",
          lv: "Ķīmiski izturīgi tērpi, priekšauti un cimdi.",
        },
      },
      {
        icon: "shirt",
        title: { en: "High-visibility workwear", ru: "Сигнальная одежда", lv: "Augstas redzamības apģērbs" },
        text: {
          en: "Hi-vis vests, jackets and coveralls with reflective tape.",
          ru: "Сигнальные жилеты, куртки и комбинезоны со световозвращающими полосами.",
          lv: "Atstarojošas vestes, jakas un kombinezoni ar atstarojošām lentēm.",
        },
      },
      {
        icon: "snowflake",
        title: { en: "Insulated winter clothing", ru: "Утеплённая одежда", lv: "Siltināts ziemas apģērbs" },
        text: {
          en: "Insulated suits for work in cold climates.",
          ru: "Утеплённые костюмы для работы в холодном климате.",
          lv: "Siltināti tērpi darbam aukstā klimatā.",
        },
      },
      {
        icon: "boot",
        title: { en: "Safety footwear", ru: "Защитная обувь", lv: "Drošības apavi" },
        text: {
          en: "Boots with toe caps, oil- and slip-resistant soles.",
          ru: "Ботинки и сапоги с защитным подноском, масло- и противоскользящей подошвой.",
          lv: "Zābaki ar purngala aizsargu, eļļas un slīdēšanas izturīgu zoli.",
        },
      },
      {
        icon: "hardHat",
        title: { en: "Head, eye & respiratory protection", ru: "Защита головы, глаз и органов дыхания", lv: "Galvas, acu un elpceļu aizsardzība" },
        text: {
          en: "Hard hats, goggles, face shields and respirators.",
          ru: "Каски, очки, защитные щитки и респираторы.",
          lv: "Ķiveres, aizsargbrilles, sejas aizsargi un respiratori.",
        },
      },
    ],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
