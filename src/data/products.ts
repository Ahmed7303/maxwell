import type { Localized } from "../i18n/config";
import type { IconName } from "./icons";

export interface Product {
  slug: "fcls" | "la-m" | "cmc";
  code: string;
  /** Chemical formula, trusted HTML. */
  formula: string;
  name: Localized;
  badge: Localized;
  description: Localized;
  specs: { icon: IconName; value: Localized | string; label: Localized }[];
  applications: Localized<{ title: string; text: string }[]>;
  /** Trusted HTML. */
  packaging: Localized;
  /** Trusted HTML. */
  storage: Localized;
}

const badge: Localized = {
  en: "Chemical Reagents · Drilling Fluids",
  ru: "Химические реагенты · Буровые растворы",
  lv: "Ķīmiskie reaģenti · Urbšanas šķidrumi",
};

const strong = (text: string) => `<strong class="text-[var(--color-petroleum)]">${text}</strong>`;

const appearance: Localized = { en: "Appearance (powder)", ru: "Внешний вид (порошок)", lv: "Izskats (pulveris)" };
const moisture: Localized = { en: "Moisture Content", ru: "Влажность", lv: "Mitruma saturs" };
const phRange: Localized = { en: "pH Range", ru: "Диапазон pH", lv: "pH diapazons" };
const solubility: Localized = { en: "Solubility", ru: "Растворимость", lv: "Šķīdība" };

const bagPP: Localized = {
  en: `${strong("25 kg")} net weight per unit. Supplied in plastic film bag, enclosed in a woven polypropylene sack for durability and moisture protection.`,
  ru: `${strong("25 кг")} нетто в единице упаковки. Поставляется в полиэтиленовом мешке-вкладыше, вложенном в тканый полипропиленовый мешок для прочности и защиты от влаги.`,
  lv: `${strong("25 kg")} neto katrā vienībā. Piegādā plastmasas plēves maisā, kas ievietots austā polipropilēna maisā izturībai un aizsardzībai pret mitrumu.`,
};

