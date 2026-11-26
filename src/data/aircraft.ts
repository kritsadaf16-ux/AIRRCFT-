export type CountryId = 'usa' | 'russia' | 'sweden' | 'france' | 'china' | 'europe';

export type WingLayout = 'delta-canard' | 'trapezoidal-diamond' | 'swept-blended';
export type TailLayout = 'single' | 'twin-canted';
export type IntakeStyle = 'chin-single' | 'chin-twin' | 'side-diverterless' | 'side-conventional';

export interface FighterAircraft {
  id: string;
  designation: string;
  nickname: string;
  thaiTitle: string;
  countryId: CountryId;
  countryNameTh: string;
  countryNameEn: string;
  manufacturer: string;
  generation: '5th' | '4.5th' | '4th';
  generationLabelTh: string;
  roleTh: string;
  firstFlightYear: number;
  serviceEntryYear: number;
  imageUrl: string;
  imageCaptionTh: string;
  rtafActive: boolean;
  operatorsTh: string[];
  summaryTh: string;
  spottingCuesTh: string[];
  nationalityClueTh: string;
  traits: {
    engineCount: 1 | 2;
    tailLayout: TailLayout;
    wingLayout: WingLayout;
    intakeStyle: IntakeStyle;
    hasCanards: boolean;
    hasRefuelProbe: boolean;
    stealthShaping: boolean;
  };
  specs: {
    maxSpeedMach: string;
    maxSpeedKmh: string;
    combatRadiusKm: string;
    serviceCeilingFt: string;
    lengthM: string;
    wingspanM: string;
    powerplant: string;
    radar: string;
  };
}

export const HERO_IMAGE_URL = '/src/assets/images/hero_fighter_patrol_1795673950488.jpg';

export const COUNTRIES: { id: CountryId; nameTh: string; nameEn: string; code: string }[] = [
  { id: 'usa', nameTh: 'สหรัฐอเมริกา', nameEn: 'United States', code: 'USA' },
  { id: 'russia', nameTh: 'รัสเซีย', nameEn: 'Russia', code: 'RUS' },
  { id: 'sweden', nameTh: 'สวีเดน', nameEn: 'Sweden', code: 'SWE' },
  { id: 'france', nameTh: 'ฝรั่งเศส', nameEn: 'France', code: 'FRA' },
  { id: 'china', nameTh: 'จีน', nameEn: 'China', code: 'CHN' },
  { id: 'europe', nameTh: 'สหราชอาณาจักร / ยุโรป', nameEn: 'European Consortium', code: 'EUR' },
];

