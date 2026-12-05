import { MEDIA, type MediaAsset, type MediaKey } from './mediaManifest';
import type { LightboxImage } from '../types/lightbox';

export interface GalleryPlate {
  id: string;
  mediaKey: MediaKey;
  title: string;
  placard: string;
  detail?: string;
  venue: string;
  timestamp: string;
  alt: string;
  objectPosition?: 'center' | 'top';
}

export interface PostcardHighlight {
  id: string;
  mediaKey: MediaKey;
  title: string;
  creator: string;
  venue: string;
  note: string;
  alt: string;
}

export interface MuseumRoomMeta {
  id: string;
  indexLabel: string;
  shortTitle: string;
  venue: string;
  time: string;
  tone: 'light' | 'limestone' | 'dark';
}

export const MUSEUM_ROOMS: MuseumRoomMeta[] = [
  {
    id: 'room-1',
    indexLabel: '01/05',
    shortTitle: 'POP MARKET',
    venue: 'หอพื้นถิ่นล้านนา',
    time: '15:07',
    tone: 'light',
  },
  {
    id: 'room-2',
    indexLabel: '02/05',
    shortTitle: 'พลิก-สตาด',
    venue: 'ลานสามกษัตริย์',
    time: '15:40',
    tone: 'light',
  },
  {
    id: 'room-3',
    indexLabel: '03/05',
    shortTitle: 'หอศิลปวัฒนธรรมฯ',
    venue: 'โซน 8 & ลาน Thunders',
    time: '15:46',
    tone: 'limestone',
  },
  {
    id: 'room-4',
    indexLabel: '04/05',
    shortTitle: 'ลำลอง ลำปาง',
    venue: 'หอประวัติศาสตร์ฯ',
    time: '16:04',
    tone: 'limestone',
  },
  {
    id: 'room-5',
    indexLabel: '05/05',
    shortTitle: 'TCDC เชียงใหม่',
    venue: 'Scents Asia & Balance Imbalance',
    time: '17:21',
    tone: 'dark',
  },
];

export const ENTRANCE_DATA = {
  title: 'เดินดูงานด้วยกัน',
  subtitle: 'Chiang Mai Design Week 2026',
  dateLine: 'เสาร์ที่ 5 ธ.ค. 2569 · 15:07 – 17:35',
  whisper: 'จากแดดบ่ายสามย่านกลางเวียง ถึงห้องกลิ่นเย็นๆ ที่ TCDC เชียงใหม่',
  scrollCue: 'เลื่อนเพื่อเริ่มเดิน',
  heroPlate: {
    id: 'entrance-proof',
    mediaKey: 'fieldPopMarketProof' as MediaKey,
    title: 'หน้าป้าย POP MARKET — หอพื้นถิ่นล้านนา',
    placard: 'เริ่มเดินตอนบ่ายสามนิดๆ หน้าแผนผังงานเทศกาลออกแบบเชียงใหม่ ครั้งที่ 12',
    venue: 'หอพื้นถิ่นล้านนา ย่านกลางเวียง',
    timestamp: '15:07 น.',
    alt: 'ภาพถ่ายหน้าป้าย POP MARKET งาน Chiang Mai Design Week 2026 ที่หอพื้นถิ่นล้านนา',
    objectPosition: 'top' as const,
  },
};

