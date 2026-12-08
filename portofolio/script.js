/* =========================================================
   1. DATA 5 PROYEK (KEWARGANEGARAAN, PANCASILA & FRONTEND)
   Taruh foto proyek di folder `assets/`:
   assets/projek-1.jpg s/d assets/projek-5.jpg
   ========================================================= */
const PROJECTS_DATA = [
  {
    id: 1,
    course: "pemrograman_web",
    title: "Tugas Kewarganegaraan: Videografi",
    status: "Sedang Berjalan",
    image: "assets/projek-1.png",
    description:
      "sebuah web yang saya buat untuk preorder discussion room"
  },
  {
    id: 2,
    course: "cloud_computing",
    title: "Tugas kewarganegaraan",
    status: "selesai",
    image: "assets/projek-2.png",
    description:
      "berikut adalah 8 badge/sertifikat yang saya dapat setelah mengerjakan beberapa tugas di google skill.",
  },
  {
    id: 3,
    course: "rekayasa_perangkat_lunak",
    title: "tugas projek matakuliah RPL",
    status: "Sedang Berjalan",
    image: "assets/projek-3.png",
    description:
      "ini adalah sebuah projek dimana saya membuat sebuah alat berserta sistemnya dimana alat ini akan menjadi sensor belakang pada truck untuk menghindari kecelakaan.",
  },
  {
    id: 4,
    course: "statistika & probabilitas",
    title: "sebuah artikel panjang tentang keuangan mmorpg",
    status: "Sedang Berjalan",
    image: "assets/projek-4.png",
    description:
      "sebuah artikel yang kelompok saya buat untuk membahas hiperinflasi dalam game mmorpg dan apa penyebabnya dengan data dan teori yang ada.",
  },
  {
    id: 5,
    course: "jaringan & komunikasi data",
    title: "jaringan router cisco",
    status: "selesai",
    image: "assets/projek-5.png",
    description:
      "berikut projek simple saya tentang sistem router dan perkabelan yang menghubungkan beberapa device.",
  }
];

/* =========================================================
   2. DATA 10 SERTIFIKAT (5 AKADEMIK + 5 NON-AKADEMIK)
   Taruh foto di folder `assets/` sesuai nama file di bawah ini:
   - Akademik     : assets/akademik-1.jpg s/d assets/akademik-5.jpg
   - Non-Akademik : assets/non-akademik-1.jpg s/d assets/non-akademik-5.jpg
   ========================================================= */
const CERTIFICATES_DATA = [
  // --- 5 SERTIFIKAT AKADEMIK ---
  {
    category: "Akademik",
    title: "Sertifikat Akademik #1",
    issuer: "Pradita University / Penyelenggara",
    year: "2025",
    description: "ini adalah sertifikat yang saya dapat karena mengikuti event github copilot dev day .",
    image: "assets/akademik-1.png"
  },
  {
    category: "Akademik",
    title: "Sertifikat Akademik #2",
    issuer: "Pradita University / Penyelenggara",
    year: "2025",
    description: "Dokumentasi pencapaian kompetensi pengembangan web frontend dan desain antarmuka.",
    image: "assets/akademik-2.png"
  },
  {
    category: "Akademik",
    title: "Sertifikat Akademik #3",
    issuer: "Institusi / Platform Edukasi",
    year: "2026",
    description: "Dokumentasi pelatihan pemrograman dasar, basis data, atau rekayasa perangkat lunak.",
    image: "assets/akademik-3.png"
  },
  // --- 5 SERTIFIKAT NON-AKADEMIK ---
  {
    category: "Non-Akademik",
    title: "Sertifikat Non-Akademik #1",
    issuer: "Organisasi",
    year: "2025",
    description: "Apresiasi kontribusi aktif sebagai anggota UKM taekwondo.",
    image: "assets/non-akademik-1.png"
  },
  {
    category: "Non-Akademik",
    title: "Sertifikat Non-Akademik #2",
    issuer: "Lingkungan",
    year: "2025",
    description: "sertifikat yang saya dapat setelah ikut menjalankan dan mendemonstrasikan vr boots di mall summarecon.",
    image: "assets/non-akademik-2.png"
  },
  {
    category: "Non-Akademik",
    title: "Sertifikat Non-Akademik #3",
    issuer: "komunitas",
    year: "2025",
    description: "ikut acara talk santai dengan konten kreator eno bening.",
    image: "assets/non-akademik-3.png"
  },
  {
    category: "Non-Akademik",
    title: "Sertifikat Non-Akademik #4",
    issuer: "Organisasi / Komunitas",
    year: "2025",
    description: "ikut acara kemerdekaan indonesia.",
    image: "assets/non-akademik-4.png"
  },
  {
    category: "Non-Akademik",
    title: "Sertifikat Non-Akademik #5",
    issuer: "keanggotaan",
    year: "2026",
    description: "sertifikat yang saya dapatkan setelah masuk pradita di hari hari awal.",
    image: "assets/non-akademik-5.png"
  }
];

