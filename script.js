// 1. Dark Mode Toggle + Simpan Preferensi
(function () {
  const htmlEl = document.documentElement;
  const darkBtn = document.getElementById("btn-dark-mode");
  const themeLabel = document.getElementById("theme-label");

  const savedTheme = localStorage.getItem("sppg_theme");
  if (savedTheme === "dark") {
    htmlEl.setAttribute("data-theme", "dark");
    darkBtn.setAttribute("aria-pressed", "true");
    themeLabel.textContent = "Light Mode";
  }

  darkBtn.addEventListener("click", function () {
    const isDark = htmlEl.getAttribute("data-theme") === "dark";
    if (isDark) {
      htmlEl.setAttribute("data-theme", "light");
      darkBtn.setAttribute("aria-pressed", "false");
      themeLabel.textContent = "Dark Mode";
      localStorage.setItem("sppg_theme", "light");
    } else {
      htmlEl.setAttribute("data-theme", "dark");
      darkBtn.setAttribute("aria-pressed", "true");
      themeLabel.textContent = "Light Mode";
      localStorage.setItem("sppg_theme", "dark");
    }
  });
})();

// 2. Mode Tampilan HP (Desktop vs Simulasi HP)
(function () {
  const htmlEl = document.documentElement;
  const desktopBtn = document.getElementById("btn-desktop-view");
  const mobileBtn = document.getElementById("btn-mobile-view");

  function setPreviewMode(mode) {
    htmlEl.setAttribute("data-preview", mode);
    if (mode === "mobile") {
      mobileBtn.classList.add("active");
      mobileBtn.setAttribute("aria-pressed", "true");
      desktopBtn.classList.remove("active");
      desktopBtn.setAttribute("aria-pressed", "false");
    } else {
      desktopBtn.classList.add("active");
      desktopBtn.setAttribute("aria-pressed", "true");
      mobileBtn.classList.remove("active");
      mobileBtn.setAttribute("aria-pressed", "false");
    }
  }

  desktopBtn.addEventListener("click", () => setPreviewMode("desktop"));
  mobileBtn.addEventListener("click", () => setPreviewMode("mobile"));
})();

// 3. Kalkulator Gizi Interaktif per Porsi
(function () {
  const slider = document.getElementById("portion-count");
  const display = document.getElementById("portion-display");
  const energiEl = document.getElementById("calc-energi");
  const proteinEl = document.getElementById("calc-protein");
  const karboEl = document.getElementById("calc-karbo");
  const lemakEl = document.getElementById("calc-lemak");

  if (!slider) return;

  slider.addEventListener("input", function () {
    const porsi = Number(slider.value);
    display.textContent = porsi + " Porsi";
    energiEl.textContent = (615 * porsi).toLocaleString("id-ID") + " kkal";
    proteinEl.textContent = (24 * porsi).toLocaleString("id-ID") + " g";
    karboEl.textContent = (78 * porsi).toLocaleString("id-ID") + " g";
    lemakEl.textContent = (19 * porsi).toLocaleString("id-ID") + " g";
  });
})();

// 4. Filter Menu Harian berdasarkan Hari
(function () {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const menuCards = document.querySelectorAll("#menu-grid .menu-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      menuCards.forEach((card) => {
        const day = card.getAttribute("data-day");
        if (filter === "all" || day === filter) {
          card.classList.remove("is-hidden");
        } else {
          card.classList.add("is-hidden");
        }
      });
    });
  });
})();

// 5. Pencarian Sekolah & Filter Status Distribusi
(function () {
  const searchInput = document.getElementById("search-school");
  const statusSelect = document.getElementById("filter-status");
  const rows = document.querySelectorAll("#distribution-tbody tr");

  function applyDistributionFilter() {
    const query = (searchInput.value || "").toLowerCase().trim();
    const status = statusSelect.value;

    rows.forEach((row) => {
      const rowStatus = row.getAttribute("data-status");
      const rowSearch = (row.getAttribute("data-search") || "").toLowerCase();
      const matchesQuery = !query || rowSearch.includes(query);
      const matchesStatus = status === "all" || rowStatus === status;

      if (matchesQuery && matchesStatus) {
        row.classList.remove("is-hidden");
      } else {
        row.classList.add("is-hidden");
      }
    });
  }

  if (searchInput) searchInput.addEventListener("input", applyDistributionFilter);
  if (statusSelect) statusSelect.addEventListener("change", applyDistributionFilter);
})();

// 6. Validasi File & Feedback Form Pelaporan
(function () {
  const fileInput = document.getElementById("unggah-foto");
  const fileInfo = document.getElementById("file-info");
  const form = document.getElementById("report-form");
  const feedback = document.getElementById("form-feedback");

  if (fileInput) {
    fileInput.addEventListener("change", function () {
      const file = fileInput.files && fileInput.files[0];
      if (!file) {
        fileInfo.textContent = "Format JPG atau PNG, maksimal 5 MB.";
        return;
      }
      const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
      if (file.size > 5 * 1024 * 1024) {
        fileInfo.textContent = "Ukuran file " + sizeMB + " MB melebihi batas 5 MB!";
      } else {
        fileInfo.textContent = "File dipilih: " + file.name + " (" + sizeMB + " MB)";
      }
    });
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const sekolah = document.getElementById("nama-sekolah").value.trim();
      const kondisi = document.getElementById("kondisi-makanan").value;
      feedback.textContent =
        "Laporan untuk " +
        sekolah +
        " (kondisi: " +
        kondisi +
        ") telah tercatat di pratinjau lokal. Untuk tindak lanjut cepat hubungi 0895379482228.";
      feedback.classList.add("show");
      form.reset();
      if (fileInfo) fileInfo.textContent = "Format JPG atau PNG, maksimal 5 MB.";
    });
  }
})();

// 7. Salin Nomor Contact Person 0895379482228
(function () {
  const copyBtn = document.getElementById("btn-copy-cp");
  const statusEl = document.getElementById("copy-status");
  const cpNumber = "0895379482228";

  if (!copyBtn) return;

  copyBtn.addEventListener("click", function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cpNumber).then(function () {
        statusEl.textContent = "Nomor 0895379482228 berhasil disalin ke clipboard.";
      }).catch(function () {
        statusEl.textContent = "Contact Person: 0895379482228";
      });
    } else {
      statusEl.textContent = "Contact Person: 0895379482228";
    }
  });
})();