export const ROOM_1_POP_MARKET = {
  id: 'room-1',
  time: '15:07',
  venue: 'หอพื้นถิ่นล้านนา · ย่านกลางเวียง',
  title: 'POP MARKET',
  lead: 'แดดบ่ายสามส่องเฉียงลงลาน บูธไม้ 134 ร้านกำลังทยอยตั้งของ เลยได้เดินคุยกับคนทำงานแบบสบายๆ',
  plates: [
    {
      id: 'r1-proof',
      mediaKey: 'fieldPopMarketProof',
      title: 'ป้ายแผนผัง POP MARKET',
      placard: 'แวะเก็บภาพตรงป้ายทางเข้าก่อนเดินเลาะดูซุ้มคราฟต์ทั้งลาน',
      detail: '134 ร้าน · 16.00 – 22.00 น.',
      venue: 'หอพื้นถิ่นล้านนา',
      timestamp: '15:07 น.',
      alt: 'ยืนถ่ายรูปหน้าป้าย POP MARKET และแผนผังร้านค้า CMDW 2026 ที่หอพื้นถิ่นล้านนา',
      objectPosition: 'top',
    },
    {
      id: 'r1-haan',
      mediaKey: 'fieldPopHaan',
      title: 'HAAN studio',
      placard: 'กองทัพห่านปั้นมือหน้าตากวนๆ เรียงเต็มโต๊ะไม้ ข้างกระเป๋าหนังจิ๋ว',
      venue: 'หอพื้นถิ่นล้านนา',
      timestamp: '15:12 น.',
      alt: 'บูธไม้ของ HAAN studio จัดแสดงตุ๊กตาห่านปั้นมือและงานคราฟต์',
    },
    {
      id: 'r1-maggabird',
      mediaKey: 'fieldPopMaggabird',
      title: 'Maggabird',
      placard: 'ตู้กาชาปองสีแดงสดรุ่นเฉพาะงาน CMDW 2026 ชวนลองหมุนเล่นตั้งแต่ต้นทาง',
      venue: 'หอพื้นถิ่นล้านนา',
      timestamp: '15:15 น.',
      alt: 'ตู้กาชาปองสีแดงสด Maggabird รุ่นพิเศษงาน Chiang Mai Design Week 2026',
    },
  ] satisfies GalleryPlate[],
};

export const ROOM_2_REFLOWERS = {
  id: 'room-2',
  time: '15:40',
  venue: 'ลานอนุสาวรีย์สามกษัตริย์ · ย่านกลางเวียง',
  title: 'พลิก-สตาด / RE-FLOWERS',
  lead: 'มองไกลๆ เหมือนซุ้มดอกไม้กลางแดด แต่พอเดินใกล้ๆ ทุกกลีบคือฝาขวดและพวงมาลัยพลาสติกที่เก็บมาจากวัด',
  maker: 'Sasy Studio × คณะสถาปัตยกรรมศาสตร์ มช. (ARCH CMU)',
  pavilionPlate: {
    id: 'r2-pavilion',
    mediaKey: 'fieldReflowersPavilion' as MediaKey,
    title: 'บุษบกไม้ไผ่เก่าสีชมพู',
    placard: 'พวงมาลัยและช่อดอกไม้จากพลาสติกวัดแขวนเรียงรอบโครงไม้ไผ่สีซีด',
    detail: 'Sasy Studio × ARCH CMU',
    venue: 'ลานอนุสาวรีย์สามกษัตริย์',
    timestamp: '15:40 น.',
    alt: 'โครงสร้างบุษบกไม้ไผ่สีชมพูของนิทรรศการพลิก-สตาด RE-FLOWERS กลางลานสามกษัตริย์',
  } satisfies GalleryPlate,
  tokenPlate: {
    id: 'r2-token',
    mediaKey: 'fieldReflowersToken' as MediaKey,
    title: 'REUSE & RE-FLOWER',
    placard: 'หยิบเฟืองดอกไม้พลาสติกหลอมขึ้นมาส่องแดด เนื้อลายเหมือนหินอ่อนมากกว่าเศษฝาขวด',
    detail: 'ฝาขวดพลาสติกรีไซเคิล',
    venue: 'ลานอนุสาวรีย์สามกษัตริย์',
    timestamp: '15:42 น.',
    alt: 'มือจับชิ้นเฟืองดอกไม้พลาสติกรีไซเคิลลายหินอ่อนติดแท็ก ARCH CMU โดยมีบุษบกสีชมพูเป็นฉากหลัง',
  } satisfies GalleryPlate,
};