/* =========================================================
   3. EFEK GLITCH / TEXT SCRAMBLE PER KATA SAAT SCROLL MASUK LAYAR
   ========================================================= */
const GLITCH_CHARS = "!<>-_\\/[]{}—=+*^?#01ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const GLITCH_SELECTOR =
  ".glitch-text, h1, h2, h3, h4, p, .section-tag, .section-subtitle, .tech-tag, .stat-value, .stat-label, .edu-badge, .edu-period, .skill-level-badge";

function scrambleWordByWord(rootEl) {
  if (!rootEl || rootEl.dataset.scrambling === "true" || rootEl.dataset.glitched === "true") {
    return;
  }

  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null);
  const textNodes = [];
  let node;

  while ((node = walker.nextNode())) {
    if (node.nodeValue.trim().length > 0) {
      textNodes.push({
        node,
        original: node.nodeValue
      });
    }
  }

  if (textNodes.length === 0) return;

  const nodeTokens = textNodes.map((item) => {
    const parts = item.original.split(/(\s+)/);
    return parts.map((part) => ({
      text: part,
      isWord: part.trim().length > 0
    }));
  });

  const allWords = [];
  nodeTokens.forEach((tokens) => {
    tokens.forEach((tok) => {
      if (tok.isWord) allWords.push(tok);
    });
  });

  const totalWords = allWords.length;
  if (totalWords === 0) return;

  rootEl.dataset.scrambling = "true";

  const duration = Math.min(Math.max(totalWords * 160, 850), 3000);
  const startTime = performance.now();

  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);

    const exactWordPos = progress * totalWords;
    const fixedWordCount = Math.floor(exactWordPos);
    const activeWordProgress = exactWordPos - fixedWordCount;

    let globalWordIndex = 0;

    nodeTokens.forEach((tokens, nIdx) => {
      let rebuilt = "";

      tokens.forEach((tok) => {
        if (!tok.isWord) {
          rebuilt += tok.text;
          return;
        }

        const wIdx = globalWordIndex++;
        const word = tok.text;

        if (wIdx < fixedWordCount) {
          rebuilt += word;
        } else if (wIdx === fixedWordCount) {
          const revealedChars = Math.floor(activeWordProgress * word.length);
          let partial = "";
          for (let i = 0; i < word.length; i++) {
            if (i < revealedChars) {
              partial += word[i];
            } else {
              partial += GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
            }
          }
          rebuilt += partial;
        } else {
          let scrambledWord = "";
          for (let i = 0; i < word.length; i++) {
            scrambledWord += GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
          }
          rebuilt += scrambledWord;
        }
      });

      textNodes[nIdx].node.nodeValue = rebuilt;
    });

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      textNodes.forEach(({ node, original }) => {
        node.nodeValue = original;
      });
      delete rootEl.dataset.scrambling;
      rootEl.dataset.glitched = "true";
    }
  }

  requestAnimationFrame(update);
}

const glitchObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = Number(el.dataset.glitchDelay || 0);
        setTimeout(() => {
          scrambleWordByWord(el);
        }, delay);
        glitchObserver.unobserve(el);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -25px 0px"
  }
);

