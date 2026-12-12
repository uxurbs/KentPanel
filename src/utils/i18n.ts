import type { OutageStatus, UtilityType } from '../types/environment';
import type { WeatherIconKind } from './airQuality';
import type { AppLanguage } from './settings';

export interface LanguageOption {
  code: AppLanguage;
  nativeLabel: string;
  localeCode: string;
}

export const LANGUAGE_OPTIONS: readonly LanguageOption[] = [
  { code: 'tr', nativeLabel: 'Türkçe', localeCode: 'tr-TR' },
  { code: 'en', nativeLabel: 'English', localeCode: 'en-US' },
  { code: 'az', nativeLabel: 'Azərbaycan dili', localeCode: 'az-AZ' },
  { code: 'kk', nativeLabel: 'Қазақша', localeCode: 'kk-KZ' },
  { code: 'uz', nativeLabel: 'Oʻzbekcha', localeCode: 'uz-UZ' },
  { code: 'ky', nativeLabel: 'Кыргызча', localeCode: 'ky-KG' },
  { code: 'tk', nativeLabel: 'Türkmençe', localeCode: 'tk-TM' },
] as const;

export interface TranslationPack {
  nav: {
    general: string;
    settings: string;
    reportOutage: string;
  };
  tabs: {
    all: string;
    weather: string;
    outages: string;
    todos: string;
    earthquake: string;
    shortWeather: string;
    shortOutages: string;
    shortTodos: string;
    shortEarthquake: string;
    shortAll: string;
  };
  toolbar: {
    saved: string;
    save: string;
    myLocation: string;
    quickSwitch: string;
    notifTime: string;
    refresh: string;
    locatingMsg: string;
    locationErrorMsg: string;
    geoUnsupportedMsg: string;
    close: string;
    footerLeft: string;
    footerRight: string;
  };
  weather: {
    title: string;
    updated: string;
    live: string;
    cached: string;
    feelsLike: string;
    sunrise: string;
    sunset: string;
    humidity: string;
    wind: string;
    pressure: string;
    nextHours: string;
    fourDay: string;
    today: string;
    tomorrow: string;
    conditions: Record<WeatherIconKind, string> & { stormLabel: string };
  };
  aqi: {
    title: string;
    scale: string;
    live: string;
    cached: string;
    zeroGood: string;
    thresholdWarnPrefix: string;
    thresholdWarnSuffix: string;
    levels: {
      good: { label: string; advice: string };
      moderate: { label: string; advice: string };
      sensitive: { label: string; advice: string };
      unhealthy: { label: string; advice: string };
      very_unhealthy: { label: string; advice: string };
      hazardous: { label: string; advice: string };
    };
  };
  outages: {
    title: string;
    activeWord: string;
    plannedWord: string;
    recordsWord: string;
    searchPlaceholder: string;
    all: string;
    active: string;
    planned: string;
    electricity: string;
    gas: string;
    water: string;
    statusActive: string;
    statusPlanned: string;
    statusUser: string;
    estEnd: string;
    emptyFiltered: string;
    emptyRegion: string;
    clearFilters: string;
    officialChannels: string;
  };
  todos: {
    title: string;
    completedSuffix: string;
    clearCompleted: string;
    placeholder: string;
    add: string;
    all: string;
    active: string;
    done: string;
    emptyAll: string;
    emptyFiltered: string;
    addTemplates: string;
  };
  earthquake: {
    title: string;
    streamPrefix: string;
    live: string;
    cached: string;
    lastCheck: string;
    streamConnected: string;
    streamConnecting: string;
    streamStandby: string;
    armBtn: string;
    armedBtn: string;
    eewTestBtn: string;
    alarmTestBtn: string;
    sensitivityLabel: string;
    sensHigh: string;
    sensMedium: string;
    sensLow: string;
    all: string;
    accel: string;
    gyro: string;
    tilt: string;
    eewHeader: string;
    simBadge: string;
    sWavePrefix: string;
    sWaveArrived: string;
    dropCoverHold: string;
    silenceAlarm: string;
    activeAlarmTitle: string;
    stopAlert: string;
    loadingList: string;
    emptyList: string;
    depth: string;
    kmAway: string;
    scienceNote: string;
    sevSevere: string;
    sevModerate: string;
    sevLight: string;
    sevLow: string;
    pWaveMsgPrefix: string;
    sensorArmedMsg: string;
    sensorNoHwMsg: string;
    sensorDeniedMsg: string;
    simNotifTitle: string;
    liveNotifPrefix: string;
    testAlarmReason: string;
  };
  emergency: {
    title: string;
    subtitle: string;
    whistleStart: string;
    whistleStop: string;
    torchOpen: string;
    torchClose: string;
    sosStart: string;
    sosStop: string;
    torchTitle: string;
    sosTitle: string;
    torchDesc: string;
    h112: string;
    h186: string;
    h187: string;
    h185: string;
  };
  settings: {
    title: string;
    subtitle: string;
    resetDefaults: string;
    langAppearanceTitle: string;
    langAppearanceDesc: string;
    languageLabel: string;
    themeMode: string;
    light: string;
    dark: string;
    system: string;
    tempUnit: string;
    tempUnitDesc: string;
    powerSaverTitle: string;
    powerActive: string;
    powerStandby: string;
    powerAuto: string;
    powerAlways: string;
    powerOff: string;
    powerDesc: string;
    dailyNotifTitle: string;
    dailyNotifDesc: string;
    on: string;
    off: string;
    notifTimeLabel: string;
    browserPermLabel: string;
    permGranted: string;
    permDenied: string;
    permUnsupported: string;
    permDefault: string;
    grantPerm: string;
    sendTestNotif: string;
    alertsTitle: string;
    alertsDesc: string;
    aqiThresholdLabel: string;
    quakeIntervalLabel: string;
    defaultSensLabel: string;
    defaultMinMagLabel: string;
    sec15: string;
    sec30: string;
    sec60: string;
    min2: string;
    allEvents: string;
    mag3Plus: string;
    mag4Plus: string;
    alarmSoundToggle: string;
    alarmVibToggle: string;
    clearDataTitle: string;
    clearDataDesc: string;
    clearDataBtn: string;
    cancel: string;
    confirmDelete: string;
  };
  modals: {
    locationTitle: string;
    locationPlaceholder: string;
    locating: string;
    selected: string;
    searchingOther: string;
    noLocationMatch: string;
    reportTitle: string;
    utilityType: string;
    neighborhoodLabel: string;
    neighborhoodPlaceholder: string;
    reasonLabel: string;
    reasonPlaceholder: string;
    estEndLabel: string;
    estEndPlaceholder: string;
    saveReport: string;
  };
}

