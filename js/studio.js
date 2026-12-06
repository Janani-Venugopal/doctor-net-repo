/**
 * DoctorNet India — Volunteer Update Studio Logic (update.html)
 * Allows volunteers to preview monthly Canva/PDF/Video newsletters and field visits
 * locally and copy properly formatted tab-separated rows matching the AppSheet CSV schema.
 */

(function () {
  "use strict";

  const UTILS = window.DOCTORNET_UTILS;
  if (!UTILS) return;

  const { escapeHtml, extractYoutubeId, showToast, generateId } = UTILS;
  const $ = (s) => document.querySelector(s);

  const tabNl = $("#tabNewsletter");
  const tabFv = $("#tabVisit");
  const formNl = $("#newsletterForm");
  const formFv = $("#visitForm");
  const rowBox = $("#sheetRowPreview");
  const rowText = $("#sheetRowText");
  const savedList = $("#savedPreviewList");

  if (!tabNl || !tabFv || !formNl || !formFv) return;

  const NL_KEY = "dn_custom_newsletters";
  const FV_KEY = "dn_custom_visits";

  function readStorage(key) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      showToast("Unable to save preview in browser storage.");
    }
  }

  function sanitizeTsvCell(val) {
    return String(val ?? "").replace(/[\t\r\n]+/g, " ").trim();
  }

  function switchTab(active) {
    const isNl = active === "newsletter";
    tabNl.classList.toggle("is-active", isNl);
    tabNl.setAttribute("aria-selected", String(isNl));
    tabFv.classList.toggle("is-active", !isNl);
    tabFv.setAttribute("aria-selected", String(!isNl));
    formNl.hidden = !isNl;
    formFv.hidden = isNl;
  }

  tabNl.addEventListener("click", () => switchTab("newsletter"));
  tabFv.addEventListener("click", () => switchTab("visit"));

  function getNewsletterObj() {
    return {
      id: generateId("NL"),
      status: "Published",
      date: $("#nlDate").value.trim(),
      title: $("#nlTitle").value.trim(),
      patients: $("#nlPatients").value.trim(),
      summary: $("#nlSummary").value.trim(),
      canvaUrl: $("#nlCanva").value.trim(),
      pdfUrl: $("#nlPdf").value.trim(),
      videoId: extractYoutubeId($("#nlVideo").value)
    };
  }

  function getVisitObj() {
    const vid = extractYoutubeId($("#fvVideo").value);
    const location = ($("#fvLocation")?.value || "").trim();
    const rawTitle = $("#fvTitle").value.trim();
    return {
      id: generateId("FV"),
      status: "Published",
      date: $("#fvDate").value.trim(),
      location,
      rawTitle,
      title: location ? `${rawTitle} — ${location}` : rawTitle,
      summary: $("#fvSummary").value.trim(),
      videoId: vid,
      videoLabel: vid ? "Watch Field Video" : ""
    };
  }

  function renderSaved() {
    const nls = readStorage(NL_KEY);
    const fvs = readStorage(FV_KEY);
    if (!nls.length && !fvs.length) {
      savedList.innerHTML = "";
      return;
    }

    const nlHtml = nls
      .map(
        (n, idx) => `
          <div class="saved-item">
            <span><strong>Newsletter:</strong> ${escapeHtml(n.title)} (${escapeHtml(n.date)})</span>
            <span class="saved-item__actions">
              <a href="impact.html#newsletters" class="text-link">Preview &rarr;</a>
              <button type="button" class="saved-item__remove" data-remove-type="nl" data-remove-idx="${idx}" aria-label="Remove newsletter preview">&times;</button>
            </span>
          </div>
        `
      )
      .join("");

    const fvHtml = fvs
      .map(
        (v, idx) => `
          <div class="saved-item">
            <span><strong>Field Visit:</strong> ${escapeHtml(v.title)} (${escapeHtml(v.date)})</span>
            <span class="saved-item__actions">
              <a href="impact.html#journal" class="text-link">Preview &rarr;</a>
              <button type="button" class="saved-item__remove" data-remove-type="fv" data-remove-idx="${idx}" aria-label="Remove field visit preview">&times;</button>
            </span>
          </div>
        `
      )
      .join("");

    savedList.innerHTML = `
      <strong class="saved-list__heading">Local Previews Active (${nls.length} newsletters, ${fvs.length} field visits):</strong>
      ${nlHtml}
      ${fvHtml}
    `;
  }

  savedList.addEventListener("click", (e) => {
    const btn = e.target.closest(".saved-item__remove");
    if (!btn) return;
    const key = btn.dataset.removeType === "nl" ? NL_KEY : FV_KEY;
    const idx = Number(btn.dataset.removeIdx);
    const arr = readStorage(key);
    if (idx >= 0 && idx < arr.length) {
      arr.splice(idx, 1);
      writeStorage(key, arr);
      renderSaved();
      showToast("Removed local preview entry.");
    }
  });

  formNl.addEventListener("submit", (e) => {
    e.preventDefault();
    const obj = getNewsletterObj();
    const arr = readStorage(NL_KEY);
    arr.unshift(obj);
    writeStorage(NL_KEY, arr);
    renderSaved();
    showToast("Saved to live site preview! Open Impact -> Newsletters to see it.");
    formNl.reset();
  });

  formFv.addEventListener("submit", (e) => {
    e.preventDefault();
    const obj = getVisitObj();
    const arr = readStorage(FV_KEY);
    arr.unshift(obj);
    writeStorage(FV_KEY, arr);
    renderSaved();
    showToast("Saved to live site preview! Open Impact -> Field Visits to see it.");
    formFv.reset();
  });

  // Matches data/appsheet-template/Newsletters.csv:
  // ID, Status, Date, Title, PatientsMetric, Summary, CanvaURL, PdfURL, VideoID
  $("#copyNlRow").addEventListener("click", async () => {
    const o = getNewsletterObj();
    const tsv = [
      o.id,
      o.status,
      o.date,
      o.title,
      o.patients,
      o.summary,
      o.canvaUrl,
      o.pdfUrl,
      o.videoId
    ]
      .map(sanitizeTsvCell)
      .join("\t");
    rowText.textContent = tsv;
    rowBox.hidden = false;
    try {
      await navigator.clipboard.writeText(tsv);
      showToast("Copied Newsletters row matching Google Sheet columns!");
    } catch {
      showToast("Row generated below — select and copy into Google Sheets.");
    }
  });

  // Matches data/appsheet-template/FieldVisits.csv:
  // ID, Status, Date, Location, Title, Summary, VideoID
  $("#copyFvRow").addEventListener("click", async () => {
    const o = getVisitObj();
    const tsv = [
      o.id,
      o.status,
      o.date,
      o.location,
      o.rawTitle,
      o.summary,
      o.videoId
    ]
      .map(sanitizeTsvCell)
      .join("\t");
    rowText.textContent = tsv;
    rowBox.hidden = false;
    try {
      await navigator.clipboard.writeText(tsv);
      showToast("Copied FieldVisits row matching Google Sheet columns!");
    } catch {
      showToast("Row generated below — select and copy into Google Sheets.");
    }
  });

  $("#clearLocalBtn").addEventListener("click", () => {
    localStorage.removeItem(NL_KEY);
    localStorage.removeItem(FV_KEY);
    renderSaved();
    showToast("Cleared local preview entries.");
  });

  renderSaved();
})();