export const ROOM_3_HALLWAY = {
  id: 'room-3',
  time: '15:46 & 16:17',
  venue: 'หอศิลปวัฒนธรรมเมืองเชียงใหม่ · ย่านกลางเวียง',
  title: 'CREATE HANGZHOU & งานคราฟต์หมุนเวียน',
  lead: 'เดินเข้าโถงด้านใน เจอทั้งงานเครื่องเคลือบจากหางโจว และสามแบรนด์เชียงใหม่ที่เล่าเรื่องวัสดุด้วยของจริง',
  plates: [
    {
      id: 'r3-hangzhou-proof',
      mediaKey: 'fieldHangzhouProof',
      title: 'CREATE HANGZHOU โซน 8',
      placard: 'ครั้งแรกที่งานฝีมือหางโจวมาเปิดพาวิลเลียนในเชียงใหม่ แวะเก็บภาพหน้าทางเข้าไว้ก่อนออก',
      detail: 'ภาพบันทึกเข้าชม · 16:17 น.',
      venue: 'หอศิลปวัฒนธรรมเมืองเชียงใหม่ โซน 8',
      timestamp: '16:17 น.',
      alt: 'ยืนยิ้มหน้าพาวิลเลียน CREATE HANGZHOU โซน 8 หอศิลปวัฒนธรรมเมืองเชียงใหม่',
      objectPosition: 'top',
    },
    {
      id: 'r3-hangzhou-1',
      mediaKey: 'fieldHangzhouCraft1',
      title: 'งานฝีมือหางโจวใต้โคมไม้ไผ่',
      placard: 'Wentongzi, West Lake Cultural Creativity และ Time Impression ย่อลายเครื่องเคลือบโบราณเป็นของตั้งโต๊ะ',
      detail: 'ไฟสีอำพัน & โคมไม้ไผ่สาน',
      venue: 'หอศิลปวัฒนธรรมเมืองเชียงใหม่ โซน 8',
      timestamp: '15:46 น.',
      alt: 'อาร์ตทอยและงานเครื่องเคลือบจากหางโจวบนแท่นสีอำพันใต้โคมไม้ไผ่สาน',
    },
    {
      id: 'r3-hangzhou-2',
      mediaKey: 'fieldHangzhouCraft2',
      title: 'ศิลาดลและลูกแก้วเป่า',
      placard: 'ประติมากรรมเซรามิกเคลือบสีเขียวมรกตตั้งคู่ลูกแก้วเป่าใสกลางลานอาคาร',
      detail: 'โซน 8 · หางโจว × เชียงใหม่',
      venue: 'หอศิลปวัฒนธรรมเมืองเชียงใหม่ โซน 8',
      timestamp: '15:48 น.',
      alt: 'ประติมากรรมเซรามิกเคลือบสีเขียวมรกตคู่ลูกแก้วเป่าสีเขียวบนแท่นขาว',
    },
    {
      id: 'r3-wasoo',
      mediaKey: 'fieldWasooNilu',
      title: 'WASOO × NILU',
      placard: 'ลูกกลมกระจายกลิ่นจากฟางข้าวและเศษเกษตร วางการ์ดตัวเลขเทียบคาร์บอนตรงไปตรงมา',
      detail: 'ปล่อยคาร์บอนน้อยกว่าดอกไม้สด 20–100 เท่า',
      venue: 'หอศิลปวัฒนธรรมฯ · Thunders Showcase',
      timestamp: '15:54 น.',
      alt: 'ลูกกลมกระจายกลิ่นและดอกไม้จากเศษวัสดุเกษตรของ WASOO และ NILU บนกองฟางข้าว',
    },
    {
      id: 'r3-bono',
      mediaKey: 'fieldBonoBrand',
      title: 'BONO_BRAND',
      placard: 'แจ็กเก็ตเดนิมแพตช์เวิร์กสีครามตัดครีม ฝีมือช่าง อ.สันทราย หน้าฉากม้วนเศษผ้า',
      detail: 'เสื้อผ้ามือสองกว่า 3,600 กก.',
      venue: 'หอศิลปวัฒนธรรมฯ · Thunders Showcase',
      timestamp: '15:56 น.',
      alt: 'แจ็กเก็ตแพตช์เวิร์กจากผ้ารีไซเคิลของ BONO_BRAND หน้าฉากม้วนเศษผ้า',
    },
    {
      id: 'r3-carpenter',
      mediaKey: 'fieldAwakeningCube',
      title: '’carpenter — Awakening Cube',
      placard: 'ลูกบาศก์เศษไม้แกะลายมงคล พอลองเขย่าเบาๆ เสียงกริ๊งแผ่วๆ ทำให้เดินช้าลงเอง',
      detail: 'เข้าเดือย 45° ซ่อนกระพรวนทองเหลือง',
      venue: 'หอศิลปวัฒนธรรมฯ · Thunders Showcase',
      timestamp: '15:58 น.',
      alt: 'ลูกบาศก์ไม้แกะสลักและเซรามิก Awakening Cube โดย ’carpenter บนผ้าจีบสีงาช้าง',
    },
  ] satisfies GalleryPlate[],
};

