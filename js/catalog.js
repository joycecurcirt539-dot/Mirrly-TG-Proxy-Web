export const OWNER = "joycecurcirt539-dot";
export const KEYSTORE_SHA256 = "00:32:69:CB:70:12:DF:37:61:E7:D3:92:79:5C:C3:55:02:43:39:A4:B2:1B:3F:B5:75:A4:C9:2B:CC:DD:25:16";

export const PROJECTS = [
  {
    slug: "mirrly-tg-proxy",
    repo: "Mirrly-TG-Proxy",
    name: "Mirrly TG Proxy",
    platform: "Android 8.0+",
    category: "Прокси для Telegram",
    license: "GPLv3",
    tagline: "Локальный прокси для Telegram без системного VPN",
    summary: "Создаёт локальный прокси (MTProto FakeTLS и SOCKS5) прямо на телефоне, направляет трафик Telegram через Cloudflare и включает режим WARP MASQUE VPN с генератором конфигов AmneziaWG.",
    keywords: ["telegram", "tg", "vpn", "прокси", "mtproto", "socks5", "warp", "masque", "amneziawg", "android", "телеграм", "cloudflare"],
    pagePath: "projects/mirrly-tg-proxy.html",
    repoUrl: "https://github.com/joycecurcirt539-dot/Mirrly-TG-Proxy",
    releasesUrl: "https://github.com/joycecurcirt539-dot/Mirrly-TG-Proxy/releases",
    logo: "assets/media/tg-proxy/logo.png",
    socialImage: "assets/media/tg-proxy/social.png",
    previewImage: "assets/media/tg-proxy/home.jpg",
    keystoreSha256: KEYSTORE_SHA256
  },
  {
    slug: "mirrlygram",
    repo: "MirrlyGram",
    name: "MirrlyGram",
    platform: "Android 6.0+",
    category: "Клиент Telegram",
    license: "GPLv3",
    tagline: "Клиент Telegram со встроенным прокси-ядром",
    summary: "Открытый Android-клиент на базе Telegram v13.2.2. Прокси-ядро mirrlyengine уже встроено внутрь: работает без запуска отдельного прокси-приложения, хранит локальную историю правок, заметки и Яндекс Карты.",
    keywords: ["mirrlygram", "telegram", "клиент", "андроид", "android", "заметки", "история", "карты", "яндекс"],
    pagePath: "projects/mirrlygram.html",
    repoUrl: "https://github.com/joycecurcirt539-dot/MirrlyGram",
    releasesUrl: "https://github.com/joycecurcirt539-dot/MirrlyGram/releases",
    logo: "assets/media/mirrlygram/logo.png",
    socialImage: "assets/media/mirrlygram/social.png",
    previewImage: "assets/media/mirrlygram/social.png",
    keystoreSha256: KEYSTORE_SHA256
  },
  {
    slug: "zapret-mirrly-gui",
    repo: "zapret-mirrly-gui",
    name: "Zapret Mirrly GUI",
    platform: "Windows 10 / 11",
    category: "Утилита для ПК",
    license: "MIT",
    tagline: "Обход замедлений YouTube и Discord в один клик",
    summary: "Графическая оболочка на .NET 10 и WinUI 3 для zapret-discord-youtube (Flowseal): управление службой Windows, готовые пресеты, списки доменов, диагностика, трей и встроенный модуль Telegram WebSocket Proxy.",
    keywords: ["youtube", "discord", "zapret", "winws", "windows", "пк", "ютуб", "дискорд", "flowseal", "dpi", "service", "блокировки"],
    pagePath: "projects/zapret-mirrly-gui.html",
    repoUrl: "https://github.com/joycecurcirt539-dot/zapret-mirrly-gui",
    releasesUrl: "https://github.com/joycecurcirt539-dot/zapret-mirrly-gui/releases",
    logo: "assets/media/zapret/logo.png",
    socialImage: "assets/media/zapret/social.png",
    previewImage: "assets/media/zapret/dashboard.png",
    keystoreSha256: null
  },
  {
    slug: "mirrly",
    repo: "Mirrly",
    name: "Mirrly",
    platform: "Windows 10 / 11 x64",
    category: "Зеркалирование Android",
    license: "GPLv3",
    tagline: "Экран Android на компьютере по USB и Wi-Fi",
    summary: "Портативное WinUI 3 приложение с нативным ядром и scrcpy. Подключает смартфон по кабелю или Wi-Fi (через QR-код), выводит изображение с низкой задержкой и передаёт управление с клавиатуры и мыши.",
    keywords: ["экран", "телефон", "андроид", "usb", "wifi", "wi-fi", "qr", "scrcpy", "adb", "зеркало", "windows", "управление"],
    pagePath: "projects/mirrly.html",
    repoUrl: "https://github.com/joycecurcirt539-dot/Mirrly",
    releasesUrl: "https://github.com/joycecurcirt539-dot/Mirrly/releases",
    logo: "assets/media/mirrly/logo.png",
    socialImage: "assets/media/mirrly/social.png",
    previewImage: "assets/media/mirrly/hub-live-preview.jpg",
    keystoreSha256: null
  },
  {
    slug: "mirrlyengine",
    repo: "mirrlyengine",
    name: "mirrlyengine",
    platform: "Android, Windows, Linux, macOS, iOS",
    category: "Сетевое ядро Rust",
    license: "GPLv3",
    tagline: "Каноническое кроссплатформенное прокси-ядро на Rust",
    summary: "Единый движок на Tokio, rustls, ring и h2: SOCKS5, MTProto FakeTLS, HTTP/2 /api, AutoPilot и Cloudflare Workers/Anycast. Предоставляет 101 экспортированную функцию C-FFI и 65 функций JNI с выравниванием ELF 16 KiB.",
    keywords: ["rust", "tokio", "ядро", "ffi", "jni", "so", "engine", "разработчикам", "sdk", "c-ffi", "header"],
    pagePath: "projects/mirrlyengine.html",
    repoUrl: "https://github.com/joycecurcirt539-dot/mirrlyengine",
    releasesUrl: "https://github.com/joycecurcirt539-dot/mirrlyengine/releases",
    logo: "assets/media/engine/logo.png",
    socialImage: "assets/media/engine/social.png",
    previewImage: "assets/media/engine/social.png",
    keystoreSha256: null
  },
  {
    slug: "mirrlybench",
    repo: "MirrlyBench",
    name: "MirrlyBench",
    platform: "Android arm64 + Windows/Linux/macOS CLI",
    category: "Бенчмарк движков",
    license: "GPLv3",
    tagline: "Изолированный замер скорости, задержек и расхода батареи",
    summary: "Запускает тестируемые прокси-библиотеки и бинарники в отдельных дочерних процессах ОС (GetProcessTimes / getrusage) для честных A/B-дуэлей, профилирования p50/p99, RAM и температуры с HTML-отчётом.",
    keywords: ["бенчмарк", "benchmark", "тест", "скорость", "пинг", "батарея", "cli", "p99", "ofat", "замер"],
    pagePath: "projects/mirrlybench.html",
    repoUrl: "https://github.com/joycecurcirt539-dot/MirrlyBench",
    releasesUrl: "https://github.com/joycecurcirt539-dot/MirrlyBench/releases",
    logo: "assets/media/bench/logo.png",
    socialImage: "assets/media/bench/social.png",
    previewImage: "assets/media/bench/social.png",
    keystoreSha256: null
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
        note: "Универсальный APK (все архитектуры ARM и x86)",
        size: 68247912,
        url: "https://github.com/joycecurcirt539-dot/Mirrly-TG-Proxy/releases/download/v2.1.4/MTGP-2.1.4%2B34-universal.apk",
        sha256: "3A7D1AA64563B0FD2E59DD443CA44E03FB9EDFDFFA0B492573FD6E493400DE3E"
      },
      {
        name: "MTGP-2.1.4+34-arm64-v8a.apk",
        note: "Для большинства современных смартфонов (64-bit ARM)",
        size: 29485324,
        url: "https://github.com/joycecurcirt539-dot/Mirrly-TG-Proxy/releases/download/v2.1.4/MTGP-2.1.4%2B34-arm64-v8a.apk",
        sha256: "53E33031A870284BDAB672F462B0DDAA96EFAD817898A5486E76C1A64DF660DA"
      },
      {
        name: "MTGP-2.1.4+34-armeabi-v7a.apk",
        note: "Для старых 32-битных Android-устройств",
        size: 24922536,
        url: "https://github.com/joycecurcirt539-dot/Mirrly-TG-Proxy/releases/download/v2.1.4/MTGP-2.1.4%2B34-armeabi-v7a.apk",
        sha256: "770A4F2527F1D9E339E53D3421A0B202AB064FB5C5B6209345068421043F2404"
      },
      {
        name: "MTGP-2.1.4+34-x86_64.apk",
        note: "Для 64-битных эмуляторов и планшетов x86_64",
        size: 31151613,
        url: "https://github.com/joycecurcirt539-dot/Mirrly-TG-Proxy/releases/download/v2.1.4/MTGP-2.1.4%2B34-x86_64.apk",
        sha256: "7F559DFEE7A3B04BA1BAEEE554F62E60FAC08FF41BB9CE494C40565DAD16E449"
      },
      {
        name: "MTGP-2.1.4+34-x86.apk",
        note: "Для 32-битных эмуляторов Android x86",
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
        name: "MirrlyGram-13.2.2-universal-release.apk",
        note: "Универсальный ARM APK (arm64-v8a + armeabi-v7a)",
        size: 76729575,
        url: "https://github.com/joycecurcirt539-dot/MirrlyGram/releases/download/v13.2.2/MirrlyGram-13.2.2-universal-release.apk",
        sha256: "324E4539B878DD76A13BC5923152EC80AC006EDA9C4214D7CD057DFECEBE6B16"
      },
      {
        name: "MirrlyGram-13.2.2-arm64-v8a-release.apk",
        note: "Оптимизированная 64-битная ARM сборка (меньший размер)",
        size: 55230206,
        url: "https://github.com/joycecurcirt539-dot/MirrlyGram/releases/download/v13.2.2/MirrlyGram-13.2.2-arm64-v8a-release.apk",
        sha256: "90C73810925CAAF1FBEF5BA3B540CAA46366922B79D4470529C78FD9C07EAB3F"
      },
      {
        name: "MirrlyGram-13.2.2-armeabi-v7a-release.apk",
        note: "Для 32-битных ARM устройств на Android 6.0+",
        size: 51530261,
        url: "https://github.com/joycecurcirt539-dot/MirrlyGram/releases/download/v13.2.2/MirrlyGram-13.2.2-armeabi-v7a-release.apk",
        sha256: "78D55EE27B29808549F0388E900AFACE121FC14FA764FC8D9EA79C57A285E82C"
      }
    ]
  },
  "zapret-mirrly-gui": {
    tag: "v1.2.0",
    publishedAt: "2026-09-27",
    htmlUrl: "https://github.com/joycecurcirt539-dot/zapret-mirrly-gui/releases/tag/v1.2.0",
    primaryAsset: "ZapretMirrlyGUI.exe",
    assets: [
      {
        name: "ZapretMirrlyGUI.exe",
        note: "Автономный установщик и лаунчер для Windows 10/11 x64",
        size: 269482917,
        url: "https://github.com/joycecurcirt539-dot/zapret-mirrly-gui/releases/download/v1.2.0/ZapretMirrlyGUI.exe",
        sha256: "14893B3DD4ED25051C4031368044A4097225A44A5807EEBA6BBEEF33DBE8BBCE"
      }
    ]
  },
  "mirrly": {
    tag: "v2.1",
    publishedAt: "2026-04-22",
    htmlUrl: "https://github.com/joycecurcirt539-dot/Mirrly/releases/tag/v2.1",
    primaryAsset: "Mirrly-Portable-win-x64.zip",
    assets: [
      {
        name: "Mirrly-Portable-win-x64.zip",
        note: "Портативная сборка WinUI 3 + adb/scrcpy runtime для Windows x64",
        size: 300382770,
        url: "https://github.com/joycecurcirt539-dot/Mirrly/releases/download/v2.1/Mirrly-Portable-win-x64.zip",
        sha256: "CF1BDA48EB9236F839A3B1A3C5409CC037DE7652CC2B767835B230A97BE6F1EA"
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
        note: "Android x86 (32-bit emulator)",
        size: 7434572,
        url: "https://github.com/joycecurcirt539-dot/mirrlyengine/releases/download/v1.0.0/libmirrlyengine-android-x86.so",
        sha256: "BC2FD852DBBEBE2242BF3DC570553B3E5DF859799A6DD189C417E2DC41CD05D3"
      },
      {
        name: "mirrlyengine.h",
        note: "Заголовочный файл C-FFI (101 экспортированная функция)",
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
        note: "Android APK (arm64-v8a, встроенные эталонные бинарники)",
        size: 8436599,
        url: "https://github.com/joycecurcirt539-dot/MirrlyBench/releases/download/v1.0.0/MirrlyBench-v1.0.0-android-arm64-v8a.apk",
        sha256: "6C409A9B0EA7965C776FAFE490B62DA35AF4CC5AF8F887E756CF6ABFDEE4CE62"
      },
      {
        name: "mirrlybench-v1.0.0-windows-x86_64.exe",
        note: "Windows CLI утилита для стендовых и OFAT-прогонов",
        size: 5469696,
        url: "https://github.com/joycecurcirt539-dot/MirrlyBench/releases/download/v1.0.0/mirrlybench-v1.0.0-windows-x86_64.exe",
        sha256: "5F1440FCF2F66B33ACFC8578CD050BC4E5D7E7FB9DEB60F7D401F6D9FDCBD2E0"
      }
    ]
  }
};

export function resolvePath(relPath) {
  const base = document.body?.dataset?.base || ".";
  return `${base}/${relPath}`.replace(/\/+/g, "/").replace(/^\.\//, "./");
}

export function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return "0 МБ";
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} КБ`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} МБ`;
}