const TR: TranslationPack = {
  nav: { general: 'Genel', settings: 'Ayarlar', reportOutage: 'Kesinti Bildir' },
  tabs: {
    all: 'Tümü',
    weather: 'Hava',
    outages: 'Kesintiler',
    todos: 'Yapılacaklar',
    earthquake: 'Deprem',
    shortWeather: 'Hava',
    shortOutages: 'Kesinti',
    shortTodos: 'Görevler',
    shortEarthquake: 'Deprem',
    shortAll: 'Tümü',
  },
  toolbar: {
    saved: 'Kayıtlı',
    save: 'Kaydet',
    myLocation: 'Konumum',
    quickSwitch: 'Hızlı geçiş:',
    notifTime: 'Bildirim saati:',
    refresh: 'Yenile',
    locatingMsg: 'Anlık konum aranıyor...',
    locationErrorMsg: 'Konum izni alınamadı; listeden ilçe seçebilirsiniz.',
    geoUnsupportedMsg: 'Tarayıcınız konum algılamayı desteklemiyor.',
    close: 'Kapat',
    footerLeft: 'KentPanel · Çevre, altyapı, görev ve deprem takip paneli',
    footerRight: 'Hava & AQI: Open-Meteo · Deprem: EMSC / USGS',
  },
  weather: {
    title: 'Hava Durumu',
    updated: 'Güncelleme',
    live: 'Anlık veri',
    cached: 'Önbellek veri',
    feelsLike: 'Hissedilen',
    sunrise: 'Doğuş',
    sunset: 'Batış',
    humidity: 'Nem',
    wind: 'Rüzgar',
    pressure: 'Basınç',
    nextHours: 'Sonraki Saatler',
    fourDay: '4 Günlük Özet',
    today: 'Bugün',
    tomorrow: 'Yarın',
    conditions: {
      sun: 'Açık',
      'partly-cloudy': 'Az Bulutlu',
      cloud: 'Çok Bulutlu',
      fog: 'Sisli',
      rain: 'Yağmurlu',
      snow: 'Kar Yağışlı',
      storm: 'Gök Gürültülü Sağanak',
      stormLabel: 'Gök Gürültülü Sağanak',
    },
  },
  aqi: {
    title: 'Hava Kalitesi İndeksi',
    scale: 'US AQI Ölçeği',
    live: 'Anlık ölçüm',
    cached: 'Önbellek ölçüm',
    zeroGood: '0 İyi',
    thresholdWarnPrefix: 'Uyarı: Belirlediğiniz',
    thresholdWarnSuffix: 'AQI eşiği aşıldı.',
    levels: {
      good: { label: 'İyi', advice: 'Hava kalitesi temiz; açık hava etkinlikleri için uygun.' },
      moderate: { label: 'Orta', advice: 'Genel olarak kabul edilebilir; hassas gruplar uzun efordan kaçınmalı.' },
      sensitive: { label: 'Hassas Gruplar İçin Sağlıksız', advice: 'Astım ve solunum hassasiyeti olanlar açık hava süresini kısıtlamalı.' },
      unhealthy: { label: 'Sağlıksız', advice: 'Herkes dış mekanda yoğun fiziksel aktiviteyi azaltmalı.' },
      very_unhealthy: { label: 'Çok Sağlıksız', advice: 'Pencereleri kapalı tutun ve dışarıda uzun süre kalmayın.' },
      hazardous: { label: 'Tehlikeli', advice: 'Acil durum dışında dışarı çıkmayın; iç ortam havasını filtreleyin.' },
    },
  },
  outages: {
    title: 'Bölgesel Elektrik, Doğalgaz ve Su Kesintileri',
    activeWord: 'aktif',
    plannedWord: 'planlı',
    recordsWord: 'kayıt',
    searchPlaceholder: 'Mahalle veya arıza ara...',
    all: 'Tümü',
    active: 'Aktif',
    planned: 'Planlı',
    electricity: 'Elektrik',
    gas: 'Doğalgaz',
    water: 'Su',
    statusActive: 'Aktif Kesinti',
    statusPlanned: 'Planlı Bakım',
    statusUser: 'Kullanıcı Bildirimi',
    estEnd: 'Tahmini bitiş',
    emptyFiltered: 'Seçili filtrelere uygun kesinti kaydı bulunamadı.',
    emptyRegion: 'bölgesi için kayıtlı aktif veya planlı kesinti bulunmuyor.',
    clearFilters: 'Filtreleri Temizle',
    officialChannels: 'Resmi dağıtım kanalları:',
  },
  todos: {
    title: 'Yapılacaklar Listesi',
    completedSuffix: 'tamamlandı',
    clearCompleted: 'Tamamlananları Temizle',
    placeholder: 'Yeni görev veya acil hazırlık notu...',
    add: 'Ekle',
    all: 'Tümü',
    active: 'Aktif',
    done: 'Biten',
    emptyAll: 'Henüz görev eklenmedi.',
    emptyFiltered: 'Bu filtreye uygun görev bulunmuyor.',
    addTemplates: 'Acil Hazırlık Listesi Ekle',
  },
  earthquake: {
    title: 'Anlık Deprem Takibi ve Erken Uyarı',
    streamPrefix: 'Türkiye Sismik Akışı',
    live: 'Anlık veri',
    cached: 'Önbellek veri',
    lastCheck: 'Son kontrol',
    streamConnected: 'Canlı Sismik Yayın Açık',
    streamConnecting: 'Yayın Bağlanıyor',
    streamStandby: 'Sismik Akış Beklemede',
    armBtn: 'Erken Uyarıyı Aç',
    armedBtn: 'Erken Uyarı Aktif',
    eewTestBtn: 'Erken Uyarı Testi',
    alarmTestBtn: 'Alarmı Test Et',
    sensitivityLabel: 'Sarsıntı Hassasiyeti:',
    sensHigh: 'Yüksek',
    sensMedium: 'Orta',
    sensLow: 'Düşük',
    all: 'Tümü',
    accel: 'İvme',
    gyro: 'Jiroskop',
    tilt: 'Eğim',
    eewHeader: 'ERKEN UYARI',
    simBadge: 'Simülasyon Testi',
    sWavePrefix: 'Yıkıcı S-dalgası tahmini varış:',
    sWaveArrived: 'S-dalgası bölgenize ulaşmış olabilir — artçılara karşı güvenli alanda kalın.',
    dropCoverHold: 'Çök - Kapan - Tutun!',
    silenceAlarm: 'Alarmı Sustur',
    activeAlarmTitle: 'DEPREM / SALLANTI UYARISI AKTİF',
    stopAlert: 'Uyarıyı Sustur',
    loadingList: 'Güncel deprem verileri yükleniyor...',
    emptyList: 'Seçili büyüklük filtresine uygun güncel deprem kaydı bulunmuyor.',
    depth: 'Derinlik',
    kmAway: 'merkezine',
    scienceNote: 'Erken uyarı, deprem kırılması başladıktan sonra hızlı P-dalgası ve anlık sismik yayınla yıkıcı S-dalgaları ulaşmadan saniyeler önce haber verir; günler öncesinden tahmin bilimsel olarak mümkün değildir.',
    sevSevere: 'Şiddetli',
    sevModerate: 'Orta',
    sevLight: 'Hafif',
    sevLow: 'Düşük',
    pWaveMsgPrefix: 'Deprem olabilir! P-dalgası öncü titreşimi algılandı',
    sensorArmedMsg: 'Tüm sensörler aktif: İvmeölçer, jiroskop, eğim ve P-dalgası ön algılama izleniyor.',
    sensorNoHwMsg: 'Canlı sismik erken uyarı akışı açık (bu tarayıcıda hareket sensörü desteği yok).',
    sensorDeniedMsg: 'Hareket sensörü izni verilmedi; canlı sismik erken uyarı akışı ve bildirim devrede.',
    simNotifTitle: 'DEPREM OLACAK (Test) · Erken Uyarı Alarmı',
    liveNotifPrefix: 'DEPREM OLACAK',
    testAlarmReason: 'Deneme uyarısı: Titreşim ve yüksek sesli deprem alarmı testi',
  },
  emergency: {
    title: 'Acil Araçlar ve Arıza Hatları',
    subtitle: 'Kesinti ve afet anında tek dokunuşla arama, düdük ve ekran feneri',
    whistleStart: 'Acil Düdük (3.2 kHz)',
    whistleStop: 'Düdüğü Durdur',
    torchOpen: 'Ekran Feneri',
    torchClose: 'Feneri Kapat',
    sosStart: 'SOS Yanıp Sön',
    sosStop: 'SOS Durdur',
    torchTitle: 'Tam Parlaklık Ekran Feneri',
    sosTitle: 'SOS Flaş Modu Etkin',
    torchDesc: 'Karanlıkta veya elektrik kesintisinde ekran ışığını kullanın',
    h112: 'Acil Yardım',
    h186: 'Elektrik Arıza',
    h187: 'Doğalgaz Acil',
    h185: 'Su Arıza',
  },
  settings: {
    title: 'Ayarlar',
    subtitle: 'Dil, görünüm, günlük bildirim saati ve uyarı tercihlerinizi yönetin.',
    resetDefaults: 'Varsayılanlara Dön',
    langAppearanceTitle: 'Dil, Görünüm ve Birimler',
    langAppearanceDesc: 'Uygulama dili ve tema seçimi tüm panellere anında uygulanır.',
    languageLabel: 'Uygulama Dili',
    themeMode: 'Tema Modu',
    light: 'Açık Mod',
    dark: 'Koyu Mod',
    system: 'Sistem',
    tempUnit: 'Sıcaklık Birimi',
    tempUnitDesc: 'Hava durumu ve tahminlerde kullanılır',
    powerSaverTitle: 'Pil Tasarrufu Modu',
    powerActive: 'Şu an etkin',
    powerStandby: 'Beklemede',
    powerAuto: 'Otomatik',
    powerAlways: 'Her Zaman',
    powerOff: 'Kapalı',
    powerDesc: 'Arka plan ağ isteklerini durdurur, GPU efektlerini kapatır ve sensör örneklemesini optimize eder.',
    dailyNotifTitle: 'Günlük Bildirim Saati',
    dailyNotifDesc: 'Seçtiğiniz saatte hava durumu, hava indeksi ve kesinti özeti gönderilir.',
    on: 'Açık',
    off: 'Kapalı',
    notifTimeLabel: 'Bildirim Gönderim Saati',
    browserPermLabel: 'Bildirim izni durumu:',
    permGranted: 'İzin verildi',
    permDenied: 'Engellendi',
    permUnsupported: 'Desteklenmiyor',
    permDefault: 'Henüz izin istenmedi',
    grantPerm: 'İzin Ver',
    sendTestNotif: 'Örnek Bildirim Gönder',
    alertsTitle: 'Deprem ve Hava Kalitesi Uyarıları',
    alertsDesc: 'Sismik takip sıklığını, alarm tepkilerini ve hava kirliliği eşiklerini belirleyin.',
    aqiThresholdLabel: 'Hava İndeksi Uyarı Eşiği',
    quakeIntervalLabel: 'Deprem Verisi Yenileme Sıklığı',
    defaultSensLabel: 'Varsayılan Sallantı Hassasiyeti',
    defaultMinMagLabel: 'Varsayılan Deprem Büyüklüğü Filtresi',
    sec15: '15 saniye',
    sec30: '30 saniye',
    sec60: '60 saniye',
    min2: '2 dakika',
    allEvents: 'Tümü',
    mag3Plus: '3.0 ve üzeri',
    mag4Plus: '4.0 ve üzeri',
    alarmSoundToggle: 'Deprem uyarısında yüksek sesli alarm çal',
    alarmVibToggle: 'Deprem uyarısında telefonu titret',
    clearDataTitle: 'Yerel Kayıtları Temizle',
    clearDataDesc: 'Eklediğiniz kesinti bildirimlerini ve yapılacaklar listesini siler.',
    clearDataBtn: 'Kayıtları Temizle',
    cancel: 'Vazgeç',
    confirmDelete: 'Onayla ve Sil',
  },
  modals: {
    locationTitle: 'Bölge ve İlçe Seçimi',
    locationPlaceholder: 'İl veya ilçe ara (ör. Çankaya, İzmir)...',
    locating: 'Bulunuyor',
    selected: 'Seçili',
    searchingOther: 'Diğer ilçeler aranıyor...',
    noLocationMatch: 'Eşleşen il veya ilçe bulunamadı.',
    reportTitle: 'Bölgesel Kesinti Bildir',
    utilityType: 'Altyapı Türü',
    neighborhoodLabel: 'Mahalle / Sokak',
    neighborhoodPlaceholder: 'Örn. Moda, Caferağa',
    reasonLabel: 'Kesinti Açıklaması',
    reasonPlaceholder: 'Örn. Sokak genelinde enerji kesintisi var',
    estEndLabel: 'Tahmini Bitiş Saati (İsteğe Bağlı)',
    estEndPlaceholder: 'Örn. 18:30',
    saveReport: 'Bildirimi Kaydet',
  },
};

