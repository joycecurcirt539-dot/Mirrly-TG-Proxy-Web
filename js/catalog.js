export const OWNER = "joycecurcirt539-dot";
export const KEYSTORE_SHA256 = "00:32:69:CB:70:12:DF:37:61:E7:D3:92:79:5C:C3:55:02:43:39:A4:B2:1B:3F:B5:75:A4:C9:2B:CC:DD:25:16";

let cachedRootUrl = null;
export function getAppRoot() {
  if (cachedRootUrl) return cachedRootUrl;
  const base = document.body?.dataset?.base || ".";
  cachedRootUrl = new URL(base.endsWith("/") ? base : `${base}/`, window.location.href).href;
  return cachedRootUrl;
}

export function resolveAsset(relPath) {
  return new URL(relPath.replace(/^\.?\//, ""), getAppRoot()).href;
}

export function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return "0 МБ";
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} КБ`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} МБ`;
}

export const PROJECTS = [
  {
    slug: "mirrly-tg-proxy",
    repo: "Mirrly-TG-Proxy",
    name: "Mirrly TG Proxy",
    shortName: "TG Proxy",
    pickerLabel: "Telegram без VPN",
    group: "apps",
    platform: "Android 8.0+",
    category: "Прокси для Telegram",
    license: "GPLv3",
    tagline: "Локальный прокси для Telegram без системного VPN",
    cardDesc: "Локальный шлюз MTProto и SOCKS5 на телефоне без системного VPN, плюс режим WARP MASQUE и генератор AmneziaWG.",
    summary: "Поднимает локальный шлюз MTProto FakeTLS и SOCKS5 прямо на телефоне. Пропускает только трафик Telegram, не мешает банковским приложениям и включает отдельный режим WARP MASQUE VPN с генератором AmneziaWG.",
    seoDescription: "Mirrly TG Proxy для Android: MTProto FakeTLS и SOCKS5 на базе Rust-ядра mirrlyengine без системного VPN, WARP MASQUE VPN и AmneziaWG.",
    pagePath: "projects/mirrly-tg-proxy.html",
    repoUrl: "https://github.com/joycecurcirt539-dot/Mirrly-TG-Proxy",
    releasesUrl: "https://github.com/joycecurcirt539-dot/Mirrly-TG-Proxy/releases",
    logo: "assets/media/tg-proxy/logo.png",
    socialImage: "assets/media/tg-proxy/social.png",
    previewImage: "assets/media/tg-proxy/social.png",
    previewKind: "banner",
    keystoreSha256: KEYSTORE_SHA256,
    features: [
      { icon: "shield", title: "Не мешает обычным приложениям", desc: "Стандартный режим проксирует только Telegram через 127.0.0.1. Российские банки, карты и сайты продолжают работать напрямую." },
      { icon: "globe", title: "WARP MASQUE и AmneziaWG", desc: "Отдельный системный туннель с выбором нужных приложений, обходом локальных сетей и экспортом готовых конфигов." },
      { icon: "zap", title: "Автопилот маршрутов", desc: "Ядро mirrlyengine автоматически тестирует дата-центры, подбирает DoH и очищает зависшие соединения." },
      { icon: "activity", title: "Графики, логи и сон", desc: "Наглядная скорость по каналам, журнал подключений и режим экономии заряда при выключенном экране." }
    ],
    specs: [
      { k: "Протоколы", v: "MTProto FakeTLS, SOCKS5" },
      { k: "VPN-туннель", v: "WARP MASQUE, WireGuard / AWG" },
      { k: "Ядро", v: "mirrlyengine (Rust Tokio, rustls)" },
      { k: "Интерфейс", v: "Jetpack Compose, RU / EN / FA" },
      { k: "Сборки APK", v: "5 ABI (16 KiB ELF)" }
    ],
    screenshots: [
      { src: "assets/media/tg-proxy/home.jpg", caption: "Главный экран MTProto", kind: "portrait" },
      { src: "assets/media/tg-proxy/socks5_home.jpg", caption: "Режим SOCKS5", kind: "portrait" },
      { src: "assets/media/tg-proxy/workers_manager.jpg", caption: "Менеджер воркеров", kind: "portrait" },
      { src: "assets/media/tg-proxy/traffic_analytics.jpg", caption: "Аналитика скорости", kind: "portrait" },
      { src: "assets/media/tg-proxy/network_quality.jpg", caption: "Проверка качества сети", kind: "portrait" }
    ]
  },
  {
    slug: "mirrlygram",
    repo: "MirrlyGram",
    name: "MirrlyGram",
    shortName: "MirrlyGram",
    pickerLabel: "Клиент Telegram с прокси внутри",
    group: "apps",
    platform: "Android 6.0+",
    category: "Клиент Telegram",
    license: "GPLv3",
    tagline: "Готовый клиент Telegram со встроенным прокси-ядром",
    cardDesc: "Открытый Android-клиент на базе Telegram v13.2.2 с прокси внутри APK, историей правок сообщений, заметками и Яндекс Картами.",
    summary: "Открытый клиент на базе Telegram v13.2.2, где сетевое ядро mirrlyengine работает прямо внутри приложения. Ничего не нужно настраивать отдельно, а также есть локальная история правок сообщений, заметки и Яндекс Карты.",
    seoDescription: "MirrlyGram для Android: клиент Telegram v13.2.2 со встроенным ядром mirrlyengine, локальной историей правок, заметками и Яндекс Картами.",
    pagePath: "projects/mirrlygram.html",
    repoUrl: "https://github.com/joycecurcirt539-dot/MirrlyGram",
    releasesUrl: "https://github.com/joycecurcirt539-dot/MirrlyGram/releases",
    logo: "assets/media/mirrlygram/logo.png",
    socialImage: "assets/media/mirrlygram/social.png",
    previewImage: "assets/media/mirrlygram/social.png",
    previewKind: "banner",
    keystoreSha256: KEYSTORE_SHA256,
    features: [
      { icon: "zap", title: "Работает сразу после установки", desc: "Нативная библиотека libmirrlyengine.so встроена в APK через JNI и запускается автоматически без сторонних программ." },
      { icon: "layers", title: "История изменений сообщений", desc: "Сохраняет предыдущие версии отредактированных сообщений локально на вашем устройстве." },
      { icon: "map", title: "Яндекс Карты из коробки", desc: "Удобный выбор и просмотр геопозиций через Yandex MapKit с подробными адресами." },
      { icon: "shield", title: "Привычный интерфейс Telegram", desc: "Нативные диалоги, шторки и динамические темы TMessagesProj на русском, английском и персидском языках." }
    ],
    specs: [
      { k: "База клиента", v: "Telegram Android v13.2.2" },
      { k: "Прокси-мост", v: "MirrlyEngineController (65 JNI)" },
      { k: "Транспорты", v: "SOCKS5, FakeTLS, H2 Workers" },
      { k: "Карты", v: "Yandex MapKit Lite" },
      { k: "Сборки APK", v: "universal, arm64-v8a, v7a" }
    ],
    screenshots: [
      { src: "assets/media/mirrlygram/social.png", caption: "Архитектура встроенного клиента MirrlyGram", kind: "banner" },
      { src: "assets/media/engine/social.png", caption: "Внутреннее сетевое ядро mirrlyengine", kind: "banner" }
    ]
  },
  {
    slug: "zapret-mirrly-gui",
    repo: "zapret-mirrly-gui",
    name: "Zapret Mirrly GUI",
    shortName: "Zapret GUI",
    pickerLabel: "YouTube и Discord на ПК",
    group: "apps",
    platform: "Windows 10 / 11",
    category: "Утилита для Windows",
    license: "MIT",
    tagline: "WinUI 3 оболочка для zapret2 (Flowseal v2.0.0) и Mirrlyengine V6",
    cardDesc: "WinUI 3 интерфейс для zapret2 (winws2.exe, Flowseal v2.0.0) и прокси-движка Mirrlyengine V6: установщик, горячие клавиши и монохромный трей.",
    summary: "WinUI 3 интерфейс для локального обхода DPI на базе zapret2 (winws2.exe, стратегии Flowseal v2.0.0) и встроенного Rust-движка Telegram-прокси Mirrlyengine V6. Поставляется в виде установщика и Portable EXE, поддерживает глобальные горячие клавиши, HUD-мониторинг и монохромный трей с автоподстройкой под тему Windows.",
    seoDescription: "Zapret Mirrly GUI для Windows 10/11 x64: интерфейс для zapret2 (Flowseal v2.0.0) и Mirrlyengine V6, Setup + Portable, горячие клавиши и монохромный трей.",
    pagePath: "projects/zapret-mirrly-gui.html",
    repoUrl: "https://github.com/joycecurcirt539-dot/zapret-mirrly-gui",
    releasesUrl: "https://github.com/joycecurcirt539-dot/zapret-mirrly-gui/releases",
    logo: "assets/media/zapret/logo.png",
    socialImage: "assets/media/zapret/social.png",
    previewImage: "assets/media/zapret/release_v2_collage.png",
    previewKind: "screen",
    keystoreSha256: null,
    features: [
      { icon: "zap", title: "Ядро zapret2 и служба в 1 клик", desc: "Управляет winws2.exe, Lua-стратегиями Flowseal v2.0.0 и службой Windows из главного окна или виджета в трее." },
      { icon: "globe", title: "Прокси-движок Mirrlyengine V6", desc: "Встроенный MTProto FakeTLS и SOCKS5 на Rust с Auto-Pilot, DoH, HUD-оверлеем статуса и раздачей по локальной сети." },
      { icon: "sliders", title: "Горячие клавиши и темы", desc: "Настраиваемые сочетания клавиш, светлая, тёмная и AMOLED-темы, а также монохромные иконки трея по теме панели задач." },
      { icon: "activity", title: "16 проверок Flowseal и установщик", desc: "Встроенная диагностика WinDivert, BFE и TCP Timestamps, плюс фирменный установщик Setup EXE и Portable-сборка." }
    ],
    specs: [
      { k: "Платформа", v: "Windows 10 (1809+) / 11 x64" },
      { k: "DPI-движок", v: "zapret2 (winws2.exe, Flowseal v2.0.0)" },
      { k: "Прокси-ядро", v: "Mirrlyengine V6 (Rust / Tokio)" },
      { k: "Поставка", v: "Setup EXE + Portable EXE" },
      { k: "Лицензия", v: "MIT" }
    ],
    screenshots: [
      { src: "assets/media/zapret/release_v2_collage.png", caption: "Обзор интерфейса Zapret Mirrly GUI v2", kind: "landscape" },
      { src: "assets/media/zapret/dashboard.png", caption: "Главная панель управления DPI", kind: "landscape" },
      { src: "assets/media/zapret/tg_ws_proxy.png", caption: "Встроенный прокси Mirrlyengine V6", kind: "landscape" },
      { src: "assets/media/zapret/diagnostics.png", caption: "Модуль диагностики служб и списков", kind: "landscape" },
      { src: "assets/media/zapret/settings.png", caption: "Настройки тем, горячих клавиш и трея", kind: "landscape" }
    ]
  },
  {
    slug: "mirrly",
    repo: "Mirrly",
    name: "Mirrly",
    shortName: "Mirrly",
    pickerLabel: "Экран Android на ПК",
    group: "apps",
    platform: "Windows 10 / 11 x64",
    category: "Управление телефоном",
    license: "GPLv3",
    tagline: "Экран Android на компьютере по USB и Wi-Fi",
    cardDesc: "WinUI 3 клиент поверх Mirrly.Native (scrcpy 5.1 + SDL3 + D3D11/WASAPI): QR Wi-Fi, горячие клавиши, монохромный трей, Setup и Portable.",
    summary: "Приложение на базе WinUI 3 и нативного C-движка Mirrly.Native.dll (scrcpy 5.1 + SDL3 + D3D11 + WASAPI) для вывода экрана и звука Android на ПК. Включает новый маскот в интерфейсе и QR-кодах, глобальные горячие клавиши, акриловый трей без полосы с монохромными иконками под тему Windows и графический установщик.",
    seoDescription: "Mirrly v5.1.0 для Windows: экран Android по USB и Wi-Fi QR поверх scrcpy 5.1 и Mirrly.Native, горячие клавиши, монохромный трей, Setup EXE и Portable ZIP.",
    pagePath: "projects/mirrly.html",
    repoUrl: "https://github.com/joycecurcirt539-dot/Mirrly",
    releasesUrl: "https://github.com/joycecurcirt539-dot/Mirrly/releases",
    logo: "assets/media/mirrly/logo.png",
    socialImage: "assets/media/mirrly/social.png",
    previewImage: "assets/media/mirrly/release_v5_1_collage.png",
    previewKind: "screen",
    logoDarkBg: false,
    keystoreSha256: null,
    features: [
      { icon: "smartphone", title: "Подключение по QR-коду и USB", desc: "Стилизованный QR-код с новым маскотом для Android 11+, поиск по mDNS и быстрые профили до 120 FPS." },
      { icon: "sliders", title: "Горячие клавиши и предпросмотр", desc: "Переопределяемые глобальные хоткеи для окна, трансляции, снимка и гашения экрана телефона без всплывающих тостов." },
      { icon: "layers", title: "Установщик Windows и Portable", desc: "Графический установщик Mirrly-Setup с проверкой VC++ x64 и портативный ZIP со встроенными ADB и scrcpy 5.1." },
      { icon: "activity", title: "Акриловый и монохромный трей", desc: "Компактный виджет по ЛКМ/ПКМ и четыре стиля иконки трея с автоподстройкой под светлую и тёмную панель задач." }
    ],
    specs: [
      { k: "Платформа ПК", v: "Windows 10 (1809+) / 11 x64" },
      { k: "Смартфон", v: "Android 11+ (QR Wi-Fi), от 5.0 (USB)" },
      { k: "Ядро потока", v: "Mirrly.Native.dll (scrcpy 5.1 + SDL3 + D3D11)" },
      { k: "Поставка", v: "Setup EXE + Portable ZIP" },
      { k: "Лицензия", v: "GPLv3" }
    ],
    screenshots: [
      { src: "assets/media/mirrly/release_v5_1_collage.png", caption: "Обзор обновления Mirrly v5.1.0", kind: "landscape" },
      { src: "assets/media/mirrly/hub-overview.jpg", caption: "Рабочий хаб и профили запуска", kind: "landscape" },
      { src: "assets/media/mirrly/wifi-hub.jpg", caption: "Wi-Fi Хаб и QR-сопряжение", kind: "landscape" },
      { src: "assets/media/mirrly/settings.jpg", caption: "Настройки окна, горячих клавиш и трея", kind: "landscape" },
      { src: "assets/media/mirrly/setup.jpg", caption: "Фирменный установщик Mirrly.Setup", kind: "landscape" },
      { src: "assets/media/mirrly/diagnostics.jpg", caption: "Диагностика видео и звука", kind: "landscape" }
    ]
  },
  {
    slug: "mirrlyengine",
    repo: "mirrlyengine",
    name: "mirrlyengine",
    shortName: "Engine",
    pickerLabel: "Сетевое ядро на Rust",
    group: "dev",
    platform: "Android, Windows, Linux, macOS, iOS",
    category: "Для разработчиков",
    license: "GPLv3",
    tagline: "Кроссплатформенное прокси-ядро на Rust",
    cardDesc: "Общее сетевое ядро на Rust (Tokio, rustls, ring, h2) для 5 ОС: 101 C-FFI и 65 JNI функций, выравнивание ELF 16 KiB и 225 тестов.",
    summary: "Единая каноническая библиотека для всех клиентов экосистемы. Реализует SOCKS5, MTProto FakeTLS, HTTP/2 мультиплексирование и детерминированный AutoPilot на базе Tokio, rustls, ring и h2.",
    seoDescription: "mirrlyengine: кроссплатформенное прокси-ядро на Rust (Tokio, rustls, ring, h2) для Android, Windows, Linux, macOS и iOS. 101 C-FFI + 65 JNI.",
    pagePath: "projects/mirrlyengine.html",
    repoUrl: "https://github.com/joycecurcirt539-dot/mirrlyengine",
    releasesUrl: "https://github.com/joycecurcirt539-dot/mirrlyengine/releases",
    logo: "assets/media/engine/logo.png",
    socialImage: "assets/media/engine/social.png",
    previewImage: "assets/media/engine/social.png",
    previewKind: "banner",
    keystoreSha256: null,
    features: [
      { icon: "cpu", title: "Единый источник истины", desc: "Мобильные клиенты используют предсобранные .so библиотеки, а десктоп-версии линкуются напрямую к Cargo rlib." },
      { icon: "layers", title: "Чистый Rust без OpenSSL", desc: "Вся криптография работает на rustls и ring поверх Tokio, с HTTP/2 мультиплексированием и TLS-фрагментацией." },
      { icon: "zap", title: "101 C-FFI и 65 Android JNI", desc: "Готовый заголовок include/mirrlyengine.h для C/C++/C#/Swift и контракты MirrlyEngineController с protect(fd)." },
      { icon: "shield", title: "Выравнивание ELF 16 KiB", desc: "Все 64-битные библиотеки Android собраны под требования Android 15+ (LOAD alignment 0x4000) и покрыты 225 тестами." }
    ],
    specs: [
      { k: "C-FFI API", v: "include/mirrlyengine.h (101 экспорт)" },
      { k: "Android JNI", v: "MirrlyEngineController (65 методов)" },
      { k: "Платформы", v: "Android, Win, Linux, macOS, iOS" },
      { k: "TLS-стек", v: "rustls + ring + h2 (без OpenSSL)" },
      { k: "Автотесты", v: "225 (151 unit + 74 integration)" }
    ],
    cliSnippet: "cargo test --locked --all-features\ncl /nologo /TC /Zs /WX /I . include\\mirrlyengine.h",
    screenshots: [
      { src: "assets/media/engine/social.png", caption: "Схема C-FFI, JNI и транспортов mirrlyengine", kind: "banner" },
      { src: "assets/media/brand/banner_profile.png", caption: "Связи mirrlyengine с приложениями экосистемы", kind: "banner" }
    ]
  },
  {
    slug: "mirrlybench",
    repo: "MirrlyBench",
    name: "MirrlyBench",
    shortName: "Bench",
    pickerLabel: "Бенчмарк прокси-движков",
    group: "dev",
    platform: "Android arm64 + Windows CLI",
    category: "Для разработчиков",
    license: "GPLv3",
    tagline: "Изолированный замер скорости, задержек и батареи",
    cardDesc: "Бенчмарк прокси для Android и Windows CLI: изоляция дочерних PID, p50/p95/p99, замеры CPU, RSS, нагрева и HTML-отчёт.",
    summary: "Стенд для честного сравнения прокси-движков на телефоне и ПК. Запускает каждую библиотеку или бинарник в отдельном процессе ОС, замеряет p50/p95/p99, RAM, CPU и нагрев с готовым HTML-отчётом.",
    seoDescription: "MirrlyBench: изолированный бенчмарк прокси для Android (arm64-v8a) и ПК CLI: скорость, задержки p50/p99, CPU/RAM, батарея, A/B дуэли и OFAT Lab.",
    pagePath: "projects/mirrlybench.html",
    repoUrl: "https://github.com/joycecurcirt539-dot/MirrlyBench",
    releasesUrl: "https://github.com/joycecurcirt539-dot/MirrlyBench/releases",
    logo: "assets/media/bench/logo.png",
    socialImage: "assets/media/bench/social.png",
    previewImage: "assets/media/bench/social.png",
    previewKind: "banner",
    keystoreSha256: null,
    features: [
      { icon: "shield", title: "Полная изоляция процессов (PID)", desc: "Каждый тестируемый движок (.so/.dll, tg-ws-proxy, mtg, telemt) запускается отдельным дочерним процессом ОС." },
      { icon: "activity", title: "Реальные сценарии Telegram", desc: "Одновременно тестирует RPC, медиа-скачивание, burst-пакеты, idle-соединения и холодный старт." },
      { icon: "smartphone", title: "Профилирование батареи на Android", desc: "Фиксирует ток разряда и температуру с обязательной паузой остывания между дуэлями." },
      { icon: "cpu", title: "ПК CLI и интерактивный отчёт", desc: "Умеет проводить дуэли из командной строки и перебор параметров OFAT с выгрузкой в HTML Viewer." }
    ],
    specs: [
      { k: "Android APK", v: "arm64-v8a со встроенными целями" },
      { k: "ПК CLI", v: "mirrlybench.exe (Windows x86_64)" },
      { k: "Сеть", v: "Throughput, jitter, p50 / p95 / p99" },
      { k: "Ресурсы ОС", v: "GetProcessTimes /proc, RSS, мА" },
      { k: "Цели", v: "mirrly-so, tg-ws-proxy, mtg, telemt" }
    ],
    cliSnippet: "mirrlybench.exe duel --bin-a ./a.dll --bin-b ./b.dll --duration 60",
    screenshots: [
      { src: "assets/media/bench/social.png", caption: "PID-изоляция, 6-осевой радар и OFAT Lab", kind: "banner" },
      { src: "assets/media/brand/banner_profile.png", caption: "Роль MirrlyBench в тестировании экосистемы MirrlyDev", kind: "banner" }
    ]
  }
];

