/**
 * Mirrly TG Proxy — Interactive Widgets & Simulators
 * Hero Live Demo, VPN Calculator, Worker Ping Tester, App Showcase Mockup
 */

class WidgetsManager {
  constructor(canvasEngine) {
    this.canvasEngine = canvasEngine;
    this.initHeroPowerDemo();
    this.initVpnCalculator();
    this.initWorkerPingTester();
    this.initShowcaseMockup();
    this.initGuideTabs();
  }

  // 1. Hero Live Demo Power Button
  initHeroPowerDemo() {
    const powerBtn = document.getElementById('heroPowerBtn');
    const statusLabel = document.getElementById('heroStatusLabel');
    const statusLed = document.getElementById('heroStatusLed');
    let isConnected = false;

    if (!powerBtn) return;

    powerBtn.addEventListener('click', () => {
      if (!isConnected) {
        powerBtn.classList.add('is-connecting');
        if (statusLabel) statusLabel.textContent = 'ПОИСК БЫСТРЕЙШЕГО ANYCAST УЗЛА...';

        setTimeout(() => {
          isConnected = true;
          powerBtn.classList.remove('is-connecting');
          powerBtn.classList.add('is-active');
          if (statusLabel) statusLabel.textContent = 'ЗАЩИЩЕНО • 127.0.0.1:1443 • ПИНГ 24 мс';
          if (statusLed) statusLed.classList.add('is-online');

          // Speed up canvas particles slightly
          if (this.canvasEngine) this.canvasEngine.setSpeed(1.8);
        }, 650);
      } else {
        isConnected = false;
        powerBtn.classList.remove('is-active');
        if (statusLabel) statusLabel.textContent = 'ПРОКСИ ОТКЛЮЧЕН • ТАП ДЛЯ ТЕСТА';
        if (statusLed) statusLed.classList.remove('is-online');

        if (this.canvasEngine) this.canvasEngine.setSpeed(1.0);
      }
    });
  }

  // 2. VPN vs Mirrly Battery & Speed Calculator
  initVpnCalculator() {
    const slider = document.getElementById('hoursSlider');
    const hoursDisplay = document.getElementById('hoursDisplay');
    const vpnDrainDisplay = document.getElementById('vpnDrainDisplay');
    const savedTimeDisplay = document.getElementById('savedTimeDisplay');

    if (!slider || !hoursDisplay || !vpnDrainDisplay) return;

    const updateCalc = () => {
      const h = parseInt(slider.value, 10);
      hoursDisplay.textContent = `${h} ${h === 1 ? 'час' : (h < 5 ? 'часа' : 'часов')}`;

      // VPN drains approx 1.8% per hour + 4% background
      const vpnDrain = Math.min(Math.round(h * 1.8 + 4), 38);
      vpnDrainDisplay.textContent = `-${vpnDrain}% батареи`;

      if (savedTimeDisplay) {
        const savedMin = Math.round(h * 2.5);
        savedTimeDisplay.textContent = `~${savedMin} мин/день`;
      }
    };

    slider.addEventListener('input', updateCalc);
    updateCalc();
  }

  // 3. Cloudflare Worker Ping Tester Simulation
  initWorkerPingTester() {
    const testBtn = document.getElementById('startPingTestBtn');
    const pingResults = document.querySelectorAll('.worker-ping-val');

    if (!testBtn || pingResults.length === 0) return;

    const baseLatencies = [24, 28, 32, 35, 41];

    testBtn.addEventListener('click', () => {
      testBtn.disabled = true;
      testBtn.textContent = 'Тестирование задержки...';

      pingResults.forEach((el, index) => {
        el.textContent = '...';
        el.style.color = '#A1A1AA';

        setTimeout(() => {
          const jitter = Math.floor(Math.random() * 8) - 4;
          const latency = Math.max(18, baseLatencies[index] + jitter);
          el.textContent = `${latency} мс`;
          el.style.color = latency < 30 ? '#00E676' : (latency < 40 ? '#00F5D4' : '#FFB300');

          if (index === pingResults.length - 1) {
            testBtn.disabled = false;
            testBtn.textContent = 'Запустить повторный тест';
          }
        }, (index + 1) * 220);
      });
    });
  }