function observeGlitchElements(container = document) {
  const targets = container.querySelectorAll(GLITCH_SELECTOR);
  let index = 0;

  targets.forEach((el) => {
    if (el.closest(".code-preview") || el.closest(".modal-box")) return;
    if (el.parentElement && el.parentElement.closest(GLITCH_SELECTOR)) return;
    if (el.dataset.glitchObserved === "true") return;

    el.dataset.glitchObserved = "true";
    el.dataset.glitchDelay = String((index % 6) * 75);
    index++;

    glitchObserver.observe(el);
  });
}

/* =========================================================
   4. FALLBACK GAMBAR GLOBAL (ANTI BROKEN IMAGE)
   ========================================================= */
window.handleProjectImgError = function (imgEl, expectedPath) {
  imgEl.parentElement.innerHTML = `
    <div class="cert-placeholder-box">
      <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
      <span>Taruh foto di: ${expectedPath}</span>
    </div>
  `;
};

window.handleCertImgError = function (imgEl, expectedPath) {
  imgEl.parentElement.innerHTML = `
    <div class="cert-placeholder-box">
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
      <span>Taruh foto di: ${expectedPath}</span>
    </div>
  `;
};

window.handleModalImgError = function (imgEl, expectedPath) {
  imgEl.parentElement.innerHTML = `
    <div class="cert-placeholder-box" style="padding: 48px 24px;">
      <span>File belum ditemukan di <strong>${expectedPath}</strong>. Simpan foto sertifikat ke folder assets/ sesuai nama tersebut.</span>
    </div>
  `;
};

/* =========================================================
   5. RENDER 5 PROYEK & FILTER
   ========================================================= */
const projectsGrid = document.getElementById("projects-grid");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderProjects(filterCategory = "all", animateImmediately = false) {
  if (!projectsGrid) return;

  const filtered =
    filterCategory === "all"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((item) => item.course === filterCategory);

  projectsGrid.innerHTML = filtered
    .map((project, idx) => {
      const sideClass = idx % 2 === 0 ? "reveal-left" : "reveal-right";
      const visibleClass = animateImmediately ? "visible" : "";
      const imgPath = project.image || `assets/projek-${project.id}.jpg`;
      const hasTags = Array.isArray(project.tags) && project.tags.length > 0;

      return `
        <article class="project-card card ${sideClass} ${visibleClass}">
          <div class="project-thumb">
            <img src="${imgPath}" alt="${project.title}" loading="lazy" onerror="handleProjectImgError(this, '${imgPath}')" />
          </div>
          <div class="project-body">
            <div>
              <div class="project-meta">
                <span class="project-course glitch-text">${project.course}</span>
                <span class="status-ongoing">
                  <span class="pulse-dot"></span>
                  <span class="glitch-text">${project.status}</span>
                </span>
              </div>
              <h3 class="glitch-text">${project.title}</h3>
              <p class="glitch-text">${project.description}</p>
            </div>
            ${
              hasTags
                ? `<div class="project-footer">
                    ${project.tags
                      .map((tag) => `<span class="project-format glitch-text">${tag}</span>`)
                      .join("")}
                  </div>`
                : ""
            }
          </div>
        </article>
      `;
    })
    .join("");

  observeGlitchElements(projectsGrid);
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter, true);
  });
});

/* =========================================================
   6. RENDER 10 SERTIFIKAT (5 AKADEMIK & 5 NON-AKADEMIK)
   ========================================================= */
const academicGrid = document.getElementById("academic-certs-grid");
const nonAcademicGrid = document.getElementById("non-academic-certs-grid");
const certModal = document.getElementById("cert-modal");
const modalClose = document.getElementById("modal-close");
const modalMedia = document.getElementById("modal-media");
const modalIssuer = document.getElementById("modal-issuer");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");