export const ROOM_4_LAMLONG = {
  id: 'room-4',
  time: '16:04',
  venue: 'หอประวัติศาสตร์เมืองเชียงใหม่ · โซน 9',
  title: 'ลำลอง ลำปาง — Long Young 3',
  lead: 'ห้องที่เงียบที่สุดในบ่ายวันนั้น เยาวชนลำปาง 13 คนลงพื้นที่เป็น “นักสืบแม่น้ำวัง” แล้วเอาหลักฐานจริงมาวางเล่าตรงหน้า',
  signPlate: {
    id: 'r4-sign',
    mediaKey: 'fieldLamlongSign' as MediaKey,
    title: 'นักสืบแม่น้ำวัง (Long Young 3)',
    placard: '13 เยาวชนลำปาง 8 กลุ่ม ตรวจน้ำ เก็บตัวอย่าง แล้วเล่าใหม่ผ่านซีน ภาพถ่าย และงานจัดวาง',
    detail: 'ลำลอง ลำปาง · โซน 9',
    venue: 'หอประวัติศาสตร์เมืองเชียงใหม่',
    timestamp: '16:04 น.',
    alt: 'ป้ายนิทรรศการสีฟ้าเหลือง ลำลอง ลำปาง Long Young 3 หน้าหอประวัติศาสตร์เมืองเชียงใหม่',
  } satisfies GalleryPlate,
  wangPlate: {
    id: 'r4-wang',
    mediaKey: 'fieldLamlongWang' as MediaKey,
    title: 'ชีวิตที่ไหลตามแม่น้ำวัง',
    placard: 'ตะกอน กิ่งไม้ และเศษขยะจากแม่น้ำวังถูกอัดลงแผงยาเปล่า เหมือนกำลังดูอาการป่วยของสายน้ำ',
    detail: 'จักริน ลุผล & สาริน วังหมื่น',
    venue: 'หอประวัติศาสตร์เมืองเชียงใหม่',
    timestamp: '16:07 น.',
    alt: 'ชิ้นงาน ชีวิตที่ไหลตามแม่น้ำวัง ที่อัดตะกอนและเศษขยะจากแม่น้ำลงแผงยาเปล่า',
  } satisfies GalleryPlate,
  storyPlate: {
    id: 'r4-story',
    mediaKey: 'fieldLamlongStory' as MediaKey,
    title: 'โต๊ะเรื่องเล่าของ นายตอง อายุ 66 ปี',
    placard: 'เส้นด้ายสีแดงโยงเรื่องเล่าจากชาวบ้านริมน้ำ ไปจบที่โน้ตสีเหลืองเล็กๆ ว่า “ใครเป็นคนทำ?”',
    detail: 'บทสัมภาษณ์ริมน้ำวัง',
    venue: 'หอประวัติศาสตร์เมืองเชียงใหม่',
    timestamp: '16:09 น.',
    alt: 'โต๊ะไม้เล่าเรื่องของนายตอง อายุ 66 ปี พร้อมเส้นด้ายแดงโยงไปยังกระดาษโน้ตคำถาม ใครเป็นคนทำ?',
  } satisfies GalleryPlate,
};