  // 4. App Showcase Screen Switcher (Drag-to-scroll, Wheel, Arrows, Chips)
  initShowcaseMockup() {
    const scrollContainer = document.querySelector('.screen-chips-scroll');
    const chipBtns = Array.from(document.querySelectorAll('.screen-chip-btn'));
    const prevBtn = document.getElementById('screenPrevBtn');
    const nextBtn = document.getElementById('screenNextBtn');
    const screenImgs = document.querySelectorAll('.phone-screen-img');

    if (screenImgs.length === 0 || chipBtns.length === 0) return;

    let currentIndex = 0;
    this.activeScreen = chipBtns[0].dataset.screen || 'home';
    let isDraggingMoved = false;

    const updateScreenImage = () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'mtproto';
      const protoFolder = currentTheme === 'socks5' ? 'socks5' : 'mtproto';
      const newSrc = `assets/screens/${protoFolder}/${this.activeScreen}.jpg`;

      screenImgs.forEach((img) => {
        img.style.opacity = '0.25';
        setTimeout(() => {
          img.src = newSrc;
          img.style.opacity = '1';
        }, 110);
      });
    };

    window.updateMockupProtocol = updateScreenImage;

    const selectScreenByIndex = (index) => {
      if (index < 0) index = chipBtns.length - 1;
      if (index >= chipBtns.length) index = 0;
      currentIndex = index;

      chipBtns.forEach((btn, i) => {
        if (i === currentIndex) {
          btn.classList.add('active');
          btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
          this.activeScreen = btn.dataset.screen || 'home';
        } else {
          btn.classList.remove('active');
        }
      });

      updateScreenImage();
    };

    // Chip click
    chipBtns.forEach((btn, index) => {
      btn.addEventListener('click', () => {
        if (isDraggingMoved) return;
        selectScreenByIndex(index);
      });
    });

    // Prev / Next Arrows
    if (prevBtn) {
      prevBtn.addEventListener('click', () => selectScreenByIndex(currentIndex - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => selectScreenByIndex(currentIndex + 1));
    }

    // Drag-to-scroll with mouse (Grab & Pan)
    if (scrollContainer) {
      let isDown = false;
      let startX = 0;
      let scrollLeft = 0;

      scrollContainer.addEventListener('mousedown', (e) => {
        isDown = true;
        isDraggingMoved = false;
        scrollContainer.classList.add('is-dragging');
        startX = e.pageX - scrollContainer.offsetLeft;
        scrollLeft = scrollContainer.scrollLeft;
      });

      window.addEventListener('mouseup', () => {
        if (isDown) {
          isDown = false;
          scrollContainer.classList.remove('is-dragging');
          setTimeout(() => { isDraggingMoved = false; }, 50);
        }
      });

      scrollContainer.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - scrollContainer.offsetLeft;
        const walk = (x - startX) * 1.5;
        if (Math.abs(walk) > 4) {
          isDraggingMoved = true;
        }
        scrollContainer.scrollLeft = scrollLeft - walk;
      });

      // Mouse Wheel to Horizontal Scroll
      scrollContainer.addEventListener('wheel', (e) => {
        if (e.deltaY !== 0) {
          e.preventDefault();
          scrollContainer.scrollLeft += e.deltaY * 0.9;
        }
      }, { passive: false });
    }
  }

  // 5. Cloudflare Guide Tabs
  initGuideTabs() {
    const guideTabs = document.querySelectorAll('.guide-tab-btn');
    const guideContents = document.querySelectorAll('.guide-step-content');

    if (guideTabs.length === 0 || guideContents.length === 0) return;

    guideTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        guideTabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');

        const targetId = tab.dataset.target;
        guideContents.forEach((c) => {
          if (c.id === targetId) {
            c.style.display = 'block';
          } else {
            c.style.display = 'none';
          }
        });
      });
    });
  }
}