function createCertCardHTML(cert, globalIndex, localIndex) {
  const sideClass = localIndex % 2 === 0 ? "reveal-left" : "reveal-right";
  const imgPath = cert.image || "assets/nama-file.jpg";

  const thumbContent = cert.image
    ? `<img src="${cert.image}" alt="${cert.title}" loading="lazy" onerror="handleCertImgError(this, '${imgPath}')" />`
    : `<div class="cert-placeholder-box">
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
        <span>Taruh foto di: ${imgPath}</span>
      </div>`;

  return `
    <article class="cert-card card ${sideClass}" data-cert-index="${globalIndex}">
      <div class="cert-thumb">${thumbContent}</div>
      <div class="cert-body">
        <span class="cert-issuer glitch-text">${cert.issuer}</span>
        <h3 class="glitch-text">${cert.title}</h3>
        <p class="glitch-text">${cert.description}</p>
        <span class="cert-year glitch-text">${cert.category} • ${cert.year}</span>
      </div>
    </article>
  `;
}

function renderCertificates() {
  if (academicGrid) {
    academicGrid.innerHTML = CERTIFICATES_DATA.map((cert, idx) => ({ cert, idx }))
      .filter((item) => item.cert.category === "Akademik")
      .map((item, localIdx) => createCertCardHTML(item.cert, item.idx, localIdx))
      .join("");
    observeGlitchElements(academicGrid);
  }

  if (nonAcademicGrid) {
    nonAcademicGrid.innerHTML = CERTIFICATES_DATA.map((cert, idx) => ({ cert, idx }))
      .filter((item) => item.cert.category === "Non-Akademik")
      .map((item, localIdx) => createCertCardHTML(item.cert, item.idx, localIdx))
      .join("");
    observeGlitchElements(nonAcademicGrid);
  }

  document.querySelectorAll(".cert-card").forEach((card) => {
    card.addEventListener("click", () => {
      const idx = Number(card.dataset.certIndex);
      openCertModal(CERTIFICATES_DATA[idx]);
    });
  });
}

function openCertModal(cert) {
  if (!certModal || !cert) return;

  modalIssuer.textContent = `${cert.category} • ${cert.issuer} (${cert.year})`;
  modalTitle.textContent = cert.title;
  modalDesc.textContent = cert.description;

  if (cert.image) {
    modalMedia.innerHTML = `<img src="${cert.image}" alt="${cert.title}" onerror="handleModalImgError(this, '${cert.image}')" />`;
  } else {
    modalMedia.innerHTML = `
      <div class="cert-placeholder-box" style="padding: 48px 24px;">
        <span>Belum ada file gambar terpasang.</span>
      </div>
    `;
  }

  certModal.classList.add("open");
  certModal.setAttribute("aria-hidden", "false");
}

function closeCertModal() {
  if (!certModal) return;
  certModal.classList.remove("open");
  certModal.setAttribute("aria-hidden", "true");
}

if (modalClose) modalClose.addEventListener("click", closeCertModal);
if (certModal) {
  certModal.addEventListener("click", (e) => {
    if (e.target === certModal) closeCertModal();
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCertModal();
});

/* =========================================================
   7. TEMA DARK / LIGHT MODE & NAVIGASI MOBILE
   ========================================================= */
const themeToggle = document.getElementById("theme-toggle");
const htmlEl = document.documentElement;
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme) {
  htmlEl.setAttribute("data-theme", savedTheme);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });
}

const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
    });
  });
}

/* =========================================================
   8. SCROLL HANDLER: FLOATING SIDE MENU & SLIDE-IN DARI SAMPING
   ========================================================= */
const sections = document.querySelectorAll("section[id]");
const sideScrollMenu = document.getElementById("side-scroll-menu");
const sideMenuItems = document.querySelectorAll(".side-menu-item");

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;

  if (sideScrollMenu) {
    if (scrollY > 220) {
      sideScrollMenu.classList.add("show");
    } else {
      sideScrollMenu.classList.remove("show");
    }
  }

  const currentPos = scrollY + 140;
  sections.forEach((sec) => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");

    if (currentPos >= top && currentPos < top + height) {
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
      });
      sideMenuItems.forEach((item) => {
        item.classList.toggle("active", item.dataset.target === id);
      });
    }
  });
});

function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal-left, .reveal-right");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* =========================================================
   9. INISIALISASI SAAT HALAMAN DIMUAT
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  renderProjects("all", false);
  renderCertificates();
  initScrollReveal();
  observeGlitchElements(document);
});
