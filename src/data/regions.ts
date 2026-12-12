import type { OutageItem, RegionOption, UtilityProviders } from '../types/environment';

export const CITY_PROVIDERS: Record<string, UtilityProviders> = {
  'İstanbul (Anadolu)': {
    electricity: { name: 'AYEDAŞ', url: 'https://www.ayedas.com.tr' },
    gas: { name: 'İGDAŞ', url: 'https://www.igdas.istanbul' },
    water: { name: 'İSKİ', url: 'https://www.iski.istanbul' },
  },
  'İstanbul (Avrupa)': {
    electricity: { name: 'BEDAŞ', url: 'https://www.bedas.com.tr' },
    gas: { name: 'İGDAŞ', url: 'https://www.igdas.istanbul' },
    water: { name: 'İSKİ', url: 'https://www.iski.istanbul' },
  },
  Ankara: {
    electricity: { name: 'Başkent EDAŞ', url: 'https://www.baskentedas.com.tr' },
    gas: { name: 'Başkentgaz', url: 'https://www.baskentdogalgaz.com.tr' },
    water: { name: 'ASKİ', url: 'https://www.aski.gov.tr' },
  },
  İzmir: {
    electricity: { name: 'GDZ Elektrik', url: 'https://www.gdzelektrik.com.tr' },
    gas: { name: 'İzmirGaz', url: 'https://www.izmirgaz.com.tr' },
    water: { name: 'İZSU', url: 'https://www.izsu.gov.tr' },
  },
  Bursa: {
    electricity: { name: 'UEDAŞ', url: 'https://www.uedas.com.tr' },
    gas: { name: 'Bursagaz', url: 'https://www.bursagaz.com' },
    water: { name: 'BUSKİ', url: 'https://www.buski.gov.tr' },
  },
  Antalya: {
    electricity: { name: 'CK Akdeniz', url: 'https://www.ckakdeniz.com.tr' },
    gas: { name: 'Enerya Antalya', url: 'https://www.enerya.com.tr' },
    water: { name: 'ASAT', url: 'https://www.asat.gov.tr' },
  },
  Kocaeli: {
    electricity: { name: 'SEDAŞ', url: 'https://www.sedas.com' },
    gas: { name: 'İzgaz', url: 'https://www.izgaz.com.tr' },
    water: { name: 'İSU', url: 'https://www.isu.gov.tr' },
  },
  Eskişehir: {
    electricity: { name: 'OEDAŞ', url: 'https://www.oedas.com.tr' },
    gas: { name: 'Esgaz', url: 'https://www.esgaz.com.tr' },
    water: { name: 'ESKİ', url: 'https://www.eskisehir-eski.gov.tr' },
  },
};

export const DEFAULT_PROVIDERS: UtilityProviders = {
  electricity: { name: 'Bölge EDAŞ', url: 'https://www.epdk.gov.tr' },
  gas: { name: 'Bölge Doğalgaz', url: 'https://www.epdk.gov.tr' },
  water: { name: 'Belediye Su İdaresi', url: 'https://www.turkiye.gov.tr' },
};