const EN: TranslationPack = {
  nav: { general: 'Overview', settings: 'Settings', reportOutage: 'Report Outage' },
  tabs: {
    all: 'All',
    weather: 'Weather',
    outages: 'Outages',
    todos: 'To-Do',
    earthquake: 'Quakes',
    shortWeather: 'Weather',
    shortOutages: 'Outages',
    shortTodos: 'Tasks',
    shortEarthquake: 'Quakes',
    shortAll: 'All',
  },
  toolbar: {
    saved: 'Saved',
    save: 'Save',
    myLocation: 'My Location',
    quickSwitch: 'Quick switch:',
    notifTime: 'Alert time:',
    refresh: 'Refresh',
    locatingMsg: 'Detecting current location...',
    locationErrorMsg: 'Location permission denied; please pick a district from the list.',
    geoUnsupportedMsg: 'Geolocation is not supported in this browser.',
    close: 'Close',
    footerLeft: 'KentPanel · Weather, utilities, tasks & seismic monitor',
    footerRight: 'Weather & AQI: Open-Meteo · Quakes: EMSC / USGS',
  },
  weather: {
    title: 'Weather Forecast',
    updated: 'Updated',
    live: 'Live data',
    cached: 'Cached data',
    feelsLike: 'Feels like',
    sunrise: 'Sunrise',
    sunset: 'Sunset',
    humidity: 'Humidity',
    wind: 'Wind',
    pressure: 'Pressure',
    nextHours: 'Next Hours',
    fourDay: '4-Day Summary',
    today: 'Today',
    tomorrow: 'Tomorrow',
    conditions: {
      sun: 'Clear',
      'partly-cloudy': 'Partly Cloudy',
      cloud: 'Overcast',
      fog: 'Foggy',
      rain: 'Rainy',
      snow: 'Snowy',
      storm: 'Thunderstorm',
      stormLabel: 'Thunderstorm',
    },
  },
  aqi: {
    title: 'Air Quality Index',
    scale: 'US AQI Scale',
    live: 'Live reading',
    cached: 'Cached reading',
    zeroGood: '0 Good',
    thresholdWarnPrefix: 'Alert: Your',
    thresholdWarnSuffix: 'AQI threshold has been exceeded.',
    levels: {
      good: { label: 'Good', advice: 'Clean air quality; suitable for outdoor activities.' },
      moderate: { label: 'Moderate', advice: 'Acceptable air quality; sensitive groups should limit prolonged exertion.' },
      sensitive: { label: 'Unhealthy for Sensitive Groups', advice: 'People with respiratory sensitivity should limit outdoor time.' },
      unhealthy: { label: 'Unhealthy', advice: 'Everyone should reduce intense outdoor physical activity.' },
      very_unhealthy: { label: 'Very Unhealthy', advice: 'Keep windows closed and avoid staying outdoors.' },
      hazardous: { label: 'Hazardous', advice: 'Stay indoors except for emergencies and filter indoor air.' },
    },
  },
  outages: {
    title: 'Regional Power, Gas & Water Outages',
    activeWord: 'active',
    plannedWord: 'planned',
    recordsWord: 'records',
    searchPlaceholder: 'Search neighborhood or issue...',
    all: 'All',
    active: 'Active',
    planned: 'Planned',
    electricity: 'Electricity',
    gas: 'Natural Gas',
    water: 'Water',
    statusActive: 'Active Outage',
    statusPlanned: 'Planned Maintenance',
    statusUser: 'User Report',
    estEnd: 'Est. end',
    emptyFiltered: 'No outage records match your selected filters.',
    emptyRegion: 'has no active or planned outage records.',
    clearFilters: 'Clear Filters',
    officialChannels: 'Official utility portals:',
  },
  todos: {
    title: 'To-Do List',
    completedSuffix: 'completed',
    clearCompleted: 'Clear Completed',
    placeholder: 'New task or emergency prep note...',
    add: 'Add',
    all: 'All',
    active: 'Active',
    done: 'Done',
    emptyAll: 'No tasks added yet.',
    emptyFiltered: 'No tasks match this filter.',
    addTemplates: 'Add Emergency Prep Checklist',
  },
  earthquake: {
    title: 'Live Earthquakes & Early Warning',
    streamPrefix: 'Turkey Seismic Feed',
    live: 'Live feed',
    cached: 'Cached feed',
    lastCheck: 'Last check',
    streamConnected: 'Live Seismic Stream On',
    streamConnecting: 'Connecting Stream',
    streamStandby: 'Stream Standby',
    armBtn: 'Arm Early Warning',
    armedBtn: 'Early Warning Armed',
    eewTestBtn: 'Test Early Warning',
    alarmTestBtn: 'Test Siren',
    sensitivityLabel: 'Shake Sensitivity:',
    sensHigh: 'High',
    sensMedium: 'Medium',
    sensLow: 'Low',
    all: 'All',
    accel: 'Accel',
    gyro: 'Gyro',
    tilt: 'Tilt',
    eewHeader: 'EARLY WARNING',
    simBadge: 'Simulation Test',
    sWavePrefix: 'Destructive S-wave est. arrival:',
    sWaveArrived: 'S-wave may have reached your area — stay safe for aftershocks.',
    dropCoverHold: 'Drop - Cover - Hold On!',
    silenceAlarm: 'Silence Alarm',
    activeAlarmTitle: 'EARTHQUAKE / SHAKE ALARM ACTIVE',
    stopAlert: 'Stop Alert',
    loadingList: 'Loading recent earthquake data...',
    emptyList: 'No recent earthquakes match the selected magnitude filter.',
    depth: 'Depth',
    kmAway: 'center:',
    scienceNote: 'Early warning alerts seconds before destructive S-waves arrive using rapid P-waves and live seismic streams after rupture starts; days-ahead prediction is scientifically impossible.',
    sevSevere: 'Severe',
    sevModerate: 'Moderate',
    sevLight: 'Light',
    sevLow: 'Minor',
    pWaveMsgPrefix: 'Earthquake warning! P-wave micro-tremor detected',
    sensorArmedMsg: 'All sensors armed: Accelerometer, gyroscope, tilt, and P-wave detection active.',
    sensorNoHwMsg: 'Live seismic early warning stream active (motion sensors unavailable in this browser).',
    sensorDeniedMsg: 'Motion permission denied; live seismic early warning stream and alerts active.',
    simNotifTitle: 'EARTHQUAKE ALERT (Test) · Early Warning Siren',
    liveNotifPrefix: 'EARTHQUAKE ALERT',
    testAlarmReason: 'Test alert: Vibration and high-volume earthquake siren check',
  },
  emergency: {
    title: 'Emergency Tools & Utility Hotlines',
    subtitle: 'One-tap emergency dial, rescue whistle, and bright screen torch',
    whistleStart: 'Rescue Whistle (3.2 kHz)',
    whistleStop: 'Stop Whistle',
    torchOpen: 'Screen Torch',
    torchClose: 'Close Torch',
    sosStart: 'Flash SOS',
    sosStop: 'Stop SOS',
    torchTitle: 'Full-Brightness Screen Torch',
    sosTitle: 'SOS Strobe Mode Active',
    torchDesc: 'Use screen illumination during blackouts or emergencies',
    h112: 'Emergency',
    h186: 'Power Fault',
    h187: 'Gas Emergency',
    h185: 'Water Fault',
  },
  settings: {
    title: 'Settings',
    subtitle: 'Manage language, theme, daily alert schedule, and warning preferences.',
    resetDefaults: 'Reset Defaults',
    langAppearanceTitle: 'Language, Appearance & Units',
    langAppearanceDesc: 'Language and theme apply immediately across all panels.',
    languageLabel: 'App Language',
    themeMode: 'Theme Mode',
    light: 'Light',
    dark: 'Dark',
    system: 'System',
    tempUnit: 'Temperature Unit',
    tempUnitDesc: 'Used in weather and forecasts',
    powerSaverTitle: 'Battery Saver Mode',
    powerActive: 'Active now',
    powerStandby: 'Standby',
    powerAuto: 'Auto',
    powerAlways: 'Always On',
    powerOff: 'Off',
    powerDesc: 'Pauses background network polling, disables GPU blur/animations, and throttles sensor CPU.',
    dailyNotifTitle: 'Daily Notification Schedule',
    dailyNotifDesc: 'Receive daily weather, air quality, and outage summary at your chosen time.',
    on: 'On',
    off: 'Off',
    notifTimeLabel: 'Notification Time',
    browserPermLabel: 'Notification permission:',
    permGranted: 'Granted',
    permDenied: 'Blocked',
    permUnsupported: 'Unsupported',
    permDefault: 'Not requested yet',
    grantPerm: 'Allow',
    sendTestNotif: 'Send Sample Notification',
    alertsTitle: 'Earthquake & Air Quality Alerts',
    alertsDesc: 'Configure seismic polling frequency, alarm output, and AQI warning thresholds.',
    aqiThresholdLabel: 'AQI Warning Threshold',
    quakeIntervalLabel: 'Earthquake Refresh Interval',
    defaultSensLabel: 'Default Shake Sensitivity',
    defaultMinMagLabel: 'Default Magnitude Filter',
    sec15: '15 seconds',
    sec30: '30 seconds',
    sec60: '60 seconds',
    min2: '2 minutes',
    allEvents: 'All',
    mag3Plus: '3.0 and above',
    mag4Plus: '4.0 and above',
    alarmSoundToggle: 'Play high-volume siren on earthquake alerts',
    alarmVibToggle: 'Vibrate phone on earthquake alerts',
    clearDataTitle: 'Clear Local Records',
    clearDataDesc: 'Deletes your reported outages and to-do tasks.',
    clearDataBtn: 'Clear Records',
    cancel: 'Cancel',
    confirmDelete: 'Confirm Delete',
  },
  modals: {
    locationTitle: 'Select Region & District',
    locationPlaceholder: 'Search city or district...',
    locating: 'Locating',
    selected: 'Selected',
    searchingOther: 'Searching more districts...',
    noLocationMatch: 'No matching city or district found.',
    reportTitle: 'Report Regional Outage',
    utilityType: 'Utility Type',
    neighborhoodLabel: 'Neighborhood / Street',
    neighborhoodPlaceholder: 'e.g. Moda, Caferağa',
    reasonLabel: 'Outage Details',
    reasonPlaceholder: 'e.g. Power outage across the street',
    estEndLabel: 'Estimated End Time (Optional)',
    estEndPlaceholder: 'e.g. 18:30',
    saveReport: 'Save Report',
  },
};

