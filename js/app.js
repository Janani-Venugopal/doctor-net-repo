/**
 * DoctorNet India — Interactive Web Experience
 * Handles: Programs explorer, 25-district Tamil Nadu & Kerala SVG map,
 * donation impact calculator, 2017-2026 interactive impact chart,
 * press & field journal tabs, testimonials & video lightbox,
 * 30+ volunteer directory filter, Tamil toggle, quick connect, and AppSheet live sync.
 */

(function () {
  "use strict";

  const DATA = window.DOCTORNET_DATA;
  const UTILS = window.DOCTORNET_UTILS;
  if (!DATA || !UTILS) return;

  const {
    escapeHtml,
    showToast,
    formatINR,
    toCanvaEmbedUrl,
    extractYoutubeId,
    normalizeVolunteerGroup,
    isRowVisible,
    fetchCsvTab
  } = UTILS;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* =========================================================================
     Local Volunteer Preview Merge & Live AppSheet Sync
  ========================================================================= */
  function mergeLocalVolunteerUpdates() {
    try {
      const savedNewsletters = JSON.parse(localStorage.getItem("dn_custom_newsletters") || "[]");
      if (Array.isArray(savedNewsletters) && savedNewsletters.length) {
        DATA.monthlyNewsletters = [...savedNewsletters, ...(DATA.monthlyNewsletters || [])];
      }
      const savedVisits = JSON.parse(localStorage.getItem("dn_custom_visits") || "[]");
      if (Array.isArray(savedVisits) && savedVisits.length) {
        DATA.fieldMilestones = [...savedVisits, ...(DATA.fieldMilestones || [])];
      }
    } catch {
      // Ignore storage errors in private browsing contexts
    }
  }

  function renderLiveAppeals(rows) {
    const activeEl = $("#appealsGrid");
    const pastEl = $("#pastAppealsGrid");
    const countEl = $("#pastAppealsCount");
    const ribbonText = $("#urgentRibbonText");
    if (!activeEl) return;

    const isAppealsPage = document.body.dataset.page === "appeals";
    const donateHref = isAppealsPage ? "#donate" : "appeals.html#donate";

    const active = rows.filter((r) => isRowVisible(r.status, ["active", "published"]) && r.patientname);
    const past = rows.filter((r) => isRowVisible(r.status, ["completed", "memorial"]) && r.patientname);

    if (active.length) {
      activeEl.innerHTML = active
        .map((c) => {
          const goal = Number(String(c.goalinr || "").replace(/[^0-9.]/g, "")) || 0;
          const collected = Number(String(c.collectedinr || "").replace(/[^0-9.]/g, "")) || 0;
          const pct = goal > 0 ? Math.min(100, Math.max(6, Math.round((collected / goal) * 100))) : 10;
          const phone = String(c.coordinatorphone || DATA.contact.appealsPhoneClean).replace(/[^0-9]/g, "");
          const coordName = c.coordinatorname || DATA.contact.appealsCoordinator;
          const waText = encodeURIComponent(
            `Hello ${coordName}, I would like to support ${c.patientname}'s medical appeal through DoctorNet India.`
          );
          const headingTag = isAppealsPage ? "h2" : "h3";
          return `
            <article class="appeal-card">
              <div class="appeal-card__top">
                <span class="appeal-tag">${escapeHtml(c.condition || "Verified Medical Appeal")}</span>
                ${c.age ? `<span class="appeal-age">Age ${escapeHtml(c.age)}</span>` : ""}
              </div>
              <${headingTag} class="appeal-card__name">${escapeHtml(c.patientname)}</${headingTag}>
              <p class="appeal-card__hospital">${escapeHtml(c.hospital || "")}</p>
              <p class="appeal-card__story">${escapeHtml(c.story || "")}</p>
              <div class="appeal-progress">
                <div class="appeal-progress__numbers">
                  <span>${collected > 0 ? `<strong>${formatINR(collected)}</strong> collected so far` : "Urgent Support Needed"}</span>
                  ${goal > 0 ? `<span>Goal: <strong>${formatINR(goal)}</strong></span>` : ""}
                </div>
                <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
                  <div class="progress-fill ${collected === 0 ? "progress-fill--urgent" : ""}" style="width: ${pct}%"></div>
                </div>
              </div>
              <div class="appeal-card__actions">
                <a href="https://wa.me/${escapeHtml(phone)}?text=${waText}" target="_blank" rel="noopener" class="btn btn--primary">Support via Coordinator</a>
                <a href="${donateHref}" class="btn btn--ghost-light">Pledge Online</a>
              </div>
            </article>
          `;
        })
        .join("");

      if (ribbonText) {
        const names = active.map((a) => (a.age ? `${a.patientname} (${a.age})` : a.patientname)).join(" & ");
        ribbonText.innerHTML = `<span class="pulse-dot" aria-hidden="true"></span><strong>Urgent Medical Appeals:</strong> Support ${escapeHtml(names)}`;
      }
    }

    if (past.length && pastEl) {
      pastEl.innerHTML = past
        .map((p) => {
          const isMem = String(p.status).toLowerCase() === "memorial";
          const vid = extractYoutubeId(p.videoid);
          return `
            <div class="past-outcome">
              <span class="outcome-badge ${isMem ? "outcome-badge--memorial" : "outcome-badge--success"}">
                ${escapeHtml(p.outcomebadge || (isMem ? "In Loving Memory" : "Completed Successfully"))}
              </span>
              <h4>${escapeHtml(p.patientname)}</h4>
              <p>${escapeHtml(p.story || "")}</p>
              ${
                vid
                  ? `<button type="button" class="text-link-light js-open-video" data-video-id="${escapeHtml(vid)}" data-video-title="${escapeHtml(p.patientname)}">▶ Watch Story Video</button>`
                  : ""
              }
            </div>
          `;
        })
        .join("");
      if (countEl) countEl.textContent = `Past Appeals & Verified Outcomes (${past.length})`;
    }
  }

  function applyLiveStats(rows) {
    const map = {};
    rows.forEach((r) => {
      if (r.key) map[r.key.trim().toLowerCase()] = r;
    });
    const setStat = (id, key, subId) => {
      const entry = map[key];
      const el = $(id);
      if (entry && entry.value && el) el.textContent = entry.value;
      if (entry && entry.sublabel && subId && $(subId)) $(subId).textContent = entry.sublabel;
    };
    setStat("#statPatients", "patientsguided", "#statPatientsSub");
    setStat("#statDoctors", "doctorscount");
    setStat("#statSubsidies", "subsidieslakhs", "#statSubsidiesSub");
    setStat("#statDistricts", "districtscount");
    if (map.urgentribbontext && map.urgentribbontext.value && $("#urgentRibbonText")) {
      $("#urgentRibbonText").innerHTML = `<span class="pulse-dot" aria-hidden="true"></span>${escapeHtml(map.urgentribbontext.value)}`;
    }
  }

  async function syncFromAppSheet() {
    const cfg = window.DOCTORNET_CONFIG?.appSheetCsv || window.DOCTORNET_CONFIG?.googleSheetsCsv;
    if (!cfg) return;
    try {
      const [statsRows, appealRows, nlRows, fvRows, pressRows, volRows] = await Promise.all([
        fetchCsvTab(cfg.stats),
        fetchCsvTab(cfg.appeals),
        fetchCsvTab(cfg.newsletters),
        fetchCsvTab(cfg.fieldVisits),
        fetchCsvTab(cfg.press),
        fetchCsvTab(cfg.volunteers)
      ]);

      if (statsRows && statsRows.length) applyLiveStats(statsRows);
      if (appealRows && appealRows.length) renderLiveAppeals(appealRows);

      if (nlRows && nlRows.length) {
        const mapped = nlRows
          .filter((r) => r.title && isRowVisible(r.status))
          .map((r) => ({
            date: r.date || "Recent",
            title: r.title,
            patients: r.patientsmetric || r.patients || "",
            summary: r.summary || "",
            canvaUrl: r.canvaurl || "",
            pdfUrl: r.pdfurl || "",
            videoId: extractYoutubeId(r.videoid)
          }));
        if (mapped.length) {
          DATA.monthlyNewsletters = mapped;
          renderNewslettersGrid();
        }
      }

      if (fvRows && fvRows.length) {
        const mapped = fvRows
          .filter((r) => r.title && isRowVisible(r.status))
          .map((r) => {
            const vid = extractYoutubeId(r.videoid);
            return {
              date: r.date || "Field Visit",
              title: r.location ? `${r.title} — ${r.location}` : r.title,
              summary: r.summary || "",
              videoId: vid,
              videoLabel: vid ? "Watch Field Video" : ""
            };
          });
        if (mapped.length) {
          DATA.fieldMilestones = mapped;
          renderMilestonesList();
        }
      }

      if (pressRows && pressRows.length) {
        const mapped = pressRows
          .filter((r) => r.title && isRowVisible(r.status))
          .map((r) => ({
            outlet: r.outlet || "Media Feature",
            date: r.date || "",
            title: r.title,
            blurb: r.blurb || "",
            url: r.articleurl || null
          }));
        if (mapped.length) {
          DATA.press = mapped;
          renderPressGrid();
        }
      }

      if (volRows && volRows.length) {
        const mapped = volRows
          .filter((r) => r.name && isRowVisible(r.status, ["active", "memorial", "published", ""]))
          .map((r) => {
            const grp = normalizeVolunteerGroup(r.group);
            return {
              name: r.name,
              group: grp.id,
              groupLabel: grp.label,
              role: r.role || "",
              memorial: String(r.status || "").toLowerCase() === "memorial"
            };
          });
        if (mapped.length) {
          DATA.volunteers = mapped;
          updateVolunteerCounts();
          const activeBtn = $("#volunteerFilters .pill.is-active");
          renderVolunteersList(activeBtn ? activeBtn.dataset.group : "navigation");
        }
      }
    } catch {
      // Gracefully keep built-in content if offline or CORS restricted
    }
  }

  /* =========================================================================
     1. Top Ribbon, Sticky Header, Mobile Drawer & Scroll Spy
  ========================================================================= */
  function initNavigation() {
    const ribbon = $("#urgentRibbon");
    const closeRibbon = $("#closeRibbon");
    if (ribbon && closeRibbon) {
      closeRibbon.addEventListener("click", () => {
        ribbon.hidden = true;
        try {
          sessionStorage.setItem("dn_ribbon_dismissed", "1");
        } catch {
          // Ignore storage errors
        }
      });
    }

    const header = $("#siteHeader");
    const onScroll = () => {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const toggle = $("#navToggle");
    const drawer = $("#mobileDrawer");
    if (toggle && drawer) {
      toggle.addEventListener("click", () => {
        const isOpen = !drawer.hidden;
        drawer.hidden = isOpen;
        toggle.setAttribute("aria-expanded", String(!isOpen));
      });
      $$(".mobile-link", drawer).forEach((link) => {
        link.addEventListener("click", () => {
          drawer.hidden = true;
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    const navLinks = $$(".site-nav .nav-link").filter((a) => (a.getAttribute("href") || "").startsWith("#"));
    const sectionIds = navLinks.map((a) => a.getAttribute("href").slice(1));
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((a) => {
                a.classList.toggle("is-active", a.getAttribute("href") === "#" + id);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  /* =========================================================================
     2. Smooth Count-Up for Impact Ledger Numbers
  ========================================================================= */
  function initCountUp() {
    const nums = $$(".ledger-item__num[data-count]");
    if (!nums.length || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animateNum = (el) => {
      const target = Number(el.dataset.count);
      const prefix = el.dataset.prefix || "";
      const suffix = el.dataset.suffix || "";
      const duration = 900;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = Math.round(target * eased);
        el.textContent = prefix + val.toLocaleString("en-IN") + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateNum(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    nums.forEach((el) => obs.observe(el));
  }

  /* =========================================================================
     3. Beyond Curative Guidance — Interactive Program Explorer
  ========================================================================= */
  function initPrograms() {
    const tabsEl = $("#programTabs");
    const panelEl = $("#programPanel");
    if (!tabsEl || !panelEl) return;

    let activeId = DATA.programs[0].id;

    function renderTabs() {
      tabsEl.innerHTML = DATA.programs
        .map(
          (p) => `
          <button type="button"
            class="program-tab ${p.id === activeId ? "is-active" : ""}"
            role="tab"
            aria-selected="${p.id === activeId}"
            data-program-id="${escapeHtml(p.id)}">
            <span class="program-tab__tag">${escapeHtml(p.tag)}</span>
            <span class="program-tab__title">${escapeHtml(p.title)}</span>
            <span class="program-tab__metric">${escapeHtml(p.metric)}</span>
          </button>
        `
        )
        .join("");
    }

    function renderPanel() {
      const p = DATA.programs.find((item) => item.id === activeId) || DATA.programs[0];
      let actionHtml = "";
      if (p.videoId) {
        actionHtml = `
          <div class="program-panel__cta">
            <button type="button" class="btn btn--outline btn--sm js-open-video"
              data-video-id="${escapeHtml(p.videoId)}"
              data-video-title="${escapeHtml(p.videoLabel)}">
              ▶ ${escapeHtml(p.videoLabel)}
            </button>
          </div>
        `;
      } else if (p.externalLink) {
        actionHtml = `
          <div class="program-panel__cta">
            <a href="${escapeHtml(p.externalLink)}" target="_blank" rel="noopener" class="btn btn--outline btn--sm">
              ${escapeHtml(p.externalLabel)} ↗
            </a>
          </div>
        `;
      }

      panelEl.innerHTML = `
        <div class="program-panel__media">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageCaption)}" />
          <span class="program-panel__caption">${escapeHtml(p.imageCaption)}</span>
        </div>
        <div class="program-panel__body">
          <div class="program-panel__meta">
            <span class="eyebrow eyebrow--muted" style="margin:0">${escapeHtml(p.tag)}</span>
            <span class="program-panel__period">${escapeHtml(p.period)}</span>
          </div>
          <h3 class="program-panel__title">${escapeHtml(p.title)}</h3>
          <p class="program-panel__summary">${escapeHtml(p.summary)}</p>
          <ul class="program-highlights">
            ${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>
          <div class="program-stats-row">
            ${p.breakdown
              .map(
                (b) => `
              <div class="p-stat">
                <strong>${escapeHtml(b.value)}</strong>
                <span>${escapeHtml(b.label)}</span>
              </div>
            `
              )
              .join("")}
          </div>
          ${actionHtml}
        </div>
      `;
    }

    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".program-tab");
      if (!btn) return;
      activeId = btn.dataset.programId;
      renderTabs();
      renderPanel();
    });

    renderTabs();
    renderPanel();
  }

  /* =========================================================================
     4. Interactive Tamil Nadu & Kerala 25-District SVG Map
  ========================================================================= */
  function initDistrictMap() {
    const markersGroup = $("#mapMarkers");
    const spotlightEl = $("#districtSpotlight");
    const filterGroup = $("#mapFilterPills");
    const hubsEl = $("#quickHubChips");
    if (!markersGroup || !spotlightEl) return;

    const SVG_NS = "http://www.w3.org/2000/svg";
    let currentFilter = "all";
    let selectedId = "coimbatore";

    const keyHubIds = [
      "coimbatore",
      "vellore",
      "gudalur",
      "kodaikanal",
      "perambalur",
      "sittilingi",
      "chennai",
      "marayoor",
      "oddanchatram"
    ];

    const alwaysLabeled = new Set(["chennai", "vellore", "coimbatore", "madurai", "gudalur", "tirunelveli"]);

    function renderSpotlight(d) {
      if (!d) return;
      const regionText = d.region === "tribal" ? "Tribal Belt / Kerala Outreach" : "Tamil Nadu District Network";
      spotlightEl.innerHTML = `
        <span class="district-spotlight__badge">${escapeHtml(d.badge)} · ${escapeHtml(regionText)}</span>
        <h3 class="district-spotlight__name">${escapeHtml(d.name)}</h3>
        <p class="district-spotlight__note">${escapeHtml(d.note)}</p>
      `;
    }

    function renderQuickHubs() {
      if (!hubsEl) return;
      hubsEl.innerHTML = keyHubIds
        .map((id) => {
          const d = DATA.districts.find((item) => item.id === id);
          if (!d) return "";
          return `
            <button type="button" class="hub-chip ${d.id === selectedId ? "is-active" : ""}" data-district="${escapeHtml(d.id)}">
              ${escapeHtml(d.name)}
            </button>
          `;
        })
        .join("");
    }

    function renderMarkers() {
      markersGroup.innerHTML = "";
      DATA.districts.forEach((d) => {
        const g = document.createElementNS(SVG_NS, "g");
        const isMatch = currentFilter === "all" || d.region === currentFilter;
        const isSelected = d.id === selectedId;
        g.setAttribute("class", `map-marker ${isSelected ? "is-selected" : ""} ${!isMatch ? "is-dimmed" : ""}`);
        g.setAttribute("tabindex", isMatch ? "0" : "-1");
        g.setAttribute("role", "button");
        g.setAttribute("aria-label", `${d.name}: ${d.badge}`);
        g.dataset.district = d.id;

        const color = d.region === "tribal" ? "#C9551E" : "#1F5433";

        const pulse = document.createElementNS(SVG_NS, "circle");
        pulse.setAttribute("class", "map-marker__pulse");
        pulse.setAttribute("cx", d.x);
        pulse.setAttribute("cy", d.y);
        pulse.setAttribute("r", "8");
        pulse.setAttribute("stroke", color);
        g.appendChild(pulse);

        const hit = document.createElementNS(SVG_NS, "circle");
        hit.setAttribute("cx", d.x);
        hit.setAttribute("cy", d.y);
        hit.setAttribute("r", "12");
        hit.setAttribute("fill", "transparent");
        g.appendChild(hit);

        const dot = document.createElementNS(SVG_NS, "circle");
        dot.setAttribute("class", "map-marker__dot");
        dot.setAttribute("cx", d.x);
        dot.setAttribute("cy", d.y);
        dot.setAttribute("r", isSelected ? "7.5" : "5.2");
        dot.setAttribute("fill", color);
        dot.setAttribute("stroke", "#ffffff");
        dot.setAttribute("stroke-width", isSelected ? "2.4" : "1.5");
        g.appendChild(dot);

        if (isSelected || (alwaysLabeled.has(d.id) && isMatch)) {
          const label = document.createElementNS(SVG_NS, "text");
          label.setAttribute("class", "map-marker__label");
          const dx = d.x > 260 ? -9 : 9;
          label.setAttribute("x", d.x + dx);
          label.setAttribute("y", d.y + 3);
          label.setAttribute("text-anchor", d.x > 260 ? "end" : "start");
          label.textContent = d.name.replace(/\s*\(.*?\)/, "");
          g.appendChild(label);
        }

        const selectDistrict = () => {
          selectedId = d.id;
          renderMarkers();
          renderSpotlight(d);
          renderQuickHubs();
        };

        g.addEventListener("mouseenter", selectDistrict);
        g.addEventListener("click", selectDistrict);
        g.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            selectDistrict();
          }
        });

        markersGroup.appendChild(g);
      });
    }

    if (filterGroup) {
      filterGroup.addEventListener("click", (e) => {
        const btn = e.target.closest(".pill");
        if (!btn) return;
        currentFilter = btn.dataset.filter;
        $$(".pill", filterGroup).forEach((b) => b.classList.toggle("is-active", b === btn));

        const current = DATA.districts.find((d) => d.id === selectedId);
        if (currentFilter !== "all" && current && current.region !== currentFilter) {
          const firstMatch = DATA.districts.find((d) => d.region === currentFilter);
          if (firstMatch) selectedId = firstMatch.id;
        }
        renderMarkers();
        renderSpotlight(DATA.districts.find((d) => d.id === selectedId));
        renderQuickHubs();
      });
    }

    if (hubsEl) {
      hubsEl.addEventListener("click", (e) => {
        const chip = e.target.closest(".hub-chip");
        if (!chip) return;
        const d = DATA.districts.find((item) => item.id === chip.dataset.district);
        if (!d) return;
        currentFilter = "all";
        if (filterGroup) {
          $$(".pill", filterGroup).forEach((b) => b.classList.toggle("is-active", b.dataset.filter === "all"));
        }
        selectedId = d.id;
        renderMarkers();
        renderSpotlight(d);
        renderQuickHubs();
      });
    }

    renderMarkers();
    renderSpotlight(DATA.districts.find((d) => d.id === selectedId));
    renderQuickHubs();
  }

  /* =========================================================================
     5. Past Appeals Drawer & Donation Impact Calculator
  ========================================================================= */
  function initAppealsAndDonate() {
    const pastToggle = $("#pastAppealsToggle");
    const pastBody = $("#pastAppealsBody");
    if (pastToggle && pastBody) {
      pastToggle.addEventListener("click", () => {
        const isOpen = pastToggle.getAttribute("aria-expanded") === "true";
        pastToggle.setAttribute("aria-expanded", String(!isOpen));
        pastBody.hidden = isOpen;
      });
    }

    const tierSelector = $("#tierSelector");
    const previewEl = $("#impactPreview");
    const customInput = $("#customAmountInput");
    if (!tierSelector || !previewEl) return;

    let selectedAmount = DATA.donationTiers[1].amount;

    function renderTierButtons() {
      tierSelector.innerHTML = DATA.donationTiers
        .map(
          (t) => `
          <button type="button" class="tier-btn ${t.amount === selectedAmount ? "is-active" : ""}" data-amount="${t.amount}">
            ${escapeHtml(t.label)}
          </button>
        `
        )
        .join("");
    }

    function renderImpact(amount) {
      const n = Math.max(100, Number(amount) || 500);
      const exactTier = DATA.donationTiers.find((t) => t.amount === n);

      if (exactTier) {
        previewEl.innerHTML = `
          <div class="impact-preview__amount">${escapeHtml(exactTier.label)}</div>
          <div class="impact-preview__title">${escapeHtml(exactTier.title)}</div>
          <p class="impact-preview__desc">${escapeHtml(exactTier.description)}</p>
          <span class="impact-preview__tag">${escapeHtml(exactTier.impactTag)}</span>
        `;
        return;
      }

      let title = "Direct Patient Care Contribution";
      let desc = "";
      const tag = "100% Volunteer-Run · Direct Patient Benefit";

      if (n < 2000) {
        const visits = Math.max(1, Math.round(n / 500));
        title = `Supports ~${visits} Village-to-Hospital Visit${visits > 1 ? "s" : ""}`;
        desc = `Your contribution of ${formatINR(n)} helps cover travel, registration, and guided first specialist visits for rural families.`;
      } else if (n < 10000) {
        const tests = Math.max(1, Math.floor(n / 2000));
        title = `Covers ~${tests} Diagnostic Test Panel${tests > 1 ? "s" : ""}`;
        desc = `Your contribution of ${formatINR(n)} funds essential labs, scans, and specialist diagnostic follow-ups so families aren't turned away.`;
      } else if (n < 50000) {
        const months = Math.max(1, Math.floor(n / 10000));
        title = `Sustains ${months} Month${months > 1 ? "s" : ""} of Oncology / Chronic Follow-Up`;
        desc = `Your contribution of ${formatINR(n)} supports chemotherapy cycles, medicines, and volunteer-accompanied hospital visits.`;
      } else {
        title = "Co-Funds Critical Surgery or Bone Marrow Transplant";
        desc = `Your generous contribution of ${formatINR(n)} directly bridges life-saving hospitalization costs alongside charitable subsidies and government schemes.`;
      }

      previewEl.innerHTML = `
        <div class="impact-preview__amount">${formatINR(n)}</div>
        <div class="impact-preview__title">${escapeHtml(title)}</div>
        <p class="impact-preview__desc">${escapeHtml(desc)}</p>
        <span class="impact-preview__tag">${escapeHtml(tag)}</span>
      `;
    }

    tierSelector.addEventListener("click", (e) => {
      const btn = e.target.closest(".tier-btn");
      if (!btn) return;
      selectedAmount = Number(btn.dataset.amount);
      if (customInput) customInput.value = "";
      renderTierButtons();
      renderImpact(selectedAmount);
    });

    if (customInput) {
      customInput.addEventListener("input", () => {
        const val = Number(customInput.value);
        if (val >= 100) {
          selectedAmount = null;
          renderTierButtons();
          renderImpact(val);
        }
      });
    }

    renderTierButtons();
    renderImpact(selectedAmount);
  }

  /* =========================================================================
     6. Nine Years of Impact — Tabbed Reports Chart, Press & Field Journal
  ========================================================================= */
  function initImpactSection() {
    const modeTabs = $("#impactModeTabs");
    const panels = {
      reports: $("#panel-reports"),
      newsletters: $("#panel-newsletters"),
      press: $("#panel-press"),
      journal: $("#panel-journal")
    };

    function activateImpactMode(mode) {
      if (!panels[mode] || !modeTabs) return;
      $$(".seg-tab", modeTabs).forEach((t) => {
        const active = t.dataset.mode === mode;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      Object.entries(panels).forEach(([k, el]) => {
        if (el) el.hidden = k !== mode;
      });
    }

    if (modeTabs) {
      modeTabs.addEventListener("click", (e) => {
        const tab = e.target.closest(".seg-tab");
        if (!tab) return;
        activateImpactMode(tab.dataset.mode);
      });
      const syncHashTab = () => {
        const hashMode = window.location.hash.replace("#", "").toLowerCase();
        if (panels[hashMode]) activateImpactMode(hashMode);
      };
      syncHashTab();
      window.addEventListener("hashchange", syncHashTab);
    }

    const chartEl = $("#timelineChart");
    const detailEl = $("#timelineDetail");
    if (chartEl && detailEl) {
      const chronological = [...DATA.timeline].reverse();
      const maxPatients = Math.max(...chronological.map((item) => item.patients));
      let activeYearId = DATA.timeline[0].id;

      function renderChart() {
        chartEl.innerHTML = chronological
          .map((item) => {
            const pct = Math.max(14, Math.round((item.patients / maxPatients) * 100));
            return `
              <button type="button" class="bar-col ${item.id === activeYearId ? "is-active" : ""}" data-year-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(item.range)}: ${item.patients} patients">
                <span class="bar-col__val">${item.patients}</span>
                <span class="bar-col__bar" style="height:${pct}%"></span>
                <span class="bar-col__year">${escapeHtml(item.year)}</span>
              </button>
            `;
          })
          .join("");
      }

      function renderDetail() {
        const item = DATA.timeline.find((t) => t.id === activeYearId) || DATA.timeline[0];
        const videosHtml = item.videos.length
          ? `<div class="timeline-videos">
              ${item.videos
                .map(
                  (v) => `
                  <button type="button" class="btn btn--outline btn--sm js-open-video"
                    data-video-id="${escapeHtml(v.id)}"
                    data-video-title="${escapeHtml(v.title)}">
                    ▶ ${escapeHtml(v.title)}
                  </button>
                `
                )
                .join("")}
            </div>`
          : "";

        detailEl.innerHTML = `
          <span class="timeline-detail__range">${escapeHtml(item.range)}</span>
          <h3 class="timeline-detail__title">${escapeHtml(item.headline)}</h3>
          <div class="timeline-detail__metrics">
            <div class="t-metric">
              <span>Patients</span>
              <strong>${escapeHtml(item.patientsLabel)}</strong>
            </div>
            <div class="t-metric">
              <span>Subsidies / Support</span>
              <strong>${escapeHtml(item.subsidyLabel)}</strong>
            </div>
            <div class="t-metric">
              <span>Key Outcome</span>
              <strong>${escapeHtml(item.surgeries)}</strong>
            </div>
          </div>
          <p class="timeline-detail__summary">${escapeHtml(item.summary)}</p>
          ${videosHtml}
        `;
      }

      chartEl.addEventListener("click", (e) => {
        const col = e.target.closest(".bar-col");
        if (!col) return;
        activeYearId = col.dataset.yearId;
        renderChart();
        renderDetail();
      });

      renderChart();
      renderDetail();
    }

    renderNewslettersGrid();
    renderPressGrid();
    renderMilestonesList();
  }

  function renderPressGrid() {
    const pressGrid = $("#pressGrid");
    if (!pressGrid) return;
    pressGrid.innerHTML = DATA.press
      .map(
        (item) => `
        <article class="press-card">
          <div class="press-card__meta">
            <span>${escapeHtml(item.outlet)}</span>
            <span class="press-card__date">${escapeHtml(item.date)}</span>
          </div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.blurb)}</p>
          <div style="display:flex;gap:0.85rem;flex-wrap:wrap">
            ${
              item.url
                ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener" class="press-card__link">Read Feature ↗</a>`
                : `<span class="press-card__date">Print / Broadcast Feature</span>`
            }
            ${
              item.secondaryUrl
                ? `<a href="${escapeHtml(item.secondaryUrl)}" target="_blank" rel="noopener" class="press-card__link">${escapeHtml(item.secondaryLabel || "More")} ↗</a>`
                : ""
            }
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderNewslettersGrid() {
    const grid = $("#newsletterGrid");
    if (!grid || !DATA.monthlyNewsletters) return;
    grid.innerHTML = DATA.monthlyNewsletters
      .map((n) => {
        const formatBadge = n.canvaUrl
          ? `<span class="newsletter-badge newsletter-badge--canva">Canva</span>`
          : n.videoId
          ? `<span class="newsletter-badge">Video</span>`
          : `<span class="newsletter-badge">PDF</span>`;

        const buttons = [];
        if (n.canvaUrl) {
          buttons.push(
            `<button type="button" class="btn btn--primary btn--sm js-open-canva" data-canva-url="${escapeHtml(n.canvaUrl)}" data-title="${escapeHtml(n.title)}">Read Canva Edition</button>`
          );
        }
        if (n.videoId) {
          buttons.push(
            `<button type="button" class="btn btn--outline btn--sm js-open-video" data-video-id="${escapeHtml(n.videoId)}" data-video-title="${escapeHtml(n.title)}">▶ Watch Video</button>`
          );
        }
        if (n.pdfUrl) {
          buttons.push(
            `<a href="${escapeHtml(n.pdfUrl)}" target="_blank" rel="noopener" class="btn btn--outline btn--sm">Open PDF ↗</a>`
          );
        }

        return `
          <article class="newsletter-card">
            <div class="newsletter-card__top">
              <span class="newsletter-card__date">${escapeHtml(n.date)}</span>
              ${formatBadge}
            </div>
            <h4>${escapeHtml(n.title)}</h4>
            ${n.patients ? `<div class="newsletter-card__stat">${escapeHtml(n.patients)}</div>` : ""}
            <p>${escapeHtml(n.summary)}</p>
            <div class="newsletter-card__actions">${buttons.join("")}</div>
          </article>
        `;
      })
      .join("");
  }

  function renderMilestonesList() {
    const milestonesList = $("#milestonesList");
    if (!milestonesList) return;
    milestonesList.innerHTML = DATA.fieldMilestones
      .map(
        (m) => `
        <article class="milestone-item">
          <span class="milestone-item__date">${escapeHtml(m.date)}</span>
          <h3>${escapeHtml(m.title)}</h3>
          <p>${escapeHtml(m.summary)}</p>
          ${
            m.videoId
              ? `<button type="button" class="milestone-item__btn js-open-video"
                  data-video-id="${escapeHtml(m.videoId)}"
                  data-video-title="${escapeHtml(m.title)}">
                  ▶ ${escapeHtml(m.videoLabel || "Watch Video")}
                </button>`
              : ""
          }
        </article>
      `
      )
      .join("");
  }

  /* =========================================================================
     7. Testimonials, Video Messages, Leadership & 30+ Volunteer Directory
  ========================================================================= */
  function initCommunity() {
    const filtersEl = $("#testimonialFilters");
    const quotesGrid = $("#quotesGrid");

    function renderQuotes(cat) {
      if (!quotesGrid) return;
      const items =
        cat === "featured"
          ? DATA.testimonials.filter((t) => t.featured)
          : DATA.testimonials.filter((t) => t.category === cat);

      quotesGrid.innerHTML = items
        .map(
          (t) => `
          <blockquote class="quote-card" style="margin:0">
            <div>
              <div class="quote-card__mark" aria-hidden="true">“</div>
              <p class="quote-card__text">${escapeHtml(t.quote)}</p>
            </div>
            <footer class="quote-card__author">
              <strong>${escapeHtml(t.author)}</strong>
              <span>${escapeHtml(t.role)}${t.date ? " · " + escapeHtml(t.date) : ""}</span>
            </footer>
          </blockquote>
        `
        )
        .join("");
    }

    if (filtersEl) {
      filtersEl.addEventListener("click", (e) => {
        const btn = e.target.closest(".pill");
        if (!btn) return;
        $$(".pill", filtersEl).forEach((b) => b.classList.toggle("is-active", b === btn));
        renderQuotes(btn.dataset.cat);
      });
    }
    renderQuotes("featured");

    const videoCardsGrid = $("#videoCardsGrid");
    if (videoCardsGrid) {
      videoCardsGrid.innerHTML = DATA.videoTestimonials
        .map(
          (v) => `
          <button type="button" class="video-card js-open-video"
            data-video-id="${escapeHtml(v.id)}"
            data-video-title="${escapeHtml(v.speaker)} — ${escapeHtml(v.title)}">
            <span class="video-card__play" aria-hidden="true">▶</span>
            <span class="video-card__meta">
              <strong>${escapeHtml(v.speaker)}</strong>
              <span>${escapeHtml(v.org)}</span>
            </span>
          </button>
        `
        )
        .join("");
    }

    const foundersGrid = $("#foundersGrid");
    if (foundersGrid) {
      foundersGrid.innerHTML = DATA.leadership.cofounders
        .map(
          (f) => `
          <article class="leader-card">
            <span class="leader-card__role">${escapeHtml(f.role)}</span>
            <h3>${escapeHtml(f.name)}</h3>
            <p class="leader-card__creds">${escapeHtml(f.credentials)}</p>
            <p class="leader-card__bio">${escapeHtml(f.bio)}</p>
          </article>
        `
        )
        .join("");
    }

    const trusteesGrid = $("#trusteesGrid");
    if (trusteesGrid) {
      trusteesGrid.innerHTML = DATA.leadership.trustees
        .map(
          (t) => `
          <article class="trustee-card">
            <span class="leader-card__role">${escapeHtml(t.role)}</span>
            <h4>${escapeHtml(t.name)}</h4>
            <p>${escapeHtml(t.bio)}</p>
          </article>
        `
        )
        .join("");
    }

    const volFilters = $("#volunteerFilters");
    if (volFilters) {
      volFilters.addEventListener("click", (e) => {
        const btn = e.target.closest(".pill");
        if (!btn) return;
        $$(".pill", volFilters).forEach((b) => b.classList.toggle("is-active", b === btn));
        renderVolunteersList(btn.dataset.group);
      });
    }
    updateVolunteerCounts();
    renderVolunteersList("navigation");
  }

  function updateVolunteerCounts() {
    const volFilters = $("#volunteerFilters");
    if (!volFilters) return;
    const labels = {
      navigation: "Navigation & Insurance",
      renal: "Renal Support",
      cancer: "Cancer Support",
      abled: "Differently Abled",
      outreach: "Field & Tribal"
    };
    $$(".pill", volFilters).forEach((btn) => {
      const grp = btn.dataset.group;
      const count = DATA.volunteers.filter((v) => v.group === grp).length;
      if (labels[grp]) btn.textContent = `${labels[grp]} (${count})`;
    });
  }

  function renderVolunteersList(group) {
    const volGrid = $("#volunteerGrid");
    if (!volGrid) return;
    const list = DATA.volunteers.filter((v) => v.group === group);
    volGrid.innerHTML = list
      .map((v) => {
        const initial = v.name.replace(/^Mrs\.\s*/i, "").charAt(0).toUpperCase();
        return `
          <div class="vol-card ${v.memorial ? "vol-card--memorial" : ""}">
            <span class="vol-avatar" aria-hidden="true">${escapeHtml(initial)}</span>
            <div>
              <strong>${escapeHtml(v.name)}</strong>
              <span>${escapeHtml(v.role)}</span>
            </div>
          </div>
        `;
      })
      .join("");
  }

  /* =========================================================================
     8. Contact Section: Tamil Toggle, Copy Button & Quick Connect Composer
  ========================================================================= */
  function initContact() {
    const langBtns = $$(".lang-btn[data-lang]");
    const copyEn = $("#contactCopyEn");
    const copyTa = $("#contactCopyTa");

    langBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.dataset.lang;
        langBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        if (copyEn) copyEn.hidden = lang === "ta";
        if (copyTa) copyTa.hidden = lang !== "ta";
      });
    });

    $$(".copy-chip[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const text = btn.dataset.copy;
        try {
          await navigator.clipboard.writeText(text);
          showToast(`Copied ${text}`);
        } catch {
          showToast(text);
        }
      });
    });

    const modesEl = $("#connectModes");
    const formEl = $("#connectForm");
    const emailBtn = $("#sendEmailBtn");
    let currentIntent = "Refer a Patient";

    if (modesEl) {
      modesEl.addEventListener("click", (e) => {
        const btn = e.target.closest(".pill");
        if (!btn) return;
        currentIntent = btn.dataset.intent;
        $$(".pill", modesEl).forEach((b) => b.classList.toggle("is-active", b === btn));
      });
    }

    function buildMessage() {
      const name = ($("#cfName")?.value || "").trim() || "A supporter";
      const location = ($("#cfLocation")?.value || "").trim();
      const note = ($("#cfMessage")?.value || "").trim();
      return [
        "Hello Aravindan & Abirami (DoctorNet India),",
        `Topic: ${currentIntent}`,
        `Name: ${name}`,
        location ? `District / Org: ${location}` : null,
        note ? `Message: ${note}` : null
      ]
        .filter(Boolean)
        .join("\n");
    }

    if (formEl) {
      formEl.addEventListener("submit", (e) => {
        e.preventDefault();
        const url = `https://wa.me/${DATA.contact.phonePrimaryClean}?text=${encodeURIComponent(buildMessage())}`;
        window.open(url, "_blank", "noopener");
      });
    }

    if (emailBtn) {
      emailBtn.addEventListener("click", () => {
        const subject = `DoctorNet India — ${currentIntent}`;
        const mailto = `mailto:${DATA.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildMessage())}`;
        window.location.href = mailto;
      });
    }
  }

  /* =========================================================================
     9. Accessible Modals (Video Lightbox + Canva Reader + Official Forms)
  ========================================================================= */
  function initModals() {
    const videoModal = $("#videoModal");
    const videoTitle = $("#videoModalTitle");
    const videoWrap = $("#videoFrameWrap");

    const formModal = $("#formModal");
    const formTitle = $("#formModalTitle");
    const formDirect = $("#formDirectLink");
    const formWrap = $("#formFrameWrap");

    let lastFocusedEl = null;

    function openModal(modal, triggerEl) {
      lastFocusedEl = triggerEl || document.activeElement;
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      const closeBtn = modal.querySelector("[data-close-modal]");
      if (closeBtn) closeBtn.focus();
    }

    function closeAll() {
      let closed = false;
      if (videoModal && !videoModal.hidden) {
        videoModal.hidden = true;
        if (videoWrap) videoWrap.innerHTML = "";
        closed = true;
      }
      if (formModal && !formModal.hidden) {
        formModal.hidden = true;
        if (formWrap) formWrap.innerHTML = "";
        closed = true;
      }
      if (closed) {
        document.body.style.overflow = "";
        if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
          lastFocusedEl.focus();
          lastFocusedEl = null;
        }
      }
    }

    document.addEventListener("click", (e) => {
      const vidBtn = e.target.closest(".js-open-video");
      if (vidBtn && videoModal && videoWrap) {
        const id = extractYoutubeId(vidBtn.dataset.videoId);
        if (!id) {
          showToast("Video link is unavailable.");
          return;
        }
        const title = vidBtn.dataset.videoTitle || "DoctorNet India Video";
        if (videoTitle) videoTitle.textContent = title;
        videoWrap.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="${escapeHtml(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
        openModal(videoModal, vidBtn);
        return;
      }

      const canvaBtn = e.target.closest(".js-open-canva");
      if (canvaBtn && formModal && formWrap) {
        const rawUrl = canvaBtn.dataset.canvaUrl;
        const embedUrl = toCanvaEmbedUrl(rawUrl);
        const title = canvaBtn.dataset.title || "Canva Newsletter";
        if (formTitle) formTitle.textContent = title;
        if (formDirect) formDirect.href = rawUrl;
        formWrap.innerHTML = `<iframe src="${escapeHtml(embedUrl)}" title="${escapeHtml(title)}" allowfullscreen>Loading Canva newsletter...</iframe>`;
        openModal(formModal, canvaBtn);
        return;
      }

      const formBtn = e.target.closest(".js-open-form");
      if (formBtn && formModal && formWrap) {
        const type = formBtn.dataset.form;
        const isPledge = type === "pledge";
        const embedUrl = isPledge ? DATA.contact.pledgeFormEmbed : DATA.contact.volunteerFormEmbed;
        const directUrl = isPledge ? DATA.contact.pledgeFormDirect : DATA.contact.volunteerFormDirect;
        const title = isPledge ? "DoctorNet India — Pledge for 2026" : "Volunteer & Collaboration Form";

        if (formTitle) formTitle.textContent = title;
        if (formDirect) formDirect.href = directUrl;
        formWrap.innerHTML = `<iframe src="${escapeHtml(embedUrl)}" title="${escapeHtml(title)}">Loading form...</iframe>`;
        openModal(formModal, formBtn);
        return;
      }

      if (e.target.closest("[data-close-modal]") || e.target === videoModal || e.target === formModal) {
        closeAll();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAll();
    });
  }

  /* =========================================================================
     Bootstrap
  ========================================================================= */
  document.addEventListener("DOMContentLoaded", () => {
    mergeLocalVolunteerUpdates();
    initNavigation();
    initCountUp();
    initPrograms();
    initDistrictMap();
    initAppealsAndDonate();
    initImpactSection();
    initCommunity();
    initContact();
    initModals();
    syncFromAppSheet();
  });
})();
