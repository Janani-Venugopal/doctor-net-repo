/**
 * DoctorNet India — Shared Utility Functions
 * Pure formatting, escaping, URL parsing, CSV parsing, and toast helpers
 * shared across main pages (app.js) and the Volunteer Update Studio (studio.js).
 */

(function () {
  "use strict";

  let toastTimer = null;

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message, durationMs = 2600) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, durationMs);
  }

  function formatINR(num) {
    const value = Number(num);
    if (!Number.isFinite(value)) return "₹0";
    return "₹" + value.toLocaleString("en-IN");
  }

  function toCanvaEmbedUrl(url) {
    if (!url) return "";
    const clean = String(url).trim();
    if (!/canva\.com\/design\//i.test(clean)) return clean;
    const base = clean.split("?")[0].replace(/\/(edit|watch|view)\/?$/i, "/view");
    return `${base}?embed`;
  }

  function extractYoutubeId(input) {
    if (!input) return "";
    const s = String(input).trim();
    const match = s.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
    if (match) return match[1];
    return /^[A-Za-z0-9_-]{11}$/.test(s) ? s : "";
  }

  function normalizeVolunteerGroup(raw) {
    const v = String(raw || "").toLowerCase();
    if (v.includes("renal") || v.includes("kidney")) {
      return { id: "renal", label: "Renal Support Group" };
    }
    if (v.includes("cancer") || v.includes("oncol")) {
      return { id: "cancer", label: "Cancer Support Group" };
    }
    if (v.includes("abled") || v.includes("disab")) {
      return { id: "abled", label: "Differently Abled Support" };
    }
    if (v.includes("field") || v.includes("tribal") || v.includes("outreach")) {
      return { id: "outreach", label: "Field, Tribal & School Outreach" };
    }
    return { id: "navigation", label: "Patient Navigation & Insurance" };
  }

  function isRowVisible(status, allowed = ["published", "active", ""]) {
    const s = String(status || "").trim().toLowerCase();
    return allowed.includes(s);
  }

  function parseCsv(text) {
    const rows = [];
    let row = [];
    let cell = "";
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (inQuotes) {
        if (ch === '"' && text[i + 1] === '"') {
          cell += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          cell += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(cell.trim());
        cell = "";
      } else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && text[i + 1] === "\n") i++;
        row.push(cell.trim());
        if (row.some(Boolean)) rows.push(row);
        row = [];
        cell = "";
      } else {
        cell += ch;
      }
    }

    if (cell || row.length) {
      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);
    }

    if (rows.length < 2) return [];
    const headers = rows[0].map((h) => h.toLowerCase().replace(/\s+/g, ""));

    return rows.slice(1).map((cols) => {
      const obj = {};
      headers.forEach((h, idx) => {
        obj[h] = cols[idx] || "";
      });
      return obj;
    });
  }

  async function fetchCsvTab(url) {
    if (!url) return null;
    const sep = url.includes("?") ? "&" : "?";
    const res = await fetch(`${url}${sep}_t=${Math.floor(Date.now() / 60000)}`);
    if (!res.ok) return null;
    return parseCsv(await res.text());
  }

  function generateId(prefix) {
    const now = new Date();
    const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
    return `${prefix}-${ym}-${rand}`;
  }

  window.DOCTORNET_UTILS = {
    escapeHtml,
    showToast,
    formatINR,
    toCanvaEmbedUrl,
    extractYoutubeId,
    normalizeVolunteerGroup,
    isRowVisible,
    parseCsv,
    fetchCsvTab,
    generateId
  };
})();
