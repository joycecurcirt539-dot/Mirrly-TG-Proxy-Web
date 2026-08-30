/**
 * Mirrly TG Proxy — Main JavaScript Orchestrator
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize CyberEnergy Canvas Engine
  const canvasEngine = new CyberEnergyCanvas('cyberEnergyCanvas');

  // 2. Initialize Theme & Protocol Manager
  const themeManager = new ThemeManager(canvasEngine);

  // 3. Initialize Interactive Widgets
  const widgetsManager = new WidgetsManager(canvasEngine);

  // 4. Initialize APK SHA-256 Verifier
  const apkVerifier = new ApkVerifier();

  // 5. Scroll Reveal with IntersectionObserver
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.15 });

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // 6. FAQ Accordion Handler
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach((q) => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      const isOpen = item.classList.contains('is-open');

      // Close all other items
      document.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('is-open'));

      if (!isOpen) {
        item.classList.add('is-open');
      }
    });
  });

  // 7. Copy-to-Clipboard & Toast System
  const copyButtons = document.querySelectorAll('.copy-btn, .copy-trigger');
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const textToCopy = btn.dataset.copyText || (btn.previousElementSibling ? btn.previousElementSibling.textContent : '');
      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy.trim());
        showToast(btn.dataset.toastMsg || 'Скопировано в буфер обмена!');

        const origText = btn.textContent;
        btn.textContent = 'Скопировано! ✓';
        setTimeout(() => {
          btn.textContent = origText;
        }, 2000);
      } catch (err) {
        showToast('Не удалось скопировать. Выделите текст вручную.');
      }
    });
  });

  // 8. Mobile Navigation Drawer (Sidebar)
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileSidebar = document.getElementById('mobileSidebar');
  const mobileSidebarOverlay = document.getElementById('mobileSidebarOverlay');
  const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
  const sidebarNavLinks = document.querySelectorAll('.sidebar-nav-link');

  const openSidebar = () => {
    if (!mobileSidebar || !mobileSidebarOverlay) return;
    mobileSidebar.classList.add('is-open');
    mobileSidebarOverlay.classList.add('is-active');
    document.body.style.overflow = 'hidden';
  };

  const closeSidebar = () => {
    if (!mobileSidebar || !mobileSidebarOverlay) return;
    mobileSidebar.classList.remove('is-open');
    mobileSidebarOverlay.classList.remove('is-active');
    document.body.style.overflow = '';
  };

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openSidebar();
    });
  }

  if (sidebarCloseBtn) {
    sidebarCloseBtn.addEventListener('click', closeSidebar);
  }

  if (mobileSidebarOverlay) {
    mobileSidebarOverlay.addEventListener('click', closeSidebar);
  }

  sidebarNavLinks.forEach((link) => {
    link.addEventListener('click', closeSidebar);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileSidebar && mobileSidebar.classList.contains('is-open')) {
      closeSidebar();
    }
  });
});

/**
 * Toast Notification Utility
 */
function showToast(message) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast-msg';
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
    <span>${message}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