const AZ: TranslationPack = {
  nav: { general: 'Ümumi', settings: 'Ayarlar', reportOutage: 'Kəsinti Bildir' },
  tabs: {
    all: 'Hamısı',
    weather: 'Hava',
    outages: 'Kəsintilər',
    todos: 'Tapşırıqlar',
    earthquake: 'Zəlzələ',
    shortWeather: 'Hava',
    shortOutages: 'Kəsinti',
    shortTodos: 'İşlər',
    shortEarthquake: 'Zəlzələ',
    shortAll: 'Hamısı',
  },
  toolbar: {
    saved: 'Yadda saxlanılıb',
    save: 'Yadda saxla',
    myLocation: 'Mövqeyim',
    quickSwitch: 'Sürətli keçid:',
    notifTime: 'Bildiriş saatı:',
    refresh: 'Yenilə',
    locatingMsg: 'Mövqe axtarılır...',
    locationErrorMsg: 'Mövqe icazəsi verilmədi; siyahıdan rayon seçə bilərsiniz.',
    geoUnsupportedMsg: 'Brauzeriniz mövqe təyinini dəstəkləmir.',
    close: 'Bağla',
    footerLeft: 'KentPanel · Hava, kommunal xidmətlər, işlər və zəlzələ izləmə',
    footerRight: 'Hava & AQI: Open-Meteo · Zəlzələ: EMSC / USGS',
  },
  weather: {
    title: 'Hava Proqnozu',
    updated: 'Yenilənmə',
    live: 'Canlı məlumat',
    cached: 'Keş məlumatı',
    feelsLike: 'Hiss olunan',
    sunrise: 'Günçıxma',
    sunset: 'Günbatma',
    humidity: 'Rütubət',
    wind: 'Külək',
    pressure: 'Təzyiq',
    nextHours: 'Növbəti Saatlar',
    fourDay: '4 Günlük Xülasə',
    today: 'Bu gün',
    tomorrow: 'Sabah',
    conditions: {
      sun: 'Açıq',
      'partly-cloudy': 'Az Buludlu',
      cloud: 'Çox Buludlu',
      fog: 'Dumanlı',
      rain: 'Yağışlı',
      snow: 'Qarlı',
      storm: 'İldırımlı Leysan',
      stormLabel: 'İldırımlı Leysan',
    },
  },
  aqi: {
    title: 'Hava Keyfiyyəti İndeksi',
    scale: 'US AQI Şkalası',
    live: 'Canlı ölçüm',
    cached: 'Keş ölçüm',
    zeroGood: '0 Yaxşı',
    thresholdWarnPrefix: 'Xəbərdarlıq: Təyin etdiyiniz',
    thresholdWarnSuffix: 'AQI həddi keçildi.',
    levels: {
      good: { label: 'Yaxşı', advice: 'Hava təmizdir; açıq hava fəaliyyətləri üçün uyğundur.' },
      moderate: { label: 'Orta', advice: 'Ümumilikdə məqbuldur; həssas qruplar uzun fiziki yükdən çəkinməlidir.' },
      sensitive: { label: 'Həssas Qruplar Üçün Zərərli', advice: 'Tənəffüs həssaslığı olanlar açıq havada qalma müddətini azaltmalıdır.' },
      unhealthy: { label: 'Sağlamlığa Zərərli', advice: 'Hər kəs açıq havada ağır fiziki fəaliyyəti azaltmalıdır.' },
      very_unhealthy: { label: 'Çox Zərərli', advice: 'Pəncərələri bağlı saxlayın və çöldə uzun müddət qalmayın.' },
      hazardous: { label: 'Təhlükəli', advice: 'Təcili hallar istisna olmaqla çölə çıxmayın.' },
    },
  },
  outages: {
    title: 'Bölgə üzrə Elektrik, Qaz və Su Kəsintiləri',
    activeWord: 'aktiv',
    plannedWord: 'planlı',
    recordsWord: 'qeyd',
    searchPlaceholder: 'Məhəllə və ya nasazlıq axtar...',
    all: 'Hamısı',
    active: 'Aktiv',
    planned: 'Planlı',
    electricity: 'Elektrik',
    gas: 'Təbii Qaz',
    water: 'Su',
    statusActive: 'Aktiv Kəsinti',
    statusPlanned: 'Planlı Təmir',
    statusUser: 'İstifadəçi Bildirişi',
    estEnd: 'Təxmini bitmə',
    emptyFiltered: 'Seçilmiş filtrlərə uyğun kəsinti tapılmadı.',
    emptyRegion: 'bölgəsi üçün aktiv və ya planlı kəsinti yoxdur.',
    clearFilters: 'Filtrləri Təmizlə',
    officialChannels: 'Rəsmi paylayıcı kanallar:',
  },
  todos: {
    title: 'Görüləcək İşlər',
    completedSuffix: 'tamamlandı',
    clearCompleted: 'Tamamlananları Sil',
    placeholder: 'Yeni tapşırıq və ya təcili hazırlıq qeydi...',
    add: 'Əlavə et',
    all: 'Hamısı',
    active: 'Aktiv',
    done: 'Bitən',
    emptyAll: 'Hələ tapşırıq əlavə edilməyib.',
    emptyFiltered: 'Bu filtrə uyğun tapşırıq yoxdur.',
    addTemplates: 'Təcili Hazırlıq Siyahısı Əlavə Et',
  },
  earthquake: {
    title: 'Canlı Zəlzələ İzləmə və Erkən Xəbərdarlıq',
    streamPrefix: 'Türkiyə Seysmik Axını',
    live: 'Canlı məlumat',
    cached: 'Keş məlumatı',
    lastCheck: 'Son yoxlama',
    streamConnected: 'Canlı Seysmik Yayım Açıqdır',
    streamConnecting: 'Yayım Qoşulur',
    streamStandby: 'Axın Gözləmədədir',
    armBtn: 'Erkən Xəbərdarlığı Aç',
    armedBtn: 'Erkən Xəbərdarlıq Aktiv',
    eewTestBtn: 'Erkən Xəbərdarlıq Testi',
    alarmTestBtn: 'Siren Testi',
    sensitivityLabel: 'Titrəmə Həssaslığı:',
    sensHigh: 'Yüksək',
    sensMedium: 'Orta',
    sensLow: 'Aşağı',
    all: 'Hamısı',
    accel: 'Təcil',
    gyro: 'Giroskop',
    tilt: 'Əyilmə',
    eewHeader: 'ERKƏN XƏBƏRDARLIQ',
    simBadge: 'Simulyasiya Testi',
    sWavePrefix: 'Dağıdıcı S-dalğası təxmini çatma:',
    sWaveArrived: 'S-dalğası bölgənizə çatmış ola bilər — təkanlara qarşı təhlükəsiz yerdə qalın.',
    dropCoverHold: 'Çök - Qapan - Tutun!',
    silenceAlarm: 'Sesi Kəs',
    activeAlarmTitle: 'ZƏLZƏLƏ / TİTRƏMƏ XƏBƏRDARLIĞI AKTİV',
    stopAlert: 'Xəbərdarlığı Dayandır',
    loadingList: 'Son zəlzələ məlumatları yüklənir...',
    emptyList: 'Seçilmiş maqnitud filtrinə uyğun zəlzələ qeydi yoxdur.',
    depth: 'Dərinlik',
    kmAway: 'mərkəzinə',
    scienceNote: 'Erkən xəbərdarlıq zəlzələ başladıqdan sonra sürətli P-dalğası və canlı seysmik axınla dağıdıcı S-dalğaları çatmadan saniyələr öncə xəbər verir; günlər öncədən proqnoz elmi olaraq mümkün deyil.',
    sevSevere: 'Şiddətli',
    sevModerate: 'Orta',
    sevLight: 'Yüngül',
    sevLow: 'Zəif',
    pWaveMsgPrefix: 'Zəlzələ ola bilər! P-dalğası ilkin titrəməsi aşkarlandı',
    sensorArmedMsg: 'Bütün sensorlar aktivdir: Akselerometr, giroskop, əyilmə və P-dalğası izlənilir.',
    sensorNoHwMsg: 'Canlı seysmik erkən xəbərdarlıq axını açıqdır.',
    sensorDeniedMsg: 'Hərəkət sensoru icazəsi verilmədi; canlı seysmik axın və bildiriş aktivdir.',
    simNotifTitle: 'ZƏLZƏLƏ OLACAQ (Test) · Erkən Xəbərdarlıq',
    liveNotifPrefix: 'ZƏLZƏLƏ OLACAQ',
    testAlarmReason: 'Test xəbərdarlığı: Titrəmə və yüksək səsli zəlzələ sireni',
  },
  emergency: {
    title: 'Təcili Alətlər və Qaynar Xətlər',
    subtitle: 'Bir toxunuşla təcili zəng, xilasetmə fiti və ekran fənəri',
    whistleStart: 'Təcili Fit (3.2 kHz)',
    whistleStop: 'Fiti Dayandır',
    torchOpen: 'Ekran Fənəri',
    torchClose: 'Fənəri Bağla',
    sosStart: 'SOS İşıq',
    sosStop: 'SOS Dayandır',
    torchTitle: 'Tam Parlaqlıq Ekran Fənəri',
    sosTitle: 'SOS Flaş Rejimi Aktiv',
    torchDesc: 'Qaranlıqda və ya elektrik kəsintisində ekran işığından istifadə edin',
    h112: 'Təcili Yardım',
    h186: 'Elektrik Qəza',
    h187: 'Qaz Təcili',
    h185: 'Su Qəza',
  },
  settings: {
    title: 'Ayarlar',
    subtitle: 'Dil, görünüş, gündəlik bildiriş saatı və xəbərdarlıq seçimlərini idarə edin.',
    resetDefaults: 'İlkin Ayarlara Qayıt',
    langAppearanceTitle: 'Dil, Görünüş və Ölçülər',
    langAppearanceDesc: 'Dil və mövzu seçimi bütün panellərə dərhal tətbiq olunur.',
    languageLabel: 'Tətbiq Dili',
    themeMode: 'Mövzu Rejimi',
    light: 'Açıq',
    dark: 'Tünd',
    system: 'Sistem',
    tempUnit: 'Temperatur Vahidi',
    tempUnitDesc: 'Hava proqnozunda istifadə olunur',
    powerSaverTitle: 'Enerji Qənaət Rejimi',
    powerActive: 'Hazırda aktivdir',
    powerStandby: 'Gözləmədə',
    powerAuto: 'Avtomatik',
    powerAlways: 'Həmişə',
    powerOff: 'Bağlı',
    powerDesc: 'Arxa plan sorğularını dayandırır, GPU effektlərini söndürür və sensorları optimallaşdırır.',
    dailyNotifTitle: 'Gündəlik Bildiriş Saatı',
    dailyNotifDesc: 'Seçdiyiniz saatda hava, AQI və kəsinti xülasəsi göndərilir.',
    on: 'Açıq',
    off: 'Bağlı',
    notifTimeLabel: 'Bildiriş Saatı',
    browserPermLabel: 'Bildiriş icazəsi:',
    permGranted: 'İcazə verilib',
    permDenied: 'Bloklanıb',
    permUnsupported: 'Dəstəklənmir',
    permDefault: 'Hələ soruşulmayıb',
    grantPerm: 'İcazə Ver',
    sendTestNotif: 'Nümunə Bildiriş Göndər',
    alertsTitle: 'Zəlzələ və Hava Keyfiyyəti Xəbərdarlıqları',
    alertsDesc: 'Seysmik yeniləmə tezliyini, alarmı və AQI həddini təyin edin.',
    aqiThresholdLabel: 'AQI Xəbərdarlıq Həddi',
    quakeIntervalLabel: 'Zəlzələ Yeniləmə Tezliyi',
    defaultSensLabel: 'Standart Titrəmə Həssaslığı',
    defaultMinMagLabel: 'Standart Maqnitud Filtri',
    sec15: '15 saniyə',
    sec30: '30 saniyə',
    sec60: '60 saniyə',
    min2: '2 dəqiqə',
    allEvents: 'Hamısı',
    mag3Plus: '3.0 və yuxarı',
    mag4Plus: '4.0 və yuxarı',
    alarmSoundToggle: 'Zəlzələ xəbərdarlığında yüksək səsli siren çal',
    alarmVibToggle: 'Zəlzələ xəbərdarlığında telefonu titrət',
    clearDataTitle: 'Yerli Qeydləri Təmizlə',
    clearDataDesc: 'Əlavə etdiyiniz kəsinti bildirişlərini və tapşırıqları silir.',
    clearDataBtn: 'Qeydləri Sil',
    cancel: 'Ləğv et',
    confirmDelete: 'Təsdiq et və Sil',
  },
  modals: {
    locationTitle: 'Bölgə və Rayon Seçimi',
    locationPlaceholder: 'Şəhər və ya rayon axtar...',
    locating: 'Axtarılır',
    selected: 'Seçilib',
    searchingOther: 'Digər rayonlar axtarılır...',
    noLocationMatch: 'Uyğun şəhər və ya rayon tapılmadı.',
    reportTitle: 'Bölgə Kəsintisi Bildir',
    utilityType: 'Kommunal Növü',
    neighborhoodLabel: 'Məhəllə / Küçə',
    neighborhoodPlaceholder: 'Məs. Moda, Caferağa',
    reasonLabel: 'Kəsinti Təsviri',
    reasonPlaceholder: 'Məs. Küçədə elektrik kəsintisi var',
    estEndLabel: 'Təxmini Bitmə Saatı (İstəyə bağlı)',
    estEndPlaceholder: 'Məs. 18:30',
    saveReport: 'Bildirişi Yadda Saxla',
  },
};

