/**
 * Mirrly TG Proxy — Theme & Protocol Switcher
 * Switches CSS Variables & Canvas FX between MTProto Cyan and SOCKS5 Violet
 */

class ThemeManager {
  constructor(canvasEngine) {
    this.canvasEngine = canvasEngine;
    let saved = localStorage.getItem('mirrly_proto_theme');
    if (!saved || saved === 'hybrid') saved = 'mtproto';
    this.currentTheme = saved;
    this.init();
  }

  init() {
    this.applyTheme(this.currentTheme);
    this.bindEvents();
  }

  applyTheme(theme) {
    this.currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('mirrly_proto_theme', theme);

    if (this.canvasEngine) {
      this.canvasEngine.setTheme(theme);
    }

    if (typeof window.updateMockupProtocol === 'function') {
      window.updateMockupProtocol();
    }

    // Update active tab buttons in UI
    document.querySelectorAll('.protocol-tab').forEach((tab) => {
      if (tab.dataset.theme === theme) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });
  }

  bindEvents() {
    document.querySelectorAll('.protocol-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const selectedTheme = btn.dataset.theme;
        this.applyTheme(selectedTheme);
      });
    });
  }
}
