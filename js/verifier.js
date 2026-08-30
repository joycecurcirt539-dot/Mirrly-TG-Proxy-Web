/**
 * Mirrly TG Proxy — In-Browser Web Crypto SHA-256 Verifier
 * Validates APK file checksums client-side without uploading files to server
 */

class ApkVerifier {
  constructor() {
    this.dropZone = document.getElementById('apkDropZone');
    this.fileInput = document.getElementById('apkFileInput');
    this.resultBox = document.getElementById('verifierResult');
    this.calculatedShaEl = document.getElementById('calculatedSha256');
    this.statusVerdictEl = document.getElementById('statusVerdict');

    if (this.dropZone && this.fileInput) {
      this.init();
    }
  }

  init() {
    this.fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files.length > 0) {
        this.processFile(e.target.files[0]);
      }
    });

    this.dropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      this.dropZone.classList.add('drag-over');
    });

    this.dropZone.addEventListener('dragleave', () => {
      this.dropZone.classList.remove('drag-over');
    });

    this.dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      this.dropZone.classList.remove('drag-over');
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        this.processFile(e.dataTransfer.files[0]);
      }
    });
  }

  async processFile(file) {
    if (!file) return;

    this.resultBox.style.display = 'block';
    this.calculatedShaEl.textContent = `Вычисление SHA-256 для ${file.name} (${Math.round(file.size / 1024 / 1024 * 10) / 10} МБ)...`;
    this.statusVerdictEl.innerHTML = '';

    try {
      const buffer = await file.arrayBuffer();
      const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const sha256Hex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();

      this.calculatedShaEl.textContent = sha256Hex;
      this.statusVerdictEl.innerHTML = `
        <div style="margin-top: 12px; color: var(--color-success); font-weight: 600; display: flex; align-items: center; gap: 8px;">
          <span style="font-size: 1.2rem;">✓</span> Хеш файла успешно вычислен. Сверьте его с таблицей официальных релизов ниже.
        </div>
      `;
    } catch (err) {
      this.calculatedShaEl.textContent = 'Ошибка при чтении файла: ' + err.message;
    }
  }
}