export const STATIC_RELEASES = {
  "mirrly-tg-proxy": {
    tag: "v2.1.4",
    publishedAt: "2026-12-10",
    htmlUrl: "https://github.com/joycecurcirt539-dot/Mirrly-TG-Proxy/releases/tag/v2.1.4",
    primaryAsset: "MTGP-2.1.4+34-universal.apk",
    assets: [
      {
        name: "MTGP-2.1.4+34-universal.apk",
        note: "Универсальный APK (подойдёт для любого Android)",
        size: 68247912,
        url: "https://github.com/joycecurcirt539-dot/Mirrly-TG-Proxy/releases/download/v2.1.4/MTGP-2.1.4%2B34-universal.apk",
        sha256: "3A7D1AA64563B0FD2E59DD443CA44E03FB9EDFDFFA0B492573FD6E493400DE3E"
      },
      {
        name: "MTGP-2.1.4+34-arm64-v8a.apk",
        note: "Для большинства современных смартфонов (меньше размер)",
        size: 29485324,
        url: "https://github.com/joycecurcirt539-dot/Mirrly-TG-Proxy/releases/download/v2.1.4/MTGP-2.1.4%2B34-arm64-v8a.apk",
        sha256: "53E33031A870284BDAB672F462B0DDAA96EFAD817898A5486E76C1A64DF660DA"
      },
      {
        name: "MTGP-2.1.4+34-armeabi-v7a.apk",
        note: "Для старых 32-битных смартфонов",
        size: 24922536,
        url: "https://github.com/joycecurcirt539-dot/Mirrly-TG-Proxy/releases/download/v2.1.4/MTGP-2.1.4%2B34-armeabi-v7a.apk",
        sha256: "770A4F2527F1D9E339E53D3421A0B202AB064FB5C5B6209345068421043F2404"
      },
      {
        name: "MTGP-2.1.4+34-x86_64.apk",
        note: "Для 64-битных эмуляторов ПК",
        size: 31151613,
        url: "https://github.com/joycecurcirt539-dot/Mirrly-TG-Proxy/releases/download/v2.1.4/MTGP-2.1.4%2B34-x86_64.apk",
        sha256: "7F559DFEE7A3B04BA1BAEEE554F62E60FAC08FF41BB9CE494C40565DAD16E449"
      },
      {
        name: "MTGP-2.1.4+34-x86.apk",
        note: "Для 32-битных эмуляторов x86",
        size: 31168936,
        url: "https://github.com/joycecurcirt539-dot/Mirrly-TG-Proxy/releases/download/v2.1.4/MTGP-2.1.4%2B34-x86.apk",
        sha256: "FBDB55CB28FAB5F043782092D0E5EEC8DBE0C20407842F17551B7B6CF61100EF"
      }
    ]
  },
  "mirrlygram": {
    tag: "v13.2.2",
    publishedAt: "2026-11-20",
    htmlUrl: "https://github.com/joycecurcirt539-dot/MirrlyGram/releases/tag/v13.2.2",
    primaryAsset: "MirrlyGram-13.2.2-arm64-v8a-release.apk",
    assets: [
      {
        name: "MirrlyGram-13.2.2-arm64-v8a-release.apk",
        note: "Оптимально для современных 64-битных смартфонов",
        size: 55230206,
        url: "https://github.com/joycecurcirt539-dot/MirrlyGram/releases/download/v13.2.2/MirrlyGram-13.2.2-arm64-v8a-release.apk",
        sha256: "90C73810925CAAF1FBEF5BA3B540CAA46366922B79D4470529C78FD9C07EAB3F"
      },
      {
        name: "MirrlyGram-13.2.2-universal-release.apk",
        note: "Универсальный ARM APK (arm64-v8a + armeabi-v7a)",
        size: 76729575,
        url: "https://github.com/joycecurcirt539-dot/MirrlyGram/releases/download/v13.2.2/MirrlyGram-13.2.2-universal-release.apk",
        sha256: "324E4539B878DD76A13BC5923152EC80AC006EDA9C4214D7CD057DFECEBE6B16"
      },
      {
        name: "MirrlyGram-13.2.2-armeabi-v7a-release.apk",
        note: "Для 32-битных устройств на Android 6.0+",
        size: 51530261,
        url: "https://github.com/joycecurcirt539-dot/MirrlyGram/releases/download/v13.2.2/MirrlyGram-13.2.2-armeabi-v7a-release.apk",
        sha256: "78D55EE27B29808549F0388E900AFACE121FC14FA764FC8D9EA79C57A285E82C"
      }
    ]
  },
  "zapret-mirrly-gui": {
    tag: "v2.1.1",
    publishedAt: "2026-12-17",
    htmlUrl: "https://github.com/joycecurcirt539-dot/zapret-mirrly-gui/releases/tag/v2.1.1",
    primaryAsset: "ZapretMirrlyGUI-Setup.exe",
    assets: [
      {
        name: "ZapretMirrlyGUI-Setup.exe",
        note: "Установщик для Windows 10 (1809+) / 11 x64 (рекомендуется)",
        size: 108570624,
        url: "https://github.com/joycecurcirt539-dot/zapret-mirrly-gui/releases/download/v2.1.1/ZapretMirrlyGUI-Setup.exe",
        sha256: "DDC930CDEB9B893A10228015994195AA1F7D4988708012C26595DFDE8E978639"
      },
      {
        name: "ZapretMirrlyGUI-Portable.exe",
        note: "Автономный Single-File EXE без установки",
        size: 271266666,
        url: "https://github.com/joycecurcirt539-dot/zapret-mirrly-gui/releases/download/v2.1.1/ZapretMirrlyGUI-Portable.exe",
        sha256: "F82A4D288E48F7737041B5BC0E6C075A518B4A78C30740F4339BFB9FA8828399"
      }
    ]
  },
  "mirrly": {
    tag: "v5.1.0",
    publishedAt: "2026-12-17",
    htmlUrl: "https://github.com/joycecurcirt539-dot/Mirrly/releases/tag/v5.1.0",
    primaryAsset: "Mirrly-Setup-win-x64.exe",
    assets: [
      {
        name: "Mirrly-Setup-win-x64.exe",
        note: "Установщик Windows 10/11 x64 с проверкой VC++ x64",
        size: 163424768,
        url: "https://github.com/joycecurcirt539-dot/Mirrly/releases/download/v5.1.0/Mirrly-Setup-win-x64.exe",
        sha256: "273BAD249885783C1414B8C3E096DBE6BB9D2EBA269CF1B40FA28856CBADA1AF"
      },
      {
        name: "Mirrly-Portable-win-x64.zip",
        note: "Портативная сборка (WinUI 3 + Mirrly.Native + adb + scrcpy 5.1)",
        size: 229536597,
        url: "https://github.com/joycecurcirt539-dot/Mirrly/releases/download/v5.1.0/Mirrly-Portable-win-x64.zip",
        sha256: "15AD7F16A1E002DB3AB20C362794A74FCB6D9996DB22745F7E8150A634DFFE7D"
      }
    ]
  },
  "mirrlyengine": {
    tag: "v1.0.0",
    publishedAt: "2026-12-17",
    htmlUrl: "https://github.com/joycecurcirt539-dot/mirrlyengine/releases/tag/v1.0.0",
    primaryAsset: "libmirrlyengine-android-arm64-v8a.so",
    assets: [
      {
        name: "libmirrlyengine-android-arm64-v8a.so",
        note: "Android arm64-v8a (16 KiB ELF alignment)",
        size: 5997856,
        url: "https://github.com/joycecurcirt539-dot/mirrlyengine/releases/download/v1.0.0/libmirrlyengine-android-arm64-v8a.so",
        sha256: "DCDCDDC060B00DFDC61C772793BFEDEDFFA4149CF0A11A08481183E3DCD3B403"
      },
      {
        name: "libmirrlyengine-android-armeabi-v7a.so",
        note: "Android armeabi-v7a (32-bit ARM)",
        size: 4213104,
        url: "https://github.com/joycecurcirt539-dot/mirrlyengine/releases/download/v1.0.0/libmirrlyengine-android-armeabi-v7a.so",
        sha256: "171AD6EF7DBF0B0912A9E17D542C1A66566C7D860FFAC229AB9FF3A4CC60DBA9"
      },
      {
        name: "libmirrlyengine-android-x86_64.so",
        note: "Android x86_64 (16 KiB ELF alignment)",
        size: 6766768,
        url: "https://github.com/joycecurcirt539-dot/mirrlyengine/releases/download/v1.0.0/libmirrlyengine-android-x86_64.so",
        sha256: "838AB90492C1D03E5373B2F8290BD24A9A98F3C283D343C4126C683472B7A052"
      },
      {
        name: "libmirrlyengine-android-x86.so",
        note: "Android x86 (эмулятор 32-bit)",
        size: 7434572,
        url: "https://github.com/joycecurcirt539-dot/mirrlyengine/releases/download/v1.0.0/libmirrlyengine-android-x86.so",
        sha256: "BC2FD852DBBEBE2242BF3DC570553B3E5DF859799A6DD189C417E2DC41CD05D3"
      },
      {
        name: "mirrlyengine.h",
        note: "Заголовочный файл C-FFI (101 экспорт)",
        size: 12023,
        url: "https://github.com/joycecurcirt539-dot/mirrlyengine/releases/download/v1.0.0/mirrlyengine.h",
        sha256: "464879744046927262EAD7342659E374704C12E860880E6C455A9EC52E727076"
      }
    ]
  },
  "mirrlybench": {
    tag: "v1.0.0",
    publishedAt: "2026-12-17",
    htmlUrl: "https://github.com/joycecurcirt539-dot/MirrlyBench/releases/tag/v1.0.0",
    primaryAsset: "MirrlyBench-v1.0.0-android-arm64-v8a.apk",
    assets: [
      {
        name: "MirrlyBench-v1.0.0-android-arm64-v8a.apk",
        note: "Android APK (arm64-v8a с эталонными бинарниками)",
        size: 8436599,
        url: "https://github.com/joycecurcirt539-dot/MirrlyBench/releases/download/v1.0.0/MirrlyBench-v1.0.0-android-arm64-v8a.apk",
        sha256: "6C409A9B0EA7965C776FAFE490B62DA35AF4CC5AF8F887E756CF6ABFDEE4CE62"
      },
      {
        name: "mirrlybench-v1.0.0-windows-x86_64.exe",
        note: "Windows CLI утилита для дуэлей и OFAT-прогонов",
        size: 5469696,
        url: "https://github.com/joycecurcirt539-dot/MirrlyBench/releases/download/v1.0.0/mirrlybench-v1.0.0-windows-x86_64.exe",
        sha256: "5F1440FCF2F66B33ACFC8578CD050BC4E5D7E7FB9DEB60F7D401F6D9FDCBD2E0"
      }
    ]
  }
};