export const ROOM_5_DARK_SCENT = {
  id: 'room-5',
  time: '17:21 – 17:35',
  venue: 'TCDC เชียงใหม่ · ย่านช้างม่อย–ท่าแพ',
  title: 'Scents Asia 2026 & Balance Imbalance',
  lead: 'ย้ายฝั่งมาตอนแดดร่ม ผ่านโถงดมกลิ่น Scents Asia ก่อนก้าวเข้าห้องมืดเย็นๆ ที่เล่าเรื่องเชียงใหม่ผ่านจมูก',
  lobbyPlates: [
    {
      id: 'r5-scents-asia',
      mediaKey: 'fieldTcdcScentsAsia' as MediaKey,
      title: 'Scents Asia 2026',
      placard: 'เวทีการค้าด้านกลิ่นครั้งแรกของงาน รวมแบรนด์เครื่องหอมเอเชียและวัตถุดิบภาคเหนือ',
      detail: 'From Local Scents to Global Appreciation',
      venue: 'TCDC เชียงใหม่',
      timestamp: '17:21 น.',
      alt: 'โถงนิทรรศการ Scents Asia 2026 ภายใน TCDC เชียงใหม่',
    },
    {
      id: 'r5-najai',
      mediaKey: 'fieldTcdcNajai' as MediaKey,
      title: 'NAJAI STUDIO (B41)',
      placard: 'แวะลองกลิ่นตามบูธโถงล่าง ก่อนเดินเข้าไปพักสายตาในห้องมืดด้านใน',
      detail: 'Scents Asia Showcase',
      venue: 'TCDC เชียงใหม่',
      timestamp: '17:24 น.',
      alt: 'บูธเครื่องหอม NAJAI STUDIO ในงาน Scents Asia 2026 ที่ TCDC เชียงใหม่',
    },
  ] satisfies GalleryPlate[],
  chamberPlates: [
    {
      id: 'r5-balance-1',
      mediaKey: 'fieldBalanceZone1' as MediaKey,
      title: 'Balance Imbalance — โซน 1',
      placard: 'ลูกบอลกลิ่นมะกรูดสีขาวและชมพูอ่อน กลิ้งเคลื่อนไหวช้าๆ บนโต๊ะไฟในห้องมืด',
      detail: 'CHAL · กลิ่น / สมดุล / โมเลกุล',
      venue: 'TCDC เชียงใหม่',
      timestamp: '17:28 น.',
      alt: 'ลูกบอลกลิ่นมะกรูดเคลื่อนไหวช้าๆ บนโต๊ะไฟในนิทรรศการ Balance Imbalance โซน 1',
    },
    {
      id: 'r5-balance-2',
      mediaKey: 'fieldBalanceZone2' as MediaKey,
      title: 'Balance Imbalance — โซน 2 & 3',
      placard: '8 กลิ่นคู่ตรงข้ามของเชียงใหม่โดย Rémi Lantieri-Jullien และ “กลิ่นหมูกระทะ” ระดับโมเลกุลโดย Kenji',
      detail: 'Rémi Lantieri-Jullien · ฉัตรนิธิศ จันทพูน',
      venue: 'TCDC เชียงใหม่',
      timestamp: '17:32 น.',
      alt: 'ห้องมืดและแท่นดมกลิ่น 8 วัตถุดิบในนิทรรศการ Balance Imbalance โซน 2 ที่ TCDC เชียงใหม่',
    },
  ] satisfies GalleryPlate[],
  closingVerse: {
    line1: '“ดอกไม้บ่ครบ กู้กลีบกุ้ใบ ยังหอมจับใจ๋ ยามลมปัดมา',
    line2: 'ของเก่าของใหม่ ถ้าวางเข้าหา เกิดเป๋นกุณก้า งามต่างจากเดิม”',
    attribution: 'บทกวีล้านนาบนผนังก่อนออกจากห้องมืด Balance Imbalance · TCDC เชียงใหม่',
  },
};