export const FIGHTER_AIRCRAFT: FighterAircraft[] = [
  {
    id: 'f22-raptor',
    designation: 'F-22A',
    nickname: 'Raptor',
    thaiTitle: 'ล็อกฮีด มาร์ติน F-22A แร็พเตอร์',
    countryId: 'usa',
    countryNameTh: 'สหรัฐอเมริกา',
    countryNameEn: 'United States',
    manufacturer: 'Lockheed Martin / Boeing',
    generation: '5th',
    generationLabelTh: 'ยุคที่ 5',
    roleTh: 'ขับไล่ครองอากาศล่องหน',
    firstFlightYear: 1997,
    serviceEntryYear: 2005,
    imageUrl: '/src/assets/images/f22_raptor_usa_1795673951038.jpg',
    imageCaptionTh: 'F-22A Raptor ของกองทัพอากาศสหรัฐฯ ขณะทำการบินลาดตระเวนระดับสูง',
    rtafActive: false,
    operatorsTh: ['กองทัพอากาศสหรัฐอเมริกา (USAF) เท่านั้น'],
    summaryTh:
      'เครื่องบินขับไล่ครองอากาศยุคที่ 5 แบบแรกของโลกที่เข้าประจำการ ออกแบบเพื่อความเหนือกว่าทางอากาศสูงสุดด้วยรูปทรงลดการตรวจจับเรดาร์ บินเหนือเสียงได้โดยไม่ต้องใช้สันดาปท้าย (Supercruise) และมีท่อไอเสียแบบแบนที่ปรับทิศทางแรงขับได้',
    spottingCuesTh: [
      'ปีกทรงสี่เหลี่ยมขนมเปียกปูน (Diamond Wing) ไม่มีปีกเล็กคานาร์ดด้านหน้า',
      'แพนหางดิ่งคู่เอียงออกด้านนอกขนาดใหญ่ พร้อมแพนหางระดับคู่ด้านท้าย',
      'ท่อไอเสียคู่ทรงสี่เหลี่ยมแบน (2D Thrust Vectoring) ช่วยลดการตรวจจับอินฟราเรด',
      'ฝาครอบห้องนักบินทรงหยดน้ำสีทอง-ควันบุหรี่ไร้กรอบโครงกลาง',
    ],
    nationalityClueTh:
      'สงวนสิทธิ์ใช้งานเฉพาะกองทัพอากาศสหรัฐอเมริกา (USAF) ห้ามส่งออกต่างประเทศ บนปีกและลำตัวประดับเครื่องหมายดาวห้าแฉกมีแถบข้าง (USAF Star-and-Bar)',
    traits: {
      engineCount: 2,
      tailLayout: 'twin-canted',
      wingLayout: 'trapezoidal-diamond',
      intakeStyle: 'side-conventional',
      hasCanards: false,
      hasRefuelProbe: false,
      stealthShaping: true,
    },
    specs: {
      maxSpeedMach: '2.25',
      maxSpeedKmh: '2,414 กม./ชม.',
      combatRadiusKm: '850 กม.',
      serviceCeilingFt: '65,000 ฟุต',
      lengthM: '18.92 ม.',
      wingspanM: '13.56 ม.',
      powerplant: '2× Pratt & Whitney F119-PW-100',
      radar: 'AN/APG-77(V)1 AESA',
    },
  },
  {
    id: 'f35-lightning',
    designation: 'F-35A',
    nickname: 'Lightning II',
    thaiTitle: 'ล็อกฮีด มาร์ติน F-35A ไลท์นิง ทู',
    countryId: 'usa',
    countryNameTh: 'สหรัฐอเมริกา',
    countryNameEn: 'United States',
    manufacturer: 'Lockheed Martin',
    generation: '5th',
    generationLabelTh: 'ยุคที่ 5',
    roleTh: 'ขับไล่โจมตีอเนกประสงค์ล่องหน',
    firstFlightYear: 2006,
    serviceEntryYear: 2015,
    imageUrl: '/src/assets/images/f35_lightning_usa_1795673954972.jpg',
    imageCaptionTh: 'F-35A Lightning II สังเกตช่องรับอากาศ DSI ข้างลำตัวและท่อไอเสียเดี่ยวขนาดใหญ่',
    rtafActive: false,
    operatorsTh: ['สหรัฐอเมริกา', 'สหราชอาณาจักร', 'ญี่ปุ่น', 'เกาหลีใต้', 'สิงคโปร์', 'ออสเตรเลีย', 'กลุ่มประเทศนาโต'],
    summaryTh:
      'เครื่องบินขับไล่อเนกประสงค์ยุคที่ 5 เครื่องยนต์เดี่ยวที่พัฒนาโดยสหรัฐอเมริกาและพันธมิตร โดดเด่นด้านระบบรวมศูนย์ข้อมูลเซนเซอร์ (Sensor Fusion) และการปฏิบัติการร่วมในเครือข่ายสงครามยุคใหม่',
    spottingCuesTh: [
      'ลำตัวสั้นป้อมกว่า F-22 แต่ใช้เครื่องยนต์เทอร์โบแฟนเดี่ยวกำลังขับสูง ท่อไอเสียทรงกลมขอบหยักฟันเลื่อย',
      'ช่องรับอากาศข้างลำตัวแบบไม่มีแผ่นกั้นกระแสลม (Diverterless Supersonic Inlet - DSI) นูนโค้งรับหัวเครื่อง',
      'แพนหางดิ่งคู่เอียงออกด้านนอกคล้าย F-22 แต่ส่วนท้ายลำตัวอวบหนาเพื่อซ่อนอาวุธภายใน',
      'โทนสีเทาเข้มด้าน (Have Glass V) พร้อมลวดลายแถบดูดซับคลื่นเรดาร์บนแผ่นหลังลำตัว',
    ],
    nationalityClueTh:
      'ออกแบบและผลิตหลักในสหรัฐอเมริกา (Lockheed Martin) โดยมีประเทศพันธมิตรในนาโตและเอเชียแปซิฟิกร่วมใช้งานทั่วโลก หากเป็นเครื่องสหรัฐฯ จะมีรหัสหาง 2 ตัวอักษรและตราดาว USAF',
    traits: {
      engineCount: 1,
      tailLayout: 'twin-canted',
      wingLayout: 'trapezoidal-diamond',
      intakeStyle: 'side-diverterless',
      hasCanards: false,
      hasRefuelProbe: false,
      stealthShaping: true,
    },
    specs: {
      maxSpeedMach: '1.60',
      maxSpeedKmh: '1,960 กม./ชม.',
      combatRadiusKm: '1,239 กม.',
      serviceCeilingFt: '50,000 ฟุต',
      lengthM: '15.67 ม.',
      wingspanM: '10.67 ม.',
      powerplant: '1× Pratt & Whitney F135-PW-100',
      radar: 'AN/APG-81 AESA',
    },
  },
  {
    id: 'f16-falcon',
    designation: 'F-16C/D',
    nickname: 'Fighting Falcon',
    thaiTitle: 'เจเนอรัล ไดนามิกส์ F-16 ไฟทิงฟอลคอน',
    countryId: 'usa',
    countryNameTh: 'สหรัฐอเมริกา',
    countryNameEn: 'United States',
    manufacturer: 'General Dynamics / Lockheed Martin',
    generation: '4th',
    generationLabelTh: 'ยุคที่ 4 / 4.5',
    roleTh: 'ขับไล่เอนกประสงค์น้ำหนักเบา',
    firstFlightYear: 1974,
    serviceEntryYear: 1978,
    imageUrl: '/src/assets/images/f16_falcon_usa_1795673952367.jpg',
    imageCaptionTh: 'F-16C Fighting Falcon แสดงเอกลักษณ์ฝาครอบห้องนักบินไร้กรอบและช่องรับลมใต้ลำตัว',
    rtafActive: true,
    operatorsTh: ['กองทัพอากาศไทย (RTAF ฝูงบิน 103 และ 403)', 'สหรัฐอเมริกา', 'สิงคโปร์', 'อินโดนีเซีย', '25+ ประเทศ'],
    summaryTh:
      'เครื่องบินขับไล่อเนกประสงค์ที่ได้รับความนิยมสูงที่สุดรุ่นหนึ่งของโลก พัฒนาโดยสหรัฐอเมริกาด้วยแนวคิดความคล่องตัวสูง ระบบควบคุม Fly-by-Wire และเป็นกำลังหลักของกองทัพอากาศไทยมาอย่างยาวนาน',
    spottingCuesTh: [
      'ช่องรับอากาศขนาดใหญ่เดี่ยวทรงยิ้มวางอยู่ใต้ลำตัวบริเวณคางเครื่อง (Ventral Chin Intake)',
      'ฝาครอบห้องนักบินทรงหยดน้ำชิ้นเดียวไร้โครงขวางด้านหน้า ให้ทัศนวิสัย 360 องศา',
      'แพนหางดิ่งเดี่ยวสูงเรียวตรงกลางลำตัว พร้อมครีบปรับสมดุลใต้ท้องคู่',
      'เครื่องยนต์เดี่ยวท่อไอเสียกลม และรางติดอาวุธปลายปีก (Wingtip Rails) เฉพาะตัว',
    ],
    nationalityClueTh:
      'ต้นกำเนิดสัญชาติสหรัฐอเมริกา แต่มีประจำการใน 25 ประเทศ รวมถึงกองทัพอากาศไทย (ทอ.) ซึ่งสังเกตได้จากธงไตรรงค์หรือเครื่องหมายวงกลมแดง-ขาว-น้ำเงินของ ทอ. ไทยที่ลำตัวและปีก',
    traits: {
      engineCount: 1,
      tailLayout: 'single',
      wingLayout: 'swept-blended',
      intakeStyle: 'chin-single',
      hasCanards: false,
      hasRefuelProbe: false,
      stealthShaping: false,
    },
    specs: {
      maxSpeedMach: '2.05',
      maxSpeedKmh: '2,178 กม./ชม.',
      combatRadiusKm: '550 กม.',
      serviceCeilingFt: '50,000 ฟุต',
      lengthM: '15.06 ม.',
      wingspanM: '9.96 ม.',
      powerplant: '1× F110-GE-129 / F100-PW-229',
      radar: 'AN/APG-68 / APG-83 SABR',
    },
  },
  {
    id: 'su57-felon',
    designation: 'Su-57',
    nickname: 'Felon',
    thaiTitle: 'ซุคฮอย Su-57 เฟลอน',
    countryId: 'russia',
    countryNameTh: 'รัสเซีย',
    countryNameEn: 'Russia',
    manufacturer: 'Sukhoi (UAC)',
    generation: '5th',
    generationLabelTh: 'ยุคที่ 5',
    roleTh: 'ขับไล่ครองอากาศและโจมตีล่องหน',
    firstFlightYear: 2010,
    serviceEntryYear: 2020,
    imageUrl: '/src/assets/images/su57_felon_russia_1795673952490.jpg',
    imageCaptionTh: 'Su-57 ของกองทัพอากาศรัสเซีย โดดเด่นด้วยลายพรางดิจิทัลและลำตัวแบนกว้าง',
    rtafActive: false,
    operatorsTh: ['กองทัพอากาศรัสเซีย (RuAF)'],
    summaryTh:
      'เครื่องบินขับไล่ยุคที่ 5 รุ่นเรือธงของสหพันธรัฐรัสเซีย พัฒนาภายใต้โครงการ PAK FA ผสมผสานคุณสมบัติลดการตรวจจับเรดาร์เข้ากับความคล่องแคล่วเหนือระดับ (Super-maneuverability) ตามแบบฉบับตระกูลซุคฮอย',
    spottingCuesTh: [
      'ลำตัวส่วนกลางแบนกว้างเป็นพิเศษ โดยวางเครื่องยนต์คู่ห่างออกจากกัน (Widely Spaced Twin Engines)',
      'มีหางเสือยื่นตรงกลางระหว่างท่อไอเสียทั้งสองข้าง ("เข็มหาง" สไตล์ Su-27/35) และช่องรับลมใต้โคนปีก',
      'ครีบนำร่องส่วนหน้าโคนปีกแบบขยับได้ (LEVCON) หน้าปีกหลัก และเซนเซอร์ IRST ทรงกลมหน้าห้องนักบิน',
      'มักทำสีพรางดิจิทัลพิกเซลโทนฟ้า-เทา พร้อมตราดาวแดงขอบขาวของรัสเซียบนปีก',
    ],
    nationalityClueTh:
      'สัญชาติรัสเซียแท้ 100% สังเกตเอกลักษณ์เครื่องยนต์วางห่างกันของตระกูลซุคฮอย เซนเซอร์ IRST หน้านักบิน และเครื่องหมายดาวห้าแฉกสีแดงขอบขาว/น้ำเงินของกองทัพอากาศรัสเซีย',
    traits: {
      engineCount: 2,
      tailLayout: 'twin-canted',
      wingLayout: 'swept-blended',
      intakeStyle: 'chin-twin',
      hasCanards: false,
      hasRefuelProbe: false,
      stealthShaping: true,
    },
    specs: {
      maxSpeedMach: '2.00',
      maxSpeedKmh: '2,135 กม./ชม.',
      combatRadiusKm: '1,750 กม.',
      serviceCeilingFt: '65,600 ฟุต',
      lengthM: '20.10 ม.',
      wingspanM: '14.10 ม.',
      powerplant: '2× Saturn AL-41F1',
      radar: 'N036 Byelka AESA',
    },
  },
  {
    id: 'jas39-gripen',
    designation: 'JAS 39E',
    nickname: 'Gripen',
    thaiTitle: 'ซาบ JAS 39 กริพเพน',
    countryId: 'sweden',
    countryNameTh: 'สวีเดน',
    countryNameEn: 'Sweden',
    manufacturer: 'Saab AB',
    generation: '4.5th',
    generationLabelTh: 'ยุคที่ 4.5',
    roleTh: 'ขับไล่อเนกประสงค์น้ำหนักเบา',
    firstFlightYear: 1988,
    serviceEntryYear: 1996,
    imageUrl: '/src/assets/images/gripen_sweden_1795673952748.jpg',
    imageCaptionTh: 'Saab JAS 39 Gripen รูปทรง Delta-Canard เครื่องยนต์เดี่ยวขนาดกะทัดรัด',
    rtafActive: true,
    operatorsTh: ['กองทัพอากาศไทย (RTAF ฝูงบิน 701 จ.สุราษฎร์ธานี)', 'สวีเดน', 'บราซิล', 'เช็ก', 'ฮังการี', 'แอฟริกาใต้'],
    summaryTh:
      'เครื่องบินขับไล่ยุคที่ 4.5 จากสวีเดน ออกแบบให้ดูแลรักษาง่าย ใช้ทางวิ่งสั้น (ขึ้นลงบนถนนหลวงได้) มีความคุ้มค่าในการปฏิบัติการสูง และเป็นกำลังหลักในการป้องกันน่านฟ้าภาคใต้ของกองทัพอากาศไทย',
    spottingCuesTh: [
      'รูปทรงปีกสามเหลี่ยม (Delta Wing) คู่กับปีกเล็กส่วนหน้า (Canards) แต่มีขนาดเล็กและเพรียวกว่า Rafale และ Typhoon ชัดเจน',
      'ใช้เครื่องยนต์เดี่ยว (Single Engine) จึงมีท่อไอเสียท้ายเพียงท่อเดียว',
      'ช่องรับอากาศทรงเหลี่ยมติดตั้งอยู่ด้านข้างลำตัวใต้ปีกคานาร์ดทั้งสองฝั่ง (ไม่ใช่อยู่ใต้คาง)',
      'แพนหางดิ่งเดี่ยวทรงเพรียวมีกระเปาะเรดาร์/สงครามอิเล็กทรอนิกส์ที่ปลายยอดหาง',
    ],
    nationalityClueTh:
      'ผลิตโดยบริษัท Saab ประเทศสวีเดน (เครื่องสวีเดนประดับตรามงกุฎ 3 ยอดสีเหลืองบนพื้นน้ำเงิน) และใช้งานจริงในกองทัพอากาศไทย (ฝูงบิน 701 กองบิน 7) พร้อมเครื่องหมาย ทอ. ไทย',
    traits: {
      engineCount: 1,
      tailLayout: 'single',
      wingLayout: 'delta-canard',
      intakeStyle: 'side-conventional',
      hasCanards: true,
      hasRefuelProbe: false,
      stealthShaping: false,
    },
    specs: {
      maxSpeedMach: '2.00',
      maxSpeedKmh: '2,130 กม./ชม.',
      combatRadiusKm: '1,500 กม.',
      serviceCeilingFt: '52,500 ฟุต',
      lengthM: '15.20 ม.',
      wingspanM: '8.60 ม.',
      powerplant: '1× General Electric F414G',
      radar: 'Raven ES-05 AESA',
    },
  },
  {
    id: 'dassault-rafale',
    designation: 'Rafale C/M',
    nickname: 'Rafale',
    thaiTitle: 'ดัซโซลท์ ราฟาล (Dassault Rafale)',
    countryId: 'france',
    countryNameTh: 'ฝรั่งเศส',
    countryNameEn: 'France',
    manufacturer: 'Dassault Aviation',
    generation: '4.5th',
    generationLabelTh: 'ยุคที่ 4.5',
    roleTh: 'ขับไล่อเนกประสงค์ (Omnirole)',
    firstFlightYear: 1986,
    serviceEntryYear: 2001,
    imageUrl: '/src/assets/images/rafale_france_1795673953619.jpg',
    imageCaptionTh: 'Dassault Rafale ของฝรั่งเศส สังเกตท่อเติมเชื้อเพลิงยื่นถาวรข้างห้องนักบิน',
    rtafActive: false,
    operatorsTh: ['ฝรั่งเศส', 'อินเดีย', 'อียิปต์', 'กาตาร์', 'กรีซ', 'สหรัฐอาหรับเอมิเรตส์', 'อินโดนีเซีย'],
    summaryTh:
      'เครื่องบินขับไล่อเนกประสงค์ (Omnirole) แบบเครื่องยนต์คู่จากฝรั่งเศส มีเส้นสายลำตัวโค้งมนกลมกลืนตามเอกลักษณ์ของค่าย Dassault สามารถปฏิบัติภารกิจได้ทั้งจากฐานบินบนบกและเรือบรรทุกเครื่องบิน',
    spottingCuesTh: [
      'มีท่อเติมเชื้อเพลิงกลางอากาศยื่นออกมาอย่างถาวร (Fixed Refueling Probe) ด้านขวาหน้าห้องนักบิน เป็นจุดแยกออกจาก Gripen และ Typhoon ที่แม่นยำที่สุด',
      'ปีกสามเหลี่ยม+คานาร์ด โดยปีกคานาร์ดวางอยู่ระดับเดียวกับห้องนักบินค่อนไปทางด้านหลังใกล้โคนปีกหลัก',
      'ช่องรับอากาศคู่ทรงกึ่งวงรีอยู่ด้านข้างลำตัวใต้คานาร์ด (ไม่ได้อยู่ใต้คางเหมือน Typhoon)',
      'เครื่องยนต์คู่ท่อไอเสียชิดกัน พร้อมกระเปาะเรดาร์ที่โคนแพนหางดิ่งด้านบน',
    ],
    nationalityClueTh:
      'ออกแบบและผลิตโดยฝรั่งเศส (Dassault Aviation) เครื่องของกองทัพอากาศฝรั่งเศสติดตราวงกลมสีน้ำเงิน-ขาว-แดงขอบเหลือง (French Roundel) และลวดลายสีเทาด้านเรียบหรู',
    traits: {
      engineCount: 2,
      tailLayout: 'single',
      wingLayout: 'delta-canard',
      intakeStyle: 'side-conventional',
      hasCanards: true,
      hasRefuelProbe: true,
      stealthShaping: false,
    },
    specs: {
      maxSpeedMach: '1.80',
      maxSpeedKmh: '1,912 กม./ชม.',
      combatRadiusKm: '1,850 กม.',
      serviceCeilingFt: '51,950 ฟุต',
      lengthM: '15.27 ม.',
      wingspanM: '10.90 ม.',
      powerplant: '2× Snecma M88-2',
      radar: 'Thales RBE2-AA AESA',
    },
  },
  {
    id: 'chengdu-j20',
    designation: 'J-20',
    nickname: 'Mighty Dragon',
    thaiTitle: 'เฉิงตู J-20 ไมตีดรากอน',
    countryId: 'china',
    countryNameTh: 'จีน',
    countryNameEn: 'China',
    manufacturer: 'Chengdu Aircraft Industry Group (CAIG)',
    generation: '5th',
    generationLabelTh: 'ยุคที่ 5',
    roleTh: 'ขับไล่สกัดกั้นพิสัยไกลล่องหน',
    firstFlightYear: 2011,
    serviceEntryYear: 2017,
    imageUrl: '/src/assets/images/j20_dragon_china_1795673953668.jpg',
    imageCaptionTh: 'Chengdu J-20 ของจีน ลำตัวยาวเป็นพิเศษพร้อมปีกคานาร์ดและแพนหางดิ่งคู่',
    rtafActive: false,
    operatorsTh: ['กองทัพอากาศแห่งกองทัพปลดปล่อยประชาชนจีน (PLAAF)'],
    summaryTh:
      'เครื่องบินขับไล่ยุคที่ 5 รุ่นแรกของสาธารณรัฐประชาชนจีน ออกแบบมาเพื่อการสกัดกั้นพิสัยไกลและการโจมตีเชิงลึก มีลำตัวยาวเรียวเป็นเอกลักษณ์และเป็นเครื่องบินล่องหนยุคที่ 5 เพียงรุ่นเดียวที่ติดตั้งปีกคานาร์ด',
    spottingCuesTh: [
      'เครื่องบินล่องหนยุคที่ 5 รุ่นเดียวในโลกที่มีปีกเล็กส่วนหน้า (Canards) คู่กับลำตัวทรงเหลี่ยมลดการสะท้อนเรดาร์',
      'ลำตัวยาวกว่า F-22 และ F-35 อย่างเห็นได้ชัด ส่วนหัวเรียวแหลมมีสันเหลี่ยม (Chined Nose)',
      'ช่องรับอากาศคู่ด้านข้างลำตัวแบบไม่มีแผ่นกั้น (DSI) และแพนหางดิ่งคู่แบบขยับได้ทั้งบาน (All-Moving Tails)',
      'มีครีบเสถียรภาพคู่ใต้ท้องท้ายเครื่อง (Ventral Fins) ขนาดใหญ่',
    ],
    nationalityClueTh:
      'สงวนใช้งานเฉพาะกองทัพอากาศจีน (PLAAF) เท่านั้น สังเกตได้จากเครื่องหมายดาวสีแดงมีขีดด้านข้างของกองทัพปลดปล่อยประชาชนจีน (ลายพรางเทาเข้มแบบ PLAAF Low-Visibility)',
    traits: {
      engineCount: 2,
      tailLayout: 'twin-canted',
      wingLayout: 'delta-canard',
      intakeStyle: 'side-diverterless',
      hasCanards: true,
      hasRefuelProbe: false,
      stealthShaping: true,
    },
    specs: {
      maxSpeedMach: '2.00',
      maxSpeedKmh: '2,126 กม./ชม.',
      combatRadiusKm: '2,000 กม.',
      serviceCeilingFt: '66,000 ฟุต',
      lengthM: '21.20 ม.',
      wingspanM: '13.01 ม.',
      powerplant: '2× WS-10C / WS-15',
      radar: 'Type 1475 AESA',
    },
  },
  {
    id: 'eurofighter-typhoon',
    designation: 'EF-2000',
    nickname: 'Typhoon',
    thaiTitle: 'ยูโรไฟท์เตอร์ ไทฟูน',
    countryId: 'europe',
    countryNameTh: 'สหราชอาณาจักร / ยุโรป',
    countryNameEn: 'UK · Germany · Italy · Spain',
    manufacturer: 'Eurofighter GmbH (BAE / Airbus / Leonardo)',
    generation: '4.5th',
    generationLabelTh: 'ยุคที่ 4.5',
    roleTh: 'ขับไล่ครองอากาศและอเนกประสงค์',
    firstFlightYear: 1994,
    serviceEntryYear: 2003,
    imageUrl: '/src/assets/images/typhoon_europe_1795673954863.jpg',
    imageCaptionTh: 'Eurofighter Typhoon สังเกตปีกคานาร์ดอยู่ใกล้ปลายจมูกและช่องรับลมคู่ใต้คาง',
    rtafActive: false,
    operatorsTh: ['สหราชอาณาจักร', 'เยอรมนี', 'อิตาลี', 'สเปน', 'ออสเตรีย', 'ซาอุดีอาระเบีย', 'กาตาร์'],
    summaryTh:
      'โครงการพัฒนาร่วม 4 ชาติยุโรป (สหราชอาณาจักร เยอรมนี อิตาลี สเปน) เพื่อสร้างเครื่องบินขับไล่ครองอากาศความเร็วสูงที่มีความคล่องตัวเป็นเลิศในระดับความสูงมากและพิสัยยิงนอกระยะสายตา',
    spottingCuesTh: [
      'ปีกคานาร์ดติดตั้งอยู่ด้านหน้าสุดใกล้ปลายจมูกเครื่อง (Forward-Mounted Canards) ห่างจากปีกสามเหลี่ยมหลักชัดเจน ต่างจาก Rafale และ Gripen',
      'ช่องรับอากาศคู่ทรงสี่เหลี่ยมแบ่งครึ่งตั้งอยู่ใต้คางลำตัว (Divided Rectangular Chin Intake)',
      'ปีกสามเหลี่ยมขอบหน้าตรง (Straight Leading-Edge Delta) พร้อมกระเปาะเซนเซอร์ปลายปีกทั้งสองข้าง',
      'เครื่องยนต์คู่และแพนหางดิ่งเดี่ยวขนาดใหญ่ ไม่มีท่อเติมเชื้อเพลิงยื่นถาวร',
    ],
    nationalityClueTh:
      'สัญชาติยุโรป (กลุ่มประเทศ Eurofighter: สหราชอาณาจักร เยอรมนี อิตาลี สเปน) สังเกตเครื่องหมายประจำชาติของกองทัพอากาศนั้นๆ เช่น ตราวงกลม RAF ของอังกฤษ หรือกากบาทเหล็กของเยอรมนี',
    traits: {
      engineCount: 2,
      tailLayout: 'single',
      wingLayout: 'delta-canard',
      intakeStyle: 'chin-twin',
      hasCanards: true,
      hasRefuelProbe: false,
      stealthShaping: false,
    },
    specs: {
      maxSpeedMach: '2.00',
      maxSpeedKmh: '2,495 กม./ชม.',
      combatRadiusKm: '1,389 กม.',
      serviceCeilingFt: '55,000 ฟุต',
      lengthM: '15.96 ม.',
      wingspanM: '10.95 ม.',
      powerplant: '2× Eurojet EJ200',
      radar: 'CAPTOR-E AESA',
    },
  },
];