const KK: TranslationPack = {
  nav: { general: 'Жалпы', settings: 'Баптаулар', reportOutage: 'Үзілісті хабарлау' },
  tabs: {
    all: 'Барлығы',
    weather: 'Ауа райы',
    outages: 'Үзілістер',
    todos: 'Тапсырмалар',
    earthquake: 'Жер сілкінісі',
    shortWeather: 'Ауа',
    shortOutages: 'Үзіліс',
    shortTodos: 'Істер',
    shortEarthquake: 'Сілкініс',
    shortAll: 'Барлығы',
  },
  toolbar: {
    saved: 'Сақталған',
    save: 'Сақтау',
    myLocation: 'Орным',
    quickSwitch: 'Жылдам ауысу:',
    notifTime: 'Хабарлама уақыты:',
    refresh: 'Жаңарту',
    locatingMsg: 'Орналасу анықталуда...',
    locationErrorMsg: 'Орын рұқсаты алынбады; тізімнен ауданды таңдаңыз.',
    geoUnsupportedMsg: 'Браузер геолокацияны қолдамайды.',
    close: 'Жабу',
    footerLeft: 'KentPanel · Ауа райы, инфрақұрылым, істер және сейсмика',
    footerRight: 'Ауа & AQI: Open-Meteo · Сілкініс: EMSC / USGS',
  },
  weather: {
    title: 'Ауа райы',
    updated: 'Жаңартылды',
    live: 'Нақты уақыт',
    cached: 'Кэш дерегі',
    feelsLike: 'Сезілуі',
    sunrise: 'Күн шығуы',
    sunset: 'Күн батуы',
    humidity: 'Ылғалдылық',
    wind: 'Жел',
    pressure: 'Қысым',
    nextHours: 'Келесі сағаттар',
    fourDay: '4 күндік шолу',
    today: 'Бүгін',
    tomorrow: 'Ертең',
    conditions: {
      sun: 'Ашық',
      'partly-cloudy': 'Аз бұлтты',
      cloud: 'Бұлтты',
      fog: 'Тұманды',
      rain: 'Жаңбырлы',
      snow: 'Қарлы',
      storm: 'Найзағайлы жауын',
      stormLabel: 'Найзағайлы жауын',
    },
  },
  aqi: {
    title: 'Ауа сапасы индексі',
    scale: 'US AQI шкаласы',
    live: 'Нақты өлшем',
    cached: 'Кэш өлшемі',
    zeroGood: '0 Жақсы',
    thresholdWarnPrefix: 'Ескерту: Белгіленген',
    thresholdWarnSuffix: 'AQI шегі асылды.',
    levels: {
      good: { label: 'Жақсы', advice: 'Ауа таза; ашық ауада серуендеуге қолайлы.' },
      moderate: { label: 'Орташа', advice: 'Жалпы қолайлы; сезімтал топтар ұзақ жүктемені шектеуі тиіс.' },
      sensitive: { label: 'Сезімтал топтарға зиянды', advice: 'Тыныс алу сезімталдығы бар адамдар далада болу уақытын қысқартуы керек.' },
      unhealthy: { label: 'Зиянды', advice: 'Барлығы далада қарқынды жаттығуларды азайтуы тиіс.' },
      very_unhealthy: { label: 'Өте зиянды', advice: 'Терезелерді жауып, далада ұзақ жүрмеңіз.' },
      hazardous: { label: 'Қауіпті', advice: 'Төтенше жағдайдан басқа уақытта далаға шықпаңыз.' },
    },
  },
  outages: {
    title: 'Өңірлік электр, газ және су үзілістері',
    activeWord: 'белсенді',
    plannedWord: 'жоспарлы',
    recordsWord: 'жазба',
    searchPlaceholder: 'Аудан немесе ақау іздеу...',
    all: 'Барлығы',
    active: 'Белсенді',
    planned: 'Жоспарлы',
    electricity: 'Электр',
    gas: 'Табиғи газ',
    water: 'Су',
    statusActive: 'Белсенді үзіліс',
    statusPlanned: 'Жоспарлы жөндеу',
    statusUser: 'Пайдаланушы хабары',
    estEnd: 'Аяқталу уақыты',
    emptyFiltered: 'Таңдалған сүзгілер бойынша үзіліс табылмады.',
    emptyRegion: 'өңірінде белсенді немесе жоспарлы үзіліс жоқ.',
    clearFilters: 'Сүзгілерді тазалау',
    officialChannels: 'Ресми қызметтер:',
  },
  todos: {
    title: 'Тапсырмалар тізімі',
    completedSuffix: 'орындалды',
    clearCompleted: 'Орындалғандарын өшіру',
    placeholder: 'Жаңа тапсырма немесе төтенше дайындық жазбасы...',
    add: 'Қосу',
    all: 'Барлығы',
    active: 'Белсенді',
    done: 'Біткен',
    emptyAll: 'Әзірше тапсырма қосылмаған.',
    emptyFiltered: 'Бұл сүзгіге сәйкес тапсырма жоқ.',
    addTemplates: 'Төтенше дайындық тізімін қосу',
  },
  earthquake: {
    title: 'Тікелей жер сілкінісі және ерте ескерту',
    streamPrefix: 'Сейсмикалық ағын',
    live: 'Нақты дерек',
    cached: 'Кэш дерек',
    lastCheck: 'Соңғы тексеру',
    streamConnected: 'Тікелей сейсмикалық хабар қосулы',
    streamConnecting: 'Қосылуда',
    streamStandby: 'Күту режимінде',
    armBtn: 'Ерте ескертуді қосу',
    armedBtn: 'Ерте ескерту белсенді',
    eewTestBtn: 'Ерте ескерту тесті',
    alarmTestBtn: 'Дабылды тексеру',
    sensitivityLabel: 'Сезімталдық:',
    sensHigh: 'Жоғары',
    sensMedium: 'Орташа',
    sensLow: 'Төмен',
    all: 'Барлығы',
    accel: 'Үдеу',
    gyro: 'Гироскоп',
    tilt: 'Көлбеу',
    eewHeader: 'ЕРТЕ ЕСКЕРТУ',
    simBadge: 'Симуляция тесті',
    sWavePrefix: 'S-толқынының болжамды жетуі:',
    sWaveArrived: 'S-толқыны жеткен болуы мүмкін — қауіпсіз жерде болыңыз.',
    dropCoverHold: 'Түс - Жасырын - Ұста!',
    silenceAlarm: 'Дабылды өшіру',
    activeAlarmTitle: 'ЖЕР СІЛКІНІСІ / ДІРІЛ ДАБЫЛЫ ҚОСУЛЫ',
    stopAlert: 'Ескертуді тоқтату',
    loadingList: 'Жер сілкінісі деректері жүктелуде...',
    emptyList: 'Таңдалған магнитуда бойынша дерек жоқ.',
    depth: 'Тереңдік',
    kmAway: 'қашықтық',
    scienceNote: 'Ерте ескерту сілкініс басталғаннан кейін жылдам P-толқыны мен тікелей сейсмикалық ағын арқылы S-толқыны жеткенше секундтар бұрын хабарлайды; күндер бұрын болжау ғылыми тұрғыда мүмкін емес.',
    sevSevere: 'Күшті',
    sevModerate: 'Орташа',
    sevLight: 'Жеңіл',
    sevLow: 'Әлсіз',
    pWaveMsgPrefix: 'Жер сілкінісі болуы мүмкін! P-толқыны анықталды',
    sensorArmedMsg: 'Барлық сенсорлар белсенді: Акселерометр, гироскоп, көлбеу және P-толқыны бақылануда.',
    sensorNoHwMsg: 'Тікелей сейсмикалық ерте ескерту ағыны қосулы.',
    sensorDeniedMsg: 'Сенсор рұқсаты берілмеді; тікелей ағын мен хабарлама қосулы.',
    simNotifTitle: 'ЖЕР СІЛКІНІСІ БОЛАДЫ (Тест) · Ерте ескерту',
    liveNotifPrefix: 'ЖЕР СІЛКІНІСІ БОЛАДЫ',
    testAlarmReason: 'Тест дабылы: Діріл және қатты дыбысты тексеру',
  },
  emergency: {
    title: 'Төтенше құралдар және шұғыл желілер',
    subtitle: 'Бір басу арқылы қоңырау, құтқару ысқырығы және экран шамы',
    whistleStart: 'Ысқырық (3.2 kHz)',
    whistleStop: 'Ысқырықты тоқтату',
    torchOpen: 'Экран шамы',
    torchClose: 'Шамды жабу',
    sosStart: 'SOS жыпылықтау',
    sosStop: 'SOS тоқтату',
    torchTitle: 'Толық жарықтық экран шамы',
    sosTitle: 'SOS режимі қосулы',
    torchDesc: 'Қараңғыда немесе жарық өшкенде экран жарығын пайдаланыңыз',
    h112: 'Төтенше көмек',
    h186: 'Электр ақауы',
    h187: 'Газ апаты',
    h185: 'Су ақауы',
  },
  settings: {
    title: 'Баптаулар',
    subtitle: 'Тіл, көрініс, күнделікті хабарлама уақыты және дабыл параметрлері.',
    resetDefaults: 'Бастапқы күйге қайтару',
    langAppearanceTitle: 'Тіл, Көрініс және Өлшемдер',
    langAppearanceDesc: 'Тіл және тақырып таңдауы барлық бөлімдерге бірден қолданылады.',
    languageLabel: 'Қолданба тілі',
    themeMode: 'Тақырып режимі',
    light: 'Ашық',
    dark: 'Қараңғы',
    system: 'Жүйелік',
    tempUnit: 'Температура өлшемі',
    tempUnitDesc: 'Ауа райы болжамында қолданылады',
    powerSaverTitle: 'Қуат үнемдеу режимі',
    powerActive: 'Қазір қосулы',
    powerStandby: 'Күтуде',
    powerAuto: 'Авто',
    powerAlways: 'Әрдайым',
    powerOff: 'Өшірулі',
    powerDesc: 'Фондық желі сұраныстарын тоқтатып, GPU жүктемесі мен сенсор жиілігін азайтады.',
    dailyNotifTitle: 'Күнделікті хабарлама уақыты',
    dailyNotifDesc: 'Таңдалған уақытта ауа райы, AQI және үзіліс қорытындысы жіберіледі.',
    on: 'Қосулы',
    off: 'Өшірулі',
    notifTimeLabel: 'Хабарлама уақыты',
    browserPermLabel: 'Хабарлама рұқсаты:',
    permGranted: 'Рұқсат берілді',
    permDenied: 'Бұғатталды',
    permUnsupported: 'Қолдау жоқ',
    permDefault: 'Әлі сұралмаған',
    grantPerm: 'Рұқсат беру',
    sendTestNotif: 'Сынақ хабарламасын жіберу',
    alertsTitle: 'Жер сілкінісі және AQI ескертулері',
    alertsDesc: 'Сейсмикалық тексеру жиілігін, дабылды және AQI шегін орнатыңыз.',
    aqiThresholdLabel: 'AQI ескерту шегі',
    quakeIntervalLabel: 'Жер сілкінісін жаңарту жиілігі',
    defaultSensLabel: 'Әдепкі діріл сезімталдығы',
    defaultMinMagLabel: 'Әдепкі магнитуда сүзгісі',
    sec15: '15 секунд',
    sec30: '30 секунд',
    sec60: '60 секунд',
    min2: '2 минут',
    allEvents: 'Барлығы',
    mag3Plus: '3.0 және жоғары',
    mag4Plus: '4.0 және жоғары',
    alarmSoundToggle: 'Жер сілкінісі кезінде қатты дабыл ойнату',
    alarmVibToggle: 'Жер сілкінісі кезінде телефонды дірілдету',
    clearDataTitle: 'Жергілікті жазбаларды тазалау',
    clearDataDesc: 'Қосылған үзіліс хабарлары мен тапсырмаларды өшіреді.',
    clearDataBtn: 'Жазбаларды өшіру',
    cancel: 'Болдырмау',
    confirmDelete: 'Растау және өшіру',
  },
  modals: {
    locationTitle: 'Аймақ және аудан таңдау',
    locationPlaceholder: 'Қала немесе аудан іздеу...',
    locating: 'Ізделуде',
    selected: 'Таңдалған',
    searchingOther: 'Басқа аудандар ізделуде...',
    noLocationMatch: 'Сәйкес қала немесе аудан табылмады.',
    reportTitle: 'Өңірлік үзіліс туралы хабарлау',
    utilityType: 'Инфрақұрылым түрі',
    neighborhoodLabel: 'Шағын аудан / Көше',
    neighborhoodPlaceholder: 'Мыс. Moda, Caferağa',
    reasonLabel: 'Үзіліс сипаттамасы',
    reasonPlaceholder: 'Мыс. Көшеде жарық өшті',
    estEndLabel: 'Болжалды аяқталу уақыты (Міндетті емес)',
    estEndPlaceholder: 'Мыс. 18:30',
    saveReport: 'Хабарламаны сақтау',
  },
};