export const PRESET_REGIONS: RegionOption[] = [
  {
    id: 'ist-kadikoy',
    city: 'İstanbul',
    district: 'Kadıköy',
    lat: 40.9903,
    lon: 29.0297,
    providers: CITY_PROVIDERS['İstanbul (Anadolu)'],
  },
  {
    id: 'ist-besiktas',
    city: 'İstanbul',
    district: 'Beşiktaş',
    lat: 41.0422,
    lon: 29.0067,
    providers: CITY_PROVIDERS['İstanbul (Avrupa)'],
  },
  {
    id: 'ist-uskudar',
    city: 'İstanbul',
    district: 'Üsküdar',
    lat: 41.0234,
    lon: 29.0156,
    providers: CITY_PROVIDERS['İstanbul (Anadolu)'],
  },
  {
    id: 'ist-bakirkoy',
    city: 'İstanbul',
    district: 'Bakırköy',
    lat: 40.9819,
    lon: 28.8772,
    providers: CITY_PROVIDERS['İstanbul (Avrupa)'],
  },
  {
    id: 'ank-cankaya',
    city: 'Ankara',
    district: 'Çankaya',
    lat: 39.9032,
    lon: 32.8597,
    providers: CITY_PROVIDERS.Ankara,
  },
  {
    id: 'ank-yenimahalle',
    city: 'Ankara',
    district: 'Yenimahalle',
    lat: 39.9692,
    lon: 32.8104,
    providers: CITY_PROVIDERS.Ankara,
  },
  {
    id: 'izm-konak',
    city: 'İzmir',
    district: 'Konak',
    lat: 38.4192,
    lon: 27.1287,
    providers: CITY_PROVIDERS.İzmir,
  },
  {
    id: 'izm-karsiyaka',
    city: 'İzmir',
    district: 'Karşıyaka',
    lat: 38.4596,
    lon: 27.1103,
    providers: CITY_PROVIDERS.İzmir,
  },
  {
    id: 'bur-nilufer',
    city: 'Bursa',
    district: 'Nilüfer',
    lat: 40.2111,
    lon: 28.9438,
    providers: CITY_PROVIDERS.Bursa,
  },
  {
    id: 'ant-muratpasa',
    city: 'Antalya',
    district: 'Muratpaşa',
    lat: 36.8841,
    lon: 30.7056,
    providers: CITY_PROVIDERS.Antalya,
  },
  {
    id: 'koc-izmit',
    city: 'Kocaeli',
    district: 'İzmit',
    lat: 40.7654,
    lon: 29.9408,
    providers: CITY_PROVIDERS.Kocaeli,
  },
  {
    id: 'esk-odunpazari',
    city: 'Eskişehir',
    district: 'Odunpazarı',
    lat: 39.7667,
    lon: 30.5256,
    providers: CITY_PROVIDERS.Eskişehir,
  },
];