export const POSTCARD_HIGHLIGHTS: PostcardHighlight[] = [
  {
    id: 'pc-blues',
    mediaKey: 'officialBluesPanorama',
    title: 'BLUES PANORAMA',
    creator: 'Chiangmai Clayative',
    venue: 'หอศิลปวัฒนธรรมเมืองเชียงใหม่',
    note: 'ประติมากรรมเซรามิกไล่เฉดฟ้าและทะเล จากดินและไฟของช่างปั้นเชียงใหม่',
    alt: 'นิทรรศการเซรามิก BLUES PANORAMA โดย Chiangmai Clayative',
  },
  {
    id: 'pc-fabric',
    mediaKey: 'officialWonderOfFabric',
    title: 'Wonder of Fabric',
    creator: 'Homework’s fabric × dots design studio',
    venue: 'หอศิลปวัฒนธรรมเมืองเชียงใหม่',
    note: 'โคมไฟและงานจัดวางผ้าทอชาติพันธุ์ภาคเหนือในสัดส่วนร่วมสมัย',
    alt: 'นิทรรศการสิ่งทอ Wonder of Fabric โดย Homework’s fabric x dots design studio',
  },
  {
    id: 'pc-fungi',
    mediaKey: 'officialFungisForest',
    title: 'Fungi’s forest',
    creator: 'Kamon indigo',
    venue: 'หอศิลปวัฒนธรรมเมืองเชียงใหม่',
    note: 'ป่าประติมากรรมผ้านุ่มย้อมสีธรรมชาติ เล่าเรื่องระบบนิเวศแหล่งน้ำแบบขี้เล่น',
    alt: 'นิทรรศการ Fungi’s forest ป่าของเจ้าหนูฟังใจ โดย Kamon indigo',
  },
  {
    id: 'pc-coffee',
    mediaKey: 'officialCoffeeSonics',
    title: 'Coffee Sonics',
    creator: 'Asian Art Century',
    venue: 'Weave Artisan Society · วัวลาย',
    note: 'แปลงแรงสั่นสะเทือนจากไร่กาแฟภาคเหนือเป็นภูมิทัศน์เสียงให้เดินฟังทั้งห้อง',
    alt: 'นิทรรศการเสียง Coffee Sonics Soundscape of the Coffee Plantation',
  },
  {
    id: 'pc-labbfest',
    mediaKey: 'officialLabbfest',
    title: 'LABBfest. 2026',
    creator: 'LABBfest.',
    venue: 'HOM Live House · ช้างเผือก',
    note: 'ดนตรีสดและเวทีเชื่อมศิลปินภาคเหนือเข้ากับเครือข่ายดนตรีเอเชีย',
    alt: 'เทศกาลดนตรี LABBfest. 2026 ในงาน Chiang Mai Design Week 2026',
  },
];