export const products: Product[] = [
  {
    slug: "fcls",
    code: "FCLS",
    formula:
      "(Fe<sup>3+</sup>, Cr<sup>3+</sup>)<sub>x</sub>&nbsp;·&nbsp;(C<sub>20</sub>H<sub>24</sub>O<sub>10</sub>S<sub>2</sub>)<sub>n</sub>",
    name: { en: "Ferrochrome Lignosulfonate", ru: "Феррохромлигносульфонат", lv: "Ferohroma lignosulfonāts" },
    badge,
    description: {
      en: "High-performance deflocculant and fluid loss control agent for water-based drilling mud systems. Effective at temperatures up to 200°C.",
      ru: "Высокоэффективный разжижитель и понизитель фильтрации для буровых растворов на водной основе. Сохраняет эффективность при температуре до 200°C.",
      lv: "Augstas efektivitātes deflokulants un filtrācijas samazinātājs ūdens bāzes urbšanas šķidrumiem. Efektīvs temperatūrā līdz 200°C.",
    },
    specs: [
      { icon: "eye", value: { en: "Brown / Yellow-brown", ru: "Коричневый / Жёлто-коричневый", lv: "Brūns / Dzelteni brūns" }, label: appearance },
      { icon: "flask", value: "≥95%", label: { en: "Dry Matter Content", ru: "Содержание сухого вещества", lv: "Sausnas saturs" } },
      { icon: "thermometer", value: "150 – 200°C", label: { en: "Effective Temperature Range", ru: "Рабочий диапазон температур", lv: "Efektīvais temperatūras diapazons" } },
      { icon: "hexagon", value: "55 – 60%", label: { en: "Lignosulfonate Content", ru: "Содержание лигносульфоната", lv: "Lignosulfonāta saturs" } },
      { icon: "cube", value: { en: "0.532 g/cm³", ru: "0,532 г/см³", lv: "0,532 g/cm³" }, label: { en: "Bulk Density", ru: "Насыпная плотность", lv: "Beramblīvums" } },
      { icon: "drop", value: "≤8%", label: moisture },
    ],
    applications: {
      en: [
        { title: "Deflocculant & Viscosity Control", text: "Reduces viscosity and gel strength in water-based drilling fluids." },
        { title: "Fluid Loss Reduction", text: "Effective fluid loss control agent in water-based mud systems." },
        { title: "Multi-System Compatibility", text: "Effective in freshwater, saltwater, lime & gypsum systems." },
        { title: "Oil-in-Water Emulsifier", text: "Functions as emulsifier for oil-in-water drilling mud formulations." },
        { title: "Thermal Stabilizer", text: "Maintains performance at elevated downhole temperatures up to 200°C." },
        { title: "Extreme Condition Compatibility", text: "Compatible with lignite derivatives for harsh drilling environments." },
      ],
      ru: [
        { title: "Разжижение и контроль вязкости", text: "Снижает вязкость и статическое напряжение сдвига буровых растворов на водной основе." },
        { title: "Снижение фильтрации", text: "Эффективный понизитель фильтрации в растворах на водной основе." },
        { title: "Совместимость с разными системами", text: "Работает в пресных, солёных, известковых и гипсовых растворах." },
        { title: "Эмульгатор «масло в воде»", text: "Выполняет роль эмульгатора в буровых растворах типа «масло в воде»." },
        { title: "Термостабилизатор", text: "Сохраняет свойства при повышенных забойных температурах до 200°C." },
        { title: "Работа в экстремальных условиях", text: "Совместим с производными лигнита для сложных условий бурения." },
      ],
      lv: [
        { title: "Deflokulācija un viskozitātes kontrole", text: "Samazina viskozitāti un geļa stiprību ūdens bāzes urbšanas šķidrumos." },
        { title: "Filtrācijas samazināšana", text: "Efektīvs filtrācijas kontroles līdzeklis ūdens bāzes šķidrumos." },
        { title: "Saderība ar dažādām sistēmām", text: "Efektīvs saldūdens, sālsūdens, kaļķa un ģipša sistēmās." },
        { title: "Emulgators “eļļa ūdenī”", text: "Darbojas kā emulgators “eļļa ūdenī” tipa urbšanas šķidrumos." },
        { title: "Termostabilizators", text: "Saglabā īpašības paaugstinātā temperatūrā urbumā līdz 200°C." },
        { title: "Saderība ekstremālos apstākļos", text: "Saderīgs ar lignīta atvasinājumiem sarežģītos urbšanas apstākļos." },
      ],
    },
    packaging: bagPP,
    storage: {
      en: `Store in a ${strong("dry, ventilated area")}. Protect from rain and moisture exposure. If the product becomes caked, crush and dissolve — performance characteristics remain unaffected.`,
      ru: `Хранить в ${strong("сухом проветриваемом помещении")}. Защищать от дождя и влаги. Если продукт слежался, его можно измельчить и растворить — эксплуатационные свойства не меняются.`,
      lv: `Uzglabāt ${strong("sausā, vēdināmā telpā")}. Sargāt no lietus un mitruma. Ja produkts saķepis, to var sasmalcināt un izšķīdināt — ekspluatācijas īpašības nemainās.`,
    },
  },
  {
    slug: "la-m",
    code: "LA-M",
    formula: "(C<sub>9</sub>H<sub>10</sub>O<sub>2,3</sub>(OCH<sub>3</sub>)<sub>n</sub>)<sub>m</sub>",
    name: { en: "Lignin-Alkaline Reagent", ru: "Лигнино-щелочной реагент", lv: "Lignīna-sārma reaģents" },
    badge,
    description: {
      en: "Water-soluble phenolic polymer derived from kraft pulping. Used as biochemical reagent, stabilizer, and biosorbent in drilling fluid systems and industrial applications.",
      ru: "Водорастворимый фенольный полимер, получаемый при сульфатной варке целлюлозы. Применяется как биохимический реагент, стабилизатор и биосорбент в буровых растворах и промышленности.",
      lv: "Ūdenī šķīstošs fenola polimērs, ko iegūst sulfāta celulozes vārīšanā. Izmanto kā bioķīmisku reaģentu, stabilizatoru un biosorbentu urbšanas šķidrumos un rūpniecībā.",
    },
    specs: [
      { icon: "eye", value: { en: "Black / Dark brown", ru: "Чёрный / Тёмно-коричневый", lv: "Melns / Tumši brūns" }, label: appearance },
      { icon: "flask", value: { en: "NaOH, dioxane, glycol", ru: "NaOH, диоксан, гликоль", lv: "NaOH, dioksāns, glikols" }, label: solubility },
      { icon: "thermometer", value: "6.5 – 10.5", label: phRange },
      { icon: "hexagon", value: { en: "Kraft pulping", ru: "Сульфатная варка", lv: "Sulfāta vārīšana" }, label: { en: "Source Process", ru: "Процесс получения", lv: "Iegūšanas process" } },
      { icon: "cube", value: "8068-05-1", label: { en: "CAS Number", ru: "Номер CAS", lv: "CAS numurs" } },
      { icon: "drop", value: { en: "Water-soluble", ru: "Водорастворимый", lv: "Ūdenī šķīstošs" }, label: { en: "Form (powder)", ru: "Форма (порошок)", lv: "Forma (pulveris)" } },
    ],
    applications: {
      en: [
        { title: "Biochemical Reagent", text: "Used in R&D and life science research applications." },
        { title: "Drilling Fluid Stabilizer", text: "Stabilizer in water-based drilling fluid systems." },
        { title: "Heavy Metal Biosorbent", text: "Biosorbent for heavy metal removal from wastewater streams." },
        { title: "Surface Treatment Agent", text: "Surface treatment agent for natural fiber composite materials." },
        { title: "Coatings Production", text: "Base material for industrial coatings and protective films." },
        { title: "Chemical Modification", text: "Oxidation, hydrolysis, and demethylation for derivative synthesis." },
      ],
      ru: [
        { title: "Биохимический реагент", text: "Используется в НИОКР и исследованиях в области наук о жизни." },
        { title: "Стабилизатор буровых растворов", text: "Стабилизатор буровых растворов на водной основе." },
        { title: "Биосорбент тяжёлых металлов", text: "Биосорбент для удаления тяжёлых металлов из сточных вод." },
        { title: "Обработка поверхности", text: "Средство обработки поверхности для композитов на основе натуральных волокон." },
        { title: "Производство покрытий", text: "Основа для промышленных покрытий и защитных плёнок." },
        { title: "Химическая модификация", text: "Окисление, гидролиз и деметилирование для синтеза производных." },
      ],
      lv: [
        { title: "Bioķīmisks reaģents", text: "Izmanto pētniecībā un attīstībā un dzīvības zinātņu pētījumos." },
        { title: "Urbšanas šķidrumu stabilizators", text: "Stabilizators ūdens bāzes urbšanas šķidrumos." },
        { title: "Smago metālu biosorbents", text: "Biosorbents smago metālu atdalīšanai no notekūdeņiem." },
        { title: "Virsmas apstrādes līdzeklis", text: "Virsmas apstrādes līdzeklis dabīgo šķiedru kompozītmateriāliem." },
        { title: "Pārklājumu ražošana", text: "Pamatmateriāls rūpnieciskiem pārklājumiem un aizsargplēvēm." },
        { title: "Ķīmiskā modifikācija", text: "Oksidēšana, hidrolīze un demetilēšana atvasinājumu sintēzei." },
      ],
    },
    packaging: bagPP,
    storage: {
      en: `Store in a ${strong("dry, ventilated area")}. Protect from moisture and direct sunlight. Keep sealed to prevent caking.`,
      ru: `Хранить в ${strong("сухом проветриваемом помещении")}. Защищать от влаги и прямых солнечных лучей. Держать закрытым, чтобы продукт не слёживался.`,
      lv: `Uzglabāt ${strong("sausā, vēdināmā telpā")}. Sargāt no mitruma un tiešiem saules stariem. Turēt noslēgtu, lai produkts nesaķeptu.`,
    },
  },
  {
    slug: "cmc",
    code: "CMC",
    formula:
      "[C<sub>6</sub>H<sub>7</sub>O<sub>2</sub>(OH)<sub>3−x</sub>(OCH<sub>2</sub>COONa)<sub>x</sub>]<sub>n</sub>",
    name: { en: "Carboxymethyl Cellulose", ru: "Карбоксиметилцеллюлоза", lv: "Karboksimetilceluloze" },
    badge,
    description: {
      en: "Water-soluble anionic cellulose derivative. Versatile thickener, fluid-loss control agent, and viscosity modifier for drilling muds, food processing, and pharmaceutical applications.",
      ru: "Водорастворимое анионное производное целлюлозы. Универсальный загуститель, понизитель фильтрации и регулятор вязкости для буровых растворов, пищевой и фармацевтической промышленности.",
      lv: "Ūdenī šķīstošs anjonu celulozes atvasinājums. Universāls biezinātājs, filtrācijas samazinātājs un viskozitātes regulētājs urbšanas šķidrumiem, pārtikas un farmācijas nozarei.",
    },
    specs: [
      { icon: "eye", value: { en: "White / Slightly yellowish", ru: "Белый / Слегка желтоватый", lv: "Balts / Viegli dzeltenīgs" }, label: appearance },
      { icon: "drop", value: { en: "Readily water-soluble", ru: "Легко растворим в воде", lv: "Viegli šķīst ūdenī" }, label: solubility },
      { icon: "flask", value: { en: "Low / Medium / High", ru: "Низкая / Средняя / Высокая", lv: "Zema / Vidēja / Augsta" }, label: { en: "Viscosity Grades", ru: "Марки по вязкости", lv: "Viskozitātes markas" } },
      { icon: "hexagon", value: "≥95%", label: { en: "Purity (technical grade)", ru: "Чистота (техн. марка)", lv: "Tīrība (tehniskā marka)" } },
      { icon: "thermometer", value: "6.5 – 8.5", label: phRange },
      { icon: "cube", value: "≤10%", label: moisture },
    ],
    applications: {
      en: [
        { title: "Drilling Fluid Additive", text: "Fluid-loss control additive in oil & gas drilling muds." },
        { title: "Food Thickener (E466)", text: "Thickener and stabilizer in food production processes." },
        { title: "Pharmaceutical Viscosity Modifier", text: "Viscosity modifier in eye drops and pharmaceutical suspensions." },
        { title: "Paper & Tablet Binder", text: "Binder in paper production and tablet manufacturing." },
        { title: "Detergent & Ceramics", text: "Suspending agent in detergent formulations and ceramic processing." },
        { title: "Cosmetics & Textiles", text: "Emulsifier and stabilizer in cosmetics and textile processing." },
      ],
      ru: [
        { title: "Добавка к буровым растворам", text: "Понизитель фильтрации в буровых растворах для нефтегазовой отрасли." },
        { title: "Пищевой загуститель (E466)", text: "Загуститель и стабилизатор в пищевом производстве." },
        { title: "Регулятор вязкости в фармацевтике", text: "Регулятор вязкости в глазных каплях и фармацевтических суспензиях." },
        { title: "Связующее для бумаги и таблеток", text: "Связующее в производстве бумаги и таблеток." },
        { title: "Моющие средства и керамика", text: "Суспендирующий агент в моющих средствах и производстве керамики." },
        { title: "Косметика и текстиль", text: "Эмульгатор и стабилизатор в косметике и текстильной промышленности." },
      ],
      lv: [
        { title: "Urbšanas šķidrumu piedeva", text: "Filtrācijas samazinātājs naftas un gāzes urbšanas šķidrumos." },
        { title: "Pārtikas biezinātājs (E466)", text: "Biezinātājs un stabilizators pārtikas ražošanā." },
        { title: "Viskozitātes regulētājs farmācijā", text: "Viskozitātes regulētājs acu pilienos un farmaceitiskās suspensijās." },
        { title: "Saistviela papīram un tabletēm", text: "Saistviela papīra un tablešu ražošanā." },
        { title: "Mazgāšanas līdzekļi un keramika", text: "Suspendējošs līdzeklis mazgāšanas līdzekļos un keramikas ražošanā." },
        { title: "Kosmētika un tekstils", text: "Emulgators un stabilizators kosmētikā un tekstilrūpniecībā." },
      ],
    },
    packaging: {
      en: `${strong("25 kg")} net weight per unit. Supplied in kraft paper bag with PE liner for optimal moisture barrier and product integrity.`,
      ru: `${strong("25 кг")} нетто в единице упаковки. Поставляется в крафт-мешке с полиэтиленовым вкладышем для надёжной защиты от влаги и сохранности продукта.`,
      lv: `${strong("25 kg")} neto katrā vienībā. Piegādā kraftpapīra maisā ar PE ieliktni optimālai aizsardzībai pret mitrumu un produkta saglabāšanai.`,
    },
    storage: {
      en: `Store in a ${strong("cool, dry, ventilated area")}. Protect from moisture. Keep sealed. Shelf life: 24 months in original packaging.`,
      ru: `Хранить в ${strong("прохладном, сухом, проветриваемом помещении")}. Защищать от влаги. Держать закрытым. Срок годности: 24 месяца в оригинальной упаковке.`,
      lv: `Uzglabāt ${strong("vēsā, sausā, vēdināmā telpā")}. Sargāt no mitruma. Turēt noslēgtu. Derīguma termiņš: 24 mēneši oriģinālajā iepakojumā.`,
    },
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