export const SEED_OUTAGES: OutageItem[] = [
  // İstanbul - Kadıköy
  {
    id: 'out-ist-kad-1',
    regionId: 'ist-kadikoy',
    utility: 'electricity',
    status: 'active',
    district: 'Kadıköy',
    neighborhoods: ['Caferağa', 'Osmanağa'],
    reason: 'Trafo merkezi orta gerilim kablo arızası giderme çalışması',
    provider: 'AYEDAŞ',
    startTime: '13:30',
    estimatedEnd: '17:00',
  },
  {
    id: 'out-ist-kad-2',
    regionId: 'ist-kadikoy',
    utility: 'water',
    status: 'planned',
    district: 'Kadıköy',
    neighborhoods: ['Fenerbahçe', 'Göztepe'],
    reason: 'Ana şebeke vana yenileme ve basınç dengeleme bakımı',
    provider: 'İSKİ',
    startTime: '22:00',
    estimatedEnd: '04:00',
  },
  {
    id: 'out-ist-kad-3',
    regionId: 'ist-kadikoy',
    utility: 'gas',
    status: 'planned',
    district: 'Kadıköy',
    neighborhoods: ['Kozyatağı'],
    reason: 'Regülatör istasyonu periyodik sızdırmazlık kontrolü',
    provider: 'İGDAŞ',
    startTime: '10:00',
    estimatedEnd: '13:00',
  },

  // İstanbul - Beşiktaş
  {
    id: 'out-ist-bes-1',
    regionId: 'ist-besiktas',
    utility: 'electricity',
    status: 'planned',
    district: 'Beşiktaş',
    neighborhoods: ['Sinanpaşa', 'Türkali'],
    reason: 'Planlı pano bakımı ve hat güçlendirme çalışması',
    provider: 'BEDAŞ',
    startTime: '09:00',
    estimatedEnd: '15:00',
  },
  {
    id: 'out-ist-bes-2',
    regionId: 'ist-besiktas',
    utility: 'water',
    status: 'active',
    district: 'Beşiktaş',
    neighborhoods: ['Ortaköy', 'Mecidiye'],
    reason: '150 mm içme suyu şebeke hattı acil onarımı',
    provider: 'İSKİ',
    startTime: '11:15',
    estimatedEnd: '16:30',
  },

  // İstanbul - Üsküdar
  {
    id: 'out-ist-usk-1',
    regionId: 'ist-uskudar',
    utility: 'gas',
    status: 'active',
    district: 'Üsküdar',
    neighborhoods: ['Kuzguncuk', 'Beylerbeyi'],
    reason: 'Yol çalışması kaynaklı servis hattı emniyet kesintisi',
    provider: 'İGDAŞ',
    startTime: '14:00',
    estimatedEnd: '18:00',
  },
  {
    id: 'out-ist-usk-2',
    regionId: 'ist-uskudar',
    utility: 'electricity',
    status: 'planned',
    district: 'Üsküdar',
    neighborhoods: ['Altunizade', 'Acıbadem'],
    reason: 'Kapasitör değişimi ve bakım çalışması',
    provider: 'AYEDAŞ',
    startTime: '09:30',
    estimatedEnd: '14:30',
  },

  // İstanbul - Bakırköy
  {
    id: 'out-ist-bak-1',
    regionId: 'ist-bakirkoy',
    utility: 'water',
    status: 'planned',
    district: 'Bakırköy',
    neighborhoods: ['Zuhuratbaba', 'Kartaltepe'],
    reason: 'Terfi merkezi mekanik bakım çalışması',
    provider: 'İSKİ',
    startTime: '23:00',
    estimatedEnd: '05:00',
  },

  // Ankara - Çankaya
  {
    id: 'out-ank-can-1',
    regionId: 'ank-cankaya',
    utility: 'electricity',
    status: 'active',
    district: 'Çankaya',
    neighborhoods: ['Bahçelievler', 'Yukarı Bahçelievler'],
    reason: 'Şebeke iyileştirme ve kesici değişim çalışması',
    provider: 'Başkent EDAŞ',
    startTime: '12:00',
    estimatedEnd: '16:45',
  },
  {
    id: 'out-ank-can-2',
    regionId: 'ank-cankaya',
    utility: 'water',
    status: 'active',
    district: 'Çankaya',
    neighborhoods: ['Ayrancı', 'Kavaklıdere'],
    reason: 'İsale hattı bağlantı arızası nedeniyle su kesintisi',
    provider: 'ASKİ',
    startTime: '10:30',
    estimatedEnd: '18:00',
  },
  {
    id: 'out-ank-can-3',
    regionId: 'ank-cankaya',
    utility: 'gas',
    status: 'planned',
    district: 'Çankaya',
    neighborhoods: ['Çayyolu', 'Ümitköy'],
    reason: 'Bölge basınç düşürme istasyonu periyodik testi',
    provider: 'Başkentgaz',
    startTime: '09:00',
    estimatedEnd: '12:30',
  },

  // Ankara - Yenimahalle
  {
    id: 'out-ank-yen-1',
    regionId: 'ank-yenimahalle',
    utility: 'electricity',
    status: 'planned',
    district: 'Yenimahalle',
    neighborhoods: ['Batıkent', 'İlkyerleşim'],
    reason: 'Yatırım kapsamında havai hat yeraltı dönüşümü',
    provider: 'Başkent EDAŞ',
    startTime: '09:00',
    estimatedEnd: '17:00',
  },

  // İzmir - Konak
  {
    id: 'out-izm-kon-1',
    regionId: 'izm-konak',
    utility: 'water',
    status: 'active',
    district: 'Konak',
    neighborhoods: ['Alsancak', 'Kültür'],
    reason: 'Ana boru patlağı onarımı ve vana kapatma',
    provider: 'İZSU',
    startTime: '13:00',
    estimatedEnd: '17:30',
  },
  {
    id: 'out-izm-kon-2',
    regionId: 'izm-konak',
    utility: 'electricity',
    status: 'planned',
    district: 'Konak',
    neighborhoods: ['Göztepe', 'Güzelyalı'],
    reason: 'Şebeke işletme bakım ve direk değişimi',
    provider: 'GDZ Elektrik',
    startTime: '09:00',
    estimatedEnd: '14:00',
  },

  // İzmir - Karşıyaka
  {
    id: 'out-izm-kar-1',
    regionId: 'izm-karsiyaka',
    utility: 'gas',
    status: 'planned',
    district: 'Karşıyaka',
    neighborhoods: ['Bostanlı', 'Mavişehir'],
    reason: 'Vana odası bakım ve basınç regülasyonu',
    provider: 'İzmirGaz',
    startTime: '10:00',
    estimatedEnd: '14:00',
  },

  // Bursa - Nilüfer
  {
    id: 'out-bur-nil-1',
    regionId: 'bur-nilufer',
    utility: 'electricity',
    status: 'active',
    district: 'Nilüfer',
    neighborhoods: ['Özlüce', 'Yüzüncüyıl'],
    reason: 'Dağıtım trafosu acil bakım çalışması',
    provider: 'UEDAŞ',
    startTime: '11:00',
    estimatedEnd: '15:30',
  },
  {
    id: 'out-bur-nil-2',
    regionId: 'bur-nilufer',
    utility: 'water',
    status: 'planned',
    district: 'Nilüfer',
    neighborhoods: ['Görükle', 'Dumlupınar'],
    reason: 'İçme suyu deposu temizlik ve klorlama bakımı',
    provider: 'BUSKİ',
    startTime: '22:30',
    estimatedEnd: '05:30',
  },

  // Antalya - Muratpaşa
  {
    id: 'out-ant-mur-1',
    regionId: 'ant-muratpasa',
    utility: 'electricity',
    status: 'planned',
    district: 'Muratpaşa',
    neighborhoods: ['Fener', 'Şirinyalı'],
    reason: 'Yüksek gerilim hat bakım ve ağaç budama çalışması',
    provider: 'CK Akdeniz',
    startTime: '09:00',
    estimatedEnd: '16:00',
  },
  {
    id: 'out-ant-mur-2',
    regionId: 'ant-muratpasa',
    utility: 'water',
    status: 'active',
    district: 'Muratpaşa',
    neighborhoods: ['Meltem', 'Bayındır'],
    reason: 'Şebeke hattı branşman arızası giderme çalışması',
    provider: 'ASAT',
    startTime: '12:45',
    estimatedEnd: '16:15',
  },

  // Kocaeli - İzmit
  {
    id: 'out-koc-izm-1',
    regionId: 'koc-izmit',
    utility: 'gas',
    status: 'active',
    district: 'İzmit',
    neighborhoods: ['Yahyakaptan', 'Alikahya'],
    reason: 'Kazı hasarı sonrası hat emniyet kapatması ve onarım',
    provider: 'İzgaz',
    startTime: '13:15',
    estimatedEnd: '17:45',
  },

  // Eskişehir - Odunpazarı
  {
    id: 'out-esk-odu-1',
    regionId: 'esk-odunpazari',
    utility: 'electricity',
    status: 'planned',
    district: 'Odunpazarı',
    neighborhoods: ['Vişnelik', 'Büyükdere'],
    reason: 'Planlı tesis ve şebeke bağlantı çalışması',
    provider: 'OEDAŞ',
    startTime: '09:30',
    estimatedEnd: '15:30',
  },
];

export function resolveProvidersForCity(city: string): UtilityProviders {
  if (city in CITY_PROVIDERS) {
    return CITY_PROVIDERS[city];
  }
  const normalized = city.toLowerCase();
  if (normalized.includes('istanbul')) {
    return CITY_PROVIDERS['İstanbul (Avrupa)'];
  }
  if (normalized.includes('ankara')) return CITY_PROVIDERS.Ankara;
  if (normalized.includes('izmir')) return CITY_PROVIDERS.İzmir;
  if (normalized.includes('bursa')) return CITY_PROVIDERS.Bursa;
  if (normalized.includes('antalya')) return CITY_PROVIDERS.Antalya;
  if (normalized.includes('kocaeli')) return CITY_PROVIDERS.Kocaeli;
  if (normalized.includes('eskişehir') || normalized.includes('eskisehir')) {
    return CITY_PROVIDERS.Eskişehir;
  }
  return DEFAULT_PROVIDERS;
}