export const EPILOGUE_ESSAY = {
  heading: 'สมุดบันทึกหลังเดินจบ',
  title: 'ความคิดสร้างสรรค์และนวัตกรรมกับการขับเคลื่อนท้องถิ่น',
  meta: 'บันทึกหลังเดินงาน เสาร์ที่ 5 ธันวาคม 2569 · ย่านกลางเวียง และ ย่านช้างม่อย–ท่าแพ',
  paragraphs: [
    'บ่ายวันเสาร์ที่ 5 ธันวาคม 2569 เราเดินงานเทศกาลงานออกแบบเชียงใหม่ ครั้งที่ 12 (Chiang Mai Design Week 2026) ตั้งแต่บ่ายสามยันเย็น สิ่งที่ติดหัวกลับมาชัดมากคือคำว่า "ท้องถิ่น" ในงานปีนี้จับต้องได้กว่าที่คิด คนทำงานเลิกเอาของเก่าไปตั้งโชว์นิ่งๆ แล้วหันมาหยิบขยะในวัด เศษผ้า เรื่องแม่น้ำบ้านเกิด ไปจนถึงกลิ่นหมูกระทะตอนหัวค่ำมาคิดใหม่ด้วยงานออกแบบ พอเดินครบทั้งย่านกลางเวียงกับย่านช้างม่อย–ท่าแพ ธีม Local Thunders, Global Transformation ก็ฟังดูใกล้ตัวทันที เพราะพลังท้องถิ่นทำงานได้ดีที่สุดตอนที่กล้าหยิบปัญหาจริงในเมืองตัวเองมาลองแก้ก่อน',
    'มุมแรกที่เห็นชัดคือการนำวัสดุเหลือทิ้งใกล้บ้านกลับมาทำเป็นของใช้ที่อธิบายด้วยข้อมูลได้จริง กลางลานอนุสาวรีย์สามกษัตริย์ ย่านกลางเวียง งาน พลิก-สตาด (RE-FLOWERS) ของ Sasy Studio ร่วมกับคณะสถาปัตยกรรมศาสตร์ มหาวิทยาลัยเชียงใหม่ เอาฝาขวดและพวงมาลัยพลาสติกจากวัดมาหลอมเป็นดอกไม้แขวนในบุษบกไม้ไผ่เก่าสีชมพูซีด ดูใกล้ๆ แล้วเห็นเลยว่าความศรัทธากับการลดขยะอยู่ด้วยกันได้ ถัดเข้ามาในหอศิลปวัฒนธรรมเมืองเชียงใหม่ ย่านกลางเวียง มีสามแบรนด์ที่ชวนหยุดคุยมาก ได้แก่ WASOO (วสุ) × NILU ที่ทำลูกกลมกระจายกลิ่นจากฟางข้าวและเศษเกษตร ปล่อยคาร์บอนแค่ 10–30 กรัม น้อยกว่าดอกไม้พลาสติก 10 เท่า และน้อยกว่าดอกไม้สด 20–100 เท่า, BONO_BRAND (โบโน่ แบรนด์) ที่ร่วมกับช่างอำเภอสันทราย เปลี่ยนเสื้อผ้ามือสองกว่า 3,600 กิโลกรัม เป็นแจ็กเก็ตแพตช์เวิร์กกว่า 5,000 ชิ้น และ ’carpenter ที่นำเศษไม้มาเข้าเดือย 45 องศาเป็น Awakening Cube ซ่อนกระพรวนทองเหลืองทำมือไว้ข้างใน พอลองเขย่าเบาๆ เสียงกริ๊งแผ่วๆ ทำให้จังหวะเดินรีบๆ ของเราช้าลงเอง',
    'อีกรูปแบบที่ชวนให้คนดูอินตามได้ง่ายคือการเล่าเรื่องชุมชนด้วยหลักฐานจริง ควบคู่พื้นที่แลกเปลี่ยนงานฝีมือข้ามเมือง ในหอประวัติศาสตร์เมืองเชียงใหม่ โซน 9 ย่านกลางเวียง นิทรรศการ ลำลอง ลำปาง (Long Young 3) ชวนเยาวชนลำปาง 13 คน 8 กลุ่ม ลงพื้นที่เป็น "นักสืบแม่น้ำวัง" ตรวจน้ำจริงแล้วเล่าเรื่องผ่านชิ้นงาน ชีวิตที่ไหลตามแม่น้ำวัง ที่อัดตะกอนลำน้ำลงแผงยาเปล่า คู่กับโต๊ะเรื่องเล่าของ นายตอง อายุ 66 ปี ที่โยงด้ายแดงไปจบที่โน้ตเล็กๆ ว่า "ใครเป็นคนทำ?" ขณะเดียวกัน ในหอศิลปวัฒนธรรมเมืองเชียงใหม่ โซน 8 ย่านกลางเวียง งาน CREATE HANGZHOU ขนแบรนด์คราฟต์จากหางโจวอย่าง Wentongzi, West Lake Cultural Creativity และ Time Impression มาจัดใกล้ตลาด POP MARKET 134 ร้าน ที่หอพื้นถิ่นล้านนา ย่านกลางเวียง คนทำงานบ้านเราเลยได้เห็นวิธีทำแพ็กเกจและต่อยอดตลาดจากเพื่อนต่างเมืองแบบใกล้ชิด',
    'จุดที่เซอร์ไพรส์ที่สุดอยู่ช่วงเย็นที่ TCDC เชียงใหม่ ย่านช้างม่อย–ท่าแพ ซึ่งเปิดเวทีการค้าด้านกลิ่น Scents Asia 2026 เป็นครั้งแรก ข้างในห้องมืดของนิทรรศการ Balance Imbalance (กลิ่น/สมดุล/โมเลกุล) โดย CHAL เล่าเรื่องเมืองผ่านจมูก ตั้งแต่ลูกบอลกลิ่นมะกรูดบนโต๊ะไฟ ห้องโซนสองที่นักปรุงน้ำหอมปารีส Rémi Lantieri-Jullien จับ 8 กลิ่นคู่ตรงข้ามของเชียงใหม่มาปรุงให้เข้ากัน จนถึงโซนสามของ ฉัตรนิธิศ จันทพูน (Kenji) ที่เอา "กลิ่นหมูกระทะ" มาหาสมดุลระดับโมเลกุล ไอเดียนี้ช่วยให้สมุนไพรและกลิ่นรอบบ้านขยับจากของฝากนักท่องเที่ยว มาเป็นสินค้าและประสบการณ์ที่คุยกับคู่ค้านานาชาติได้จริง',
    'ก่อนออกจากห้องมืดที่ TCDC เชียงใหม่ เราสะดุดบทกวีล้านนาบนผนังที่เขียนว่า "ของเก่าของใหม่ ถ้าวางเข้าหา เกิดเป๋นกุณก้า งามต่างจากเดิม" สี่วรรคนี้สรุป CMDW 2026 ได้ตรงใจมาก รูปแบบการขับเคลื่อนท้องถิ่นที่น่าสนใจที่สุดสำหรับเรา คือการเก็บแก่นเดิมของชุมชนไว้ แล้วกล้านำมาผสมกับข้อมูลจริง เรื่องเล่าที่คนรุ่นใหม่อยากฟัง และงานออกแบบที่หยิบใช้ได้จริงทุกวัน',
  ],
  officialUrl: 'https://www.chiangmaidesignweek.com/cmdw2026',
};