const UZ: TranslationPack = {
  nav: { general: 'Umumiy', settings: 'Sozlamalar', reportOutage: 'Uzilish xabari' },
  tabs: {
    all: 'Barchasi',
    weather: 'Ob-havo',
    outages: 'Uzilishlar',
    todos: 'Vazifalar',
    earthquake: 'Zilzila',
    shortWeather: 'Havo',
    shortOutages: 'Uzilish',
    shortTodos: 'Ishlar',
    shortEarthquake: 'Zilzila',
    shortAll: 'Hammasi',
  },
  toolbar: {
    saved: 'Saqlangan',
    save: 'Saqlash',
    myLocation: 'Joylashuvim',
    quickSwitch: 'Tezkor tanlov:',
    notifTime: 'Bildirish vaqti:',
    refresh: 'Yangilash',
    locatingMsg: 'Joylashuv aniqlanmoqda...',
    locationErrorMsg: 'Joylashuv ruxsati berilmadi; roʻyxatdan tumanni tanlang.',
    geoUnsupportedMsg: 'Brauzer geolokatsiyani qoʻllab-quvvatlamaydi.',
    close: 'Yopish',
    footerLeft: 'KentPanel · Ob-havo, kommunal xizmatlar, vazifalar va seysmika',
    footerRight: 'Ob-havo & AQI: Open-Meteo · Zilzila: EMSC / USGS',
  },
  weather: {
    title: 'Ob-havo',
    updated: 'Yangilandi',
    live: 'Jonli maʼlumot',
    cached: 'Kesh maʼlumot',
    feelsLike: 'His etilishi',
    sunrise: 'Quyosh chiqishi',
    sunset: 'Quyosh botishi',
    humidity: 'Namlik',
    wind: 'Shamol',
    pressure: 'Bosim',
    nextHours: 'Keyingi soatlar',
    fourDay: '4 kunlik xulosa',
    today: 'Bugun',
    tomorrow: 'Ertaga',
    conditions: {
      sun: 'Ochiq',
      'partly-cloudy': 'Kam bulutli',
      cloud: 'Bulutli',
      fog: 'Tumanli',
      rain: 'Yomgʻirli',
      snow: 'Qorli',
      storm: 'Momaqaldiroq',
      stormLabel: 'Momaqaldiroq',
    },
  },
  aqi: {
    title: 'Havo sifati indeksi',
    scale: 'US AQI shkalasi',
    live: 'Jonli oʻlchov',
    cached: 'Kesh oʻlchov',
    zeroGood: '0 Yaxshi',
    thresholdWarnPrefix: 'Ogohlantirish: Belgilangan',
    thresholdWarnSuffix: 'AQI chegarasi oshdi.',
    levels: {
      good: { label: 'Yaxshi', advice: 'Havo toza; ochiq havoda sayr qilish uchun qulay.' },
      moderate: { label: 'Oʻrtacha', advice: 'Maqbul darajada; sezgir guruhlar uzoq yuklamadan saqlanishi kerak.' },
      sensitive: { label: 'Sezgir guruhlar uchun zararli', advice: 'Nafas yoʻllari sezgir insonlar koʻchada qolish vaqtini cheklashi lozim.' },
      unhealthy: { label: 'Nosogʻlom', advice: 'Hamma tashqarida ogʻir jismoniy mashqlarni kamaytirishi kerak.' },
      very_unhealthy: { label: 'Juda nosogʻlom', advice: 'Derazalarni yoping va tashqarida uzoq qolmang.' },
      hazardous: { label: 'Xavfli', advice: 'Favqulodda holatdan tashqari tashqariga chiqmang.' },
    },
  },
  outages: {
    title: 'Hududiy elektr, gaz va suv uzilishlari',
    activeWord: 'faol',
    plannedWord: 'rejali',
    recordsWord: 'yozuv',
    searchPlaceholder: 'Mahalla yoki nosozlik qidirish...',
    all: 'Barchasi',
    active: 'Faol',
    planned: 'Rejali',
    electricity: 'Elektr',
    gas: 'Tabiiy gaz',
    water: 'Suv',
    statusActive: 'Faol uzilish',
    statusPlanned: 'Rejali taʼmir',
    statusUser: 'Foydalanuvchi xabari',
    estEnd: 'Taxminiy tugash',
    emptyFiltered: 'Tanlangan filtrlar boʻyicha uzilish topilmadi.',
    emptyRegion: 'hududi uchun faol yoki rejali uzilish yoʻq.',
    clearFilters: 'Filtrlarni tozalash',
    officialChannels: 'Rasmiy taqsimot kanallari:',
  },
  todos: {
    title: 'Vazifalar roʻyxati',
    completedSuffix: 'bajarildi',
    clearCompleted: 'Bajarilganlarni oʻchirish',
    placeholder: 'Yangi vazifa yoki favqulodda tayyorgarlik...',
    add: 'Qoʻshish',
    all: 'Barchasi',
    active: 'Faol',
    done: 'Tugagan',
    emptyAll: 'Hali vazifa qoʻshilmagan.',
    emptyFiltered: 'Bu filtrga mos vazifa yoʻq.',
    addTemplates: 'Favqulodda tayyorgarlik roʻyxatini qoʻshish',
  },
  earthquake: {
    title: 'Jonli zilzila kuzatuvi va erta ogohlantirish',
    streamPrefix: 'Seysmik oqim',
    live: 'Jonli maʼlumot',
    cached: 'Kesh maʼlumot',
    lastCheck: 'Oxirgi tekshiruv',
    streamConnected: 'Jonli seysmik efir yoqilgan',
    streamConnecting: 'Ulanmoqda',
    streamStandby: 'Kutish rejimida',
    armBtn: 'Erta ogohlantirishni yoqish',
    armedBtn: 'Erta ogohlantirish faol',
    eewTestBtn: 'Erta ogohlantirish testi',
    alarmTestBtn: 'Signalni sinash',
    sensitivityLabel: 'Tebranish sezgirligi:',
    sensHigh: 'Yuqori',
    sensMedium: 'Oʻrta',
    sensLow: 'Past',
    all: 'Barchasi',
    accel: 'Tezlanish',
    gyro: 'Giroskop',
    tilt: 'Ogʻish',
    eewHeader: 'ERTA OGOHLANTIRISH',
    simBadge: 'Simulyatsiya testi',
    sWavePrefix: 'S-toʻlqin taxminiy yetib kelishi:',
    sWaveArrived: 'S-toʻlqin hududingizga yetgan boʻlishi mumkin — xavfsiz joyda qoling.',
    dropCoverHold: 'Yot - Bekin - Ushla!',
    silenceAlarm: 'Signalni oʻchirish',
    activeAlarmTitle: 'ZILZILA / TEBRANISH SIGNALI FAOL',
    stopAlert: 'Ogohlantirishni toʻxtatish',
    loadingList: 'Zilzila maʼlumotlari yuklanmoqda...',
    emptyList: 'Tanlangan magnituda boʻyicha zilzila qaydlari yoʻq.',
    depth: 'Chuqurlik',
    kmAway: 'markazidan',
    scienceNote: 'Erta ogohlantirish zilzila boshlangandan soʻng tezkor P-toʻlqin va jonli seysmik oqim orqali S-toʻlqin yetib kelishidan soniyalar oldin xabar beradi; kunlar oldin bashorat qilish ilmiy jihatdan imkonsiz.',
    sevSevere: 'Kuchli',
    sevModerate: 'Oʻrta',
    sevLight: 'Yengil',
    sevLow: 'Kuchsiz',
    pWaveMsgPrefix: 'Zilzila boʻlishi mumkin! P-toʻlqin tebranishi aniqlandi',
    sensorArmedMsg: 'Barcha datchiklar faol: Akselerometr, giroskop, ogʻish va P-toʻlqin kuzatilmoqda.',
    sensorNoHwMsg: 'Jonli seysmik erta ogohlantirish oqimi faol.',
    sensorDeniedMsg: 'Harakat sensori ruxsati berilmadi; jonli oqim va bildirishnoma faol.',
    simNotifTitle: 'ZILZILA BOʻLADI (Test) · Erta ogohlantirish',
    liveNotifPrefix: 'ZILZILA BOʻLADI',
    testAlarmReason: 'Sinov signali: Tebranish va baland ovozli zilzila signali',
  },
  emergency: {
    title: 'Favqulodda vositalar va tezkor raqamlar',
    subtitle: 'Bir bosishda qoʻngʻiroq, qutqaruv hushtagi va ekran chirogʻi',
    whistleStart: 'Hushtak (3.2 kHz)',
    whistleStop: 'Hushtakni toʻxtatish',
    torchOpen: 'Ekran chirogʻi',
    torchClose: 'Chiroqni yopish',
    sosStart: 'SOS miltillash',
    sosStop: 'SOS toʻxtatish',
    torchTitle: 'Toʻliq yorqinlikdagi ekran chirogʻi',
    sosTitle: 'SOS rejimi faol',
    torchDesc: 'Qorongʻida yoki elektr uzilganda ekran yorugʻligidan foydalaning',
    h112: 'Shoshilinch yordam',
    h186: 'Elektr nosozligi',
    h187: 'Gaz xizmati',
    h185: 'Suv xizmati',
  },
  settings: {
    title: 'Sozlamalar',
    subtitle: 'Til, koʻrinish, kunlik bildirish vaqti va ogohlantirish sozlamalari.',
    resetDefaults: 'Asl holatga qaytarish',
    langAppearanceTitle: 'Til, Koʻrinish va Birliklar',
    langAppearanceDesc: 'Til va mavzu barcha boʻlimlarga darhol qoʻllaniladi.',
    languageLabel: 'Ilova tili',
    themeMode: 'Mavzu rejimi',
    light: 'Yorugʻ',
    dark: 'Qorongʻi',
    system: 'Tizim',
    tempUnit: 'Harorat birligi',
    tempUnitDesc: 'Ob-havo prognozlarida ishlatiladi',
    powerSaverTitle: 'Quvvat tejash rejimi',
    powerActive: 'Hozir faol',
    powerStandby: 'Kutishda',
    powerAuto: 'Avto',
    powerAlways: 'Doimo',
    powerOff: 'Oʻchiq',
    powerDesc: 'Fon soʻrovlarini toʻxtatadi, GPU effektlarini oʻchiradi va datchiklarni optimallashtiradi.',
    dailyNotifTitle: 'Kunlik bildirish vaqti',
    dailyNotifDesc: 'Tanlangan vaqtda ob-havo, AQI va uzilishlar xulosasi yuboriladi.',
    on: 'Yoqilgan',
    off: 'Oʻchiq',
    notifTimeLabel: 'Bildirish vaqti',
    browserPermLabel: 'Bildirish ruxsati:',
    permGranted: 'Ruxsat berilgan',
    permDenied: 'Bloklangan',
    permUnsupported: 'Qoʻllab-quvvatlanmaydi',
    permDefault: 'Hali soʻralmagan',
    grantPerm: 'Ruxsat berish',
    sendTestNotif: 'Namuna bildirish yuborish',
    alertsTitle: 'Zilzila va havo sifati ogohlantirishlari',
    alertsDesc: 'Seysmik yangilanish tezligi, signal va AQI chegarasini belgilang.',
    aqiThresholdLabel: 'AQI ogohlantirish chegarasi',
    quakeIntervalLabel: 'Zilzila yangilanish oraligʻi',
    defaultSensLabel: 'Standart tebranish sezgirligi',
    defaultMinMagLabel: 'Standart magnituda filtri',
    sec15: '15 soniya',
    sec30: '30 soniya',
    sec60: '60 soniya',
    min2: '2 daqiqa',
    allEvents: 'Barchasi',
    mag3Plus: '3.0 va yuqori',
    mag4Plus: '4.0 va yuqori',
    alarmSoundToggle: 'Zilzila ogohlantirishida baland signal chalish',
    alarmVibToggle: 'Zilzila ogohlantirishida telefonni titratish',
    clearDataTitle: 'Mahalliy yozuvlarni tozalash',
    clearDataDesc: 'Kiritilgan uzilish xabarlari va vazifalarni oʻchiradi.',
    clearDataBtn: 'Yozuvlarni oʻchirish',
    cancel: 'Bekor qilish',
    confirmDelete: 'Tasdiqlash va oʻchirish',
  },
  modals: {
    locationTitle: 'Hudud va tumanni tanlash',
    locationPlaceholder: 'Shahar yoki tumanni qidirish...',
    locating: 'Aniqlanmoqda',
    selected: 'Tanlangan',
    searchingOther: 'Boshqa tumanlar qidirilmoqda...',
    noLocationMatch: 'Mos shahar yoki tuman topilmadi.',
    reportTitle: 'Hududiy uzilish haqida xabar berish',
    utilityType: 'Tarmoq turi',
    neighborhoodLabel: 'Mahalla / Koʻcha',
    neighborhoodPlaceholder: 'Mas. Moda, Caferağa',
    reasonLabel: 'Uzilish tafsiloti',
    reasonPlaceholder: 'Mas. Koʻchada elektr oʻchgan',
    estEndLabel: 'Taxminiy tugash vaqti (Ixtiyoriy)',
    estEndPlaceholder: 'Mas. 18:30',
    saveReport: 'Xabarni saqlash',
  },
};

const KY: TranslationPack = {
  nav: { general: 'Жалпы', settings: 'Жөндөөлөр', reportOutage: 'Үзгүлтүк билдирүү' },
  tabs: {
    all: 'Баары',
    weather: 'Аба ырайы',
    outages: 'Үзгүлтүктөр',
    todos: 'Тапшырмалар',
    earthquake: 'Жер титирөө',
    shortWeather: 'Аба',
    shortOutages: 'Үзгүлтүк',
    shortTodos: 'Иштер',
    shortEarthquake: 'Титирөө',
    shortAll: 'Баары',
  },
  toolbar: {
    saved: 'Сакталган',
    save: 'Сактоо',
    myLocation: 'Жайгашуум',
    quickSwitch: 'Тез өтүү:',
    notifTime: 'Билдирүү убактысы:',
    refresh: 'Жаңыртуу',
    locatingMsg: 'Жайгашуу аныкталууда...',
    locationErrorMsg: 'Уруксат берилген жок; тизмеден районду тандаңыз.',
    geoUnsupportedMsg: 'Браузер геолокацияны колдобойт.',
    close: 'Жабуу',
    footerLeft: 'KentPanel · Аба ырайы, коммуналдык кызмат, иштер жана сейсмика',
    footerRight: 'Аба & AQI: Open-Meteo · Титирөө: EMSC / USGS',
  },
  weather: {
    title: 'Аба ырайы',
    updated: 'Жаңыртылды',
    live: 'Түз маалымат',
    cached: 'Кэш маалымат',
    feelsLike: 'Сезилиши',
    sunrise: 'Күн чыгуу',
    sunset: 'Күн батуу',
    humidity: 'Нымдуулук',
    wind: 'Шамал',
    pressure: 'Басым',
    nextHours: 'Кийинки сааттар',
    fourDay: '4 күндүк божомол',
    today: 'Бүгүн',
    tomorrow: 'Эртең',
    conditions: {
      sun: 'Ачык',
      'partly-cloudy': 'Аз булуттуу',
      cloud: 'Булуттуу',
      fog: 'Тумандуу',
      rain: 'Жамгырлуу',
      snow: 'Карлуу',
      storm: 'Чагылгандуу нөшөр',
      stormLabel: 'Чагылгандуу нөшөр',
    },
  },
  aqi: {
    title: 'Аба сапаты индекси',
    scale: 'US AQI шкаласы',
    live: 'Түз өлчөө',
    cached: 'Кэш өлчөө',
    zeroGood: '0 Жакшы',
    thresholdWarnPrefix: 'Эскертүү: Белгиленген',
    thresholdWarnSuffix: 'AQI чеги ашты.',
    levels: {
      good: { label: 'Жакшы', advice: 'Аба таза; сыртта сейилдөөгө ылайыктуу.' },
      moderate: { label: 'Орточо', advice: 'Жалпысынан жакшы; сезимтал адамдар узак жүктөмдөн сактанышы керек.' },
      sensitive: { label: 'Сезимтал топтор үчүн зыяндуу', advice: 'Дем алуусу сезимталдар сыртта болуу убактысын кыскартышы керек.' },
      unhealthy: { label: 'Зыяндуу', advice: 'Сыртта катуу кыймыл-аракетти азайтуу зарыл.' },
      very_unhealthy: { label: 'Өтө зыяндуу', advice: 'Терезелерди жаап, сыртта узак жүрбөңүз.' },
      hazardous: { label: 'Коркунучтуу', advice: 'Өтө зарыл болбосо сыртка чыкпаңыз.' },
    },
  },
  outages: {
    title: 'Электр, газ жана суу үзгүлтүктөрү',
    activeWord: 'активдүү',
    plannedWord: 'пландуу',
    recordsWord: 'жазуу',
    searchPlaceholder: 'Аймак же бузулуу издөө...',
    all: 'Баары',
    active: 'Активдүү',
    planned: 'Пландуу',
    electricity: 'Электр',
    gas: 'Жаратылыш газы',
    water: 'Суу',
    statusActive: 'Активдүү үзгүлтүк',
    statusPlanned: 'Пландуу оңдоо',
    statusUser: 'Колдонуучу билдирүүсү',
    estEnd: 'Болжолдуу бүтүү',
    emptyFiltered: 'Тандалган чыпкалар боюнча жазуу табылган жок.',
    emptyRegion: 'аймагында активдүү же пландуу үзгүлтүк жок.',
    clearFilters: 'Чыпканы тазалоо',
    officialChannels: 'Расмий кызматтар:',
  },
  todos: {
    title: 'Тапшырмалар тизмеси',
    completedSuffix: 'аткарылды',
    clearCompleted: 'Бүткөндөрдү өчүрүү',
    placeholder: 'Жаңы тапшырма же өзгөчө даярдык...',
    add: 'Кошуу',
    all: 'Баары',
    active: 'Активдүү',
    done: 'Бүттү',
    emptyAll: 'Азырынча тапшырма кошула элек.',
    emptyFiltered: 'Бул чыпкага ылайык тапшырма жок.',
    addTemplates: 'Өзгөчө даярдык тизмесин кошуу',
  },
  earthquake: {
    title: 'Түз жер титирөө көзөмөлү жана эрте эскертүү',
    streamPrefix: 'Сейсмикалык агым',
    live: 'Түз маалымат',
    cached: 'Кэш маалымат',
    lastCheck: 'Акыркы текшерүү',
    streamConnected: 'Түз сейсмикалык берүү күйүк',
    streamConnecting: 'Туташууда',
    streamStandby: 'Күтүү абалында',
    armBtn: 'Эрте эскертүүнү күйгүзүү',
    armedBtn: 'Эрте эскертүү иштеп жатат',
    eewTestBtn: 'Эрте эскертүү тести',
    alarmTestBtn: 'Сиренаны текшерүү',
    sensitivityLabel: 'Сезгичтик:',
    sensHigh: 'Жогорку',
    sensMedium: 'Орточо',
    sensLow: 'Төмөн',
    all: 'Баары',
    accel: 'Ылдамдануу',
    gyro: 'Гироскоп',
    tilt: 'Эңкейүү',
    eewHeader: 'ЭРТЕ ЭСКЕРТҮҮ',
    simBadge: 'Симуляция тести',
    sWavePrefix: 'S-толкунунун болжолдуу келүүсү:',
    sWaveArrived: 'S-толкуну жеткен болушу мүмкүн — коопсуз жерде болуңуз.',
    dropCoverHold: 'Түш - Жашырын - Карма!',
    silenceAlarm: 'Үндү өчүрүү',
    activeAlarmTitle: 'ЖЕР ТИТИРӨӨ / СИЛКИНҮҮ СИГНАЛЫ КҮЙҮК',
    stopAlert: 'Эскертүүнү токтотуу',
    loadingList: 'Жер титирөө маалыматтары жүктөлүүдө...',
    emptyList: 'Тандалган магнитуда боюнча жазуу жок.',
    depth: 'Тереңдик',
    kmAway: 'борборунан',
    scienceNote: 'Эрте эскертүү титирөө башталгандан кийин тез P-толкуну жана түз сейсмикалык агым аркылуу S-толкуну жеткенге чейин секундалар мурун кабарлайт; күндөр мурун алдын ала айтуу илимий жактан мүмкүн эмес.',
    sevSevere: 'Күчтүү',
    sevModerate: 'Орточо',
    sevLight: 'Жеңил',
    sevLow: 'Алсыз',
    pWaveMsgPrefix: 'Жер титирөө болушу мүмкүн! P-толкуну аныкталды',
    sensorArmedMsg: 'Бардык сенсорлор күйүк: Акселерометр, гироскоп, эңкейүү жана P-толкуну көзөмөлдөнүүдө.',
    sensorNoHwMsg: 'Түз сейсмикалык эрте эскертүү агымы күйүк.',
    sensorDeniedMsg: 'Сенсор уруксаты берилген жок; түз агым жана билдирүү иштеп жатат.',
    simNotifTitle: 'ЖЕР ТИТИРӨӨ БОЛОТ (Тест) · Эрте эскертүү',
    liveNotifPrefix: 'ЖЕР ТИТИРӨӨ БОЛОТ',
    testAlarmReason: 'Сыноо сигналы: Дирилдөө жана катуу сирена текшерүүсү',
  },
  emergency: {
    title: 'Өзгөчө куралдар жана ыкчам номерлер',
    subtitle: 'Бир басуу менен чалуу, куткаруу ышкырыгы жана экран жарыгы',
    whistleStart: 'Ышкырык (3.2 kHz)',
    whistleStop: 'Ышкырыкты токтотуу',
    torchOpen: 'Экран жарыгы',
    torchClose: 'Жарыкты жабуу',
    sosStart: 'SOS жарык',
    sosStop: 'SOS токтотуу',
    torchTitle: 'Толук жарык экран шамы',
    sosTitle: 'SOS режими күйүк',
    torchDesc: 'Караңгыда же электр өчкөндө экран жарыгын колдонуңуз',
    h112: 'Шашылыш жардам',
    h186: 'Электр кызматы',
    h187: 'Газ авариясы',
    h185: 'Суу кызматы',
  },
  settings: {
    title: 'Жөндөөлөр',
    subtitle: 'Тил, тема, күнүмдүк билдирүү убактысы жана эскертүү жөндөөлөрү.',
    resetDefaults: 'Баштапкы абалга кайтаруу',
    langAppearanceTitle: 'Тил, Көрүнүш жана Бирдиктер',
    langAppearanceDesc: 'Тил жана тема бардык бөлүмдөргө дароо колдонулат.',
    languageLabel: 'Колдонмо тили',
    themeMode: 'Тема режими',
    light: 'Ачык',
    dark: 'Караңгы',
    system: 'Тутумдук',
    tempUnit: 'Температура бирдиги',
    tempUnitDesc: 'Аба ырайы божомолунда колдонулат',
    powerSaverTitle: 'Кубат үнөмдөө режими',
    powerActive: 'Азыр күйүк',
    powerStandby: 'Күтүүдө',
    powerAuto: 'Авто',
    powerAlways: 'Ар дайым',
    powerOff: 'Өчүк',
    powerDesc: 'Фондук суроо-талаптарды токтотуп, GPU жүктөмүн жана сенсор жыштыгын азайтат.',
    dailyNotifTitle: 'Күнүмдүк билдирүү убактысы',
    dailyNotifDesc: 'Тандалган убакта аба ырайы, AQI жана үзгүлтүктөр жыйынтыгы жиберилет.',
    on: 'Күйүк',
    off: 'Өчүк',
    notifTimeLabel: 'Билдирүү убактысы',
    browserPermLabel: 'Билдирүү уруксаты:',
    permGranted: 'Уруксат берилди',
    permDenied: 'Бөгөттөлдү',
    permUnsupported: 'Колдоолбойт',
    permDefault: 'Сурала элек',
    grantPerm: 'Уруксат берүү',
    sendTestNotif: 'Үлгү билдирүү жиберүү',
    alertsTitle: 'Жер титирөө жана AQI эскертүүлөрү',
    alertsDesc: 'Сейсмикалык жаңылоо тездигин, сигналды жана AQI чегин коюңуз.',
    aqiThresholdLabel: 'AQI эскертүү чеги',
    quakeIntervalLabel: 'Жер титирөө жаңылоо аралыгы',
    defaultSensLabel: 'Демейки титирөө сезгичтиги',
    defaultMinMagLabel: 'Демейки магнитуда чыпкасы',
    sec15: '15 секунд',
    sec30: '30 секунд',
    sec60: '60 секунд',
    min2: '2 мүнөт',
    allEvents: 'Баары',
    mag3Plus: '3.0 жана жогору',
    mag4Plus: '4.0 жана жогору',
    alarmSoundToggle: 'Жер титирөөдө катуу сирена ойнотуу',
    alarmVibToggle: 'Жер титирөөдө телефонду дирилдетүү',
    clearDataTitle: 'Жергиликтүү жазууларды өчүрүү',
    clearDataDesc: 'Кошулган үзгүлтүктөрдү жана тапшырмаларды өчүрөт.',
    clearDataBtn: 'Жазууларды өчүрүү',
    cancel: 'Жокко чыгаруу',
    confirmDelete: 'Ырастоо жана өчүрүү',
  },
  modals: {
    locationTitle: 'Аймак жана район тандоо',
    locationPlaceholder: 'Шаар же район издөө...',
    locating: 'Аныкталууда',
    selected: 'Тандалган',
    searchingOther: 'Башка райондор изделүүдө...',
    noLocationMatch: 'Туура келген шаар же район табылган жок.',
    reportTitle: 'Үзгүлтүк тууралуу билдирүү',
    utilityType: 'Тармак түрү',
    neighborhoodLabel: 'Кичи район / Көчө',
    neighborhoodPlaceholder: 'Мисалы, Moda, Caferağa',
    reasonLabel: 'Үзгүлтүк түшүндүрмөсү',
    reasonPlaceholder: 'Мисалы, көчөдө жарык өчтү',
    estEndLabel: 'Болжолдуу бүтүү убактысы (Каалоо боюнча)',
    estEndPlaceholder: 'Мисалы, 18:30',
    saveReport: 'Билдирүүнү сактоо',
  },
};