export function plateToLightbox(plate: GalleryPlate): LightboxImage {
  const asset: MediaAsset = MEDIA[plate.mediaKey];
  return {
    src: asset.src,
    alt: plate.alt,
    title: plate.title,
    caption: plate.detail ? `${plate.placard} — ${plate.detail}` : plate.placard,
    venue: plate.venue,
    timestamp: plate.timestamp,
    credit: asset.credit,
    width: asset.width,
    height: asset.height,
  };
}

export function postcardToLightbox(item: PostcardHighlight): LightboxImage {
  const asset: MediaAsset = MEDIA[item.mediaKey];
  return {
    src: asset.src,
    alt: item.alt,
    title: `${item.title} — ${item.creator}`,
    caption: item.note,
    venue: item.venue,
    credit: asset.credit,
    width: asset.width,
    height: asset.height,
  };
}

/** Complete ordered gallery list for seamless prev/next navigation in Lightbox */
export const ALL_WALK_PLATES: GalleryPlate[] = [
  ...ROOM_1_POP_MARKET.plates,
  ROOM_2_REFLOWERS.pavilionPlate,
  ROOM_2_REFLOWERS.tokenPlate,
  ...ROOM_3_HALLWAY.plates,
  ROOM_4_LAMLONG.signPlate,
  ROOM_4_LAMLONG.wangPlate,
  ROOM_4_LAMLONG.storyPlate,
  ...ROOM_5_DARK_SCENT.lobbyPlates,
  ...ROOM_5_DARK_SCENT.chamberPlates,
];

export const ALL_WALK_LIGHTBOX_IMAGES: LightboxImage[] = ALL_WALK_PLATES.map(plateToLightbox);

export const ALL_POSTCARD_LIGHTBOX_IMAGES: LightboxImage[] =
  POSTCARD_HIGHLIGHTS.map(postcardToLightbox);

export function getWalkLightboxIndex(plateId: string): number {
  const idx = ALL_WALK_PLATES.findIndex((p) => p.id === plateId);
  return idx >= 0 ? idx : 0;
}