const TK: TranslationPack = {
  nav: { general: 'Umumy', settings: 'Sazlamalar', reportOutage: 'Kesilme habary' },
  tabs: {
    all: 'Ählisi',
    weather: 'Howa',
    outages: 'Kesilmeler',
    todos: 'Işler',
    earthquake: 'Ýer titreme',
    shortWeather: 'Howa',
    shortOutages: 'Kesilme',
    shortTodos: 'Işler',
    shortEarthquake: 'Titreme',
    shortAll: 'Ählisi',
  },
  toolbar: {
    saved: 'Ýatda saklandy',
    save: 'Ýatda sakla',
    myLocation: 'Ýerleşýän ýerim',
    quickSwitch: 'Çalt geçiş:',
    notifTime: 'Duýduryş wagty:',
    refresh: 'Täzele',
    locatingMsg: 'Ýerleşýän ýer gözlenýär...',
    locationErrorMsg: 'Rugsat berilmedi; sanawdan etrap saýlaň.',
    geoUnsupportedMsg: 'Brauzer ýerleşişi goldamaýar.',
    close: 'Ýap',
    footerLeft: 'KentPanel · Howa, kommunal hyzmatlar, işler we seýsmika',
    footerRight: 'Howa & AQI: Open-Meteo · Titreme: EMSC / USGS',
  },
  weather: {
    title: 'Howa Maglumaty',
    updated: 'Täzelendi',
    live: 'Göni maglumat',
    cached: 'Keş maglumaty',
    feelsLike: 'Duýulşy',
    sunrise: 'Gün doguşy',
    sunset: 'Gün ýaşyşy',
    humidity: 'Çyglylyk',
    wind: 'Şemal',
    pressure: 'Basyş',
    nextHours: 'Indiki Sagatlar',
    fourDay: '4 Günlük Çaklama',
    today: 'Şu gün',
    tomorrow: 'Ertir',
    conditions: {
      sun: 'Açyk',
      'partly-cloudy': 'Az Bulutly',
      cloud: 'Bulutly',
      fog: 'Dumanly',
      rain: 'Ýagyşly',
      snow: 'Garly',
      storm: 'Ýyldyrymly Çabga',
      stormLabel: 'Ýyldyrymly Çabga',
    },
  },
  aqi: {
    title: 'Howa Hil Indeksi',
    scale: 'US AQI Şkalasy',
    live: 'Göni ölçeg',
    cached: 'Keş ölçegi',
    zeroGood: '0 Gowy',
    thresholdWarnPrefix: 'Duýduryş: Bellenen',
    thresholdWarnSuffix: 'AQI çäginden geçildi.',
    levels: {
      good: { label: 'Gowy', advice: 'Howa arassa; açyk howada gezelenç üçin amatly.' },
      moderate: { label: 'Orta', advice: 'Kabul ederlikli; duýgur toparlar uzak agramdan saklanmaly.' },
      sensitive: { label: 'Duýgur Toparlar Üçin Zyýanly', advice: 'Dem alyş duýgurlygy bolanlar daşarda galmagy çäklendirmeli.' },
      unhealthy: { label: 'Saglyga Zyýanly', advice: 'Hemmeler daşarda agyr işjeňligi azaltmaly.' },
      very_unhealthy: { label: 'Örän Zyýanly', advice: 'Penjireleri ýapyk saklaň we daşarda uzak galmaň.' },
      hazardous: { label: 'Howply', advice: 'Gyssagly ýagdaýdan başga daşary çykmaň.' },
    },
  },
  outages: {
    title: 'Sebitleýin Elektrik, Gaz we Suw Kesilmeleri',
    activeWord: 'işjeň',
    plannedWord: 'meýilleşdirilen',
    recordsWord: 'ýazgy',
    searchPlaceholder: 'Mähelle ýa-da näsazlyk gözle...',
    all: 'Ählisi',
    active: 'Işjeň',
    planned: 'Meýilleşdirilen',
    electricity: 'Elektrik',
    gas: 'Tebigy gaz',
    water: 'Suw',
    statusActive: 'Işjeň Kesilme',
    statusPlanned: 'Meýilleşdirilen Bejeriş',
    statusUser: 'Ulanyjy Habary',
    estEnd: 'Çak edilýän tamamlanşy',
    emptyFiltered: 'Saýlanan süzgüçlere laýyk kesilme tapylmady.',
    emptyRegion: 'sebitinde işjeň ýa-da meýilleşdirilen kesilme ýok.',
    clearFilters: 'Süzgüçleri Arassala',
    officialChannels: 'Resmi paýlaýyş kanallary:',
  },
  todos: {
    title: 'Edilmeli Işler Sanawy',
    completedSuffix: 'tamamlandy',
    clearCompleted: 'Tamamlananlary Poz',
    placeholder: 'Täze iş ýa-da gyssagly taýýarlyk belligi...',
    add: 'Goş',
    all: 'Ählisi',
    active: 'Işjeň',
    done: 'Tamamlanan',
    emptyAll: 'Entek iş goşulmady.',
    emptyFiltered: 'Bu süzgüçe laýyk iş ýok.',
    addTemplates: 'Gyssagly Taýýarlyk Sanawyny Goş',
  },
  earthquake: {
    title: 'Göni Ýer Titreme Yzarlama we Irki Duýduryş',
    streamPrefix: 'Seýsmik Akym',
    live: 'Göni maglumat',
    cached: 'Keş maglumaty',
    lastCheck: 'Soňky barlag',
    streamConnected: 'Göni Seýsmik Ýaýlym Açyk',
    streamConnecting: 'Baglanýar',
    streamStandby: 'Garaşylýar',
    armBtn: 'Irki Duýduryşy Aç',
    armedBtn: 'Irki Duýduryş Işjeň',
    eewTestBtn: 'Irki Duýduryş Synagy',
    alarmTestBtn: 'Duýduryşy Syna',
    sensitivityLabel: 'Titreme Duýgurlygy:',
    sensHigh: 'Ýokary',
    sensMedium: 'Orta',
    sensLow: 'Pes',
    all: 'Ählisi',
    accel: 'Tizlik',
    gyro: 'Giroskop',
    tilt: 'Egilme',
    eewHeader: 'IRKI DUÝDURYŞ',
    simBadge: 'Simulýasiýa Synagy',
    sWavePrefix: 'S-tolkunyň çak edilýän gelşi:',
    sWaveArrived: 'S-tolkun sebitiňize ýeten bolmagy mümkin — howpsuz ýerde galyň.',
    dropCoverHold: 'Çök - Ýapyn - Tut!',
    silenceAlarm: 'Sesi Öçür',
    activeAlarmTitle: 'ÝER TİTREME / SİRKİNME DUÝDURYŞY İŞJEŇ',
    stopAlert: 'Duýduryşy Duruz',
    loadingList: 'Ýer titreme maglumatlary ýüklenýär...',
    emptyList: 'Saýlanan ululyk boýunça ýazgy ýok.',
    depth: 'Çuňluk',
    kmAway: 'merkezinden',
    scienceNote: 'Irki duýduryş ýer titremesi başlandan soň çalt P-tolkuny we göni seýsmik akym arkaly S-tolkun ýetmezden sekuntlar öň habar berýär; günler öňünden çaklamak ylmy taýdan mümkin däl.',
    sevSevere: 'Güýçli',
    sevModerate: 'Orta',
    sevLight: 'Ýeňil',
    sevLow: 'Pes',
    pWaveMsgPrefix: 'Ýer titremesi bolup biler! P-tolkunyň ilkinji sarsgyny tapyldy',
    sensorArmedMsg: 'Ähli datçikler işjeň: Akselerometr, giroskop, egilme we P-tolkun yzarlanýar.',
    sensorNoHwMsg: 'Göni seýsmik irki duýduryş akymy açyk.',
    sensorDeniedMsg: 'Hereket datçigine rugsat berilmedi; göni akym we duýduryş işjeň.',
    simNotifTitle: 'ÝER TİTREME BOLAR (Synag) · Irki Duýduryş',
    liveNotifPrefix: 'ÝER TİTREME BOLAR',
    testAlarmReason: 'Synag duýduryşy: Titreme we ýokary sesli duýduryş barlagy',
  },
  emergency: {
    title: 'Gyssagly Gurallar we Tiz Kömek Belgileri',
    subtitle: 'Bir basmada jaň, halas ediş şuwlasy we ekran çyrasy',
    whistleStart: 'Şuwla (3.2 kHz)',
    whistleStop: 'Şuwlany Duruz',
    torchOpen: 'Ekran Çyrasy',
    torchClose: 'Çyrany Ýap',
    sosStart: 'SOS Ýagty',
    sosStop: 'SOS Duruz',
    torchTitle: 'Doly Ýagtylyk Ekran Çyrasy',
    sosTitle: 'SOS Rejimi Işjeň',
    torchDesc: 'Garaňkyda ýa-da tok kesilende ekran yşygyny ulanyň',
    h112: 'Gyssagly Kömek',
    h186: 'Elektrik Näsazlyk',
    h187: 'Gaz Gyssagly',
    h185: 'Suw Näsazlyk',
  },
  settings: {
    title: 'Sazlamalar',
    subtitle: 'Dil, görnüş, gündelik duýduryş wagty we duýduryş saýlawlaryny dolandyryň.',
    resetDefaults: 'Başlangyç Ýagdaýa Gaýt',
    langAppearanceTitle: 'Dil, Görnüş we Birlikler',
    langAppearanceDesc: 'Dil we tema saýlawy ähli bölümlere şol bada ulanylýar.',
    languageLabel: 'Programma Dili',
    themeMode: 'Tema Rejimi',
    light: 'Ýagty',
    dark: 'Garaňky',
    system: 'Ulgam',
    tempUnit: 'Temperatura Birligi',
    tempUnitDesc: 'Howa maglumatlarynda ulanylýar',
    powerSaverTitle: 'Batareýa Tygşytlaýyş Rejimi',
    powerActive: 'Häzir işjeň',
    powerStandby: 'Garaşýar',
    powerAuto: 'Awto',
    powerAlways: 'Hemişe',
    powerOff: 'Öçük',
    powerDesc: 'Arka plan soraglaryny duruzýar, GPU täsirlerini ýapýar we datçikleri optimallaşdyrýar.',
    dailyNotifTitle: 'Gündelik Duýduryş Wagty',
    dailyNotifDesc: 'Saýlanan wagtda howa, AQI we kesilme jemlemesi iberilýär.',
    on: 'Açyk',
    off: 'Öçük',
    notifTimeLabel: 'Duýduryş Wagty',
    browserPermLabel: 'Duýduryş rugsady:',
    permGranted: 'Rugsat berildi',
    permDenied: 'Böwetlendi',
    permUnsupported: 'Goldanylmaýar',
    permDefault: 'Entek soralmady',
    grantPerm: 'Rugsat Ber',
    sendTestNotif: 'Nusga Duýduryş Iber',
    alertsTitle: 'Ýer Titreme we Howa Hili Duýduryşlary',
    alertsDesc: 'Seýsmik täzeleniş ýygylygyny, sesi we AQI çägini belläň.',
    aqiThresholdLabel: 'AQI Duýduryş Çägi',
    quakeIntervalLabel: 'Ýer Titreme Täzeleniş Ýygylygy',
    defaultSensLabel: 'Adaty Titreme Duýgurlygy',
    defaultMinMagLabel: 'Adaty Ululyk Süzgüji',
    sec15: '15 sekunt',
    sec30: '30 sekunt',
    sec60: '60 sekunt',
    min2: '2 minut',
    allEvents: 'Ählisi',
    mag3Plus: '3.0 we ýokary',
    mag4Plus: '4.0 we ýokary',
    alarmSoundToggle: 'Ýer titreme duýduryşynda ýokary sesli jaň çal',
    alarmVibToggle: 'Ýer titreme duýduryşynda telefony titret',
    clearDataTitle: 'Ýerli Ýazgylary Arassala',
    clearDataDesc: 'Goşulan kesilme habarlaryny we işleri pozýar.',
    clearDataBtn: 'Ýazgylary Poz',
    cancel: 'Ýatyr',
    confirmDelete: 'Tassykla we Poz',
  },
  modals: {
    locationTitle: 'Sebit we Etrap Saýlamak',
    locationPlaceholder: 'Şäher ýa-da etrap gözle...',
    locating: 'Gözlenýär',
    selected: 'Saýlandy',
    searchingOther: 'Beýleki etraplar gözlenýär...',
    noLocationMatch: 'Laýyk gelýän şäher ýa-da etrap tapylmady.',
    reportTitle: 'Sebitleýin Kesilme Habar Ber',
    utilityType: 'Ulgam Görnüşi',
    neighborhoodLabel: 'Mähelle / Köçe',
    neighborhoodPlaceholder: 'Mys. Moda, Caferağa',
    reasonLabel: 'Kesilme Düşündirişi',
    reasonPlaceholder: 'Mys. Köçede elektrik öçdi',
    estEndLabel: 'Çak edilýän Tamamlanýan Wagty (Islege görä)',
    estEndPlaceholder: 'Mys. 18:30',
    saveReport: 'Habary Ýatda Sakla',
  },
};

const PACKS: Record<AppLanguage, TranslationPack> = {
  tr: TR,
  en: EN,
  az: AZ,
  kk: KK,
  uz: UZ,
  ky: KY,
  tk: TK,
};

export function getTranslations(lang: AppLanguage): TranslationPack {
  return PACKS[lang] ?? TR;
}

export function getLocaleCode(lang: AppLanguage): string {
  return LANGUAGE_OPTIONS.find((o) => o.code === lang)?.localeCode ?? 'tr-TR';
}

export function translateOutageUtility(
  utility: UtilityType,
  t: TranslationPack
): string {
  switch (utility) {
    case 'electricity':
      return t.outages.electricity;
    case 'gas':
      return t.outages.gas;
    case 'water':
      return t.outages.water;
  }
}

export function translateOutageStatus(
  status: OutageStatus,
  t: TranslationPack
): string {
  switch (status) {
    case 'active':
      return t.outages.statusActive;
    case 'planned':
      return t.outages.statusPlanned;
    case 'user_reported':
      return t.outages.statusUser;
  }
}

export function translateMagnitudeSeverity(
  mag: number,
  t: TranslationPack
): string {
  if (mag >= 5.0) return t.earthquake.sevSevere;
  if (mag >= 4.0) return t.earthquake.sevModerate;
  if (mag >= 3.0) return t.earthquake.sevLight;
  return t.earthquake.sevLow;
}
